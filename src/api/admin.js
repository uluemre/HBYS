// ─── Admin API ────────────────────────────────────────────────────────────────
// Bu dosyayı src/api/ klasörüne ekle,
// sonra src/api/index.js'in en altına şunu ekle:
//   export * from "./admin";

const BASE_URL = "http://192.168.233.106:8081/api";

const authHeader = () => {
    const token = localStorage.getItem("token");
    return token ? { Authorization: `Bearer ${token}` } : {};
};

const jsonHeaders = () => ({
    "Content-Type": "application/json",
    ...authHeader(),
});

// Dashboard istatistikleri
export const apiAdminDashboard = () =>
    fetch(`${BASE_URL}/admin/dashboard`, {
        headers: authHeader(),
    }).then((r) => r.json());

// Doktor listesi
export const apiAdminDoktorlar = () =>
    fetch(`${BASE_URL}/admin/doktorlar`, {
        headers: authHeader(),
    }).then((r) => r.json());

// Doktor ekle (mail otomatik gönderilir)
export const apiAdminDoktorEkle = (doktorData) =>
    fetch(`${BASE_URL}/admin/doktor-ekle`, {
        method: "POST",
        headers: jsonHeaders(),
        body: JSON.stringify(doktorData),
    }).then((r) => r.json());

// Doktor sil (soft delete)
export const apiAdminDoktorSil = (id) =>
    fetch(`${BASE_URL}/admin/doktorlar/${id}`, {
        method: "DELETE",
        headers: authHeader(),
    }).then((r) => r.json());

// Poliklinik listesi
export const apiPoliklinikler = () =>
    fetch(`${BASE_URL}/poliklinikler`, {
        headers: authHeader(),
    }).then((r) => r.json());