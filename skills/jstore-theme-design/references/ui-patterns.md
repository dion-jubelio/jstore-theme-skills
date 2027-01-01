# E-commerce UI Patterns Blueprint

Gunakan pola berikut sebagai standar arsitektur komponen saat merancang storefront agar estetis, mudah dipindai, dan ramah untuk diubah lewat Theme Builder. Jika `docs/BRIEF.md` menentukan rasio gambar atau urutan section yang berbeda, ikuti BRIEF. Untuk flow dan isi halaman, `storefront-standards.md` yang berlaku.

## 1. Announcement Bar & Header
- **Announcement Bar:** Tinggi ringkas (`32px–38px`), 1 pesan singkat (misal promo gratis ongkir), teks kontras tinggi.
- **Header Mobile:** Navbar maksimal `60px` (di luar bar lokasi `36px`) agar tidak memakan ruang above-the-fold. Susunan bersih: Menu Hamburger (kiri), Logo (tengah/kiri), Search & Cart + badge jumlah item (kanan).
- **Header Desktop:** Maksimal 5–6 menu utama di level atas; gunakan mega menu yang lega jika kategori banyak. Sticky header boleh dipakai dengan efek subtle border-bottom saat di-scroll.

## 2. Hero Section
- Fokus pada **1 pesan utama** (headline maks 2 baris), 1 subheadline pendek, dan **1 CTA primer** kontras tinggi (CTA sekunder opsional bergaya ghost/link).
- Teks di atas foto wajib memiliki gradient scrim/overlay yang halus agar rasio kontras tetap terbaca (minimal WCAG AA).
- Rancang proporsi terpisah atau crop aman untuk desktop (`16:9` / `21:9`) dan mobile (`4:5` / `3:4`).

## 3. Product Card & Collection Grid
- **Grid:** Default `2 kolom` di mobile (gap `12px`), `3–4 kolom` di desktop (gap `20px–24px`).
- **Foto Produk:** Rasio konsisten di seluruh grid (misal `3:4` untuk fashion, `1:1` untuk skincare/gadget), efek hover halus (swap foto kedua atau subtle zoom `1.03`).
- **Batas Kepadatan Info:** Maksimal **3 baris elemen** di bawah foto:
  1. Nama produk (`line-clamp: 2`).
  2. Harga (`Rp 249.000`) + harga coret opsional jika diskon.
  3. Maksimal 1 elemen tambahan (color swatch ringkas, ATAU rating singkat hanya jika datanya tersedia).
- **Badge:** Maksimal 1–2 badge kecil di sudut gambar (misal `-20%` atau `Terlaris`) di sudut yang berbeda, jangan menutupi subjek produk.

## 4. Product Detail Page (PDP)
- **Above the Fold:** Galeri foto utama (swipeable + dot/thumbnail indicator di mobile), judul produk, harga & diskon, ringkasan promo produk, pemilih varian, dan tombol CTA utama. Di desktop, varian dan CTA harus tetap terlihat tanpa scroll.
- **Variant Picker:** Pisahkan jelas state *default*, *selected* (border tebal / fill kontras), dan *out of stock* (opacity rendah + garis coret diagonal, tetap bisa diklik untuk info stok habis atau nonaktif jelas).
- **Sticky Mobile ATC:** Saat tombol CTA utama terlewati scroll di mobile, tampilkan bar sticky di bawah layar berisi ringkasan harga dan tombol "Tambah ke Keranjang" (tinggi tombol minimal `48px`).
- **Detail Produk:** Gunakan accordion untuk Deskripsi, Panduan Ukuran/Spesifikasi, Pengiriman, dan Perawatan agar halaman tidak terlalu panjang.

## 5. Slide-Out Cart Drawer
- Muncul dari sisi kanan tanpa memindahkan halaman.
- Komponen inti: Header + tombol tutup, progress bar gratis ongkir (opsional), daftar item (thumbnail, nama, varian, stepper `- / +`, hapus), ringkasan subtotal, catatan pesanan opsional, dan tombol Checkout penuh (`width: 100%`).
- Wajib sediakan tampilan **Empty Cart State** yang ramah lengkap dengan tombol "Lihat Produk Terlaris".

## 6. Trust Bar, Testimoni, & Footer
- **Trust/USP Bar:** 3–4 poin ringkas (ikon minimalis + judul pendek + 1 baris keterangan); di mobile ubah ke grid `2x2` atau horizontal scroll.
- **Footer:** Desktop multi-kolom rapi (Brand + Newsletter, Belanja, Bantuan, Kontak); di mobile lipat tautan menjadi accordion agar tidak kepanjangan.

## 7. Aturan Ketahanan Theme Builder
Setiap pola di atas wajib tetap proporsional dalam skenario ekstrem:
- Judul produk 1 baris vs 2 baris (tinggi kartu dan posisi tombol tetap sejajar).
- Jumlah item tidak penuh (misal 2 atau 3 produk pada grid 4 kolom).
- Gambar tidak diisi / caption kosong / tidak ada harga diskon.

Tunjukkan skenario judul 2 baris dan produk tanpa diskon langsung di grid artboard, dengan mencampur panjang judul dan status diskon pada data contohnya.

## 8. Menampilkan Pola di Kanvas
- Daftar artboard kondisi ada di `storefront-standards.md` bagian 8.
- Di artboard utama PDP, tampilkan varian *default*, *selected*, dan *out of stock* sekaligus, serta satu accordion terbuka dan sisanya tertutup.
- Galeri swipeable ditandai dengan dot atau potongan foto berikutnya.
- Efek hover, swap foto, dan animasi cukup ditulis di ringkasan desain, lalu dibangun saat handoff.

## 9. Anti-Pattern
- Desain generik bergaya template bootstrap dengan shadow tebal.
- Lebih dari 3 jenis informasi di bawah foto kartu produk.
- Body copy di bawah 14px di mobile. Label kecil dan meta boleh 12px, tidak lebih kecil.
- Kondisi penting yang tersembunyi di balik klik dan tidak punya artboard.
- Emoji sebagai ikon, gradasi dekoratif, dan kartu dengan garis tebal di satu sisi.
