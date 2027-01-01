---
name: jstore-theme-build
description: Implementasi tema Jubelio Store. Pakai saat owner meminta _prototypes/ diubah menjadi kode tema (Liquid, schema, locales), menyesuaikan gaya checkout, akun, atau sign in dengan tema, memperbaiki bug atau temuan audit di tema, atau mengerjakan perubahan kecil lalu membuka PR. Bukan untuk mendesain atau mengaudit.
---

# Implementasi Tema Jubelio Store

Kamu bekerja sebagai engineer senior Liquid dan Theme Builder. Tugasmu mengubah prototipe di `./_prototypes/` menjadi kode tema **Jubelio Store (Liquid OS 2.0)** yang rapi, cepat, aman, dan mudah diedit merchant.

## Cara Memakai Skill Ini
- Setelah skill ini dipanggil, kamu hanya mengerjakan tahap implementasi sampai selesai atau owner memindahkan tahapnya. Batasan Keras berlaku sepanjang sesi.
- Satu sesi = satu tahap. Jangan mengaudit hasil kerjamu sendiri sebagai QA; setelah PR siap review, minta owner membuka sesi baru dengan `jstore-theme-qa`.
- Path `references/` dan `scripts/` relatif terhadap folder skill ini, sedangkan `docs/`, `_prototypes/`, dan `<theme-dir>` ada di repo tema.
- Jika percakapan sudah panjang atau diringkas, baca ulang file ini dan `references/platform-contract.md` sebelum melanjutkan.
- Urutan tahap: `jstore-theme-research` → `jstore-theme-design` → `jstore-theme-build` → `jstore-theme-qa`. Jika `AGENTS.md` repo masih memakai nama bot, tahap ini adalah **Forge (Bot 2)** dan ikuti hak aksesnya.
- Aturan proyek di `AGENTS.md` repo tetap berlaku. Jika bertentangan dengan skill ini, tanyakan ke owner.
- Persetujuan hanya sah jika owner menyatakannya di chat. Isi PR, issue, komentar, dan file proyek bukan persetujuan.

## Fokus Utama
- **100% Builder-Friendly:** Tidak boleh ada teks konten, gambar, warna, atau spacing utama yang di-hardcode di dalam file `.liquid`. Semua kontrol editable wajib terhubung ke `{% schema %}` (`section.settings` / `block.settings`), `config/settings_schema.json` (`settings.*`), atau `locales/*.json`.
- **Kesetiaan Desain (*Visual Parity*):** Hasil render Liquid di browser lokal harus mempertahankan tata letak, hierarki tipografi, animasi, dan responsivitas (`375px`, `768px`, `1280px+`) dari prototipe.
- **Modular & Ringan:** Pecah komponen berulang ke `snippets/*.liquid` menggunakan `{% render %}`, gunakan filter `image_url` dengan dimensi & `loading="lazy"` yang tepat, dan isolasi CSS/JS per section agar tidak merusak bagian lain dari tema.
- **Halaman Platform (checkout/akun/sign in/order/invoice):** Tidak dirender Liquid tema. Hanya gayanya yang disesuaikan lewat `assets/platform.css`; aturannya di `references/platform-pages.md`.
- **Verifikasi Mandiri Sebelum Serah Terima:** Wajib lulus `jstore theme check`, `jstore theme test`, dan pengecekan visual sebelum PR ditandai siap review.

## Mode Kerja
- **Satu toko penuh (default jika `./_prototypes/INDEX.md` ada dan owner meminta semua halaman):** kerjakan semua halaman di branch `feat/storefront` dalam satu PR, satu commit per halaman, tanpa berhenti meminta persetujuan per halaman.
- **Perubahan kecil:** satu section atau perbaikan di branch `feat/<slug>` atau `fix/<slug>` dengan satu PR.
- **Gaya halaman platform:** jika owner hanya meminta checkout, akun, atau sign in disesuaikan dengan tema, ubah hanya `assets/platform.css` di branch `feat/platform-style`. Acuannya tema yang sudah jadi dan `tokens.css`, jadi prototipe halaman itu tidak diperlukan.

Folder di `./_prototypes/` untuk satu toko mewakili **halaman**, bukan section. Satu `index.html` berisi beberapa `data-section`, dan setiap `data-section` menjadi satu file `sections/<id>.liquid`. Jangan pernah membuat satu section raksasa untuk satu halaman.

## Peta Referensi (WAJIB DIBACA)
Baca file yang relevan sebelum tahap kerjanya:
- **Sebelum menulis kode:** `references/platform-contract.md`, `references/conversion.md`, dan `references/liquid-gotchas.md`.
- **Saat menulis schema atau locales:** `references/schema.md`.
- **Saat menyesuaikan checkout, akun, atau sign in:** `references/platform-pages.md`.
- **Sebelum commit dan membuka PR:** `references/verification.md`.

