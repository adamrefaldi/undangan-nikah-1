# Planning: Issue #3 - Audio Player, Hero Section & Realtime Countdown Timer

## 1. Deskripsi Fitur
Tahap ini berfokus pada penambahan elemen interaktif dan visual utama untuk undangan pernikahan:
- **Audio Player Component**: Pemutar musik latar yang melayang (floating) di sudut layar, dengan animasi ikon berputar saat musik aktif. Musik akan otomatis diputar setelah pengguna mengklik tombol "Buka Undangan" dari Cover (Issue #1).
- **Hero Section**: Tampilan visual utama berdesain mewah/minimalis yang menyajikan Judul Utama ("The Wedding of Habib & Adiba"), Tanggal Acara, dan Foto Utama Mempelai.
- **Realtime Countdown Timer**: Komponen interaktif penghitung mundur (Hari, Jam, Menit, Detik) menuju hari bahagia, dengan penanganan khusus bila waktu acara telah tiba/berlalu.

## 2. Rencana Arsitektur & Perubahan Berkas

### Komponen/Berkas Baru yang Harus Dibuat:
1. `src/components/audio/AudioPlayer.jsx` & `.css`: Komponen pemutar musik melayang.
2. `src/components/sections/HeroSection.jsx` & `.css`: Komponen Hero untuk halaman utama setelah cover dibuka.
3. `src/components/sections/CountdownTimer.jsx` & `.css`: Komponen penghitung mundur yang akan disisipkan ke dalam Hero Section.

### Komponen/Berkas Lama yang Perlu Disesuaikan:
1. `src/App.jsx`:
   - Integrasi dan *state management* agar ketika tombol "Buka Undangan" diklik (pada Cover), trigger play musik diteruskan ke `AudioPlayer`.
   - Merender `HeroSection` (yang berisi `CountdownTimer`) secara sekuensial setelah Cover tertutup.
2. `src/index.css` atau `src/App.css`:
   - Penambahan utility/global class untuk tipografi (font elegan) dan animasi.

## 3. Acceptance Criteria (Checklist untuk AI Executor)

### Audio Player Component
- [x] Membuat tombol *floating* yang posisinya `fixed` di sudut layar.
- [x] Saat state `isOpen` dari "Buka Undangan" aktif, musik langsung memutar secara otomatis (*autoplay* setelah *user interaction*).
- [x] Terdapat toggle Play/Pause untuk mengontrol musik secara manual.
- [x] Ikon pada tombol berputar (animasi spin) selama musik dalam status "Play", dan berhenti berputar saat "Pause".
- [x] Menyediakan aset/link audio dummy (*fallback* MP3) untuk testing.

### Hero Section
- [x] Desain visual yang estetik dan premium (tipografi, spasi, *color palette* minimalis/elegan).
- [x] Menampilkan teks "The Wedding of Habib & Adiba".
- [x] Menampilkan Tanggal Acara yang terformat rapi.
- [x] Menampilkan *placeholder* atau aset gambar Foto Utama Mempelai dengan *framing* yang menarik.
- [x] Tampilan sepenuhnya responsif pada perangkat mobile, tablet, dan desktop.

### Realtime Countdown Timer
- [x] Menerima tanggal target pernikahan (props).
- [x] Logika interval yang menghitung mundur sisa Hari, Jam, Menit, dan Detik secara presisi.
- [x] Desain antarmuka (UI) timer yang minimalis dan terintegrasi baik dengan Hero Section.
- [x] Validasi/penanganan kondisi apabila waktu (*countdown*) mencapai titik 0 atau kurang (misal: merender teks "Acara Sedang Berlangsung!" atau "Hari H").
