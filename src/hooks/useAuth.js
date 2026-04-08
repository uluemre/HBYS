// src/hooks/useAuth.js
import { useState, useEffect } from "react";
import { apiLogin, apiGetMe, apiRegister } from "../api";

const MAX_DENEME = 3;

const parseApiPayload = (raw) => raw?.data ?? raw;

export const buildKullaniciFromMe = ({ me, rol, fallbackId, fallbackTc }) => ({
    id: me?.id ?? fallbackId ?? null,
    rol,
    tc: me?.tcNo ?? fallbackTc ?? null,
    adSoyad: me?.adSoyad || "—",
});

export function useAuth() {
    const [girisYapanKullanici, setGirisYapanKullanici] = useState(null);
    const [yukleniyor, setYukleniyor] = useState(true);
    const [tcNo, setTcNo] = useState("");
    const [sifre, setSifre] = useState("");
    const [hataMesaji, setHataMesaji] = useState("");
    const [denemeSayisi, setDenemeSayisi] = useState(0);

    // 🔥 AUTO LOGIN
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            setYukleniyor(false);
            return;
        }

        try {
            const payload = JSON.parse(atob(token.split(".")[1]));

            // ADMIN → direkt gir
            if (payload.rol === "ADMIN") {
                setGirisYapanKullanici({
                    id: payload.sub,
                    rol: "ADMIN",
                    tc: payload.tcNo,
                    adSoyad: "Admin",
                });
                setYukleniyor(false);
                return;
            }

            // diğer roller
            apiGetMe(payload.rol)
                .then((raw) => {
                    const kisi = parseApiPayload(raw);
                    setGirisYapanKullanici(
                        buildKullaniciFromMe({
                            me: kisi,
                            rol: payload.rol,
                            fallbackId: payload.id || payload.sub,
                            fallbackTc: payload.tcNo,
                        })
                    );
                })
                .catch(() => localStorage.removeItem("token"))
                .finally(() => setYukleniyor(false));
        } catch {
            localStorage.removeItem("token");
            setYukleniyor(false);
        }
    }, []);

    // 🔥 LOGIN
    const handleGiris = async (e) => {
        if (e) e.preventDefault();
        setHataMesaji("");

        try {
            const raw = await apiLogin(tcNo, sifre);
            const data = parseApiPayload(raw);

            const token = data?.token;
            const rol = data?.rol;

            if (!token || !rol) {
                throw new Error();
            }

            localStorage.setItem("token", token);
            setDenemeSayisi(0);

            // ADMIN → dashboard çağırma
            if (rol === "ADMIN") {
                setGirisYapanKullanici({
                    id: data.id,
                    rol: "ADMIN",
                    tc: data.tcNo,
                    adSoyad: "Admin",
                });
                return;
            }

            // NORMAL USER
            const rawMe = await apiGetMe(rol);
            const kisi = parseApiPayload(rawMe);

            setGirisYapanKullanici(
                buildKullaniciFromMe({
                    me: kisi,
                    rol,
                    fallbackId: data.id,
                    fallbackTc: data.tcNo || tcNo,
                })
            );
        } catch {
            const yeni = denemeSayisi + 1;
            const kalan = MAX_DENEME - yeni;
            setDenemeSayisi(yeni);

            if (kalan > 0) {
                setHataMesaji(`❌ Hatalı giriş. Kalan hak: ${kalan}`);
            } else {
                setHataMesaji("⛔ 3 kez hatalı giriş.");
                setDenemeSayisi(0);
            }
        }
    };

    const yeniHastaEkle = async (veri) => {
        try {
            await apiRegister({ ...veri, rol: "HASTA" });
            alert("Kayıt başarılı");
        } catch {
            setHataMesaji("Kayıt hatası");
        }
    };

    const cikisYap = () => {
        localStorage.removeItem("token");
        setGirisYapanKullanici(null);
    };

    return {
        girisYapanKullanici,
        yukleniyor,
        tcNo,
        setTcNo,
        sifre,
        setSifre,
        hataMesaji,
        handleGiris,
        yeniHastaEkle,
        cikisYap,
    };
}