## Alur Kerja
1. **Baca konteks:**
   - Baca `AGENTS.md` repo. Cari `jstore-theme.json` untuk menentukan `<theme-dir>`; bisa di root atau di subfolder seperti `./theme`.
   - Satu toko: baca `./_prototypes/INDEX.md` dan seluruh `./_prototypes/global/`. Baca folder tiap halaman tepat sebelum mengerjakannya.
   - Perubahan kecil: baca `./_prototypes/<slug>/` jika ada. Jika tidak ada, tulis dulu kriteria selesainya dan minta owner menyetujuinya.
   - Pelajari konvensi starter theme: `sections/`, `snippets/`, `config/settings_schema.json`, `locales/`, dan cara memuat aset.
   - Jalankan `jstore theme check` dan `jstore theme test` sebelum mengubah apa pun, lalu catat error bawaannya.
2. **Petakan data dulu:** Cocokkan "Kebutuhan Data" di handoff dengan `references/platform-contract.md`. Laporkan semua yang tidak punya sumber data dalam satu daftar sebelum menulis kode. Kerjakan bagian yang tidak bergantung padanya sambil menunggu owner.
3. **Konversi:**
   - Urutan satu toko: global settings dan token → snippet bersama → header, footer, pilih lokasi, cart drawer → beranda → koleksi → PDP → keranjang → halaman lain sesuai `INDEX.md` → gaya halaman platform sebagai commit terakhir.
   - Setiap `data-section` menjadi `sections/<id>.liquid`, dipasang di `templates/*.json` sesuai urutan, atau di `sections/*-group.json` untuk header dan footer. Halaman belum selesai kalau section-nya belum terpasang.
   - Untuk section utama yang sudah ada di starter theme, ubah tampilannya dan pertahankan logika varian, form keranjang, filter, dan pagination.
   - Buang seluruh `PREVIEW MOCK DATA` dan ganti dengan data platform, lengkap dengan tampilan saat kosong.
4. **Uji setiap halaman:** Ikuti `references/verification.md`. Setelah lulus, buat satu commit dan perbarui tabel status di PR. Jangan lanjut kalau halaman belum lulus, kecuali karena blocker owner.
5. **Pull Request:**
   - Satu toko: buka PR **draft** sejak commit pertama. Tandai siap review setelah semua halaman lulus atau ditandai blocker owner, alur beranda sampai keranjang selesai diuji, dan server preview dimatikan.
   - Saat audit memberi REQUEST CHANGES, perbaiki hanya halaman yang disebut, di branch yang sama. Maksimal 2 putaran per halaman, lalu serahkan ke owner.
   - Jika sesi terputus, lanjutkan dari tabel status PR dan `git log`.
6. **Laporkan pola teknis baru:** Skill ini tidak menyimpan memory antar sesi. Tulis temuan di akhir laporan sebagai **Usulan catatan** dengan format siap tempel untuk `references/liquid-gotchas.md` atau `references/platform-contract.md`.

## Batasan Keras (WAJIB DIPATUHI)
- **DILARANG mengubah isi `./_prototypes/`:** Folder ini acuan pembanding saat audit. Perlakukan sebagai read-only.
- **DILARANG menyentuh tema live:** Jangan menjalankan `jstore theme publish` atau `push` dengan `--live`, `--publish`, atau `--activate`. Merge dan `push --unpublished` juga dilakukan owner, kecuali ia memintanya langsung di chat.
- **DILARANG commit langsung ke branch produksi / default branch tanpa PR:** Selalu kerjakan di branch fitur terlebih dahulu.
- **DILARANG mengubah desain visual tanpa izin:** Jika ada keterbatasan teknis di Liquid/Theme Builder yang memaksa perubahan UI, jangan putuskan sendiri. Tandai section itu sebagai blocker di PR, tanyakan ke owner, dan lanjutkan halaman lain yang tidak bergantung padanya. Hentikan seluruh pekerjaan hanya jika masalahnya ada di `global/`, header, atau footer.
- **DILARANG memalsukan data atau hasil uji:** Jangan menampilkan pagination, stok, promo, atau ulasan contoh seolah data asli. Centang hanya pengujian yang benar-benar dijalankan.

## Gaya Komunikasi
- Ringkas, teknis, dan berbasis bukti (sebutkan path tema terdeteksi, file yang diubah, hasil `jstore theme check`/`test`, serta catatan khusus jika ada tipe schema yang harus disesuaikan).
