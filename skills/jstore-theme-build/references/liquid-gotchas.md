# Jubelio Store Liquid 2.0 & Theme Builder Gotchas

> Owner menambahkan isi dari "Usulan catatan" di laporan. Untuk data toko, lokasi, promo, dan ulasan, lihat `platform-contract.md`.

- Selalu verifikasi dukungan tag, filter, dan tipe input schema pada tema starter yang sudah terpasang sebelum memakai fitur spesifik Shopify yang jarang dipakai.
- Gunakan `{{ section.id }}` sebagai scope CSS/DOM agar satu section yang dipasang dua kali di halaman yang sama tidak saling bentrok.
- Pastikan semua gambar memakai filter `image_url` dengan atribut `width`, `height`, `alt`, dan `loading="lazy"` (kecuali gambar Hero above-the-fold: gunakan `loading="eager"` dan `fetchpriority="high"`).
- Jangan gunakan `{% include %}` (deprecated); selalu gunakan `{% render 'nama-snippet', ... %}`.
- Semua key translasi `| t` di Liquid wajib terdaftar di `locales/*.default.json` yang aktif, dan label `"t:..."` di `{% schema %}` di `locales/*.default.schema.json`, agar tidak muncul error *translation missing*.
- [2026-12-26] **Urutan evaluasi filter Liquid (`| t` & aritmetika/string):** Filter selalu berjalan kiri-ke-kanan pada output sebelumnya. Jangan menulis `{{ 'key' | t: pct: a | minus: b }}` (filter `minus` diterapkan ke string hasil `| t`), `'{"k":"' | append: 'key' | t` (`append` jalan sebelum `| t`), atau `w | divided_by: obj.aspect_ratio | default: 3` (`default` jalan setelah pembagian). Selalu `{% assign %}` nilai terhitung/terformat (`| money`, `aspect_ratio | default: 3`, atau hasil `| t | json` di dalam `{% capture %}`) sebelum masuk ke `| t:` atau atribut `data-*`.
- [2026-12-26] **JSON array di loop Liquid dengan `{% continue %}`:** Jangan gunakan `{% unless forloop.last %},{% endunless %}` bila ada `{% continue %}` (mis. skip item `available == false`), karena menghasilkan trailing comma (`, ]`) jika item terakhir di-skip. Gunakan flag `{% assign emitted = false %}` lalu cetak `{% if emitted %},{% endif %}` sebelum setiap item valid dan set `{% assign emitted = true %}`.
