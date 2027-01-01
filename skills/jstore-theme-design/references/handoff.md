# Spesifikasi Handoff

Gunakan panduan ini **hanya setelah user menyetujui desain** di kanvas dan meminta hasil desain disiapkan untuk tahap implementasi (`jstore-theme-build`).

## 0. Dari Kanvas ke HTML
Sumbernya adalah kanvas tipe `design`: `project/canvas.json` dan file `project/*.dc.html`. Baca ulang file terbaru sebelum mengekspor, karena owner bisa mengeditnya langsung di kanvas. Ekspor hanya halaman yang disetujui, dan jangan mengubah kanvasnya.

**Pembagian folder untuk satu toko penuh (default):**

```
_prototypes/
├── INDEX.md        daftar halaman, urutan implementasi, status
├── global/         tokens.css, header, footer, menu, pilih lokasi, kartu produk, cart drawer
├── home/           ├── list-collections/   ├── collection/
├── product/        ├── cart/               ├── compare/ (jika dipakai)
├── search/         ├── blog/               ├── article/
├── page/           ├── faq/                ├── terms/
└── 404/
```

- Satu halaman = satu folder berisi `index.html` dan `handoff.md`. Setiap section di dalamnya punya `data-section` sendiri dan ditulis berurutan.
- Ekspor `global/` lebih dulu. `tokens.css` memuat CSS variables untuk warna, font, radius, dan spacing global. Setiap `index.html` halaman memuatnya lewat `../global/tokens.css`; selain itu file tetap self-contained.
- Header, footer, menu, pilih lokasi, kartu produk, dan cart drawer hanya dianotasi di `global/`. Di halaman lain, tulis komentar `<!-- pakai global: header -->` di posisinya.
- Section yang dipakai di beberapa halaman dianotasi sekali di halaman pertama. Halaman berikutnya cukup merujuk ID-nya di `handoff.md`.
- Nilai global ditandai `data-global-setting`, jangan dijadikan setting per section.
- `INDEX.md` memuat tabel: halaman, folder, template Jubelio, daftar section, artboard sumber, dan status ekspor. Jika halaman tidak punya template yang cocok di `<theme-dir>/templates/`, tulis `belum ada template`, jangan menebak nama file.
- `INDEX.md` juga memuat ringkasan "Kebutuhan Data" dari semua halaman.

**Untuk perubahan kecil setelah toko jadi:** satu section = satu folder dengan nama section itu.

**Penggabungan artboard:**

| Di kanvas | Di `index.html` |
| :--- | :--- |
| Artboard desktop dan mobile | Satu markup responsif; mobile sebagai dasar, desktop lewat media query |
| Artboard kondisi (drawer terbuka, stok habis, keranjang kosong) | State yang berjalan dengan JS, bukan halaman terpisah. Semua artboard kondisi harus bisa dicapai di HTML. Sediakan pengalih ketiga mode fulfillment di blok `PREVIEW MOCK DATA` |
| Inline `style` | Class berprefix dan CSS variables |
| `<sc-for>` | HTML biasa yang diulang; tandai `data-block` hanya jika itemnya diatur merchant, bukan data katalog |
| `<sc-if>` dan `{{ ... }}` | HTML final dengan nilai contohnya |
| `style-hover`, `style-focus-visible` | `:hover`, `:focus-visible` |
| `data-picture-slot` | Elemen gambar dengan rasio sama, placeholder SVG inline, dan `data-type="image_picker"` jika diatur merchant |
| Gambar `/_blob/<id>` | Salin filenya ke folder prototipe dan pakai path relatif |

Hasil akhir tidak boleh memuat `support.js`, `<x-dc>`, `<helmet>`, `<sc-for>`, `<sc-if>`, `<dc-import>`, `DCLogic`, atau `{{ ... }}`.

Tampilan tablet (768px) biasanya tidak ada di kanvas. Turunkan dari mobile dan desktop, lalu catat di `handoff.md` bahwa tampilan itu belum ditinjau owner.

Setelah ekspor, bandingkan `index.html` dengan artboard yang disetujui di lebar 375px dan 1440px. Laporkan perbedaannya, lalu minta owner mengecek semua `index.html` sekaligus sebelum di-commit dan diteruskan ke tahap implementasi.

## 1. Struktur & Lokasi Output
Simpan setiap desain yang disetujui di folder `_prototypes/` pada root repositori aktif (usahakan di luar direktori `--path` target `jstore` CLI bila tema berada di subfolder, atau pastikan `_prototypes/` diabaikan dari unggahan tema):
- `./_prototypes/<kebab-case-name>/index.html` — Kode HTML, CSS, dan JS prototipe yang self-contained (bisa langsung dibuka di browser tanpa build step).
- `./_prototypes/<kebab-case-name>/handoff.md` — Ringkasan pemetaan setting, block, media, dan catatan interaksi untuk tahap implementasi.

## 2. Kontrak Anotasi HTML (Wajib untuk Theme Builder)
Setiap elemen yang nantinya harus bisa diubah merchant lewat Theme Editor Jubelio wajib diberi atribut `data-*`:

| Atribut | Fungsi | Contoh |
| :--- | :--- | :--- |
| `data-section="<id>"` | Root container dari section. | `data-section="hero-editorial"` |
| `data-setting="<id>"` | Elemen yang terhubung ke `section.settings` (teks/aset yang bebas diubah merchant). | `data-setting="heading"` |
| `data-type="<type>"` | Tipe kontrol input di Theme Builder (umumnya `text`, `textarea`, `richtext`, `image_picker`, `url`, `color`, `range`, `select`, `checkbox`, atau tipe resource seperti `product`/`collection` bila didukung schema Jubelio). | `data-type="image_picker"` |
| `data-block="<type>"` | Elemen berulang yang harus menjadi `blocks` (bisa ditambah/hapus/drag-and-drop). | `data-block="promo_card"` |
| `data-block-setting="<id>"` | Field yang dapat diedit di dalam sebuah `block`. | `data-block-setting="card_title"` |
| `data-global-setting="<key>"` | Nilai yang mengambil dari global `config/settings_schema.json`. | `data-global-setting="color_accent"` |
| `data-i18n="<key>"` | Label antarmuka statis yang harus masuk ke `locales/*.json` (bukan di-hardcode). | `data-i18n="products.add_to_cart"` |

