# Issue #5: Interactive Photo Gallery, Lightbox & Love Story Timeline

## 1. Ringkasan
Fokus dari issue ini adalah menambahkan elemen visual interaktif pada halaman undangan, yaitu galeri foto pre-wedding/kebersamaan, fitur lightbox untuk melihat foto dalam ukuran besar, serta linimasa perjalanan cinta (love story timeline) yang dilengkapi dengan animasi halus saat di-scroll.

## 2. Pustaka (Library) yang Perlu Diinstal
- `framer-motion` (Berhasil diinstal & diintegrasikan).

## 3. Struktur Komponen (Files Created & Updated)
- **`src/components/story/LoveStorySection.jsx`**: Linimasa vertikal perjalanan asmara dengan ikon node & animasi scroll `framer-motion`.
- **`src/components/gallery/LightboxModal.jsx`**: Modal overlay layar penuh untuk pembesaran gambar dengan tombol nav & shortcut keyboard.
- **`src/components/gallery/GallerySection.jsx`**: Grid galeri foto interaktif dengan efek hover & pemicu Lightbox.
- **`src/layouts/MainLayout.jsx`**: Diupdate untuk mengintegrasikan `LoveStorySection` dan `GallerySection`.

## 4. Status Checklist (Acceptance Criteria)
- [x] Mengeksekusi instalasi library yang dibutuhkan (`framer-motion`).
- [x] `LightboxModal.jsx` berhasil dibuat dengan fungsi membuka, menutup, dan me-render gambar secara proporsional.
- [x] `GallerySection.jsx` berhasil dibuat dan menampilkan grid gambar dengan desain memukau serta memicu Lightbox ketika foto diklik.
- [x] `LoveStorySection.jsx` berhasil dibuat dan menampilkan layout vertical timeline yang responsif.
- [x] Implementasi animasi `framer-motion` (scroll reveal/fade-in) berfungsi dengan baik di `LoveStorySection` dan `GallerySection`.
- [x] `GallerySection` dan `LoveStorySection` sudah disisipkan secara benar di `MainLayout.jsx`.
- [x] Aplikasi dapat berjalan bebas dari error kompilasi dan interaksi Lightbox berjalan lancar.
