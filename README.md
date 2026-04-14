<img width="1856" height="884" alt="RandevuAl" src="https://github.com/user-attachments/assets/7a1ce51f-9aa5-4cba-a3b9-b68c55494dbd" />
<img width="1847" height="887" alt="Randevularım" src="https://github.com/user-attachments/assets/f7891191-f62f-400d-a308-22565d5eb610" />
<img width="1846" height="889" alt="Tahliller" src="https://github.com/user-attachments/assets/4307f8c5-2b3a-42b2-9685-b83e021eeb1e" />
<img width="1848" height="882" alt="Reçete" src="https://github.com/user-attachments/assets/22b38328-8785-4d0b-ad3c-06b20cc15dfa" />
<img width="1851" height="890" alt="Otopark" src="https://github.com/user-attachments/assets/4fcf78e4-85c9-458e-afec-91e6c5f2ddeb" />
<img width="1848" height="889" alt="Şikayet" src="https://github.com/user-attachments/assets/4647cc99-e318-4e96-8460-b0b2e375ce89" />
<img width="1842" height="879" alt="KisiselBilgi" src="https://github.com/user-attachments/assets/4f54a353-2fe3-46a3-ac53-22e4a8b82590" />
<img width="1836" height="885" alt="DR muayene süreç" src="https://github.com/user-attachments/assets/036a887f-e5f3-4fc2-9a50-c64a145eec2b" />
<img width="1842" height="889" alt="ReceteTablosu" src="https://github.com/user-attachments/assets/958c56a1-9517-44dc-b6f2-8604edc0057a" />
<img width="1847" height="884" alt="CalısmaTakvimi" src="https://github.com/user-attachments/assets/3e152a2f-5ff3-44f1-b8b3-8277017b58c5" />
<img width="1848" height="887" alt="Bashekim syf" src="https://github.com/user-attachments/assets/d9614c19-8e54-468c-8880-c867c4b7199b" />
<img width="1842" height="885" alt="SikayetBashekim" src="https://github.com/user-attachments/assets/30105769-ecaf-4743-b855-5f4397169f54" />
<img width="1841" height="885" alt="Bashekim nöbet syf" src="https://github.com/user-attachments/assets/3bce2f59-3b33-4726-9c63-7d138742c145" />
<img width="1847" height="888" alt="Bashekim perf syf" src="https://github.com/user-attachments/assets/86698934-0ee1-454a-b3cd-bb1c27f98c89" />
<img width="1531" height="878" alt="admin syf" src="https://github.com/user-attachments/assets/5804d6ef-b6cb-4c19-ac9c-fcff2185a969" />
<img width="1531" height="886" alt="doktorkayıt" src="https://github.com/user-attachments/assets/5d2ff52c-ffbc-4d11-be04-d000b6b8f790" />

---------------------------------------------------------------------------------------------------------------------------------------------------------------
# 🏥 HBYS — Hastane Bilgi Yönetim Sistemi
### Hospital Information Management System
---
## 🇹🇷 Türkçe

### 📋 Proje Hakkında

HBYS, modern bir hastane yönetim süreçlerini tek bir platform üzerinde toplayan kapsamlı bir web uygulamasıdır. Hasta, doktor, personel, laboratuvar çalışanı, başhekim ve sistem yöneticisi gibi farklı rol gruplarına özel arayüzler sunarak her kullanıcının yalnızca kendi alanına ait işlemleri gerçekleştirmesini sağlar.

---

### 🚀 Özellikler

#### 👤 Hasta Paneli
- TC Kimlik doğrulamalı güvenli kayıt ve giriş sistemi
- Poliklinik veya konuma göre akıllı randevu arama
- Coğrafi konum tespiti ile en yakın hastane önerisi
- Randevu alma, görüntüleme ve iptal etme
- Tahlil sonuçlarını detaylı görüntüleme (referans aralığı, anormallik uyarısı)
- Reçete görüntüleme ve yazdırma
- Şikayet / öneri bildirimi gönderme
- Otopark doluluk durumu görüntüleme

#### 👨‍⚕️ Doktor Paneli
- Muayene süreç yönetimi (hasta geldi → muayene → tahlil → sonuç → reçete → tamamlandı)
- Kapsamlı tahlil kataloğu ile kategori bazlı tahlil isteme
- Poliklinik bazlı ilaç veritabanından reçete yazma
- Hasta geçmişini görüntüleme (önceki muayeneler, tahliller, reçeteler)
- Çalışma takvimi ve slot yönetimi
- Haftalık çalışma saati hedefi ve doluluk takibi
- Muayene ücreti belirleme