Aturan pemisahan:
- Gunakan `data-setting` untuk konten editable per section, dan `data-i18n` khusus label UI statis (contoh: tombol tutup, label *Stok Habis*, teks kosong keranjang). Jangan menumpuk keduanya pada satu elemen kecuali memang diminta fallback default dari locale.

## 3. Kontrak CSS, JS & Responsivitas
- **Wajib CSS Variables:** Deklarasikan semua warna, font, border-radius, dan spacing utama sebagai CSS custom properties di root section (contoh: `--bg-color`, `--text-color`, `--pad-top`, `--pad-bottom`) agar mudah disambungkan ke color picker dan range slider di `{% schema %}`.
- **Isolasi Class & Tanpa Reset Global:** Gunakan prefix unik per section (misalnya `.hero-ed__title`, `.hero-ed__cta`) dan bungkus seluruh aturan CSS di bawah scope `[data-section="<id>"]`. **Dilarang** menaruh CSS reset global (`*`, `html`, `body`, `h1`, `p` tanpa prefix) agar tidak merusak CSS bawaan starter theme (Arunika/Serambi/Laras).
- **Pemisahan JS Preview:** Beri komentar pembatas yang jelas antara data/state tiruan khusus preview (misal `/* PREVIEW MOCK DATA */`) dan logika interaksi UI (tab, slider, accordion, drawer).
- **Lightbox:** Gunakan PhotoSwipe v5 (MIT) sesuai brief, cadangan GLightbox (MIT). Di prototipe boleh dimuat dari CDN; catat versi dan lisensinya di `handoff.md` supaya dipindah ke `assets/` saat implementasi.
- **Breakpoints Standar:** Pastikan layout bersih pada lebar `375px` (mobile), `768px` (tablet), dan `1280px+` (desktop) tanpa horizontal overflow.
- **Fallback & Overflow:** Terapkan `aspect-ratio` dan `object-fit: cover` pada gambar, serta `line-clamp` pada judul kartu produk agar tata letak tidak pecah saat diisi data katalog asli.

## 4. Template `handoff.md`
Sertakan file `handoff.md` singkat dengan format berikut. Untuk halaman penuh, tulis urutan section di bagian atas, lalu ulangi Section ID, Jenis Section, Settings, dan Blocks untuk setiap section:

```markdown
# Handoff: <Nama / Halaman Section>

- **Section ID:** `<kebab-case-name>`
- **Jenis Section:** Template Section (`sections/*.liquid`) / Section Group (`header-group.json` atau `footer-group.json`)
- **Kategori:** Section Baru / Modifikasi Section / Halaman Penuh
- **File Prototipe:** `./_prototypes/<kebab-case-name>/index.html`
- **Posisi di Halaman:** `<halaman>`, urutan ke-`<n>`, setelah `<section sebelumnya>`
- **Sumber Kanvas:** `<url kanvas>`, artboard: `<daftar artboard yang digabung>`

## Daftar Section Settings (Pengelompokan di Builder)
### Konten
- `heading` (`text`, default: `"..."`): Judul utama hero
- `hero_image` (`image_picker`): Gambar banner desktop (rasio 16:9, rekomendasi `1920x1080px`)
- `hero_image_mobile` (`image_picker`): Gambar banner mobile opsional (rasio 4:5, rekomendasi `800x1000px`)

### Tampilan & Layout
- `bg_color` (`color`, default: `#FFFFFF`): Warna latar belakang section (`--bg-color`)
- `padding_top` (`range`, min: `0`, max: `120`, step: `4`, unit: `px`, default: `64`): Jarak atas (`--pad-top`)
- `alignment` (`select`, opsi: `left` / `center` / `right`, default: `left`): Perataan teks

## Daftar Blocks (Elemen Berulang)
- `feature_item` (maksimal 4):
  - `icon` (`image_picker`, rasio 1:1, rekomendasi `128x128px`)
  - `title` (`text`)
  - `description` (`richtext`)

## Kebutuhan Data
| Elemen | Data yang dibutuhkan | Sumber di Jubelio Store | Jika tidak tersedia |
| :--- | :--- | :--- | :--- |
| Mode fulfillment | No multi origin / Select origin / Nearest system | didukung platform, cara baca dicari saat implementasi | perlakukan sebagai No multi origin |
| Stok per lokasi | stok per varian per gerai | didukung platform, cara baca dicari saat implementasi | sembunyikan peringatan lokasi, pakai stok total |
| Daftar ulasan | `customer_name`, `rating`, `created_at`, `variations`, `descriptions`, `attachments` | API ulasan, pagination | sembunyikan section |

Isi sumber hanya jika sudah dikonfirmasi owner atau terlihat di starter theme. Selain itu tulis `belum dipastikan`.

## Catatan Interaksi, i18n & Edge Case
- **Interaksi:** Perilaku hover, slider/carousel, sticky element, atau drawer.
- **State Kosong:** Tampilan fallback jika gambar, badge diskon, atau teks opsional tidak diisi merchant.
- **Catatan Implementasi:** Verifikasi dukungan tipe setting non-standar pada kontrak Liquid/Schema Jubelio Store sebelum implementasi.
```
