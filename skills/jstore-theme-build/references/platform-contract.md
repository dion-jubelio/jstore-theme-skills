# Kontrak Platform Jubelio Store

Sumber: kode di paket `@jubelio/store-cli` 1.2.0 dan starter theme Arunika 0.7.11, dibaca 1 Januari 2027. Platform bisa berubah, jadi jika versi CLI yang terpasang lebih baru atau hasilnya berbeda, cari nama field di `dist/jstore.js` milik CLI itu dan laporkan bedanya. Jangan menebak nama field.

## 1. Satuan uang
- Harga di Liquid dan `/cart.js` (`product.price`, `item.final_line_price`, `cart.total_price`) memakai **sen**. Tampilkan dengan filter `| money`.
- Nilai dari API promo (`minimum_spending`, `shortfall`, `order_total`) memakai **rupiah penuh**.
- Jangan membandingkan atau menjumlahkan keduanya tanpa konversi 100.

## 2. Lokasi dan mode fulfillment
| Kebutuhan | Sumber |
| :--- | :--- |
| Mode | `store.location_mode`: `single` (No multi origin), `select` (Select origin), `nearest` (Nearest system). Bernilai `single` juga kalau lokasinya kurang dari 2 |
| Daftar gerai | `store.locations`: `id`, `name`, `address`, `area`, `is_default`, `pickup`, `latitude`, `longitude`, `hours` (`day`, `open`, `close`) |
| Lokasi aktif | `store.current_location` |
| Ambil di toko aktif | `store.pickup_enabled`, dan `pickup` per lokasi |
| Ganti lokasi | `PUT /api/storefront/location` dengan `{ "locationId": "..." }`, lalu muat ulang halaman |
| Lokasi terdekat | `POST /api/storefront/location/nearest` dengan `{ "latitude": n, "longitude": n }` → `nearest_warehouse_id`, lalu simpan dengan `PUT` di atas. `404` berarti tidak ditemukan |
| Stok di lokasi lain | `POST /api/storefront/products/<id produk>/stock` dengan `{ "variants": [{ "label": "Warna", "value": "Merah" }], "locationId": "..." }` → `{ item_id, stock }` |

- Petunjuk arah dibuat dari `latitude` dan `longitude`. Sembunyikan tautannya jika kosong.
- Stok lokasi lain butuh satu request per lokasi. Muat hanya saat popover dibuka.
- Mode `nearest` menyimpan satu lokasi. Kode storefront yang dibaca tidak memindahkan lokasi otomatis saat stok habis.
- **Memilih alamat di mode `nearest`:** pakai widget peta Jubelio (`store.map_url`) di dalam iframe. Pembeli mencari atau mengetuk titik, widget mengirim pesan `MAP_RESULT_UPDATE` berisi koordinat, lalu koordinat itu dikirim ke `/location/nearest`. Contoh lengkapnya ada di Arunika: `sections/location-bar.liquid` dan `assets/section-location.js`. Pertahankan logikanya dan ubah tampilannya.
- Kolom pencarian kecamatan buatan sendiri tidak punya endpoint. Pencarian alamat terjadi di dalam widget peta.
- Setelah lokasi berubah, produk yang tidak dijual di lokasi baru bisa 404. Arahkan pembeli ke semua produk, seperti di Arunika.

## 3. Keranjang
- Endpoint: `/cart.js`, `/cart/add.js` (mendukung `items: [...]`), `/cart/change.js`, `/cart/update.js`, `/cart/clear.js`. `sections` bisa diminta pada `add`, `change`, dan `update`.
- **Pemblokir checkout:** `cart.blocking_lines` berisi baris yang jumlahnya melebihi stok: `key`, `line`, `title`, `quantity`, `inventory_quantity`. Jika tidak kosong, nonaktifkan checkout di Cart Page dan Cart Drawer. `inventory_quantity` 0 berarti tidak tersedia di lokasi aktif.
- **Arunika 0.7.11 belum menonaktifkan tombol checkout.** Starter theme itu hanya menandai barisnya, jadi tambahkan di `main-cart.liquid` dan `cart-drawer.liquid`.
- Platform juga menolak checkout saat stok kurang, tetapi tema tetap harus memblokirnya lebih awal.
- Field lain: `cart.promotions`, `cart.total_discount`, `cart.order_discount`, `cart.tax`, `cart.platform_fee`, `cart.points_discount`.
- Baris hadiah promo: `item.instructions.can_update_quantity` dan `can_remove` bernilai `false`. Jangan beri stepper atau tombol hapus; ubah lewat flow Free Gift.

## 4. Promo, voucher, dan free gift di keranjang
Semuanya lewat `POST /api/storefront/cart/promotions`:

