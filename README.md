# Personal Website — Achmad Subakti

Website personal profesional dengan pendekatan desain **editorial, intelektual, minimalis, dan bergaya publikasi terstruktur**. Dibangun menggunakan HTML5 semantik, CSS modular dengan *design tokens*, dan JavaScript murni tanpa dependensi eksternal (*zero-build*), siap dipublikasikan di GitHub Pages, Netlify, Vercel, maupun Cloudflare Pages.

## Konsep Desain & Palet Warna

- **Putih Gading (Ivory)**: `#FAF8F3` (latar utama) dan `#F3EFE6` (latar sekunder).
- **Hitam Tinta (Ink)**: `#141413` dan `#43413D` untuk teks utama dan garis editorial.
- **Biru Tua (Deep Oxford Navy)**: `#13294B` sebagai aksen utama pada label rubrik, tombol, dan penanda aktif.
- **Tipografi**: Perpaduan **Sora** (ExtraBold 800 untuk judul utama, Bold 700 untuk heading, SemiBold 600 untuk subheading) dan **Hanken Grotesk** (Regular 400 untuk paragraf & isi artikel, Medium 500 untuk navigasi, SemiBold 600 untuk tombol & elemen penekanan).

## Struktur Proyek

```text
├── index.html              # 01. Beranda
├── tentang.html            # 02. Tentang Saya
├── tulisan.html            # 03. Catatan Pribadi (tulisan orisinal di website)
├── baca.html               # Halaman baca khusus Catatan Pribadi
├── arsip-publikasi.html    # 04. Arsip Publikasi (artikel terbit di media eksternal)
├── portofolio.html         # 05. Portofolio
├── pengalaman.html         # 06. Pengalaman (Profesional, Organisasi, & Kegiatan)
├── cv.html                 # 07. Curriculum Vitae (siap cetak / simpan PDF A4)
├── kontak.html             # 08. Kontak
├── tulisan-backup.html     # Arsip cadangan sebelum pemisahan halaman
├── README.md
└── assets/
    ├── css/
    │   ├── tokens.css          # Variabel warna, tipografi, ukuran huruf, dan spasi
    │   ├── base.css            # Reset, hierarki heading Sora, keterbacaan Hanken Grotesk
    │   ├── components.css      # Masthead, header sticky, drawer mobile, kartu, tombol, footer
    │   └── pages.css           # Tata letak halaman, pembaca artikel, empty state, & @media print CV
    └── js/
        ├── content-data.js     # Pusat data portofolio, pengalaman, CV, & kontak
        ├── publications-data.js# Daftar artikel terverifikasi pada media eksternal
        ├── catatan-data.js     # Daftar tulisan orisinal untuk halaman Catatan Pribadi
        ├── tulisan.js          # Renderer Arsip Publikasi, Catatan Pribadi, & baca.html
        └── main.js             # Menu mobile, filter, CV print, form kontak, & scroll reveal
```

## Cara Menambahkan Konten Baru

1. **Menambah Catatan Pribadi**: Tambahkan objek tulisan baru ke array `window.CATATAN_PRIBADI` di `assets/js/catatan-data.js` sesuai templat yang tersedia. Halaman `tulisan.html` dan `baca.html` akan menampilkannya otomatis.
2. **Menambah Arsip Publikasi**: Tambahkan artikel atau media terverifikasi di `assets/js/publications-data.js`.
3. **Menambah Portofolio**: Tambahkan proyek ke array `portfolio` di `assets/js/content-data.js` (beserta gambar dan tautan karya).
4. **Menambahkan Foto Potret**: Simpan foto potret di `assets/img/` lalu isi `profile.portraitImage` di `assets/js/content-data.js`.
