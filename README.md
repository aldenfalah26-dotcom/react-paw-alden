# Portofolio Mahasiswa & Dashboard Tugas Kuliah (React + TypeScript)

Aplikasi web interaktif berbasis **Component-Based UI Development** menggunakan **React**, **TypeScript**, dan **Vite** untuk memenuhi Tugas Pertemuan 7 mata kuliah **Pengembangan Aplikasi Web (Kelas A)**.

## Identitas Mahasiswa
- **Nama:** Alden Shalih Falah
- **NIM:** 1247050050
- **Program Studi:** S1 Teknik Informatika
- **Institusi:** UIN Sunan Gunung Djati Bandung
- **Aplikasi Online:** [https://aldendev.site/pertemuan-7/](https://aldendev.site/pertemuan-7/)
- **Website Utama:** [https://aldendev.site/](https://aldendev.site/)

## Fitur Utama
1. **Profil Mahasiswa:** Menampilkan identitas nama, NIM, program studi, minat, dan foto profil.
2. **Portofolio Proyek Interaktif:** Pencarian proyek/teknologi secara *real-time*, filter kategori proyek, serta tombol tampil/sembunyikan detail proyek.
3. **Dashboard Tugas Kuliah Interaktif:** Menambah tugas baru, mengubah status tugas (`Belum Selesai` / `Selesai`), menghapus tugas, mencari tugas, memfilter berdasarkan status, serta penyimpanan otomatis di `localStorage` browser.
4. **Navigasi Responsif & Penjelasan Teknis:** Navigasi satu halaman (*single-page scroll*) dengan menu adaptif pada layar mobile serta dokumentasi arsitektur komponen React.

## Teknologi yang Digunakan
- **React 19** (Function Components & Hooks: `useState`, `useEffect`)
- **TypeScript** (`interface`, `type` union, type-safe props)
- **Vite** (Build tool & dev server dengan konfigurasi `base: './'`)
- **CSS3** (Custom properties, Flexbox, Grid, dan Media Queries)

## Struktur Komponen (`src/components/`)
- `Navbar.tsx` — Navigasi atas dengan menu mobile responsif
- `Hero.tsx` — Sapaan utama, NIM, jurusan, dan foto profil
- `SectionTitle.tsx` — Judul section *reusable*
- `Button.tsx` — Tombol *reusable* dengan variasi gaya dan ukuran
- `SearchBar.tsx` — Kotak pencarian dan filter *reusable*
- `ProjectCard.tsx` — Kartu proyek *reusable* dengan toggle detail
- `TaskForm.tsx` — Formulir input tugas baru
- `TaskItem.tsx` — Baris item tugas *reusable* dengan aksi status dan hapus
- `TaskList.tsx` — Daftar tugas dengan `map()` dan `key` unik serta *empty state*
- `TechnicalNotes.tsx` — Dokumentasi komponen dan konsep React
- `Footer.tsx` — Identitas mahasiswa di bagian bawah halaman

## Cara Menjalankan di Lokal
```powershell
npm install
npm run dev