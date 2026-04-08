// src/api/index.js
const BASE_URL = "http://192.168.233.106:8081/api";

const authHeader = () => {
    const token = localStorage.getItem("token");
    return token ? { Authorization: `Bearer ${token}` } : {};
};

const jsonHeaders = () => ({
    "Content-Type": "application/json",
    ...authHeader(),
});

// ─── Auth ─────────────────────────────────────────────────────────────────────
export const apiLogin = async (tcNo, sifre) => {
    const res = await fetch(`${BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tcNo, sifre }),
    });

    if (!res.ok) throw new Error("Login başarısız");

    const data = await res.json();

    // 🔥 KRİTİK SATIR
    localStorage.setItem("token", data.token);

    return data;
};

export const apiRegister = (kayitPaketi) =>
    fetch(`${BASE_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(kayitPaketi),
    });

// ─── Me endpoints ─────────────────────────────────────────────────────────────
const ROL_ENDPOINT = {
    DOKTOR: "/doktorlar/me",
    PERSONEL: "/personeller/me",
    BASHEKIM: "/bashekim/me",
    HASTA: "/hastalar/me",
    ADMIN: "/admin",
};

export const apiGetMe = async (rol) => {
    const res = await fetch(
        `${BASE_URL}${ROL_ENDPOINT[rol] ?? "/hastalar/me"}`,
        {
            headers: authHeader(),
        }
    );

    if (!res.ok) throw new Error("Me bilgisi alınamadı");

    return res.json();
};

// ─── Randevu ──────────────────────────────────────────────────────────────────
export const apiRandevuOlustur = (randevuPaketi) =>
    fetch(`${BASE_URL}/randevular`, {
        method: "POST",
        headers: jsonHeaders(),
        body: JSON.stringify(randevuPaketi),
    });

// ─── Doktor ───────────────────────────────────────────────────────────────────
export const apiMuayeneUcretiGuncelle = (muayeneUcreti) =>
    fetch(`${BASE_URL}/doktorlar/ucret`, {
        method: "PUT",
        headers: jsonHeaders(),
        body: JSON.stringify({ muayeneUcreti }),
    });

// ─── Otopark ──────────────────────────────────────────────────────────────────
export const apiOtoparkDurum = () =>
    fetch(`${BASE_URL}/otopark/durum`).then((r) => r.json());
export const apiAdminDashboard = async () => {
    const res = await fetch(`${BASE_URL}/admin/dashboard`, {
        headers: authHeader(),
    });

    if (!res.ok) throw new Error("Admin dashboard alınamadı");

    return res.json();
};

export * from "./admin";
// Şikayet / Öneri
export const apiSikayetGonder = (payload) =>
    fetch(`${BASE_URL}/sikayet-oneri`, {
        method: "POST",
        headers: jsonHeaders(),
        body: JSON.stringify(payload),
    });

export const apiSikayetlerimi = () =>
    fetch(`${BASE_URL}/sikayet-oneri/benim`, {
        headers: authHeader(),
    }).then((r) => r.json());

export const apiTumSikayetler = () =>
    fetch(`${BASE_URL}/sikayet-oneri/tumu`, {
        headers: authHeader(),
    }).then((r) => r.json());

export const apiSikayetDurumGuncelle = (id, payload) =>
    fetch(`${BASE_URL}/sikayet-oneri/${id}/durum`, {
        method: "PUT",
        headers: jsonHeaders(),
        body: JSON.stringify(payload),
    });