| Isi body | Hasil |
| :--- | :--- |
| `{}` | Daftar promo: `promotion_id`, `promotion_name`, `promotion_type`, `minimum_spending`, `is_overlap`, `voucher_code`, `product_reward`, `discount_reward`, `is_applicable`, `is_applied`, `promotion_tnc`. **Bisa langsung menerapkan promo otomatis**; kirim `"auto_apply": false` untuk hanya membaca |
| `{ "voucher_code": "KODE" }` | Hanya memvalidasi. Ambil `promotion_rewards[].promotion_id`, lalu terapkan dengan baris di bawah |
| `{ "promotions": [{ "promotion_id": "...", "voucher_code": "...", "items": [{ "item_id": "...", "qty": 1 }] }] }` | Menerapkan. Daftar ini **menggantikan** semua promo terpasang, jadi sertakan promo lama yang dipertahankan |

- `is_overlap: true` = `Bisa digabung`.
- Penolakan punya `reason`: `not_combinable`, `min_spend` (kadang disertai `minimum_spending` dan `shortfall`), atau `invalid`. Pakai `message` dari server.
- Free gift: `product_reward` dengan `reward_type: "product"` dan `rule_type: "include"`. Kuota = `qty` hadiah × kelipatan. Maksimal 20 promo per permintaan, 20 item berbeda per promo, dan 99 pcs per item.
- Contoh lengkap dialog promo dan pemilih hadiah ada di Arunika: `assets/promotions.js` dan `snippets/promo-dialog.liquid`. File itu juga memakai `/cart/promotions/reward-products` dan `/reward-items`, yang tidak ada di CLI 1.2.0, jadi uji di toko asli.
- Setelah menerapkan, ambil ulang `/cart.js` dan render ulang keranjang. Jangan menghitung total sendiri.

**Promo di PDP:** `product.promotions`, atau `POST /api/storefront/products/<handle>/promotions` dengan `{ "item_id": "<id varian>" }` saat varian berganti.

## 5. Produk dan ulasan
- Rating tersedia: `product.rating_average` dan `product.total_reviews`. Bernilai `nil` jika belum ada ulasan. Tampilkan hanya jika desainnya meminta.
- `product.reviews` hanya berisi **maksimal 12 ulasan terbaru**. Field-nya: `nama`, `tanggal`, `rating`, `teks`, `foto`, `fotos`. Tidak ada varian produk di field ini.
- Pagination, filter bintang, dan urutan ulasan di seluruh data **belum punya endpoint tema** di kontrak ini. Jangan membuat pagination palsu dari 12 data itu. Jika desain memintanya, cari contohnya di starter theme. Jika tidak ada, catat sebagai blocker owner.
- **Variant display (swatch)** diatur merchant di dashboard, jadi tema hanya membacanya:
  - Halaman produk: `option.display_mode` (`color`, `image`, `text`) dari `product.options_with_values`, lalu `value.swatch.color` atau `value.swatch.image`, dan `value.available`.
  - Kartu produk: `product.display_mode` dan `product.card_variant[]` (`display_label`, `color_hex`, `cover_image_url`).
  - `value.swatch` bisa kosong. Tampilkan teks nilainya, jangan lingkaran kosong. Jangan menebak warna dari nama seperti "Navy".
  - Swatch punya garis tepi supaya warna putih terlihat, nama nilai untuk pembaca layar, dan batas jumlah di kartu dengan sisa `+N`.
  - Contohnya ada di Arunika: `blocks/variant-picker.liquid` dan `snippets/product-card.liquid`.
- **Menu:** `linklists[section.settings.menu].links`, sampai tiga tingkat lewat `link.links`. Header desktop dan mobile harus menampilkan ketiganya.
- Filter koleksi: `collection.filters`. `search.filters` selalu kosong.
- `product.metafields` hanya berisi data rating dan filter `metafield` mengembalikan `null` di versi CLI ini. Konten `custom.*` selalu opsional: sediakan sumber cadangan dari setting section, dan sembunyikan elemennya jika kosong.

## 6. Data toko
- FAQ: `store.faq` (`question`, `answer`, `group`). Halamannya `/pages/faq`.
- Syarat & Ketentuan: `shop.terms_of_service`, halamannya `/policies/terms-of-service`, dirender dengan template `page`. Isi pasal berasal dari dashboard. Jangan menyalin pasal contoh dari prototipe ke tema.
- WhatsApp: `store.whatsapp` (`active`, `number`, `url`). Jangan membuat setting nomor WhatsApp sendiri; `jstore theme test` memeriksanya.
- Tidak tersedia: langganan (`selling_plan`), app block Shopify, dan pilihan negara atau mata uang.
- Pembanding produk tidak punya endpoint khusus. Simpan pilihan di browser dan ambil datanya dari halaman produk.

## 7. Halaman platform
Checkout, sign in, akun, pesanan, alamat, ulasan, wishlist, dan invoice **tidak** dirender Liquid tema. Hanya gayanya yang bisa disesuaikan, lewat `<theme-dir>/assets/platform.css`. Ikuti `platform-pages.md`.
