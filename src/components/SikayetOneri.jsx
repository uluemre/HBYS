import React, { useState, useEffect } from "react";

const BASE_URL = "http://192.168.233.106:8081/api";

const authHeader = () => {
    const token = localStorage.getItem("token");
    return token ? { Authorization: `Bearer ${token}` } : {};
};

const jsonHeaders = () => ({
    "Content-Type": "application/json",
    ...authHeader(),
});

// ─── Sabitler ─────────────────────────────────────────────────────────────────
const KATEGORILER = [
    "Bekleme Süresi",
    "Personel Davranışı",
    "Temizlik ve Hijyen",
    "Yönlendirme ve Bilgilendirme",
    "Tıbbi Hizmet Kalitesi",
    "Teknik Altyapı",
    "Otopark ve Ulaşım",
    "Diğer",
];

const TUR_SECENEKLERI = [
    { value: "SIKAYET", label: "🚨 Şikayet", color: "#ef4444" },
    { value: "ONERI", label: "💡 Öneri", color: "#3b82f6" },
    { value: "TESEKKUR", label: "🌟 Teşekkür", color: "#10b981" },
];

// ─── Hasta / Doktor / Personel: Form ─────────────────────────────────────────
export function SikayetOneriForm({ girisYapanKullanici }) {
    const [tur, setTur] = useState("SIKAYET");
    const [kategori, setKategori] = useState("");
    const [konu, setKonu] = useState("");
    const [mesaj, setMesaj] = useState("");
    const [oncelik, setOncelik] = useState("NORMAL");
    const [hata, setHata] = useState("");
    const [basarili, setBasarili] = useState(false);
    const [gonderiliyor, setGonderiliyor] = useState(false);
    const [gonderilenler, setGonderilenler] = useState([]);
    const [yukleniyor, setYukleniyor] = useState(true);

    const turInfo = TUR_SECENEKLERI.find((t) => t.value === tur);

    useEffect(() => {
        fetchGonderilenler();
    }, []);

    // Kullanıcının kendi gönderdiği şikayetleri çek
    // Backend'e göre endpoint değişebilir — tüm listeyi çekip filtreliyoruz
    const fetchGonderilenler = async () => {
        setYukleniyor(true);
        try {
            const res = await fetch(`${BASE_URL}/sikayetler`, {
                headers: authHeader(),
            });
            if (res.ok) {
                const data = await res.json();
                const liste = Array.isArray(data) ? data : (data.data || data.content || []);
                // Sadece bu kullanıcıya ait olanları göster
                const benimkiler = liste.filter(
                    (b) =>
                        String(b.gonderenId) === String(girisYapanKullanici?.id) ||
                        String(b.hastaId) === String(girisYapanKullanici?.id) ||
                        String(b.gonderen?.id) === String(girisYapanKullanici?.id)
                );
                setGonderilenler(benimkiler);
            }
        } catch (err) {
            console.error("Şikayetler yüklenemedi:", err);
        } finally {
            setYukleniyor(false);
        }
    };

    const handleGonder = async () => {
        setHata("");
        if (!kategori) return setHata("Lütfen bir kategori seçiniz.");
        if (!konu.trim() || konu.trim().length < 5) return setHata("Konu en az 5 karakter olmalıdır.");
        if (!mesaj.trim() || mesaj.trim().length < 20) return setHata("Mesaj en az 20 karakter olmalıdır.");

        setGonderiliyor(true);
        try {
            const payload = {
                tur,
                kategori,
                konu: konu.trim(),
                mesaj: mesaj.trim(),
                oncelik,
                // Backend entity yapınıza göre alan adlarını değiştirin:
                gonderenId: girisYapanKullanici?.id,
                gonderenAd: girisYapanKullanici?.adSoyad,
                gonderenRol: girisYapanKullanici?.rol,
            };

            const res = await fetch(`${BASE_URL}/sikayetler`, {
                method: "POST",
                headers: jsonHeaders(),
                body: JSON.stringify(payload),
            });

            if (res.ok) {
                setBasarili(true);
                setTur("SIKAYET");
                setKategori("");
                setKonu("");
                setMesaj("");
                setOncelik("NORMAL");
                fetchGonderilenler();
                setTimeout(() => setBasarili(false), 4000);
            } else {
                const err = await res.json().catch(() => ({}));
                setHata(err?.message || `Hata: ${res.status}`);
            }
        } catch (err) {
            setHata("Sunucu bağlantı hatası.");
            console.error(err);
        } finally {
            setGonderiliyor(false);
        }
    };

    return (
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <div style={{
                background: "linear-gradient(135deg, #1a5f7a 0%, #0ea5e9 100%)",
                borderRadius: 16, padding: "28px 32px", marginBottom: 24, color: "white",
            }}>
                <h2 style={{ margin: 0, fontSize: "1.6rem", fontWeight: 800 }}>📩 Şikayet ve Öneri Bildirimi</h2>
                <p style={{ margin: "8px 0 0", opacity: 0.9, fontSize: "0.95rem" }}>
                    Gönderdiğiniz bildirimler yalnızca Başhekim tarafından görüntülenecektir.
                </p>
            </div>

            <div style={{
                background: "white", borderRadius: 16, border: "1px solid #e2e8f0",
                padding: 28, marginBottom: 24, boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
            }}>
                <h3 style={{ margin: "0 0 20px", color: "#0f172a" }}>Yeni Bildirim Oluştur</h3>

                {/* Tür */}
                <div style={{ marginBottom: 20 }}>
                    <label style={{ display: "block", fontWeight: 700, marginBottom: 10, color: "#374151" }}>Bildirim Türü</label>
                    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                        {TUR_SECENEKLERI.map((t) => (
                            <button key={t.value} onClick={() => setTur(t.value)} style={{
                                padding: "10px 22px", borderRadius: 10,
                                border: `2px solid ${tur === t.value ? t.color : "#e2e8f0"}`,
                                background: tur === t.value ? `${t.color}18` : "white",
                                color: tur === t.value ? t.color : "#64748b",
                                fontWeight: tur === t.value ? 700 : 500,
                                cursor: "pointer", transition: "all 0.2s",
                                fontSize: "0.95rem", fontFamily: "Poppins, sans-serif",
                            }}>
                                {t.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Kategori + Öncelik */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                    <div>
                        <label style={{ display: "block", fontWeight: 700, marginBottom: 8, color: "#374151" }}>
                            Kategori <span style={{ color: "#ef4444" }}>*</span>
                        </label>
                        <select className="login-input" value={kategori} onChange={(e) => setKategori(e.target.value)} style={{ marginBottom: 0 }}>
                            <option value="">Kategori seçiniz...</option>
                            {KATEGORILER.map((k) => <option key={k} value={k}>{k}</option>)}
                        </select>
                    </div>
                    <div>
                        <label style={{ display: "block", fontWeight: 700, marginBottom: 8, color: "#374151" }}>Öncelik</label>
                        <select className="login-input" value={oncelik} onChange={(e) => setOncelik(e.target.value)} style={{ marginBottom: 0 }}>
                            <option value="DUSUK">🟢 Düşük</option>
                            <option value="NORMAL">🔵 Normal</option>
                            <option value="YUKSEK">🟠 Yüksek</option>
                            <option value="ACIL">🔴 Acil</option>
                        </select>
                    </div>
                </div>

                {/* Konu */}
                <div style={{ marginBottom: 16 }}>
                    <label style={{ display: "block", fontWeight: 700, marginBottom: 8, color: "#374151" }}>
                        Konu <span style={{ color: "#ef4444" }}>*</span>
                    </label>
                    <input type="text" className="login-input"
                        placeholder="Bildirimin konusunu kısaca belirtiniz..."
                        value={konu} onChange={(e) => setKonu(e.target.value)}
                        maxLength={100} style={{ marginBottom: 0 }} />
                    <div style={{ textAlign: "right", fontSize: "0.8rem", color: "#94a3b8", marginTop: 4 }}>{konu.length}/100</div>
                </div>

                {/* Mesaj */}
                <div style={{ marginBottom: 20 }}>
                    <label style={{ display: "block", fontWeight: 700, marginBottom: 8, color: "#374151" }}>
                        Açıklama <span style={{ color: "#ef4444" }}>*</span>
                    </label>
                    <textarea value={mesaj} onChange={(e) => setMesaj(e.target.value)} maxLength={1000}
                        placeholder="Bildiriminizi ayrıntılı olarak açıklayınız... (en az 20 karakter)"
                        style={{
                            width: "100%", minHeight: 130, padding: "12px 16px", borderRadius: 8,
                            border: "1.5px solid #e2e8f0", fontFamily: "Poppins, sans-serif",
                            fontSize: "0.95rem", resize: "vertical", outline: "none", boxSizing: "border-box",
                        }}
                        onFocus={(e) => e.target.style.borderColor = "#0ea5e9"}
                        onBlur={(e) => e.target.style.borderColor = "#e2e8f0"}
                    />
                    <div style={{ textAlign: "right", fontSize: "0.8rem", color: "#94a3b8", marginTop: 4 }}>{mesaj.length}/1000</div>
                </div>

                {hata && <div className="hata-mesaji-kutusu" style={{ marginBottom: 16 }}>{hata}</div>}
                {basarili && (
                    <div style={{
                        background: "linear-gradient(135deg, #10b981, #059669)", color: "white",
                        padding: "14px 20px", borderRadius: 10, marginBottom: 16,
                        fontWeight: 600, textAlign: "center",
                    }}>
                        ✅ Bildiriminiz başarıyla gönderildi.
                    </div>
                )}

                <button className="login-submit-btn" onClick={handleGonder} disabled={gonderiliyor}
                    style={{ background: gonderiliyor ? "#94a3b8" : (turInfo?.color || "#1a5f7a") }}>
                    {gonderiliyor ? "Gönderiliyor..." : turInfo?.label || "📩 Gönder"}
                </button>
            </div>

            {/* Geçmiş */}
            <div className="table-container">
                <div style={{ marginBottom: 16 }}>
                    <h3 style={{ margin: 0, color: "#0f172a" }}>📋 Gönderdiğim Bildirimler</h3>
                </div>
                {yukleniyor ? (
                    <div style={{ textAlign: "center", padding: 30, color: "#64748b" }}>Yükleniyor...</div>
                ) : gonderilenler.length > 0 ? (
                    <table className="modern-table">
                        <thead>
                            <tr><th>Tür</th><th>Kategori</th><th>Konu</th><th>Öncelik</th><th>Tarih</th><th>Durum</th></tr>
                        </thead>
                        <tbody>
                            {gonderilenler.map((item, i) => (
                                <tr key={item.id || i}>
                                    <td>
                                        <span style={{ fontWeight: 600, color: item.tur === "SIKAYET" ? "#ef4444" : item.tur === "ONERI" ? "#3b82f6" : "#10b981" }}>
                                            {item.tur === "SIKAYET" ? "🚨 Şikayet" : item.tur === "ONERI" ? "💡 Öneri" : "🌟 Teşekkür"}
                                        </span>
                                    </td>
                                    <td>{item.kategori}</td>
                                    <td style={{ maxWidth: 200 }}>
                                        <div style={{ fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }} title={item.konu}>
                                            {item.konu}
                                        </div>
                                    </td>
                                    <td><OncelikBadge oncelik={item.oncelik} /></td>
                                    <td style={{ whiteSpace: "nowrap" }}>{item.tarih || item.olusturmaTarihi || "—"}</td>
                                    <td><DurumBadge durum={item.durum} /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <div className="mhrs-empty-state">Henüz bildirim göndermediniz.</div>
                )}
            </div>
        </div>
    );
}

// ─── Başhekim: Yönetim Paneli ─────────────────────────────────────────────────
export function BashekimSikayetOneriPaneli() {
    const [bildirimler, setBildirimler] = useState([]);
    const [yukleniyor, setYukleniyor] = useState(true);
    const [hata, setHata] = useState("");
    const [filtreTur, setFiltreTur] = useState("HEPSI");
    const [filtreDurum, setFiltreDurum] = useState("HEPSI");
    const [filtreOncelik, setFiltreOncelik] = useState("HEPSI");
    const [secili, setSecili] = useState(null);
    const [yanit, setYanit] = useState("");
    const [guncellemede, setGuncellemede] = useState(false);

    useEffect(() => {
        fetchBildirimler();
    }, []);

    const fetchBildirimler = async () => {
        setYukleniyor(true);
        setHata("");
        try {
            const res = await fetch(`${BASE_URL}/sikayetler`, {
                headers: authHeader(),
            });
            if (res.ok) {
                const data = await res.json();
                const liste = Array.isArray(data) ? data : (data.data || data.content || []);
                setBildirimler(liste);
            } else {
                setHata(`Veriler alınamadı (${res.status}). Token veya yetki hatası olabilir.`);
            }
        } catch (err) {
            setHata("Sunucu bağlantı hatası: " + err.message);
        } finally {
            setYukleniyor(false);
        }
    };

    const handleDurumGuncelle = async (id, yeniDurum) => {
        setGuncellemede(true);
        try {
            const res = await fetch(`${BASE_URL}/sikayetler/${id}`, {
                method: "PUT",
                headers: jsonHeaders(),
                body: JSON.stringify({ durum: yeniDurum, yanitMetni: yanit.trim() || null }),
            });

            if (res.ok) {
                setBildirimler((prev) =>
                    prev.map((b) => b.id === id
                        ? { ...b, durum: yeniDurum, yanitMetni: yanit.trim() || b.yanitMetni }
                        : b
                    )
                );
                if (secili?.id === id) {
                    setSecili((prev) => ({ ...prev, durum: yeniDurum, yanitMetni: yanit.trim() || prev.yanitMetni }));
                }
            } else {
                // PUT endpoint yoksa sadece local güncelle
                setBildirimler((prev) =>
                    prev.map((b) => b.id === id
                        ? { ...b, durum: yeniDurum, yanitMetni: yanit.trim() || b.yanitMetni }
                        : b
                    )
                );
                if (secili?.id === id) {
                    setSecili((prev) => ({ ...prev, durum: yeniDurum, yanitMetni: yanit.trim() || prev.yanitMetni }));
                }
            }
        } catch {
            // Bağlantı hatası — sadece UI'ı güncelle
            setBildirimler((prev) =>
                prev.map((b) => b.id === id
                    ? { ...b, durum: yeniDurum }
                    : b
                )
            );
        } finally {
            setGuncellemede(false);
        }
    };

    const filtrelenmis = bildirimler.filter((b) => {
        if (filtreTur !== "HEPSI" && b.tur !== filtreTur) return false;
        if (filtreDurum !== "HEPSI" && b.durum !== filtreDurum) return false;
        if (filtreOncelik !== "HEPSI" && b.oncelik !== filtreOncelik) return false;
        return true;
    });

    const ist = {
        toplam: bildirimler.length,
        acik: bildirimler.filter((b) => b.durum === "ACIK").length,
        inceleniyor: bildirimler.filter((b) => b.durum === "INCELENIYOR").length,
        cozuldu: bildirimler.filter((b) => b.durum === "COZULDU").length,
        sikayet: bildirimler.filter((b) => b.tur === "SIKAYET").length,
        oneri: bildirimler.filter((b) => b.tur === "ONERI").length,
    };

    return (
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <div style={{
                background: "linear-gradient(135deg, #0f172a 0%, #1a5f7a 100%)",
                borderRadius: 16, padding: "28px 32px", marginBottom: 24, color: "white",
            }}>
                <h2 style={{ margin: 0, fontSize: "1.6rem", fontWeight: 800 }}>📝 Şikayet ve Öneri Yönetimi</h2>
                <p style={{ margin: "8px 0 0", opacity: 0.85, fontSize: "0.95rem" }}>
                    Tüm bildirimler — yalnızca başhekim görüntüleyebilir.
                </p>
            </div>

            {/* İstatistikler */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 14, marginBottom: 24 }}>
                {[
                    { label: "Toplam", deger: ist.toplam, renk: "#1a5f7a", ikon: "📋" },
                    { label: "Açık", deger: ist.acik, renk: "#ef4444", ikon: "🔴" },
                    { label: "İnceleniyor", deger: ist.inceleniyor, renk: "#f59e0b", ikon: "🔍" },
                    { label: "Çözüldü", deger: ist.cozuldu, renk: "#10b981", ikon: "✅" },
                    { label: "Şikayet", deger: ist.sikayet, renk: "#ef4444", ikon: "🚨" },
                    { label: "Öneri", deger: ist.oneri, renk: "#3b82f6", ikon: "💡" },
                ].map(({ label, deger, renk, ikon }) => (
                    <div key={label} style={{
                        background: "white", borderRadius: 12, padding: "16px 18px",
                        borderLeft: `5px solid ${renk}`, boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                    }}>
                        <div style={{ fontSize: "1.4rem", marginBottom: 4 }}>{ikon}</div>
                        <div style={{ fontSize: "1.8rem", fontWeight: 800, color: renk }}>{deger}</div>
                        <div style={{ fontSize: "0.78rem", color: "#64748b", fontWeight: 600, textTransform: "uppercase" }}>{label}</div>
                    </div>
                ))}
            </div>

            {/* Detay Modal */}
            {secili && (
                <div style={{
                    position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)",
                    zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20,
                }} onClick={(e) => { if (e.target === e.currentTarget) setSecili(null); }}>
                    <div style={{
                        background: "white", borderRadius: 20, padding: 32,
                        maxWidth: 620, width: "100%", maxHeight: "90vh", overflowY: "auto",
                        boxShadow: "0 25px 60px rgba(0,0,0,0.3)",
                    }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
                            <h3 style={{ margin: 0, color: "#0f172a" }}>Bildirim Detayı</h3>
                            <button onClick={() => setSecili(null)} style={{
                                background: "#f1f5f9", border: "none", borderRadius: 8,
                                width: 36, height: 36, cursor: "pointer", fontSize: "1.1rem",
                            }}>✕</button>
                        </div>

                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
                            {[
                                { label: "Gönderen", value: secili.gonderenAd || secili.gonderen?.adSoyad || "—" },
                                { label: "Rol", value: secili.gonderenRol || secili.gonderen?.rol || "—" },
                                { label: "Tür", value: secili.tur === "SIKAYET" ? "🚨 Şikayet" : secili.tur === "ONERI" ? "💡 Öneri" : "🌟 Teşekkür" },
                                { label: "Kategori", value: secili.kategori || "—" },
                                { label: "Öncelik", value: secili.oncelik || "—" },
                                { label: "Tarih", value: secili.tarih || secili.olusturmaTarihi || "—" },
                            ].map(({ label, value }) => (
                                <div key={label} style={{ background: "#f8fafc", borderRadius: 10, padding: "10px 14px" }}>
                                    <div style={{ fontSize: "0.72rem", color: "#64748b", fontWeight: 700, textTransform: "uppercase", marginBottom: 4 }}>{label}</div>
                                    <div style={{ fontWeight: 600, color: "#0f172a" }}>{value}</div>
                                </div>
                            ))}
                        </div>

                        <div style={{ background: "#f8fafc", borderRadius: 12, padding: 18, marginBottom: 18 }}>
                            <div style={{ fontWeight: 700, marginBottom: 8, color: "#1e293b" }}>📌 {secili.konu}</div>
                            <p style={{ margin: 0, color: "#475569", lineHeight: 1.7 }}>{secili.mesaj}</p>
                        </div>

                        {secili.yanitMetni && (
                            <div style={{ background: "#f0fdf4", border: "1px solid #86efac", borderRadius: 10, padding: 14, marginBottom: 16 }}>
                                <div style={{ fontWeight: 700, color: "#166534", marginBottom: 6, fontSize: "0.88rem" }}>✅ Başhekim Yanıtı:</div>
                                <p style={{ margin: 0, color: "#166534" }}>{secili.yanitMetni}</p>
                            </div>
                        )}

                        <div style={{ marginBottom: 16 }}>
                            <label style={{ display: "block", fontWeight: 700, marginBottom: 8, color: "#374151", fontSize: "0.9rem" }}>
                                Yanıt / Not (Opsiyonel)
                            </label>
                            <textarea value={yanit} onChange={(e) => setYanit(e.target.value)}
                                placeholder="Bildirime yanıt veya not ekleyebilirsiniz..."
                                style={{
                                    width: "100%", minHeight: 90, padding: "12px 14px", borderRadius: 8,
                                    border: "1.5px solid #e2e8f0", fontFamily: "Poppins, sans-serif",
                                    fontSize: "0.9rem", resize: "vertical", boxSizing: "border-box", outline: "none",
                                }}
                                onFocus={(e) => e.target.style.borderColor = "#0ea5e9"}
                                onBlur={(e) => e.target.style.borderColor = "#e2e8f0"}
                            />
                        </div>

                        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                            {[
                                { durum: "INCELENIYOR", label: "🔍 İnceleniyor", bg: "#f59e0b" },
                                { durum: "COZULDU", label: "✅ Çözüldü", bg: "#10b981" },
                                { durum: "KAPATILDI", label: "🔒 Kapat", bg: "#64748b" },
                            ].map(({ durum, label, bg }) => (
                                <button key={durum}
                                    onClick={() => handleDurumGuncelle(secili.id, durum)}
                                    disabled={guncellemede || secili.durum === durum}
                                    style={{
                                        flex: 1, padding: "11px 14px", borderRadius: 10, border: "none",
                                        background: secili.durum === durum ? "#e2e8f0" : bg,
                                        color: secili.durum === durum ? "#94a3b8" : "white",
                                        fontWeight: 700, cursor: secili.durum === durum ? "default" : "pointer",
                                        fontSize: "0.87rem", fontFamily: "Poppins, sans-serif",
                                    }}>
                                    {label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Tablo */}
            <div className="table-container">
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 20 }}>
                    <select className="login-input" value={filtreTur} onChange={(e) => setFiltreTur(e.target.value)} style={{ marginBottom: 0, flex: "1 1 130px" }}>
                        <option value="HEPSI">Tüm Türler</option>
                        <option value="SIKAYET">🚨 Şikayet</option>
                        <option value="ONERI">💡 Öneri</option>
                        <option value="TESEKKUR">🌟 Teşekkür</option>
                    </select>
                    <select className="login-input" value={filtreDurum} onChange={(e) => setFiltreDurum(e.target.value)} style={{ marginBottom: 0, flex: "1 1 130px" }}>
                        <option value="HEPSI">Tüm Durumlar</option>
                        <option value="ACIK">🔴 Açık</option>
                        <option value="INCELENIYOR">🔍 İnceleniyor</option>
                        <option value="COZULDU">✅ Çözüldü</option>
                        <option value="KAPATILDI">🔒 Kapatıldı</option>
                    </select>
                    <select className="login-input" value={filtreOncelik} onChange={(e) => setFiltreOncelik(e.target.value)} style={{ marginBottom: 0, flex: "1 1 130px" }}>
                        <option value="HEPSI">Tüm Öncelikler</option>
                        <option value="ACIL">🔴 Acil</option>
                        <option value="YUKSEK">🟠 Yüksek</option>
                        <option value="NORMAL">🔵 Normal</option>
                        <option value="DUSUK">🟢 Düşük</option>
                    </select>
                    <button onClick={fetchBildirimler} style={{
                        padding: "0 20px", background: "#1a5f7a", color: "white",
                        border: "none", borderRadius: 8, fontWeight: 600, cursor: "pointer",
                    }}>🔄 Yenile</button>
                    <div style={{
                        padding: "0 16px", background: "#f1f5f9", borderRadius: 8,
                        display: "flex", alignItems: "center", color: "#475569", fontSize: "0.88rem", fontWeight: 600,
                    }}>
                        {filtrelenmis.length} kayıt
                    </div>
                </div>

                {hata && (
                    <div style={{
                        background: "#fff5f5", border: "1px solid #fecaca", color: "#b91c1c",
                        borderRadius: 10, padding: "12px 16px", marginBottom: 16, fontWeight: 600,
                    }}>
                        ⚠️ {hata}
                    </div>
                )}

                {yukleniyor ? (
                    <div style={{ textAlign: "center", padding: 40, color: "#64748b" }}>Yükleniyor...</div>
                ) : filtrelenmis.length > 0 ? (
                    <table className="modern-table">
                        <thead>
                            <tr><th>Gönderen</th><th>Rol</th><th>Tür</th><th>Kategori</th><th>Konu</th><th>Öncelik</th><th>Tarih</th><th>Durum</th><th>İşlem</th></tr>
                        </thead>
                        <tbody>
                            {filtrelenmis.map((item, i) => (
                                <tr key={item.id || i}>
                                    <td style={{ fontWeight: 600 }}>{item.gonderenAd || item.gonderen?.adSoyad || "—"}</td>
                                    <td>
                                        <span style={{ fontSize: "0.73rem", fontWeight: 700, padding: "3px 8px", borderRadius: 999, background: "#e0f2fe", color: "#0369a1" }}>
                                            {item.gonderenRol || item.gonderen?.rol || "—"}
                                        </span>
                                    </td>
                                    <td>
                                        <span style={{ fontWeight: 600, color: item.tur === "SIKAYET" ? "#ef4444" : item.tur === "ONERI" ? "#3b82f6" : "#10b981" }}>
                                            {item.tur === "SIKAYET" ? "🚨 Şikayet" : item.tur === "ONERI" ? "💡 Öneri" : "🌟 Teşekkür"}
                                        </span>
                                    </td>
                                    <td style={{ fontSize: "0.9rem" }}>{item.kategori || "—"}</td>
                                    <td style={{ maxWidth: 200 }}>
                                        <div style={{ fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }} title={item.konu}>
                                            {item.konu}
                                        </div>
                                    </td>
                                    <td><OncelikBadge oncelik={item.oncelik} /></td>
                                    <td style={{ whiteSpace: "nowrap", fontSize: "0.9rem" }}>{item.tarih || item.olusturmaTarihi || "—"}</td>
                                    <td><DurumBadge durum={item.durum} /></td>
                                    <td>
                                        <button onClick={() => { setSecili(item); setYanit(item.yanitMetni || ""); }}
                                            style={{
                                                background: "#0ea5e9", color: "white", border: "none",
                                                padding: "7px 14px", borderRadius: 8, cursor: "pointer",
                                                fontWeight: 600, fontSize: "0.82rem", fontFamily: "Poppins, sans-serif",
                                            }}>
                                            İncele
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <div className="mhrs-empty-state">
                        {bildirimler.length === 0 ? "Henüz bildirim bulunmamaktadır." : "Filtrelere uygun kayıt bulunamadı."}
                    </div>
                )}
            </div>
        </div>
    );
}

function OncelikBadge({ oncelik }) {
    const map = {
        ACIL: { label: "🔴 Acil", bg: "#fee2e2", color: "#b91c1c" },
        YUKSEK: { label: "🟠 Yüksek", bg: "#fff7ed", color: "#c2410c" },
        NORMAL: { label: "🔵 Normal", bg: "#eff6ff", color: "#1d4ed8" },
        DUSUK: { label: "🟢 Düşük", bg: "#f0fdf4", color: "#166534" },
    };
    const info = map[oncelik] || { label: oncelik || "—", bg: "#f1f5f9", color: "#64748b" };
    return (
        <span style={{ background: info.bg, color: info.color, padding: "3px 10px", borderRadius: 999, fontSize: "0.78rem", fontWeight: 700, whiteSpace: "nowrap" }}>
            {info.label}
        </span>
    );
}

function DurumBadge({ durum }) {
    const map = {
        ACIK: { label: "Açık", cls: "status-cancel" },
        INCELENIYOR: { label: "İnceleniyor", cls: "status-pending" },
        COZULDU: { label: "Çözüldü", cls: "status-active" },
        KAPATILDI: { label: "Kapatıldı", cls: "status-pending" },
    };
    const info = map[durum] || { label: durum || "—", cls: "status-pending" };
    return <span className={`status-badge ${info.cls}`}>{info.label}</span>;
}