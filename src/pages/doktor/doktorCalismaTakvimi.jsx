import { HASTANELER, SAAT_SECENEKLERI } from '../../constants/hastaneler';
import {
  MIN_MUAYENE_UCRETI,
  MAX_MUAYENE_UCRETI,
  MIN_HAFTALIK_CALISMA_SAATI,
  MAX_HAFTALIK_CALISMA_SAATI,
  VARSAYILAN_HAFTALIK_HEDEF
} from '../../constants/appConfig';

export default function DoktorCalismaTakvimi({
  girisYapanKullanici,
  formatTL,
  muayeneUcretiInput,
  setMuayeneUcretiInput,
  handleMuayeneUcretiGuncelle,
  ucretGuncelleniyor,
  aktifDoktorDemoKaydi,
  doktorHaftalikPlanlari,
  setDoktorHaftalikPlanlari,
  doktorHaftalikHedefGuncelle,
  aktifDoktorHaftalikOzeti,
  doktorTakvimFormu,
  setDoktorTakvimFormu,
  doktorSaatSeciminiDegistir,
  doktorTakvimeSlotEkle,
  randevuSlotlari,
  slotSirala,
  formatTarih,
  doktorSlotSil
}) {
  return (
    <div className="table-container">
      <div className="table-header" style={{ marginBottom: '20px' }}>
        <h3>🗓️ Çalışma Takvimi Yönetimi</h3>
        <p style={{ color: '#64748b', marginTop: '8px' }}>
          Hastane, gün ve saat seçerek kendi uygunluk planınızı oluşturun.
        </p>
      </div>

      <div
        style={{
          marginBottom: '16px',
          padding: '16px',
          background: '#f8fafc',
          border: '1px solid #e2e8f0',
          borderRadius: '12px',
          color: '#0f172a'
        }}
      >
        <div style={{ fontWeight: 700, marginBottom: '10px' }}>
          Muayene Ücreti: {formatTL(girisYapanKullanici.muayeneUcreti)}
        </div>

        <div style={{ marginBottom: '8px', color: '#64748b', fontSize: '0.95rem' }}>
          Ücret aralığı: {MIN_MUAYENE_UCRETI} TL - {MAX_MUAYENE_UCRETI} TL
        </div>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
          <input
            type="number"
            min={MIN_MUAYENE_UCRETI}
            max={MAX_MUAYENE_UCRETI}
            step="50"
            value={muayeneUcretiInput}
            onChange={(e) => setMuayeneUcretiInput(e.target.value)}
            placeholder="Muayene ücreti giriniz"
            className="login-input"
            style={{ maxWidth: '220px' }}
          />

          <button
            className="login-submit-btn"
            onClick={handleMuayeneUcretiGuncelle}
            disabled={ucretGuncelleniyor}
            style={{ width: 'auto', padding: '10px 18px' }}
          >
            {ucretGuncelleniyor ? "Kaydediliyor..." : "Ücreti Kaydet"}
          </button>
        </div>
      </div>

      {aktifDoktorDemoKaydi ? (
        <>
          <div className="schedule-summary-card">
            <h4>{aktifDoktorDemoKaydi.ad}</h4>
            <p>{aktifDoktorDemoKaydi.unvan} • {aktifDoktorDemoKaydi.poliklinik}</p>
          </div>

          <div
            style={{
              marginBottom: '20px',
              padding: '16px',
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '12px'
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '14px',
                alignItems: 'end'
              }}
            >
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 700 }}>
                  Haftalık Hedef Saat
                </label>
                <input
                  type="number"
                  min={MIN_HAFTALIK_CALISMA_SAATI}
                  max={MAX_HAFTALIK_CALISMA_SAATI}
                  className="login-input"
                  value={doktorHaftalikPlanlari[aktifDoktorDemoKaydi.id]?.hedefSaat || VARSAYILAN_HAFTALIK_HEDEF}
                  onChange={(e) =>
                    setDoktorHaftalikPlanlari(prev => ({
                      ...prev,
                      [aktifDoktorDemoKaydi.id]: {
                        ...(prev[aktifDoktorDemoKaydi.id] || {}),
                        hedefSaat: e.target.value
                      }
                    }))
                  }
                />
                <div style={{ color: '#64748b', fontSize: '0.9rem', marginTop: '6px' }}>
                  Sınır: {MIN_HAFTALIK_CALISMA_SAATI}-{MAX_HAFTALIK_CALISMA_SAATI} saat
                </div>
                <button
                  className="login-submit-btn"
                  style={{ marginTop: '10px', width: 'auto', padding: '10px 16px' }}
                  onClick={() =>
                    doktorHaftalikHedefGuncelle(
                      aktifDoktorDemoKaydi.id,
                      doktorHaftalikPlanlari[aktifDoktorDemoKaydi.id]?.hedefSaat || VARSAYILAN_HAFTALIK_HEDEF
                    )
                  }
                >
                  Haftalık Hedefi Kaydet
                </button>
              </div>

              <div className="mhrs-secondary-panel">
                <h3>Hafta Aralığı</h3>
                <p>
                  {aktifDoktorHaftalikOzeti?.haftaBaslangic
                    ? `${formatTarih(aktifDoktorHaftalikOzeti.haftaBaslangic)} - ${formatTarih(aktifDoktorHaftalikOzeti.haftaBitis)}`
                    : "-"}
                </p>
              </div>

              <div className="mhrs-secondary-panel">
                <h3>Doldurulan Saat</h3>
                <p>{aktifDoktorHaftalikOzeti?.mevcutSaat || 0} saat</p>
              </div>

              <div className="mhrs-secondary-panel">
                <h3>Kalan Saat</h3>
                <p>{aktifDoktorHaftalikOzeti?.kalanSaat || 0} saat</p>
              </div>

              <div className="mhrs-secondary-panel">
                <h3>Seçili Ek Saat</h3>
                <p>{aktifDoktorHaftalikOzeti?.seciliEkSaat || 0} saat</p>
              </div>
            </div>

            <div style={{ marginTop: '14px' }}>
              <div style={{ fontWeight: 700, marginBottom: '8px' }}>
                Haftalık Doluluk Durumu
              </div>
              <div
                style={{
                  width: '100%',
                  height: '14px',
                  background: '#e2e8f0',
                  borderRadius: '999px',
                  overflow: 'hidden'
                }}
              >
                <div
                  style={{
                    width: `${Math.min(((aktifDoktorHaftalikOzeti?.mevcutSaat || 0) / (aktifDoktorHaftalikOzeti?.hedefSaat || VARSAYILAN_HAFTALIK_HEDEF)) * 100, 100)}%`,
                    height: '100%',
                    background:
                      (aktifDoktorHaftalikOzeti?.fazlaMi) ? '#f59e0b' :
                      (aktifDoktorHaftalikOzeti?.yeterliMi) ? '#22c55e' :
                      '#3b82f6'
                  }}
                />
              </div>

              <div style={{ marginTop: '8px', fontWeight: 600, color: '#334155' }}>
                {aktifDoktorHaftalikOzeti?.fazlaMi
                  ? `Haftalık üst sınır aşıldı.`
                  : aktifDoktorHaftalikOzeti?.yeterliMi
                  ? `Haftalık hedef tamamlandı.`
                  : `Haftalık hedef için ${(aktifDoktorHaftalikOzeti?.kalanSaat || 0)} saat daha gerekli.`}
              </div>

              {(aktifDoktorHaftalikOzeti?.eklenecekSonrasiSaat || 0) > MAX_HAFTALIK_CALISMA_SAATI && (
                <div style={{ marginTop: '8px', color: '#dc2626', fontWeight: 700 }}>
                  Seçili saatlerle birlikte haftalık üst sınır aşılacak.
                </div>
              )}
            </div>
          </div>

          <div className="schedule-builder-card">
            <div className="schedule-form-grid">
              <div>
                <label className="schedule-label">Hastane Seçiniz</label>
                <div className="schedule-date-card">
                  <div className="schedule-date-input-wrap">
                    <span className="schedule-date-icon">🏥</span>
                    <select
                      className="schedule-date-input"
                      value={doktorTakvimFormu.hastaneId}
                      onChange={(e) => setDoktorTakvimFormu(prev => ({ ...prev, hastaneId: e.target.value, seciliSaatler: [] }))}
                    >
                      <option value="">Hastane seçiniz</option>
                      {HASTANELER.map(h => <option key={h.id} value={h.id}>{h.ad}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="schedule-label">Gün Seçiniz</label>
                <div className="schedule-date-card">
                  <div className="schedule-date-input-wrap">
                    <span className="schedule-date-icon">📅</span>
                    <input
                      type="date"
                      className="schedule-date-input"
                      value={doktorTakvimFormu.tarih}
                      onChange={(e) => setDoktorTakvimFormu(prev => ({ ...prev, tarih: e.target.value, seciliSaatler: [] }))}
                    />
                  </div>
                  <div className="schedule-date-preview">
                    {doktorTakvimFormu.tarih ? `Seçilen gün: ${formatTarih(doktorTakvimFormu.tarih)}` : "Henüz bir gün seçilmedi"}
                  </div>
                </div>
              </div>
            </div>

            <div style={{ marginTop: '16px' }}>
              <label className="schedule-label">Saat Seçiniz</label>
              <div className="schedule-time-grid">
                {SAAT_SECENEKLERI.map(saat => (
                  <button
                    type="button"
                    key={saat}
                    className={`schedule-time-chip ${doktorTakvimFormu.seciliSaatler.includes(saat) ? 'active' : ''}`}
                    onClick={() => doktorSaatSeciminiDegistir(saat)}
                  >
                    {saat}
                  </button>
                ))}
              </div>
              <div className="schedule-selected-info">
                {doktorTakvimFormu.seciliSaatler.length > 0
                  ? `Seçilen saatler: ${doktorTakvimFormu.seciliSaatler.join(", ")}`
                  : "Henüz saat seçilmedi"}
              </div>
            </div>

            <button className="login-submit-btn" style={{ marginTop: '16px' }} onClick={doktorTakvimeSlotEkle}>
              Seçili Slotları Ekle
            </button>
          </div>

          <div style={{ marginBottom: '12px', fontWeight: 600, color: '#475569' }}>
            Bu haftaki toplam çalışma saatiniz: {aktifDoktorHaftalikOzeti?.mevcutSaat || 0} / {aktifDoktorHaftalikOzeti?.hedefSaat || VARSAYILAN_HAFTALIK_HEDEF}
          </div>

          <table className="modern-table">
            <thead>
              <tr>
                <th>Hastane</th>
                <th>Tarih</th>
                <th>Saat</th>
                <th>Durum</th>
                <th>İşlem</th>
              </tr>
            </thead>
            <tbody>
              {randevuSlotlari
                .filter(slot => Number(slot.doktorId) === Number(aktifDoktorDemoKaydi.id))
                .sort(slotSirala)
                .map(slot => {
                  const hastane = HASTANELER.find(h => Number(h.id) === Number(slot.hastaneId));
                  return (
                    <tr key={slot.id}>
                      <td>{hastane?.ad || "Hastane Yok"}</td>
                      <td>{formatTarih(slot.tarih)}</td>
                      <td>{slot.saat}</td>
                      <td>
                        <span className={`status-badge ${slot.durum === "MUSAIT" ? "status-active" : "status-pending"}`}>
                          {slot.durum}
                        </span>
                      </td>
                      <td>
                        <button
                          onClick={() => doktorSlotSil(slot.id)}
                          style={{ background: '#ef4444', color: 'white', border: 'none', padding: '8px 12px', borderRadius: '8px', cursor: 'pointer' }}
                        >
                          Sil
                        </button>
                      </td>
                    </tr>
                  );
                })}

              {randevuSlotlari.filter(slot => Number(slot.doktorId) === Number(aktifDoktorDemoKaydi.id)).length === 0 && (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', padding: '20px', color: '#64748b' }}>
                    Henüz tanımlanmış çalışma slotunuz bulunmuyor.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </>
      ) : (
        <div className="mhrs-empty-state">
          Doktor kaydınız demo hekim listesiyle eşleşmediği için takvim ekranı açılamadı.
        </div>
      )}
    </div>
  );
}