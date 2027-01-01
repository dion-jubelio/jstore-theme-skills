# Standar Halaman, Section & Flow Storefront Jubelio Store

Preferensi permanen owner untuk semua tema Jubelio Store (terakhir diperbarui 2026-12-28).

File ini mengatur **halaman, flow, dan data** yang ditampilkan. Warna, font, radius, dan gaya visual tetap dari `docs/BRIEF.md`. Contoh warna, nama produk, atau fitur kategori di sini bukan gaya bawaan untuk semua tema.

## 1. Daftar Halaman Wajib (Full Theme)
Setiap proyek theme penuh wajib menyediakan desktop (1440px), mobile (375px), dan artboard kondisi pentingnya untuk:
1. **Beranda (Homepage)** + Menu mobile terbuka
2. **Semua Koleksi (`list-collections`)** — murni daftar koleksi yang ada (jumlah produk, tag, deskripsi singkat), **bukan** daftar produk satuan
3. **Koleksi / PLP** + Panel filter mobile terbuka + pintu masuk Pembanding Produk (jika dipakai)
4. **Detail Produk (PDP)** + Sticky ATC mobile + varian habis + lightbox galeri + sheet promo mobile + modal promo desktop
5. **Cart Drawer** (terisi & kosong) + **Halaman Keranjang (Cart Page)** lengkap promo, voucher, free gift, & cek ketersediaan lokasi
6. **Pembanding Produk (Product Compare) — hanya jika brief menulis `Perlu`.** Cocok untuk produk dengan spesifikasi yang dibandingkan pembeli, misalnya elektronik. Jika `Tidak perlu`, hilangkan halaman, tombol, dan tautannya di semua artboard. Jika dipakai: maksimal **3 produk**, tiap slot bisa diganti/dihapus, dilengkapi modal/bottom-sheet **Pilih Produk** (pencarian + filter kategori + penanda `Sudah dipilih`) dan toggle `Hanya tampilkan yang berbeda`
7. **Pencarian (Search)** — hasil & kosong (tanpa filter sidebar jika `search.filters` kosong di platform)
8. **Blog List (Daftar Jurnal/Artikel)** — filter kategori, artikel pilihan, grid artikel
9. **Detail Artikel (Blog Detail)** — isi editorial, tabel/callout, produk yang dibahas, artikel terkait
10. **Halaman Kustom (Custom Page)** — layout modular Theme Builder (hero, pilar/keunggulan, FAQ accordion, CTA)
11. **Halaman 404 Not Found** — kode 404, pencarian cepat, tautan kategori, dan rekomendasi bestseller
12. **FAQ (Pusat Bantuan)** — pencarian pertanyaan, filter kategori, kartu ringkasan kebijakan, daftar isi + accordion terkelompok (campuran terbuka & tertutup), kondisi hasil pencarian aktif (mobile), dan CTA kontak bantuan
13. **Syarat & Ketentuan (Terms of Service)** — metadata berlaku/pembaruan/versi, kotak *Ringkasan Singkat*, daftar isi pasal bernomor, pasal terstruktur selaras fitur toko (termasuk tabel ringkas retur & kontak pengelola), dan tautan ke FAQ
14. **Sistem Desain** — token warna, tipografi, tombol, kartu produk, kepatuhan UI

## 2. Mode Fulfillment, Lokasi & Ketersediaan Stok
Jubelio Store punya tiga pengaturan order fulfillment. Merchant yang memilih, jadi tema penuh harus tetap benar di ketiganya.

| Mode | Yang dilihat pembeli | Pemicu di header | Isi modal / sheet |
| :--- | :--- | :--- | :--- |
| **No multi origin** | Satu asal pengiriman | Tidak ada. Header tidak boleh menyisakan ruang kosong | Tidak ada |
| **Select origin** | Pembeli memilih gerai | `[pin] Nama Gerai ▾` | Daftar gerai sesuai aturan di bawah |
| **Nearest system** | Sistem memilih lokasi terdekat dari alamat pembeli | `[pin] Dikirim dari <nama lokasi> ▾` | `Gunakan lokasi saya`, `Pilih di peta` (widget peta Jubelio dengan pencarian alamat), lalu lokasi pengirim terpilih |

- Artboard utama memakai mode yang ditulis di brief. Jika tidak ditulis, pakai **Select origin**. Dua mode lainnya cukup ditunjukkan lewat artboard kondisi di bagian 8.
- Di mode Nearest system, jangan tampilkan tombol untuk memilih gerai.

