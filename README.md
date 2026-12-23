# Mizan Finansial

Kurikulum terbuka, lab analisis fundamental saham, simulator perencanaan keuangan, dan kamus istilah finansial berbasis web statis.

## Fitur Utama
- **Kurikulum Interaktif**: 6 modul bertahap (arus kas & dana darurat, makroekonomi, instrumen konvensional vs syariah/DES, laporan keuangan, valuasi & *Margin of Safety*, serta *smart money* & diversifikasi), lengkap dengan kuis studi kasus dan pelacak progres di `localStorage` (`mizan_progress_v2`).
- **Lab Fundamental & Cek Syariah**: Perhitungan PER, PBV, rasio utang terhadap aset (DAR), estimasi nilai wajar Benjamin Graham, *preset* simulasi (`BBCA` dan `Ritel Konsumer`), mode `umum` / `syariah`, serta salin ringkasan analisis.
- **Simulator Dana Darurat & Aset**: Perhitungan target dana darurat (6x lajang, 12x berkeluarga) dan proyeksi DCA bulanan (nilai nominal serta daya beli riil setelah inflasi).
- **Kamus Cerdas Finansial**: Pencarian istilah berdasarkan nama, kategori, dan definisi.

## Struktur Proyek
- `index.html` — kerangka halaman dan navigasi 4 tab.
- `style.css` — tata letak responsif, tema warna, komponen kartu, metrik, dan kuis.
- `data.js` — data `modules` dan `dictionary`.
- `app.js` — navigasi tab, *render* kurikulum, kuis, progres, dan Lab Saham.
- `tools.js` — form & logika Simulator serta pencarian Kamus.

## Menjalankan & Deploy
1. Unggah seluruh berkas (`index.html`, `style.css`, `data.js`, `app.js`, `tools.js`) ke repositori GitHub.
2. Aktifkan **GitHub Pages** dari *branch* utama (`main`) dan folder root (`/`).
3. Buka URL situs untuk mulai menggunakan aplikasi tanpa proses *build*.

## Catatan Edukasi
Seluruh perhitungan, *preset*, dan *screening* pada proyek ini ditujukan untuk pembelajaran dan simulasi—bukan rekomendasi transaksi keuangan maupun data harga *real-time*.
