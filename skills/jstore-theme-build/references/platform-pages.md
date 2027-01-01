# Gaya Halaman Platform

Panduan menyesuaikan tampilan checkout, sign in, akun, pesanan, alamat, ulasan, wishlist, dan invoice dengan tema. Dicek dari `@jubelio/store-cli` 1.2.0 dan starter theme Arunika 0.7.11 pada 1 Januari 2027.

## 1. Batas
- **Yang diubah hanya `<theme-dir>/assets/platform.css`.** HTML, teks, urutan kolom, dan JavaScript halaman ini milik platform.
- Tidak perlu membuka dashboard. Jangan mengubah branding di sana: pengaturannya berlaku untuk seluruh toko, bukan hanya tema ini, dan halaman yang pernah disimpan di dashboard berhenti mengikuti warna, font, dan logo tema.
- Jangan menyembunyikan elemen (`display: none`, `opacity: 0`, ukuran nol), memindahkannya dengan `order`, atau mengganti teks lewat `content`. Biaya, total, pesan error, dan metode pembayaran harus tetap terlihat.

## 2. Warna, Font, dan Logo
Platform mengambilnya dari settings tema, selama halaman itu belum pernah disimpan di dashboard:

| Nilai | ID setting yang dikenali |
| :--- | :--- |
| Warna utama | `color_brand`, `brand_color`, `color_accent`, `accent_color`, `color_primary`, `primary_color`, atau `brand`, berformat `#RRGGBB` |
| Logo | `logo`, `site_logo`, `header_logo`, atau `brand_logo` |
| Font | ID yang mengandung `body` dan `font`, dari `font_picker` |

- Jika warna atau font tidak ikut, periksa ID setting-nya. Jangan menulis warna atau font tetap di `platform.css`.
- Pakai variabel platform: `--pp-accent`, `--pp-accent-ink`, `--pp-bg`, `--pp-ink`, `--pp-muted`, `--pp-line`, `--pp-link`, `--pp-card-bg`, `--pp-sum-bg`. Untuk warna turunan, pakai `color-mix()` dari variabel itu.
- Jika desain butuh warna latar atau kartu yang tidak bisa diwarisi, catat sebagai pilihan owner. Jangan menimpanya diam-diam.

## 3. Yang Disesuaikan
Ambil nilainya dari `_prototypes/global/tokens.css` dan hasil akhir tema, lalu samakan karakternya:

| Elemen | Selector utama | Samakan dengan |
| :--- | :--- | :--- |
| Kartu | `.pp-card`, `.pp-acc-card`, `.pp-co-card`, `.pp-invoice-sheet` | Radius, garis, dan bayangan kartu tema |
| Tombol | `.pp .pp-btn`, `.pp .pp-btn-sm` | Bentuk, ketebalan huruf, dan kapitalisasi tombol tema |
| Input | `.pp .pp-field input`, `select`, `textarea` | Radius dan garis input tema |
| Pilihan & tab | `.pp-co-tab`, `.pp-co-row`, `.pp-pickup-opt`, `.pp-co-chip` | Chip atau pilihan varian tema |
| Modal & drawer | `.pp-modal-card`, `.pp-order-drawer`, `.pp-acc-drawer` | Drawer tema. Sudut yang menempel di tepi layar tetap siku |
| Badge & thumbnail | `.pp-status-badge`, `.pp-badge`, `.pp-line-thumb` | Badge dan gambar produk tema |

- Mulai dari `assets/platform.css` milik starter theme, lalu ubah nilainya. Jangan menulis dari nol.
- Simpan nilai berulang sebagai variabel sendiri di `.pp`, misalnya `--k-radius`.
- `.pp-auth` adalah pembungkus satu halaman penuh, bukan kartu. Jangan diberi radius atau bayangan.
- Hindari `!important`. Jika kalah spesifik, tambahkan `.pp` di depan selector.
- Pertahankan target sentuh minimal 44px, focus ring, kontras, dan elemen yang memang bulat.
- `platform.css` bersifat statis. Gaya sudut yang dipilih merchant di theme settings tidak ikut terbawa, jadi pakai nilai default tema dan sebutkan batas ini di PR.

## 4. Preview
```bash
node <folder-skill>/scripts/platform-preview.mjs <theme-dir>
```

- Buka `http://127.0.0.1:4341` di browser yang tersedia. Ada 14 halaman dengan data contoh, tanpa login.
- Simpan `platform.css`, lalu muat ulang halaman untuk melihat perubahannya.
- Skrip juga melaporkan selector yang tidak dikenal platform, warna tetap, dan branding yang diwarisi dari tema.
- Form di preview sengaja dinonaktifkan, jadi tombol dan input terlihat pucat. Itu bukan warna aslinya.
- Modal, drawer, pesan error, dan proses pembayaran tidak bisa dibuka di preview. Periksa selector-nya dari kode, lalu tulis `BELUM DIUJI` di PR. Cek lewat toko asli hanya dengan izin owner, tanpa membuat pesanan.

## 5. Selesai Jika
- Semua halaman dicek di `375px`, `768px`, dan `1280px` tanpa overflow horizontal atau teks terpotong.
- Checkout, sign in, dan akun terlihat satu keluarga dengan tombol, kartu, dan input di halaman produk dan keranjang.
- Skrip tidak melaporkan selector yang tidak dikenal atau warna tetap.
- `jstore theme check` dan `test` tetap lulus.
