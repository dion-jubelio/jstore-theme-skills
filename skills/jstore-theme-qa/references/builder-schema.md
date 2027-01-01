# Tahap 2: Theme Builder & Schema

Bandingkan setiap `sections/*.liquid` yang berubah dengan `handoff.md` yang memuat section itu di `_prototypes/`. Mulai dari `global/`, lalu per halaman sesuai `INDEX.md`.

## 1. Kelengkapan Pemetaan dari `handoff.md`
- Cocokkan setiap `data-setting`, `data-block`, `data-block-setting`, `data-global-setting`, dan `data-i18n` pada `index.html` dan `handoff.md` dengan implementasi di `.liquid`, `{% schema %}`, `config/settings_schema.json`, dan `locales/`. Teks toko (`| t`) ada di `*.default.json`, label schema (`t:...`) ada di `*.default.schema.json`.
- Key terjemahan atau global setting boleh berbeda dari prototipe jika implementasinya memakai key starter theme dengan arti sama dan mencatatnya di PR.
- Nilai di `_prototypes/global/tokens.css` harus tersedia sebagai global settings atau CSS variables global, bukan disalin sebagai angka tetap di tiap section.
- Jika ada tipe input yang disesuaikan karena limitasi schema Jubelio, verifikasi bahwa penggantinya tetap fungsional dan dicatat di deskripsi PR.

## 2. Audit Zero-Hardcode & Kontrol Merchant (Blocker jika gagal)
- **Teks & Media:** Tidak ada judul, subjudul, label CTA, URL, atau gambar konten utama yang ditulis statis di markup Liquid (kecuali fallback default).
- **Warna & Spacing:** Variabel CSS dinamis (`--bg-color`, `--text-color`, `--pad-top`, dll.) terikat ke global settings (`settings.*`) atau ke `section.settings` pada scope `#section-{{ section.id }}`. Section tanpa override harus mengikuti nilai global.
- **Wajib `presets`:** Setiap section baru yang bisa ditambahkan merchant memiliki `presets` dengan nilai default realistis sehingga langsung tampil rapi saat merchant klik *"Add Section"*. Header, footer, dan section utama template (produk, koleksi, keranjang, pencarian, 404) tidak wajib punya `presets`.
- **Blocks & Atribut Editor:** Elemen berulang menggunakan `blocks` dengan `limit` aman dan menyertakan atribut editor blok (`{{ block.shopify_attributes }}` atau standar starter theme) agar drag-and-drop & klik-pilih di Theme Builder berfungsi.
- **Tipe Setting:** Setting aktif/nonaktif wajib `checkbox`. Jika ditulis `text`, nilai `"false"` tetap dianggap benar, dan CLI tidak memperingatkannya.
- **Label & Rentang:** Pengaturan dikelompokkan rapi dengan `header`, label ramah non-teknis, `range` memiliki `min`/`max`/`step` aman, dan `image_picker` mencantumkan `info` rasio/dimensi ideal.
- **Logika toko:** Varian, form keranjang, filter, dan pagination memakai logika Liquid atau starter theme, bukan simulasi JS dari prototipe.

## 3. Audit Ketahanan State Kosong
- Periksa apakah setiap elemen opsional dibungkus kondisi `{% if ... != blank %}` sehingga tidak meninggalkan tag HTML kosong atau jarak berlebih.
- Pastikan ada placeholder proporsional saat gambar belum dipilih merchant (`== blank`).

## 4. Audit Lintas Halaman (Mode Satu Toko)
Jalankan setelah semua halaman diperiksa:
- Section yang sama tidak dibuat dua kali dengan nama berbeda, dan kartu produk memakai satu snippet bersama.
- Header, footer, dan cart drawer hanya punya satu implementasi.
- Tidak ada global setting ganda dengan arti sama, dan tidak ada key locale ganda.
- Mengubah satu warna brand di global settings berdampak ke semua halaman yang memakainya.
