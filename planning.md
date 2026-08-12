# Issue #9: Digital Gift (Amplop Digital) & RSVP / Guestbook Form

## 1. Ringkasan
Fokus dari issue ini adalah menyelesaikan bagian akhir dari halaman undangan digital, yang meliputi fitur Amplop Digital (Digital Gift) untuk memudahkan pemberian hadiah/dana, formulir RSVP beserta buku tamu (Guestbook) interaktif, dan bagian Footer penutup.

## 2. Struktur Komponen (Files Created & Updated)
- **`src/components/gift/DigitalGift.jsx`**: Menampilkan nomor rekening BCA & Mandiri, alamat pengiriman kado fisik, dan fitur salin rekening/alamat ke clipboard dengan toast notification.
- **`src/components/rsvp/GuestbookList.jsx`**: Menampilkan daftar ucapan dan doa dari tamu undangan dengan badge status kehadiran dan scrollable container.
- **`src/components/rsvp/RSVPSection.jsx`**: Form konfirmasi kehadiran (Nama, Kehadiran, Jumlah Tamu, Pesan/Doa) dengan integrasi langsung ke `GuestbookList` secara real-time.
- **`src/components/layout/Footer.jsx`**: Seksi penutup ucapan terima kasih dari kedua keluarga besar dan kredit "Made by Adam Refaldi".
- **`src/layouts/MainLayout.jsx`**: Diupdate untuk mengintegrasikan `DigitalGift`, `RSVPSection`, dan `Footer`.

## 3. Status Checklist (Acceptance Criteria)
- [x] `DigitalGift.jsx` berhasil dibuat dan tombol "Copy to Clipboard" berfungsi sempurna memicu visual toast sukses.
- [x] `RSVPSection.jsx` menampilkan semua input lengkap dengan validasi sederhana.
- [x] Saat form RSVP di-submit, datanya berhasil ditambahkan ke local state dan langsung muncul di `GuestbookList.jsx` secara real-time.
- [x] `GuestbookList.jsx` dapat melakukan scrolling dengan mulus.
- [x] `Footer.jsx` tampil rapi dan estetik di bagian paling bawah halaman undangan dengan kredit "Made by Adam Refaldi".
- [x] Integrasi pada `MainLayout.jsx` berjalan baik tanpa merusak layout atau gaya responsif.