- **Pemicu Ubah Lokasi ada di Header (mode Select origin dan Nearest system):**
  - Desktop: tombol pill lokasi aktif di header kanan dekat ikon utilitas.
  - Mobile: bar lokasi tipis (`36px`) menempel di bawah navbar utama (`56px`) + muncul di atas `Menu mobile`.
- **Modal / Bottom-Sheet Pilih Lokasi (mode Select origin):**
  - Pencarian kota/gerai + filter (`Semua Lokasi`, `Bisa Ambil di Toko`, `Buka Sekarang`).
  - Bedakan jelas lokasi yang mendukung **`Bisa Ambil di Toko`** vs **`Hanya Kirim Kurir`**.
  - Untuk lokasi ambil di toko: tampilkan status **Buka/Tutup + jam operasional** dan tombol **`Petunjuk Arah ↗`**.
- **Di Halaman Keranjang (Cart Page):**
  - **Tidak perlu** blok *Metode Pengambilan* di dalam Cart Page.
  - Produk yang tersedia di lokasi aktif tampil bersih tanpa label stok lokasi.
  - **Hanya jika produk tidak tersedia di lokasi aktif:** tampilkan peringatan jelas pada baris produk tersebut beserta **ikon lokasi + tooltip/popover daftar lokasi lain yang memiliki stok** (lengkap status *Ambil di Toko* / *Kirim Kurir* dan jumlah stok). Popover ini untuk mode Select origin. Di mode Nearest system, ganti dengan tautan `Ubah alamat`.
- **Checkout diblokir jika ada produk yang tidak tersedia di lokasi aktif:**
  - Tombol `Lanjut ke Pembayaran` nonaktif di Cart Page **dan** Cart Drawer, dengan alasan tepat di dekatnya, misalnya `1 produk tidak tersedia di Gerai Kemang`.
  - Beri jalan keluar di baris produk: `Ganti Lokasi` (Select origin) atau `Ubah alamat` (Nearest system), dan `Hapus`.
  - Tombol aktif lagi setelah semua produk tersedia. Jangan menghapus produk secara otomatis.
  - Jika jumlah yang diminta melebihi stok lokasi, tampilkan sisa stok dan minta pembeli mengurangi jumlahnya. Checkout tetap diblokir sampai jumlahnya sesuai.
  - Di mode No multi origin, aturan yang sama berlaku untuk produk yang habis, tanpa menyebut lokasi.
- **Di PDP:** jika varian habis di lokasi aktif, tombol ATC nonaktif dengan teks `Stok Habis`, disertai tautan ganti lokasi atau alamat sesuai mode.

## 3. Sistem Promo, Kode Voucher & Free Gift di Cart Page
- **Elemen wajib di Cart Page:**
  1. **Input kode voucher** (`Masukkan kode voucher…` + tombol `Pakai`) — tersedia di Cart Page **dan** di bagian atas modal/drawer `Pilih Promo`.
  2. **1 list rekomendasi promo mendatang** dengan progress bar nominal kurangnya.
  3. **List promo yang sudah terpilih** (menampilkan kode voucher jika ada, tipe promo, dan jumlah `pcs` untuk Free Gift).
  4. **Tombol `Pilih Promo`** yang memicu modal/drawer semua promo.
- **Modal / Drawer Pilih Promo:**
  - Hanya ada **2 tipe promo:** **`Potongan Harga`** dan **`Free Gift`**.
  - Setiap kartu promo wajib memiliki tanda **`Bisa digabung` (overlap)** atau **`Tidak bisa digabung`**.
- **Modal / Drawer Pilih Free Gift:**
  - Mendukung memilih **> 1 produk, varian, maupun pcs** (kuota mis. `2 / 3 pcs`).
  - **Tampilkan stok** pada seluruh daftar produk (termasuk stok per varian dan status habis).
  - **Produk langsung (tanpa varian):** bisa langsung dipilih (`+ Pilih` / stepper `− 1 +`).
  - **Produk bervarian (wajib pilih varian):** **tidak** langsung membuka semua variannya; wajib pakai tombol trigger **`Pilih Varian ▾`** / **`Tutup Varian ▴`** untuk membuka daftar varian produk tersebut.
  - **Pemisahan Search (WAJIB):** Search di bagian atas modal khusus untuk **mencari nama produk**; **search varian** berada **di dalam panel varian produk bervarian** setelah trigger dibuka (jangan digabung di satu search bar atas).
  - **Section Free Gift di Cart Page:** tampilkan ringkasan jumlah **`pcs` yang terpilih** (total pcs terpilih vs kuota + pcs per item hadiah).

