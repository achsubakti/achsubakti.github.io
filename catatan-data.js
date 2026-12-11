/**
 * ============================================================================
 * CATATAN PRIBADI — ACHMAD SUBAKTI
 * ============================================================================
 * File ini adalah tempat Anda menerbitkan tulisan orisinal (opini, esai,
 * cerita, refleksi, puisi, dan pemikiran) secara langsung di website pribadi.
 *
 * CARA MENAMBAHKAN TULISAN BARU:
 * 1. Tambahkan objek baru di dalam array `window.CATATAN_PRIBADI` di bawah.
 * 2. Gunakan `isoDate` berformat "YYYY-MM-DD" agar urutan otomatis menampilkan
 *    tulisan terbaru di bagian paling atas.
 * 3. Pilihan `category` yang didukung filter:
 *    "opini" | "esai" | "cerita" | "refleksi" | "puisi" | "pemikiran"
 * 4. Jika menulis puisi, atur `isPoem: true` agar bait puisi terformat rapi.
 * 5. Tidak perlu mengubah file HTML atau CSS apa pun.
 *
 * CONTOH TEMPLAT (hapus tanda komentar untuk menerbitkan):
 * {
 *   id: "judul-tulisan-singkat",
 *   title: "Judul Tulisan Anda",
 *   category: "esai",
 *   categoryLabel: "Esai",
 *   isoDate: "2026-12-15",
 *   date: "15 Desember 2026",
 *   readingTime: "5 menit baca",
 *   excerpt: "Ringkasan singkat satu sampai dua kalimat mengenai isi tulisan.",
 *   isPoem: false,
 *   body: [
 *     "Paragraf pembuka tulisan Anda...",
 *     "Paragraf kedua...",
 *     { heading: "Subjudul Bagian", paragraphs: ["Paragraf di bawah subjudul..."] },
 *     { quote: "Kutipan penting yang ingin ditonjolkan." }
 *   ]
 * }
 * ============================================================================
 */

window.CATATAN_PRIBADI = [];
