# Menu, Lokasi, dan Variant Display

Perilaku platform di bawah dibaca dari `@jubelio/store-cli` 1.2.0 dan starter theme Arunika 0.7.11 pada 1 Januari 2027. Letak menunya di dashboard belum diketahui, jadi cari sendiri dan catat di `content/STATUS.md`.

## 1. Menu Navigasi
```json
// menus.json
[{
  "handle": "main-menu",
  "title": "Menu Utama",
  "links": [
    { "title": "Beranda", "url": "/" },
    { "title": "Kemeja", "url": "/collections/kemeja", "links": [
      { "title": "Bahan", "url": "/collections/kemeja", "links": [
        { "title": "Linen", "url": "/collections/linen" }
      ]}
    ]}
  ]
}]
```

- Wajib ada `main-menu` dan `footer`. Starter theme mencari kedua nama itu. Jika tema memakai nama lain, lihat `config/` dan `sections/*-group.json`.
- **Menu utama:** 5-7 tautan di tingkat pertama, minimal satu dengan submenu, dan minimal satu sampai tiga tingkat. Maksimal tiga tingkat.
- **Footer:** minimal 4 tautan, termasuk FAQ, Syarat & Ketentuan (`/policies/terms-of-service`), dan Panduan Install Tema.
- Judul tautan 1-3 kata. Satu judul sengaja agak panjang untuk menguji pembungkusan teks.
- Semua tautan mengarah ke konten yang ada. Buat menu setelah kontennya masuk, lalu pakai handle yang sebenarnya.
- Jika dashboard memberi ID lain untuk menu baru, tema tidak menemukannya secara otomatis. Lebih baik isi menu `main-menu` dan `footer` yang sudah ada. Salin isi lamanya ke `STATUS.md` dulu.
- Di toko, klik setiap tautan. Tidak boleh ada yang 404. Uji juga menu mobile sampai tingkat ketiga.

## 2. Lokasi
```json
// locations.json
[{
  "handle": "jakarta-senopati",
  "name": "Jakarta - Senopati",
  "address": "...", "city": "Jakarta Selatan", "province": "DKI Jakarta", "postal_code": "...",
  "latitude": -6.2297, "longitude": 106.8091,
  "is_default": true,
  "pickup": true,
  "hours": [{ "day": "Monday", "open": "10:00", "close": "21:00" }]
}]
```

Minimal 3 lokasi dengan kondisi berbeda:
- Kota yang berjauhan, supaya hasil lokasi terdekat tidak meragukan.
- Tepat satu lokasi default.
- Minimal satu bisa ambil di toko, dan minimal satu hanya kirim kurir.
- Jam buka berbeda, dan minimal satu lokasi tutup di hari tertentu.
- Koordinat wajib terisi dan cocok dengan kotanya. Tanpa itu, mode nearest dan petunjuk arah tidak berfungsi.
- Pakai alamat tempat umum, misalnya pusat perbelanjaan. Jangan memakai alamat rumah. Nomor telepon diambil dari owner.

Jika toko sudah punya lokasi, jangan mengubahnya. Tambahkan kekurangannya saja, dan jangan memindahkan status default tanpa persetujuan. Jika jumlah lokasi dibatasi paket toko, laporkan ke owner.

## 3. Variant Display
```json
// variant-display.json
[
  { "option": "Warna", "display_mode": "color", "show_on_card": true,
    "values": [{ "value": "Putih", "color": "#FFFFFF" }, { "value": "Navy", "color": "#1F2A44" }] },
  { "option": "Motif", "display_mode": "image",
    "values": [{ "value": "Garis", "image": "images/motif-garis.webp" }] },
  { "option": "Ukuran", "display_mode": "text", "values": [{ "value": "S" }, { "value": "M" }, { "value": "L" }] }
]
```

| Mode | Dipakai untuk | Hasil di toko |
| :--- | :--- | :--- |
| `color` | Warna | Lingkaran warna |
| `image` | Motif, rasa, bahan | Gambar kecil. Jika gambarnya kosong, platform memakai foto varian |
| `text` | Ukuran, volume, berat | Tombol teks |

- Platform mencocokkan pengaturan ini dengan **nama opsi dan nama nilai** di produk. Yang tidak cocok tampil tanpa warna atau gambar.
- Setiap nilai warna wajib punya kode hex yang mirip dengan warna di fotonya. Sertakan satu warna sangat terang untuk menguji garis tepi swatch.
- Urutan nilai mengikuti pengaturan ini. Ukuran ditulis dari kecil ke besar.
- `show_on_card` menentukan opsi yang tampil di kartu produk. Pilih satu opsi, biasanya warna.
- Pakai `color` dan `image` jika cocok dengan kategori toko. Minimal salah satunya harus ada.
- Setelah disimpan, cek di kartu produk dan halaman produk: warna benar, urutan benar, nilai yang habis terlihat berbeda, dan memilih warna mengganti foto.

Jika swatch tidak muncul padahal pengaturannya sudah benar, itu masalah tema. Catat untuk `jstore-theme-build`, jangan diakali dari konten.

## 4. Uji Mode Fulfillment
Lakukan setelah produk dan lokasi masuk. Catat mode awal, lalu uji satu per satu dengan jendela privat baru supaya pilihan lokasi lama tidak terbawa:

| Mode | Langkah | Hasil yang benar |
| :--- | :--- | :--- |
| No multi origin | Buka toko | Tidak ada pemilih lokasi |
| Select origin | Pilih setiap lokasi | Stok produk berubah sesuai `products.json` |
| Select origin | Masukkan produk, lalu pindah ke lokasi yang stoknya kosong | Keranjang memberi peringatan dan checkout nonaktif |
| Nearest system | Pilih titik di peta dekat setiap lokasi | Lokasi pengirim cocok dengan kotanya |

- Checkout yang nonaktif karena stok kosong hanya bisa diuji di toko asli, bukan di preview lokal. Simpan hasilnya di `STATUS.md` supaya dipakai tahap QA.
- Mode akhir mengikuti brief. Jika tidak ditulis, kembalikan ke mode awal.
- Uji sampai tombol checkout saja. Jangan membuat order kecuali owner memintanya.
