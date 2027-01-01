# Rencana Konten

## 1. Struktur `content/`
```
content/
├── products.json
├── collections.json
├── blog.json          kategori dan artikel
├── pages.json         custom page
├── menus.json         menu navigasi
├── locations.json     lokasi gerai
├── variant-display.json  tampilan opsi varian
├── images/            <handle>-1.webp, <handle>-2.webp, ...
└── STATUS.md          catatan yang sudah masuk dashboard
```

```json
// products.json
[{
  "handle": "kemeja-linen-sagara",
  "title": "Kemeja Linen Sagara",
  "description_html": "<p>...</p>",
  "weight_grams": 300,
  "options": ["Warna", "Ukuran"],
  "variants": [
    { "values": ["Putih", "M"], "sku": "KLS-PTH-M", "price": 289000, "compare_at_price": 349000, "stock": { "jakarta-senopati": 8, "bandung-dago": 4, "surabaya-pakuwon": 0 } }
  ],
  "images": [{ "file": "images/kemeja-linen-sagara-1.webp", "alt": "Kemeja linen putih tampak depan", "prompt": "..." }],
  "collections": ["kemeja", "produk-baru"]
}]

// collections.json
[{ "handle": "kemeja", "title": "Kemeja", "description": "...", "image": { "file": "images/koleksi-kemeja.webp", "alt": "...", "prompt": "..." } }]

// blog.json
{
  "categories": [{ "handle": "panduan", "title": "Panduan" }],
  "posts": [{ "handle": "cara-merawat-linen", "category": "panduan", "title": "...", "excerpt": "...", "content_html": "<p>...</p>", "image": { "file": "...", "alt": "...", "prompt": "..." } }]
}

// pages.json
[{ "handle": "panduan-install-tema", "title": "Panduan Install Tema", "content_html": "<h2>...</h2>" }]
```

- Format `menus.json`, `locations.json`, dan `variant-display.json` ada di `store-setup.md`.
- `stock` diisi per lokasi, memakai `handle` dari `locations.json`. Tulis `0` jika lokasi itu tidak punya stok.
- Harga ditulis dalam rupiah penuh. `compare_at_price` adalah harga sebelum diskon, atau `null`.
- Produk tanpa varian memakai `"options": []` dan satu varian dengan `"values": []`.

## 2. Produk Harus Menguji Tema
Lima belas produk yang mirip tidak menguji apa pun. Sebarkan kondisi ini:

| Kondisi | Minimum |
| :--- | :--- |
| Produk dengan 2 pilihan, misalnya warna dan ukuran | 3 |
| Produk tanpa varian | 2 |
| Produk diskon | 4 |
| Produk dengan satu varian habis | 1 |
| Produk habis total | 1 |
| Judul panjang, 50 karakter atau lebih | 2 |
| Produk dengan 4 foto atau lebih | 3 |
| Produk yang habis di lokasi default tetapi ada di lokasi lain | 2 |
| Produk yang hanya ada di satu lokasi | 1 |
| Produk dengan 6 pilihan atau lebih di opsi yang tampil di kartu | 1 |

- **Nama opsi harus persis sama di semua produk.** Pakai `Warna` terus, jangan dicampur dengan `Color` atau `Pilihan Warna`, karena variant display dicocokkan lewat nama itu. Maksimal 3 opsi per produk.
- Sesuaikan pilihan varian dengan kategori: ukuran dan warna untuk fashion, volume untuk skincare, rasa atau berat untuk makanan.
- Harga harus masuk akal untuk segmen di brief dan berakhiran wajar, misalnya `189.000`.
- Setiap produk termasuk minimal satu koleksi. Koleksi yang dipakai beranda berisi cukup produk untuk memenuhi section-nya.

## 3. Gaya Tulisan
- Bahasa Indonesia yang santai dan jelas, sesuai karakter brand di brief.
- **Deskripsi produk:** manfaat utama, bahan atau isi, ukuran, cara pakai atau perawatan. 60-150 kata. Jangan mengulang kalimat yang sama di semua produk.
- **Artikel:** 400-800 kata dengan subjudul, dan berguna tanpa harus membeli. Variasikan jenisnya: panduan memilih, perawatan, inspirasi, cerita di balik produk, dan tips.
- Tautkan artikel ke produk atau koleksi demo yang relevan.
- HTML hanya memakai `h2`, `h3`, `p`, `ul`, `ol`, `li`, `strong`, `em`, `a`, `img`, `table`, dan `blockquote`. Tanpa `style`, `class`, atau `script`, supaya gaya tema yang dipakai.

## 4. Custom Page
1. **Panduan Install Tema** (wajib). Ikuti `install-guide.md`.
2. **Tentang Kami** atau halaman lain yang ada di desain (opsional).

FAQ dan Syarat & Ketentuan punya pengaturan sendiri di dashboard, jadi jangan dibuat ulang sebagai custom page.
