# Visual Reference Extraction & Adaptation

Gunakan panduan ini saat user melampirkan screenshot website, desain Figma, atau menyebutkan brand acuan sebagai referensi tampilan.

## 1. Bedah Anatomi Referensi (Sebelum Membuat Artboard)
Analisis 5 elemen ini secara sistematis dari gambar/referensi:
1. **Struktur Grid & Rasio:** Berapa kolom di desktop/mobile, rasio gambar (1:1, 3:4, 4:5, 16:9), lebar max-container, dan proporsi split (misal 50/50 atau 60/40).
2. **Ritme Spacing:** Jarak vertikal antar section, padding internal kartu, dan kepadatan whitespace (lega/editorial vs padat/katalog).
3. **Skala Tipografi:** Kontras ukuran antara Display/H1, H2, dan Body; penggunaan uppercase/letter-spacing pada label kecil; bobot font (regular vs semibold/bold).
4. **Surface & Framing:** Gaya sudut (sharp `0px`, subtle `4–8px`, atau pill), penggunaan garis hairline (`1px`), background kontras antar section, dan ada/tidaknya elevasi shadow.
5. **Pola Interaksi:** Letak tombol CTA, gaya hover, badge, dan cara navigasi/filter ditampilkan.

Jika referensi hanya menunjukkan desktop atau hanya mobile, rancang versi yang tidak terlihat sendiri dan sebutkan ke owner bahwa bagian itu bukan dari referensi.

## 2. Aturan Adaptasi Brand
- **Default (Adaptasi Brand):** Ambil *kerangka layout, proporsi, dan rasa visual* dari referensi, lalu terapkan **warna, font, dan tone dari `docs/BRIEF.md`** serta copywriting Bahasa Indonesia yang relevan dengan produk toko.
- **Pengecualian:** Hanya ikut memakai palet warna atau font referensi jika user secara eksplisit meminta (misal: *"ikutin persis warna dan font di screenshot ini"*).
- **Jangan Menjiplak Mentah:** Ganti seluruh nama brand, teks bahasa asing, foto berlogo pihak lain, dan link navigasi milik referensi.
- **Flow tetap milik sendiri:** Jika referensi menampilkan flow yang bertentangan dengan `storefront-standards.md` (misalnya rata-rata rating atau metode pengambilan di keranjang), ikuti standar itu dan sebutkan ke owner.

## 3. Pemetaan ke Kanvas dan Modularitas Jubelio Store
- Hasil adaptasi tetap mengikuti `canvas.md`: satu halaman = satu artboard, mobile di sebelah desktop, semuanya dalam satu kanvas.
- Pecah referensi halaman penuh menjadi daftar section modular (contoh: `Announcement Bar` → `Hero Split` → `Featured Grid` → `Editorial Story` → `Testimonials`). Susun berurutan di dalam artboard halaman itu, bukan sebagai artboard terpisah per section.
- Catat di ringkasan mana bagian yang sebaiknya menjadi `section.settings` (statis per section) dan mana yang wajib menjadi `blocks` (berulang/bisa di-drag). Atribut `data-*` baru ditambahkan saat handoff, bukan di artboard.

## 4. Output ke User
Sebelum atau bersamaan dengan menampilkan kanvas, rangkum singkat (3–4 baris) elemen apa saja yang diambil dari referensi dan penyesuaian apa yang diterapkan agar selaras dengan identitas brand serta mobile UX.
