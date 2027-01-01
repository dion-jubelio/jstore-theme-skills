# Verifikasi & Pull Request

Gunakan panduan ini setiap kali selesai mengimplementasikan atau merevisi kode di direktori tema, **sebelum** melaporkan pekerjaan selesai atau menandai PR siap review. Dalam mode satu toko, jalankan bagian 1 dan 2 untuk setiap halaman sebelum commit.

## 1. Validasi Deterministik (Wajib 100% Hijau)
Jalankan perintah CLI dengan mengarah ke direktori tema (`<theme-dir>` adalah folder berisi `jstore-theme.json`):
1. `jstore theme check --path <theme-dir>`
2. `jstore theme test --path <theme-dir>`

Jika ada error sintaks Liquid, JSON schema invalid, key locale hilang, atau struktur manifest bermasalah, **perbaiki semuanya lebih dulu** lalu jalankan ulang kedua perintah hingga bersih. `theme check` tetap memberi exit code `0` saat ada warning, sedangkan `theme test` gagal, jadi baca outputnya. Bandingkan dengan hasil awal starter theme: error bawaan yang bukan akibat perubahanmu dicatat di PR, jangan disembunyikan.

Setelah itu, jalankan `node <folder-skill>/scripts/scan.mjs <theme-dir>` untuk mencari cacat yang lolos dari CLI, seperti teks hardcode, XSS, setting boolean bertipe `text`, library CDN, dan `presets` yang hilang. Hasilnya kandidat, jadi periksa barisnya dulu.

## 2. Verifikasi Visual di Local Storefront
Ada dua mode, dan keduanya dibutuhkan untuk toko penuh:

| Mode | Perintah | Untuk |
| :--- | :--- | :--- |
| Data contoh | `jstore theme dev --path <theme-dir> --local` → `http://127.0.0.1:4321` | Layout, schema, varian, dan keranjang dasar. Tanpa login |
| Toko asli | `jstore theme dev --path <theme-dir> --no-open` → `http://127.0.0.1:9292` | Promo, voucher, free gift, stok per lokasi, dan checkout |

- Mode data contoh **tidak bisa** menguji promo: daftarnya kosong dan voucher ditolak.
- Mode toko asli butuh login dan mengunggah development theme privat ke toko. Minta izin owner sekali per proyek, dan jangan pernah login atau memilih toko sendiri. Jika tidak diizinkan, tulis `BELUM DIUJI` di PR untuk bagian itu.

1. Jalankan server mode data contoh.
2. Buka alamatnya di browser yang tersedia (browser bawaan aplikasi, Playwright, atau Chrome).
3. Periksa hal berikut pada viewport **Mobile (`375px`)**, **Tablet (`768px`)**, dan **Desktop (`1280px`)**:
   - Bandingkan tata letak, tipografi, warna, dan spacing terhadap `index.html` halaman itu di `_prototypes/`.
   - Pastikan tidak ada horizontal scroll, gambar pecah, teks terpotong, atau error di Console browser.
   - Uji interaksi JS (variant picker, tab, accordion, drawer, slider) berjalan mulus.
   - Uji state data kosong / default placeholder tidak merusak layout.
   - Uji ketiga mode lokasi. Data contoh CLI selalu `select`, jadi jalankan `node <folder-skill>/scripts/preview-mode.mjs <single|select|nearest> <theme-dir> 4321` untuk mode lainnya.
   - Uji checkout diblokir saat ada `cart.blocking_lines`, di Cart Page dan Cart Drawer. Data contoh tidak pernah mengisi field ini, jadi uji di toko asli atau tulis `BELUM DIUJI`.
4. Setelah semua halaman selesai, uji alur beranda → koleksi → produk → keranjang, lalu buka ulang setiap halaman karena perubahan global bisa merusak halaman yang sudah lulus.
5. Matikan dev server lokal setelah selesai memeriksa (kecuali owner meminta preview tetap menyala).

## 3. Larangan CLI
- **DILARANG** menjalankan `jstore theme publish`, `jstore theme delete`, serta `push` dengan `--live`, `--publish`, atau `--activate`.
- Jangan jalankan `jstore theme push --unpublished` kecuali owner atau alur PR secara eksplisit memintanya (secara default push draft dilakukan owner dari branch utama setelah PR di-merge).

## 4. Format Laporan / Deskripsi Pull Request
Jika repo punya `.github/PULL_REQUEST_TEMPLATE.md`, isi template itu. Format di bawah hanya untuk repo yang tidak memilikinya.

Untuk mode satu toko, letakkan tabel ini di paling atas dan perbarui setelah setiap halaman. Isi bagian lain dikelompokkan per halaman. Centang hanya pemeriksaan yang benar-benar dijalankan.

```markdown
| Halaman | Template | Section | Commit | Check & test | Visual 375/768/1280 | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Global | - | header, footer, cart-drawer | | | | Belum |
| Beranda | `templates/index.json` | hero-editorial, featured-collection | | | | Belum |
```

Saat selesai, sajikan ringkasan berikut (untuk PR maupun laporan di chat):

```markdown
## Ringkasan Implementasi: <Nama / Fitur Section>
- **Sumber Handoff:** `_prototypes/<slug>/handoff.md`
- **File Baru / Diubah:**
  - `sections/<slug>.liquid`
  - `assets/section-<slug>.css`
  - `locales/id.default.json`

## Pemetaan Theme Builder
- **Section Settings:** [Daftar ringkas setting & default]
- **Blocks:** [Daftar block & limit]
- **Penyesuaian Schema (jika ada):** [Catat jika ada tipe input dari handoff yang disesuaikan]

## Hasil Verifikasi
- [ ] `jstore theme check` lolos tanpa error
- [ ] `jstore theme test` lolos tanpa error
- [ ] Uji visual lokal `http://127.0.0.1:4321` di Mobile (375px), Tablet (768px) & Desktop (1280px)
- [ ] Promo, voucher, free gift, dan stok lokasi diuji di toko asli (atau `BELUM DIUJI`)
- [ ] Tidak ada console error & tidak ada konten/warna hardcode
```

## 5. Versi Tema
- Naikkan versi di `jstore-theme.json` dan `theme_info` (`config/settings_schema.json`) bersamaan. Keduanya harus sama.
- Perbaikan: naikkan angka terakhir. Fitur baru: angka tengah.
- Rilis pertama: ikuti versi yang ditentukan owner.
