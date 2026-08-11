# Issue #4: Bride & Groom Profile, Quote Section & Event Schedule

## 1. Ringkasan
Fokus dari issue ini adalah menambahkan bagian inti dari halaman undangan digital, yaitu kutipan ayat suci/doa, profil kedua mempelai, serta detail jadwal dan lokasi acara.

## 2. Struktur Komponen (Files Created & Updated)
- **`src/components/quote/QuoteSection.jsx`**: Menampilkan kutipan Q.S. Ar-Rum: 21 dengan estetika tipografi elegan.
- **`src/components/profile/ProfileSection.jsx`**: Menampilkan profil mempelai Pria dan Wanita beserta foto, nama lengkap, orang tua, urutan anak, dan link Instagram.
- **`src/components/event/EventSection.jsx`**: Detail Akad Nikah dan Resepsi dengan tombol Google Maps & Simpan ke Kalender.
- **`src/layouts/MainLayout.jsx`**: Mengintegrasikan semua section di atas.

## 3. Status Checklist (Acceptance Criteria)
- [x] `QuoteSection.jsx` berhasil dibuat dan menampilkan kutipan.
- [x] `ProfileSection.jsx` merender informasi profil mempelai pria & wanita beserta foto & tautan media sosial.
- [x] `EventSection.jsx` merender informasi lokasi & jadwal lengkap dengan tombol Google Maps & Calendar.
- [x] Integrasi di `MainLayout.jsx` berjalan tanpa error.