#### 🏥 Başhekim Paneli
- Sistem geneli istatistik özeti (günlük randevu, aktif doktor, açık şikayet)
- Tüm doktorların haftalık çalışma saati takibi
- Nöbet listesi oluşturma ve otomatik nöbet önerisi
- Performans analizi (günlük / haftalık / aylık / tarih aralığı)
- Poliklinik yoğunluk özeti
- Hasta şikayet ve önerileri yönetimi

#### 🔬 Laboratuvar Paneli
- Bekleyen tahlil isteklerini listeleme
- Sonuç değeri, birim ve referans aralığı girişi
- Referans dışı değerlerde otomatik uyarı

#### 👥 Personel Paneli
- Görev bazlı özel panel (Hemşire, Sekreter, Hasta Bakıcı)
- Kişisel bilgiler, vardiya ve günlük görev listesi

#### 🔐 Admin Paneli
- Sistem istatistikleri (doktor, hasta, personel, randevu, tahlil)
- Doktor listesi yönetimi ve pasife alma
- Yeni doktor ekleme (otomatik şifre belirleme e-postası)
- Personel listesi görüntüleme

---

### 🛠️ Teknoloji Yığını

| Katman | Teknoloji |
|---|---|
| Arayüz | React 19, Vite 7 |
| Stil | Özel CSS (App.css), CSS Modülleri |
| Tarih İşlemleri | date-fns 4 |
| Takvim Bileşeni | react-datepicker 9 |
| Konum Servisi | Nominatim (OpenStreetMap) |
| API İletişimi | Fetch API |
| Durum Yönetimi | React Hooks (useState, useEffect, useMemo, useCallback) |
| Yerel Depolama | localStorage |


---

## 🇬🇧 English

### 📋 About the Project

HBYS (Hospital Information Management System) is a comprehensive web application that consolidates modern hospital management workflows into a single platform. It provides dedicated interfaces for different user roles — patient, doctor, staff, lab technician, chief physician, and system administrator — ensuring each user operates only within their designated scope.

---

### 🚀 Features

#### 👤 Patient Panel
- Secure registration and login with Turkish National ID (TC) validation
- Smart appointment search by clinic or geographic location
- Nearest hospital suggestion using geolocation
- Appointment booking, viewing, and cancellation
- Detailed lab result viewing (reference ranges, abnormality warnings)
- Prescription viewing and printing
- Complaint / suggestion submission
- Real-time parking lot occupancy display

#### 👨‍⚕️ Doctor Panel
- Full examination process management (patient arrived → examination → lab request → results → prescription → completed)
- Category-based lab test ordering from a comprehensive test catalogue
- Prescription writing from a clinic-specific drug database
- Patient history viewing (previous examinations, tests, prescriptions)
- Work schedule and appointment slot management
- Weekly working hour target tracking
- Consultation fee management

#### 🏥 Chief Physician Panel
- System-wide statistics dashboard (daily appointments, active doctors, open complaints)
- Weekly working hour tracking for all doctors
- On-call schedule creation and automatic on-call assignment suggestions
- Performance analysis (daily / weekly / monthly / custom date range)
- Clinic workload summary
- Patient complaint and suggestion management

#### 🔬 Laboratory Panel
- Listing pending lab requests
- Entering result value, unit, and reference range
- Automatic warning for out-of-range values

#### 👥 Staff Panel
- Role-specific panels (Nurse, Secretary, Patient Care Attendant)
- Personal information, shift details, and daily task list

#### 🔐 Admin Panel
- System statistics (doctors, patients, staff, appointments, lab tests)
- Doctor list management and deactivation
- New doctor registration with automatic password-setup email
- Staff list viewing

---

### 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| UI | React 19, Vite 7 |
| Styling | Custom CSS (App.css), CSS Modules |
| Date Handling | date-fns 4 |
| Calendar Component | react-datepicker 9 |
| Location Service | Nominatim (OpenStreetMap) |
| API Communication | Fetch API |
| State Management | React Hooks (useState, useEffect, useMemo, useCallback) |
| Local Persistence | localStorage |