## 4. Aturan Kartu Produk, Fitur Produk & Demo
- **Kartu produk mobile 2 kolom (375px):** Pisahkan posisi badge diskon (kanan atas) dan badge fitur kategori, misalnya `Bisa Try-On` / `BPOM` (kiri bawah) agar tidak saling dorong atau terpotong di lebar kartu ~161px.
- **Fitur kontekstual produk (misalnya Virtual Try-On, hanya jika ada di brief):** Hidup di halaman produk masing-masing (PDP), bukan menu studio terpisah di header. Jangan sediakan fitur **Unggah Foto** pelanggan demi privasi (cukup Kamera + Foto Model).
- **Nama toko demo:** Nama tema boleh digunakan langsung sebagai nama toko demo.

## 5. List Ulasan Produk di PDP (Sesuai Kontrak Data API)
- **Tanpa Average Rating & Distribusi Bintang:** Jangan menampilkan skor rata-rata (`4,8 / 5`), bar distribusi bintang, persentase rekomendasi, atau total ulasan per bintang—karena daftar ulasan menggunakan **pagination** dari API.
- **Filter:** Filter berdasarkan bintang (`Semua`, `5 ★`, `4 ★`, `3 ★`, `2 ★`, `1 ★`) dan filter `Dengan Gambar`.
- **Urutkan (Sort):** Wajib mendukung 4 urutan: `Terbaru` (tanggal terbaru → terlama), `Terlama` (tanggal terlama → terbaru), `Rating Tertinggi` (rating terbesar → terkecil), dan `Rating Terendah` (rating terkecil → terbesar).
- **Field Kartu Ulasan (ketat sesuai payload):**
  - `customer_name` (format masked, mis. `A********** S***`)
  - `rating` (bintang 1–5)
  - `created_at` (tanggal ulasan)
  - `variations` (opsional / bisa `null` — sembunyikan bersih jika kosong)
  - `descriptions` (isi teks ulasan saja, tanpa judul terpisah, tanpa badge verifikasi, tanpa tombol bermanfaat, tanpa balasan penjual)
  - `attachments` (0 sampai 5 foto; tampilkan contoh ulasan bergambar hingga 5 foto maupun tanpa gambar agar ketahanan layout terlihat)
- **Navigasi:** Gunakan **pagination bernomor** (`Sebelumnya`, `1`, `2`, `3`, `…`, `Berikutnya`), bukan tombol *Load More*.

## 6. Halaman FAQ (Pusat Bantuan) & Syarat & Ketentuan (Terms of Service)
- **FAQ (Pusat Bantuan):**
  - Wajib menyertakan **kolom pencarian pertanyaan**, **chip filter kategori** (min. tinggi sentuh 44px, gulir horizontal di mobile), dan ringkasan kebijakan inti toko.
  - Susun pertanyaan dalam **kelompok kategori dengan accordion** (desktop: sidebar daftar kategori + daftar accordion; mobile: chip kategori + accordion); tampilkan kombinasi item terbuka dan tertutup di kanvas statis.
  - Sertakan artboard kondisi **hasil pencarian FAQ aktif** di mobile (menampilkan kata kunci, jumlah hasil, sorotan teks cocok, tombol reset, dan fallback CTA bantuan).
  - Tutup dengan blok CTA bantuan (WhatsApp/email + jam operasional) dan tautan ke halaman Syarat & Ketentuan.
- **Syarat & Ketentuan (Terms of Service):**
  - Tampilkan **metadata dokumen** jelas di header (tanggal berlaku efektif, pembaruan terakhir, nomor versi, yurisdiksi hukum RI) dan tombol utilitas *Cetak Dokumen* + tautan *Lihat FAQ*.
  - Sediakan kotak **Ringkasan Singkat (Poin Utama)** sebelum pasal hukum agar pembeli bisa memindai aturan inti dalam 15 detik.
  - Gunakan **layout baca nyaman** (desktop: sidebar *Daftar Isi* bernomor + kolom baca maks. ~780px; mobile: *Daftar Isi* pill gulir horizontal di atas pasal).
  - Pastikan pasal hukum selalu **selaras dengan alur toko** (harga & PPN, stok multi-lokasi & Ambil di Toko, promo *Potongan Harga* / *Free Gift* & overlap, fitur khusus yang ada di brief, tabel ringkas ketentuan retur & refund, hak kekayaan intelektual/ulasan, dan blok kontak resmi pengelola).
  - Isi pasal adalah **contoh untuk ditinjau owner**, bukan nasihat hukum. Tanggal, versi, kontak, dan ketentuan yang tidak ada di brief ditulis `[DALAM KURUNG]`, dan sebutkan ini saat review.

