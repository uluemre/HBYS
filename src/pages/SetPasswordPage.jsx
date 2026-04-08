import { useEffect, useMemo, useState } from "react";

const API_BASE_URL = (
    import.meta.env.VITE_API_BASE_URL ||
    "https://compact-between-articles-outputs.trycloudflare.com/api"
).replace(/\/$/, "");

export default function SetPasswordPage() {
    const token = useMemo(() => {
        return new URLSearchParams(window.location.search).get("token");
    }, []);

    const [sifre, setSifre] = useState("");
    const [sifreTekrar, setSifreTekrar] = useState("");
    const [gosterSifre, setGosterSifre] = useState(false);
    const [durum, setDurum] = useState("bekliyor"); // bekliyor | yukleniyor | basarili | hata
    const [mesaj, setMesaj] = useState("");

    useEffect(() => {
        if (!token) {
            setDurum("hata");
            setMesaj("Geçersiz veya eksik token. Lütfen maildeki bağlantıyı tekrar kullanın.");
        }
    }, [token]);

    const sifreGucuHesapla = (s) => {
        if (!s) return { puan: 0, renk: "#e2e8f0", etiket: "" };

        let puan = 0;
        if (s.length >= 6) puan++;
        if (s.length >= 10) puan++;
        if (/[A-Z]/.test(s)) puan++;
        if (/[0-9]/.test(s)) puan++;
        if (/[^A-Za-z0-9]/.test(s)) puan++;

        const harita = [
            { renk: "#ef4444", etiket: "Çok Zayıf" },
            { renk: "#f97316", etiket: "Zayıf" },
            { renk: "#eab308", etiket: "Orta" },
            { renk: "#22c55e", etiket: "Güçlü" },
            { renk: "#16a34a", etiket: "Çok Güçlü" },
        ];

        return { puan, ...harita[Math.min(puan, 4)] };
    };

    const guc = sifreGucuHesapla(sifre);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMesaj("");

        if (!token) {
            setDurum("hata");
            setMesaj("Geçersiz veya eksik token. Lütfen maildeki bağlantıyı tekrar kullanın.");
            return;
        }

        if (sifre.trim().length < 6) {
            setDurum("hata");
            setMesaj("Şifre en az 6 karakter olmalıdır.");
            return;
        }

        if (sifre !== sifreTekrar) {
            setDurum("hata");
            setMesaj("Şifreler eşleşmiyor.");
            return;
        }

        setDurum("yukleniyor");

        try {
            const response = await fetch(`${API_BASE_URL}/auth/set-password`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    token,
                    sifre,
                }),
            });

            const contentType = response.headers.get("content-type") || "";
            let data = null;

            if (contentType.includes("application/json")) {
                data = await response.json();
            } else {
                const text = await response.text();
                data = { message: text };
            }

            if (response.ok) {
                setDurum("basarili");
                setMesaj("");
                return;
            }

            setDurum("hata");
            setMesaj(
                data?.message ||
                "Şifre oluşturulamadı. Link geçersiz, süresi dolmuş ya da daha önce kullanılmış olabilir."
            );
        } catch (error) {
            console.error("SetPasswordPage error:", error);
            setDurum("hata");
            setMesaj("Sunucu bağlantı hatası. Lütfen tekrar deneyin.");
        }
    };

    if (durum === "basarili") {
        return (
            <div style={styles.sayfa}>
                <div style={styles.kart}>
                    <div style={{ textAlign: "center", padding: "20px 0" }}>
                        <div style={{ fontSize: "4rem", marginBottom: 16 }}>✅</div>
                        <h2 style={{ color: "#16a34a", fontSize: "1.4rem", marginBottom: 8 }}>
                            Şifreniz Oluşturuldu!
                        </h2>
                        <p style={{ color: "#64748b", marginBottom: 28 }}>
                            Artık sisteme giriş yapabilirsiniz.
                        </p>
                        <button
                            onClick={() => {
                                window.location.href = "/";
                            }}
                            style={styles.btnPrimary}
                        >
                            🏥 Giriş Sayfasına Git
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    if (durum === "hata" && !token) {
        return (
            <div style={styles.sayfa}>
                <div style={styles.kart}>
                    <div style={{ textAlign: "center", padding: "20px 0" }}>
                        <div style={{ fontSize: "4rem", marginBottom: 16 }}>❌</div>
                        <h2 style={{ color: "#ef4444", fontSize: "1.4rem", marginBottom: 8 }}>
                            Geçersiz Link
                        </h2>
                        <p style={{ color: "#64748b" }}>{mesaj}</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div style={styles.sayfa}>
            <div style={styles.kart}>
                <div style={{ textAlign: "center", marginBottom: 28 }}>
                    <div
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 10,
                            background: "linear-gradient(135deg,#0f2027,#1a5f7a)",
                            padding: "12px 24px",
                            borderRadius: 12,
                        }}
                    >
                        <span style={{ fontSize: "1.6rem" }}>🏥</span>
                        <span
                            style={{
                                fontSize: "1.4rem",
                                fontWeight: 800,
                                color: "#38bdf8",
                                letterSpacing: 3,
                            }}
                        >
                            HBYS
                        </span>
                    </div>

                    <h2
                        style={{
                            marginTop: 20,
                            fontSize: "1.3rem",
                            color: "#1e293b",
                            fontWeight: 700,
                        }}
                    >
                        Şifrenizi Oluşturun
                    </h2>

                    <p style={{ color: "#64748b", fontSize: "0.9rem", marginTop: 6 }}>
                        Sisteme ilk girişiniz için bir şifre belirleyin.
                    </p>
                </div>

                {mesaj && durum !== "basarili" && (
                    <div
                        style={{
                            background: "#fee2e2",
                            border: "1px solid #fecaca",
                            borderRadius: 8,
                            padding: "10px 14px",
                            color: "#991b1b",
                            fontSize: "0.88rem",
                            marginBottom: 16,
                        }}
                    >
                        {mesaj}
                    </div>
                )}

                <form
                    onSubmit={handleSubmit}
                    style={{ display: "flex", flexDirection: "column", gap: 16 }}
                >
                    <div>
                        <label style={styles.label}>Yeni Şifre *</label>

                        <div style={{ position: "relative" }}>
                            <input
                                type={gosterSifre ? "text" : "password"}
                                value={sifre}
                                onChange={(e) => setSifre(e.target.value)}
                                placeholder="En az 6 karakter"
                                required
                                autoComplete="new-password"
                                style={{ ...styles.input, paddingRight: 44 }}
                            />

                            <button
                                type="button"
                                onClick={() => setGosterSifre((prev) => !prev)}
                                style={styles.gozBtn}
                            >
                                {gosterSifre ? "🙈" : "👁️"}
                            </button>
                        </div>

                        {sifre && (
                            <div style={{ marginTop: 8 }}>
                                <div style={{ display: "flex", gap: 4, marginBottom: 4 }}>
                                    {[0, 1, 2, 3, 4].map((i) => (
                                        <div
                                            key={i}
                                            style={{
                                                flex: 1,
                                                height: 4,
                                                borderRadius: 2,
                                                background: i < guc.puan ? guc.renk : "#e2e8f0",
                                                transition: "background 0.2s",
                                            }}
                                        />
                                    ))}
                                </div>

                                <span
                                    style={{
                                        fontSize: "0.75rem",
                                        color: guc.renk,
                                        fontWeight: 600,
                                    }}
                                >
                                    {guc.etiket}
                                </span>
                            </div>
                        )}
                    </div>

                    <div>
                        <label style={styles.label}>Şifre Tekrar *</label>

                        <input
                            type={gosterSifre ? "text" : "password"}
                            value={sifreTekrar}
                            onChange={(e) => setSifreTekrar(e.target.value)}
                            placeholder="Şifrenizi tekrar girin"
                            required
                            autoComplete="new-password"
                            style={{
                                ...styles.input,
                                borderColor:
                                    sifreTekrar && sifre !== sifreTekrar ? "#ef4444" : "#e2e8f0",
                            }}
                        />

                        {sifreTekrar && sifre !== sifreTekrar && (
                            <p style={{ color: "#ef4444", fontSize: "0.78rem", marginTop: 4 }}>
                                Şifreler eşleşmiyor
                            </p>
                        )}

                        {sifreTekrar && sifre === sifreTekrar && (
                            <p style={{ color: "#16a34a", fontSize: "0.78rem", marginTop: 4 }}>
                                ✓ Şifreler eşleşiyor
                            </p>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={
                            durum === "yukleniyor" ||
                            !token ||
                            !sifre ||
                            !sifreTekrar ||
                            sifre !== sifreTekrar
                        }
                        style={{
                            ...styles.btnPrimary,
                            opacity:
                                durum === "yukleniyor" ||
                                !token ||
                                !sifre ||
                                !sifreTekrar ||
                                sifre !== sifreTekrar
                                    ? 0.7
                                    : 1,
                            cursor:
                                durum === "yukleniyor" ||
                                !token ||
                                !sifre ||
                                !sifreTekrar ||
                                sifre !== sifreTekrar
                                    ? "not-allowed"
                                    : "pointer",
                            marginTop: 4,
                        }}
                    >
                        {durum === "yukleniyor" ? "⏳ Kaydediliyor..." : "🔐 Şifremi Oluştur"}
                    </button>
                </form>
            </div>
        </div>
    );
}

const styles = {
    sayfa: {
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
        fontFamily: "Poppins, sans-serif",
    },
    kart: {
        background: "#fff",
        borderRadius: 16,
        padding: "36px 40px",
        width: "100%",
        maxWidth: 420,
        boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
    },
    label: {
        display: "block",
        fontSize: "0.82rem",
        fontWeight: 600,
        color: "#475569",
        marginBottom: 6,
    },
    input: {
        width: "100%",
        padding: "11px 14px",
        borderRadius: 8,
        border: "1px solid #e2e8f0",
        fontSize: "0.9rem",
        fontFamily: "Poppins, sans-serif",
        outline: "none",
        boxSizing: "border-box",
        transition: "border-color 0.2s",
    },
    gozBtn: {
        position: "absolute",
        right: 10,
        top: "50%",
        transform: "translateY(-50%)",
        background: "none",
        border: "none",
        cursor: "pointer",
        fontSize: "1rem",
        color: "#64748b",
    },
    btnPrimary: {
        width: "100%",
        padding: "12px",
        background: "linear-gradient(135deg, #1a5f7a, #2980b9)",
        color: "#fff",
        border: "none",
        borderRadius: 8,
        fontSize: "0.95rem",
        fontWeight: 700,
        fontFamily: "Poppins, sans-serif",
        transition: "opacity 0.2s",
    },
};