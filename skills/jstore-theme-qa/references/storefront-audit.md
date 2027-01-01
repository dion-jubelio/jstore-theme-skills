# Tahap 3: Tampilan, Fungsi Toko, Keamanan & Performa

Temuan di Tahap 2 tidak menghentikan tahap ini, kecuali halamannya tidak bisa dirender. Di mode satu toko, ulangi bagian 1 untuk setiap halaman.

## 1. Uji Visual & Interaksi di Browser
1. Jalankan `jstore theme dev --path <theme-dir> --local --port 4331 --no-open` dari worktree yang diaudit. Port `4331` dipakai supaya tidak tertukar dengan server tahap implementasi di `4321`. Jika terpakai, pilih port lain. Jangan mematikan server yang bukan milikmu.
2. Buka `http://127.0.0.1:4331` di browser yang tersedia (browser bawaan aplikasi, Playwright, atau Chrome) pada tiga viewport: **Mobile (`375px`)**, **Tablet (`768px`)**, dan **Desktop (`1280px`)**.
3. Bandingkan terhadap `index.html` halaman itu di `_prototypes/`, dan header, footer, serta cart drawer terhadap `_prototypes/global/`:
   - **Layout & Tipografi:** Struktur grid, proporsi gambar, hierarki font, dan kontras teks di atas foto (scrim/overlay) selaras dengan prototipe.
   - **Responsivitas:** Zero horizontal overflow di `375px` dan `768px`; target sentuh tombol nyaman (`>= 44x44px`); kartu produk sejajar meski panjang judul berbeda.
   - **Elemen Melayang:** Di `375px`, tombol WhatsApp, sticky ATC, bar ringkasan keranjang, dan toast tidak saling menutupi atau menutupi tombol lain. Periksa saat semuanya tampil bersamaan.
   - **Interaksi & Console:** Uji tab, accordion, variant picker, slider, atau drawer; pastikan **0 error** di Browser Console dan tidak ada request asset 404.
   - **Aksesibilitas:** `theme test` hanya memeriksa beranda, produk, dan koleksi. Di halaman lain, periksa sendiri `alt` gambar, satu `h1`, label tombol ikon, dan fokus keyboard di dialog.
4. Mode satu toko: uji alur beranda → koleksi → produk → pilih varian → keranjang → keranjang kosong. Buka juga pencarian tanpa hasil, FAQ, `/policies/terms-of-service`, blog, artikel, dan 404.
5. Matikan server lokal setelah pengecekan selesai.

## 2. Fungsi Toko
Periksa yang dipakai di desain toko ini.

### Tiga mode fulfillment
Data contoh CLI selalu memakai mode Select origin. Uji ketiganya dengan:

```bash
node <folder-skill>/scripts/preview-mode.mjs <single|select|nearest> <theme-dir> 4331
```

| Mode | Yang benar |
| :--- | :--- |
| `single` (No multi origin) | Tidak ada pemilih lokasi, label lokasi, atau stok gerai lain |
| `select` (Select origin) | Pembeli bisa memilih gerai, dan stok lokasi lain hanya muncul jika produk tidak tersedia di lokasi aktif |
| `nearest` (Nearest system) | Pembeli menentukan titik lokasinya. Tidak ada tombol untuk memilih gerai |

Izin lokasi yang ditolak dan lokasi yang tidak ditemukan harus punya pesan yang jelas.

### Checkout saat stok kurang
- Jika `cart.blocking_lines` berisi data, tombol checkout harus nonaktif di Cart Page **dan** Cart Drawer, dengan alasan di dekatnya. Ini aturan owner, jadi pelanggaran = Blocker.
- Starter theme Arunika 0.7.11 hanya menandai baris produknya dan membiarkan tombol checkout aktif. Jangan menganggapnya benar karena berasal dari starter theme.
- **Preview lokal tidak bisa memunculkan kondisi ini:** `blocking_lines` tetap kosong walaupun jumlah melebihi stok. Tombol checkout yang aktif di sana bukan bukti lulus atau gagal. Uji di toko asli jika diizinkan. Jika `content/STATUS.md` ada, toko demonya sudah punya produk yang stoknya kosong di lokasi tertentu, jadi pakai produk itu. Jika tidak bisa, telusuri kode Liquid dan JS-nya, lalu tulis `DICEK DARI KODE`.

### Promo, voucher, dan free gift
- Data contoh tidak punya promo, jadi perilakunya hanya bisa diuji di toko asli: `jstore theme dev --path <theme-dir> --no-open` setelah owner mengizinkan.
- Periksa: promo bisa digabung, voucher ditolak dengan alasan, hadiah bisa dipilih sesuai kuota, baris hadiah tidak punya stepper atau tombol hapus, dan total berasal dari server.
- Harga produk dan keranjang memakai sen, sedangkan `minimum_spending` memakai rupiah penuh. Angka yang meleset 100 kali = Blocker.

### Swatch dan menu
- Mode `color`, `image`, dan `text` tampil benar di halaman produk, dan swatch di kartu produk mengikuti variant display. Nilai tanpa warna atau gambar tampil sebagai teks, bukan lingkaran kosong.
- Warna putih tetap terlihat, nilai yang habis terlihat berbeda, dan lebih dari 5 warna di kartu tidak merusak layout.
- Menu tiga tingkat bisa dibuka di desktop, mobile, dan dengan keyboard.

### Ulasan
- Tema menerima maksimal 12 ulasan terbaru. Pagination, filter, atau urutan yang hanya mengolah 12 data itu tetapi terlihat seperti seluruh ulasan = Blocker.
- Ulasan, rating, atau stok contoh yang tampil sebagai data asli = Blocker.

### Gaya halaman platform
Periksa jika `assets/platform.css` berubah, atau di mode satu toko. Jalankan `node <folder-skill>/scripts/platform-preview.mjs <theme-dir>`, lalu buka `http://127.0.0.1:4341` di tiga viewport.
- Kartu, tombol, dan input di checkout, sign in, dan akun selaras dengan tema. Form di preview memang nonaktif, jadi warna pucatnya bukan temuan.
- Selector yang tidak dikenal platform, warna atau font tetap, dan overflow = Blocker.
- Elemen yang disembunyikan atau dipindahkan lewat CSS = Blocker, terutama biaya, total, pesan error, dan metode pembayaran.
- Modal, drawer, dan pesan error tidak bisa dibuka di preview. Tulis `DICEK DARI KODE`.

## 3. Audit Keamanan & Isolasi
- **Anti-XSS:** Pastikan input teks bebas merchant di-escape dengan benar (tidak menyuntikkan input mentah ke `<script>` atau atribut event inline seperti `onclick="..."`). Nilai Liquid di dalam `<script>` wajib memakai `| json`.
- **Isolasi CSS:** Pastikan tidak ada CSS reset global (`*`, `html`, `body`, `h1`, `p` tanpa prefix) yang bocor dan merusak section lain (cek halaman lain seperti header/footer/kartu produk eksisting).
- **Isolasi JS:** Script memakai `defer` atau Custom Element terisolasi sehingga aman jika satu section dipasang lebih dari satu kali di halaman yang sama.

## 4. Audit Performa Dasar
- Semua gambar menggunakan filter `image_url` dengan atribut `width`, `height`, dan `alt`.
- Hero above-the-fold memakai `loading="eager"` (`fetchpriority="high"`); gambar di bawah lipatan memakai `loading="lazy"`.
- Library ada di `assets/`, bukan CDN, dan hanya dimuat di halaman yang memakainya. Google Fonts bawaan starter theme bukan temuan.
- Setiap file di `assets/` di bawah 4 MB.