## 7. List Promo Produk di PDP
- **Posisi:** Section *Promo untuk produk ini (n)* tepat di bawah blok harga, sebelum chip atribut & pemilih varian.
- **Tipe:** Hanya *Potongan Harga* dan *Free Gift*, tiap promo bertanda *Bisa digabung* / *Tidak bisa digabung* (selaras modal Pilih Promo di Cart).
- **Desktop:** Maks. 3 baris ringkas dalam satu kotak (ikon tipe, judul + kode, syarat singkat · status gabung, kanan: *Berlaku* atau "Tambah RpX lagi" + *Salin kode*). Jangan pakai kartu besar karena mendorong varian & ATC ke bawah. Tautan *Lihat semua (n)* membuka modal.
- **Mobile:** 1 baris ringkasan tappable (min. 64px): "n promo untuk produk ini" + ringkasan promo (ellipsis) + chevron, membuka bottom sheet.
- **Sheet/Modal:** Catatan aturan penggabungan, grup *Berlaku sekarang* (latar aksen lembut dari palet brief, "Berlaku untuk produk ini") vs *Lengkapi belanjaanmu* (progress bar + "Tambah RpX lagi"), tanggal berakhir, sisa stok gift, *Salin kode* untuk promo berkode, tombol sticky *Tambah ke Keranjang · Rp…*.
- **Batas:** Promo tidak diterapkan di PDP; pemilihan & perhitungan tetap di Cart. Sheet mobile dan modal desktop wajib jadi artboard sendiri untuk tiap PDP.

## 8. Artboard Kondisi Wajib
Selain desktop dan mobile tiap halaman di bagian 1, buat artboard berikut untuk tema penuh:

| Area | Artboard kondisi |
| :--- | :--- |
| Global | Menu mobile terbuka; pilih gerai mode Select origin (modal desktop, sheet mobile); pilih alamat mode Nearest system (modal desktop, sheet mobile); header mode No multi origin (desktop, mobile) |
| Koleksi | Panel filter mobile |
| PDP | Sticky ATC mobile; varian habis; lightbox; sheet promo mobile; modal promo desktop |
| Keranjang | Drawer terisi; drawer kosong; halaman keranjang kosong; Pilih Promo; Free Gift dengan panel varian terbuka; checkout diblokir karena produk tidak tersedia di lokasi aktif, dengan popover terbuka |
| Pembanding (jika dipakai) | Pilih Produk (modal desktop, sheet mobile) |
| Pencarian | Tanpa hasil |
| FAQ | Hasil pencarian aktif (mobile) |

Kondisi yang sudah terlihat di artboard utama tidak perlu dibuat ulang. Sebutkan di laporan kalau ada yang digabung.

## 9. Data & Platform
Dicek dari kode `@jubelio/store-cli` 1.2.0 dan starter theme Arunika 0.7.11 pada 1 Januari 2027. Nama field-nya ada di skill `jstore-theme-build`, `references/platform-contract.md`.

**Tersedia untuk tema:** tiga mode fulfillment, daftar gerai beserta jam buka, status ambil di toko, dan koordinat, stok per lokasi, pemblokir checkout saat stok kurang, promo beserta tanda bisa digabung, voucher, free gift, serta rata-rata rating dan jumlah ulasan per produk.

**Belum tersedia atau belum ditemukan. Tandai saat review:**
- **Pagination, filter, dan urutan ulasan.** Tema hanya menerima maksimal 12 ulasan terbaru, tanpa data varian. Bagian 5 tetap menjadi arah desain owner, tetapi sebutkan bahwa bagian ini butuh endpoint baru.
- **Kolom pencarian kecamatan dan alamat tersimpan** di mode Nearest system. Yang tersedia adalah lokasi perangkat dan widget peta Jubelio. Tampilan di dalam widget tidak bisa diubah tema, jadi gambar sebagai area peta saja.
- **Konten metafield `custom.*`.** Anggap opsional dan siapkan tampilan saat kosong.

**Batasan isi:**
- Mode Nearest system memakai satu lokasi dan tidak terlihat pindah otomatis saat stok habis. Jangan menulis "dikirim dari lokasi berikutnya".
- Isi pasal Syarat & Ketentuan berasal dari dashboard. Desain kerangka halamannya supaya tetap rapi untuk isi sepanjang apa pun.
- Rating di kartu produk boleh dipakai jika brief memintanya. Di daftar ulasan PDP, ikuti bagian 5.
