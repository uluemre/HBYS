import { useState, useEffect, useCallback } from "react";
import {
    apiAdminDashboard,
    apiAdminDoktorlar,
    apiAdminDoktorEkle,
    apiAdminDoktorSil,
} from "../../api/admin";

const POLIKLINIKLER = [
    { id: 1,  adi: "Acil Servis" },
    { id: 2,  adi: "Dahiliye (İç Hastalıkları)" },
    { id: 3,  adi: "Göz Hastalıkları" },
    { id: 4,  adi: "Kulak Burun Boğaz" },
    { id: 5,  adi: "Kardiyoloji" },
    { id: 6,  adi: "Ortopedi" },
    { id: 7,  adi: "Kadın Doğum" },
    { id: 8,  adi: "Pediatri" },
    { id: 9,  adi: "Nöroloji" },
    { id: 10, adi: "Genel Cerrahi" },
    { id: 11, adi: "Üroloji" },
    { id: 12, adi: "Göğüs Hastalıkları" },
    { id: 13, adi: "Dermatoloji" },
    { id: 14, adi: "Psikiyatri" },
    { id: 15, adi: "Fizik Tedavi" },
    { id: 16, adi: "Enfeksiyon" },
    { id: 17, adi: "Endokrinoloji" },
    { id: 18, adi: "Gastroenteroloji" },
    { id: 19, adi: "Nefroloji" },
    { id: 20, adi: "Onkoloji" },
];

// ─── Stil sabitleri ────────────────────────────────────────────────────────────
const thStyle = { padding: "11px 16px", fontWeight: 600, fontSize: "0.8rem", color: "#64748b", textTransform: "uppercase" };
const tdStyle = { padding: "12px 16px", color: "#334155" };
const inputStyle = {
    background: "#ffffff",
    border: "1px solid #cbd5e1",
    borderRadius: "10px",
    padding: "10px 13px",
    color: "#0f172a",
    fontSize: "0.9rem",
    outline: "none",
    width: "100%",
    boxSizing: "border-box",
};
const rozetStyle = (renk) => ({
    background: `${renk}18`, color: renk, border: `1px solid ${renk}33`,
    borderRadius: "6px", padding: "2px 9px", fontSize: "0.76rem", fontWeight: 600,
});
const butonStyle = (renk) => ({
    background: "#ffffff", color: renk === "#475569" ? "#334155" : renk, border: "1px solid #cbd5e1",
    borderRadius: "7px", padding: "4px 13px", fontSize: "0.8rem",
    cursor: "pointer", fontWeight: 500, transition: "0.2s"
});
const uyariStyle = (renk) => ({
    background: `${renk}14`, border: `1px solid ${renk}44`, borderRadius: "10px",
    padding: "11px 15px", color: renk, fontSize: "0.87rem", marginBottom: "12px",
});

// ─── Yardımcı bileşenler ──────────────────────────────────────────────────────
function StatKart({ baslik, deger, renk, ikon }) {
    const [hover, setHover] = useState(false);
    return (
        <div
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            style={{
                background: hover ? "#f8fafc" : "#ffffff",
                border: `1px solid ${renk}${hover ? "66" : "33"}`,
                borderRadius: "16px",
                padding: "22px 26px",
                display: "flex",
                alignItems: "center",
                gap: "18px",
                flex: "1",
                minWidth: "150px",
                cursor: "default",
                transform: hover ? "translateY(-4px) scale(1.03)" : "translateY(0) scale(1)",
                boxShadow: hover ? `0 8px 24px ${renk}22` : "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
                transition: "all 0.2s ease",
            }}
        >
            <div style={{
                width: "52px", height: "52px", borderRadius: "14px",
                background: `${renk}18`, display: "flex",
                alignItems: "center", justifyContent: "center", fontSize: "1.6rem",
                flexShrink: 0,
            }}>
                {ikon}
            </div>
            <div>
                <div style={{ fontSize: "1.9rem", fontWeight: 700, color: renk, lineHeight: 1 }}>
                    {deger ?? "—"}
                </div>
                <div style={{ fontSize: "0.8rem", color: "#64748b", marginTop: "5px" }}>
                    {baslik}
                </div>
            </div>
        </div>
    );
}

function FormSatir({ label, children }) {
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
            <label style={{ fontSize: "0.8rem", color: "#64748b", fontWeight: 600 }}>{label}</label>
            {children}
        </div>
    );
}

function Yukleniyor() {
    return <p style={{ color: "#64748b", padding: "20px 0" }}>Yükleniyor...</p>;
}

