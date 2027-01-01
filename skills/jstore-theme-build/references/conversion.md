# Konversi Prototipe ke Liquid

Gunakan panduan ini saat mengubah hasil handoff desain (`_prototypes/`) ke dalam direktori tema Jubelio Store.

## 0. Struktur Handoff Satu Toko
| Isi `_prototypes/` | Jadi apa di tema |
| :--- | :--- |
| `INDEX.md` | Daftar halaman dan urutan kerja. Status implementasi dicatat di PR, bukan di file ini |
| `global/tokens.css` | `config/settings_schema.json` beserta CSS variables global, mengikuti cara starter theme memuatnya. Jangan menyalin `tokens.css` sebagai nilai hardcode |
| Header dan footer di `global/` | Section di dalam `sections/*-group.json` |
| Kartu produk di `global/` | `snippets/` |
| Cart drawer dan pilih lokasi di `global/` | Section atau snippet sesuai konvensi starter theme |
| `<halaman>/index.html` | Beberapa `sections/<id>.liquid`, satu per `data-section`, dipasang di `templates/*.json` halaman itu |
| Komentar `<!-- pakai global: ... -->` | Jangan diimplementasikan ulang; pakai hasil dari `global/` |
| "Kebutuhan Data" di `INDEX.md` dan `handoff.md` | Cocokkan dengan `platform-contract.md` sebelum menulis kode |
| Section yang hanya dirujuk ID-nya di `handoff.md` | Pakai ulang section yang sudah dibuat |

`<slug>` di dokumen ini berarti ID dari `data-section`, bukan nama folder halaman.

## 1. Audit Input Handoff
Baca `handoff.md` dan `index.html` halaman yang sedang dikerjakan, lalu petakan:
1. **Jenis Section:** Template Section (`sections/<slug>.liquid`) atau Section Group (`sections/header-group.json` / `sections/footer-group.json`).
2. **Pemetaan Atribut `data-*`:**
   - `data-section="<id>"` → root wrapper `<section id="section-{{ section.id }}" ...>`.
   - `data-setting="<id>"` → `{{ section.settings.<id> }}`.
   - `data-block="<type>"` → loop `{% for block in section.blocks %}` dengan `{% case block.type %}` dan atribut `{{ block.shopify_attributes }}` (atau atribut editor blok standar starter theme) agar drag-and-drop & klik-pilih di Theme Builder berfungsi.
   - `data-block-setting="<id>"` → `{{ block.settings.<id> }}`.
   - `data-global-setting="<key>"` → `{{ settings.<key> }}` (cek apakah key sudah ada di `config/settings_schema.json`).
   - `data-i18n="<key>"` → `{{ '<key>' | t }}` dan tambahkan entri teksnya di file `locales/*.default.json` yang aktif. Pakai key dari prototipe apa adanya; kalau starter theme sudah punya key dengan arti sama, pakai key itu dan catat di PR.
3. **Pemisahan Mock Data:** Hapus blok `PREVIEW MOCK DATA` dari prototipe dan ganti dengan objek Liquid dinamis (`product`, `collection`, `cart`, `shop`) sesuai konteks section. JS prototipe untuk varian, jumlah, dan keranjang hanya simulasi; sambungkan tampilannya ke logika starter theme, jangan memindahkan simulasinya. Untuk lokasi, promo, voucher, free gift, dan ulasan, pakai `platform-contract.md`.
4. **Mode Fulfillment:** Setiap elemen lokasi harus benar untuk `single`, `select`, dan `nearest`. Pengalih mode di prototipe tidak ikut dipindahkan.

## 2. Isolasi CSS & Variabel Dinamis
- **CSS Statis:** Pindahkan aturan CSS utama ke `assets/section-<slug>.css` dan muat dengan tag stylesheet/asset sesuai konvensi starter theme.
- **CSS Variables Dinamis:** Ikat nilai yang berasal dari `section.settings` (seperti `--bg-color`, `--text-color`, `--pad-top`, `--pad-bottom`) secara terisolasi pada `#section-{{ section.id }}` agar dua instance section yang sama bisa memiliki warna dan jarak berbeda.
- **Atribut Style:** Jika sebuah snippet hanya mengeluarkan deklarasi CSS, pemanggilnya wajib membungkusnya dengan `style="..."`. Periksa HTML hasil render, bukan hanya source-nya.
- **Elemen Melayang:** Tombol WhatsApp, sticky ATC, bar ringkasan keranjang, dan toast tidak boleh saling menutupi atau menutupi tombol kartu produk. Atur jaraknya lewat satu CSS variable global.
- **Tanpa Reset Global:** Pastikan tidak ada selector global (`*`, `body`, `h1`, `a`) yang bocor keluar dari scope section.

## 3. Penanganan Media, Performa & Fallback
- **Gambar (`image_picker`):**
  - Gunakan filter `image_url` sesuai rekomendasi rasio & ukuran di `handoff.md` lengkap dengan `srcset`, `sizes`, `width`, `height`, dan `alt`.
  - Hero above-the-fold: `loading="eager"` + `fetchpriority="high"`. Gambar di bawah lipatan layar: `loading="lazy"`.
  - **Wajib Fallback Placeholder:** Saat merchant baru menambahkan section dan belum memilih gambar (`== blank`), tampilkan placeholder visual yang proporsional agar layout di Theme Builder tetap rapi dan tidak kosong/kolaps.
- **Teks & Link Opsional:** Bungkus elemen opsional dengan kondisi `{% if section.settings.xxx != blank %}` agar tidak merender tag HTML kosong atau jarak berlebih.

## 4. Isolasi JavaScript Interaktif
- Pindahkan logika interaksi (tab, accordion, carousel, drawer) ke `assets/section-<slug>.js` dengan `defer`, atau gunakan Custom Element (`customElements.define`) agar setiap instance section berdiri sendiri dan tidak bentrok ID/variabel global.
- Pastikan seluruh fungsi tetap berjalan saat section dimuat ulang di Theme Editor: pasang ulang pada `shopify:section:load` dan bersihkan pada `shopify:section:unload`.

## 5. Library dan Aset
- **Simpan library di `assets/`, jangan memuat dari CDN**, termasuk PhotoSwipe. Catat versi dan lisensinya di PR.
- `assets/` tidak boleh punya subfolder.
- Jaga tiap file aset di bawah **4 MB**. Di tema Merona, file WebAssembly harus dipecah menjadi beberapa bagian di bawah batas itu.
- Muat library hanya di halaman yang memakainya.

## 6. Ekstraksi Snippet
- Jika ada komponen yang dipakai berulang di beberapa section (misal kartu produk, badge diskon, pemilih varian, atau format harga Rupiah), ekstrak ke `snippets/<nama>.liquid` dan panggil via `{% render %}`.