// ─── Dashboard ────────────────────────────────────────────────────────────────
function DashboardSekmesi({ istatistikler, yukleniyor }) {
    if (yukleniyor) return <Yukleniyor />;
    const kartlar = [
        { baslik: "Toplam Doktor",   deger: istatistikler?.toplamDoktor,   renk: "#38bdf8", ikon: "👨‍⚕️" },
        { baslik: "Toplam Hasta",    deger: istatistikler?.toplamHasta,    renk: "#4ade80", ikon: "🧑‍🤝‍🧑" },
        { baslik: "Toplam Personel", deger: istatistikler?.toplamPersonel, renk: "#fb923c", ikon: "👥" },
        { baslik: "Toplam Randevu",  deger: istatistikler?.toplamRandevu,  renk: "#a78bfa", ikon: "📅" },
        { baslik: "Toplam Tahlil",   deger: istatistikler?.toplamTahlil,   renk: "#f472b6", ikon: "🧪" },
    ];
    return (
        <div>
            <p style={{ color: "#64748b", fontSize: "0.85rem", marginBottom: "20px" }}>Sisteme kayıtlı güncel veriler</p>
            <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
                {kartlar.map((k) => <StatKart key={k.baslik} {...k} />)}
            </div>
        </div>
    );
}

// ─── Doktorlar ────────────────────────────────────────────────────────────────
function DoktorlarSekmesi({ doktorlar, yukleniyor, onSil }) {
    const [silOnay, setSilOnay] = useState(null);
    if (yukleniyor) return <Yukleniyor />;
    return (
        <div>
            <p style={{ color: "#64748b", fontSize: "0.85rem", marginBottom: "20px" }}>{doktorlar.length} aktif doktor kayıtlı</p>
            {doktorlar.length === 0 ? (
                <p style={{ color: "#64748b" }}>Henüz kayıtlı doktor yok.</p>
            ) : (
                <div style={{ overflowX: "auto", borderRadius: "12px", border: "1px solid #e2e8f0", background: "#ffffff", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)" }}>
                    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.88rem" }}>
                        <thead>
                            <tr style={{ background: "#f8fafc", textAlign: "left" }}>
                                <th style={thStyle}>Ad Soyad</th>
                                <th style={thStyle}>Ünvan</th>
                                <th style={thStyle}>Uzmanlık</th>
                                <th style={thStyle}>TC No</th>
                                <th style={thStyle}>Muayene Ücreti</th>
                                <th style={thStyle}>İşlem</th>
                            </tr>
                        </thead>
                        <tbody>
                            {doktorlar.map((d, i) => (
                                <tr key={d.id} style={{ borderTop: "1px solid #e2e8f0", background: i % 2 === 0 ? "#ffffff" : "#f8fafc", transition: "0.2s" }} onMouseEnter={(e) => e.currentTarget.style.background = "#f1f5f9"} onMouseLeave={(e) => e.currentTarget.style.background = i % 2 === 0 ? "#ffffff" : "#f8fafc"}>
                                    <td style={tdStyle}><span style={{ fontWeight: 600, color: "#0f172a" }}>{d.adSoyad}</span></td>
                                    <td style={tdStyle}><span style={rozetStyle("#38bdf8")}>{d.unvan}</span></td>
                                    <td style={tdStyle}>{d.uzmanlikAlani}</td>
                                    <td style={{ ...tdStyle, fontFamily: "monospace", color: "#64748b", fontSize: "0.82rem" }}>{d.tcNo}</td>
                                    <td style={tdStyle}>
                                        {d.muayeneUcreti > 0
                                            ? <span style={{ color: "#4ade80", fontWeight: 500 }}>₺{Number(d.muayeneUcreti).toLocaleString("tr-TR")}</span>
                                            : <span style={{ color: "#475569" }}>—</span>}
                                    </td>
                                    <td style={tdStyle}>
                                        {silOnay === d.id ? (
                                            <div style={{ display: "flex", gap: "6px" }}>
                                                <button onClick={() => { onSil(d.id); setSilOnay(null); }} style={butonStyle("#ef4444")}>Evet</button>
                                                <button onClick={() => setSilOnay(null)} style={butonStyle("#475569")}>Vazgeç</button>
                                            </div>
                                        ) : (
                                            <button onClick={() => setSilOnay(d.id)} style={butonStyle("#64748b")}>Pasife Al</button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

// ─── Personel ─────────────────────────────────────────────────────────────────
function PersonelSekmesi() {
    const [personeller, setPersoneller] = useState([]);
    const [yukleniyor, setYukleniyor] = useState(true);
    const [hata, setHata] = useState("");

    useEffect(() => {
        const token = localStorage.getItem("token");
        fetch("http://192.168.233.106:8081/api/personeller", {
            headers: { Authorization: `Bearer ${token}` },
        })
            .then((r) => r.json())
            .then((data) => setPersoneller(Array.isArray(data) ? data : data?.data ?? []))
            .catch(() => setHata("Personel listesi yüklenemedi."))
            .finally(() => setYukleniyor(false));
    }, []);

    if (yukleniyor) return <Yukleniyor />;
    if (hata) return <div style={uyariStyle("#ef4444")}>{hata}</div>;

    return (
        <div>
            <p style={{ color: "#64748b", fontSize: "0.85rem", marginBottom: "20px" }}>{personeller.length} personel kayıtlı</p>
            {personeller.length === 0 ? (
                <p style={{ color: "#64748b" }}>Henüz kayıtlı personel yok.</p>
            ) : (
                <div style={{ overflowX: "auto", borderRadius: "12px", border: "1px solid #e2e8f0", background: "#ffffff", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)" }}>
                    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.88rem" }}>
                        <thead>
                            <tr style={{ background: "#f8fafc", textAlign: "left" }}>
                                <th style={thStyle}>Ad Soyad</th>
                                <th style={thStyle}>Görev</th>
                                <th style={thStyle}>Birim</th>
                                <th style={thStyle}>TC No</th>
                                <th style={thStyle}>Vardiya</th>
                            </tr>
                        </thead>
                        <tbody>
                            {personeller.map((p, i) => (
                                <tr key={p.id} style={{ borderTop: "1px solid #e2e8f0", background: i % 2 === 0 ? "#ffffff" : "#f8fafc", transition: "0.2s" }} onMouseEnter={(e) => e.currentTarget.style.background = "#f1f5f9"} onMouseLeave={(e) => e.currentTarget.style.background = i % 2 === 0 ? "#ffffff" : "#f8fafc"}>
                                    <td style={tdStyle}><span style={{ fontWeight: 600, color: "#0f172a" }}>{p.adSoyad}</span></td>
                                    <td style={tdStyle}><span style={rozetStyle("#fb923c")}>{p.gorev || "—"}</span></td>
                                    <td style={tdStyle}>{p.birimAdi || p.birim || "—"}</td>
                                    <td style={{ ...tdStyle, fontFamily: "monospace", color: "#64748b", fontSize: "0.82rem" }}>{p.tcNo}</td>
                                    <td style={tdStyle}>{p.vardiya || "—"}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

// ─── Doktor Ekle ──────────────────────────────────────────────────────────────
function DoktorEkleSekmesi() {
    const bos = { adSoyad: "", tcNo: "", uzmanlikAlani: "", unvan: "", poliklinikId: "", email: "" };
    const [form, setForm] = useState(bos);
    const [hata, setHata] = useState("");
    const [basari, setBasari] = useState("");
    const [gonderiliyor, setGonderiliyor] = useState(false);

    const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setHata(""); setBasari("");
        if (form.tcNo.length !== 11 || !/^\d+$/.test(form.tcNo)) {
            setHata("TC no 11 haneli rakamdan oluşmalıdır."); return;
        }
        setGonderiliyor(true);
        try {
            const res = await apiAdminDoktorEkle({ ...form, poliklinikId: parseInt(form.poliklinikId) });
            if (res?.success) {
                setBasari(`✅ Doktor oluşturuldu. Şifre linki ${form.email} adresine gönderildi.`);
                setForm(bos);
            } else {
                setHata(res?.message || "Bir hata oluştu.");
            }
        } catch {
            setHata("Bağlantı hatası.");
        } finally {
            setGonderiliyor(false);
        }
    };

    const unvanlar = ["Dr.", "Uzm. Dr.", "Doç. Dr.", "Prof. Dr.", "Op. Dr."];

    return (
        <div>
            <p style={{ color: "#64748b", fontSize: "0.85rem", marginBottom: "20px" }}>
                Kayıt sonrası şifre belirleme linki otomatik mail ile gönderilir.
            </p>
            <div style={{ maxWidth: "540px" }}>
                {hata && <div style={uyariStyle("#ef4444")}>{hata}</div>}
                {basari && <div style={uyariStyle("#22c55e")}>{basari}</div>}
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                    <FormSatir label="Ad Soyad *">
                        <input name="adSoyad" value={form.adSoyad} onChange={handleChange} required placeholder="Ahmet Yılmaz" style={inputStyle} />
                    </FormSatir>
                    <FormSatir label="TC No *">
                        <input name="tcNo" value={form.tcNo} onChange={handleChange} required maxLength={11} placeholder="12345678901" style={inputStyle} />
                    </FormSatir>
                    <FormSatir label="E-posta *">
                        <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="doktor@hastane.com" style={inputStyle} />
                    </FormSatir>
                    <FormSatir label="Ünvan *">
                        <select name="unvan" value={form.unvan} onChange={handleChange} required style={inputStyle}>
                            <option value="">Seçiniz</option>
                            {unvanlar.map((u) => <option key={u} value={u}>{u}</option>)}
                        </select>
                    </FormSatir>
                    <FormSatir label="Uzmanlık Alanı *">
                        <input name="uzmanlikAlani" value={form.uzmanlikAlani} onChange={handleChange} required placeholder="Kardiyoloji" style={inputStyle} />
                    </FormSatir>
                    <FormSatir label="Poliklinik *">
                        <select name="poliklinikId" value={form.poliklinikId} onChange={handleChange} required style={inputStyle}>
                            <option value="">Seçiniz</option>
                            {POLIKLINIKLER.map((p) => (
                                <option key={p.id} value={p.id}>{p.adi}</option>
                            ))}
                        </select>
                    </FormSatir>
                    <div style={{ paddingTop: "6px" }}>
                        <button
                            type="submit"
                            disabled={gonderiliyor}
                            style={{
                                background: gonderiliyor ? "#cbd5e1" : "#0ea5e9",
                                color: "#fff", border: "none", borderRadius: "10px",
                                padding: "11px 28px", fontSize: "0.92rem", fontWeight: 600,
                                cursor: gonderiliyor ? "not-allowed" : "pointer",
                                opacity: gonderiliyor ? 0.7 : 1, transition: "all 0.2s",
                            }}
                        >
                            {gonderiliyor ? "Kaydediliyor..." : "✉️  Doktor Ekle & Mail Gönder"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

// ─── Sekmeler ─────────────────────────────────────────────────────────────────
const SEKMELER = [
    { key: "dashboard",  label: "Dashboard",   ikon: "📊" },
    { key: "doktorlar",  label: "Doktorlar",   ikon: "👨‍⚕️" },
    { key: "personel",   label: "Personel",    ikon: "👥" },
    { key: "doktorEkle", label: "Doktor Ekle", ikon: "➕" },
];

// ─── Ana Panel ────────────────────────────────────────────────────────────────
export default function AdminPanel() {
    const [aktifSekme, setAktifSekme] = useState("dashboard");
    const [istatistikler, setIstatistikler] = useState(null);
    const [doktorlar, setDoktorlar] = useState([]);
    const [dashYukleniyor, setDashYukleniyor] = useState(false);
    const [doktorYukleniyor, setDoktorYukleniyor] = useState(false);

    const dashboardYukle = useCallback(async () => {
        setDashYukleniyor(true);
        try { setIstatistikler(await apiAdminDashboard()); }
        catch { console.error("Dashboard yüklenemedi"); }
        finally { setDashYukleniyor(false); }
    }, []);

    const doktorlariYukle = useCallback(async () => {
        setDoktorYukleniyor(true);
        try {
            const data = await apiAdminDoktorlar();
            setDoktorlar(Array.isArray(data) ? data : data?.data ?? []);
        } catch { console.error("Doktorlar yüklenemedi"); }
        finally { setDoktorYukleniyor(false); }
    }, []);

    useEffect(() => {
        if (aktifSekme === "dashboard") dashboardYukle();
        if (aktifSekme === "doktorlar") doktorlariYukle();
    }, [aktifSekme, dashboardYukle, doktorlariYukle]);

    const doktorSil = async (id) => {
        try { await apiAdminDoktorSil(id); setDoktorlar((prev) => prev.filter((d) => d.id !== id)); }
        catch { alert("Silme işlemi başarısız."); }
    };

    return (
        <div>
            {/* Sekme nav */}
            <div style={{ display: "flex", gap: "2px", borderBottom: "1px solid #e2e8f0", marginBottom: "28px" }}>
                {SEKMELER.map((s) => (
                    <button
                        key={s.key}
                        onClick={() => setAktifSekme(s.key)}
                        style={{
                            background: "none", border: "none", cursor: "pointer",
                            padding: "10px 20px", fontSize: "0.88rem", fontWeight: 600,
                            color: aktifSekme === s.key ? "#0ea5e9" : "#64748b",
                            borderBottom: aktifSekme === s.key ? "2px solid #0ea5e9" : "2px solid transparent",
                            marginBottom: "-1px", transition: "color 0.15s",
                            display: "flex", alignItems: "center", gap: "6px",
                        }}
                    >
                        <span>{s.ikon}</span>{s.label}
                    </button>
                ))}
            </div>

            {aktifSekme === "dashboard"  && <DashboardSekmesi istatistikler={istatistikler} yukleniyor={dashYukleniyor} />}
            {aktifSekme === "doktorlar"  && <DoktorlarSekmesi doktorlar={doktorlar} yukleniyor={doktorYukleniyor} onSil={doktorSil} />}
            {aktifSekme === "personel"   && <PersonelSekmesi />}
            {aktifSekme === "doktorEkle" && <DoktorEkleSekmesi />}
        </div>
    );
}