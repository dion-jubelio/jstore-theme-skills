# Standar Schema Theme Builder

Gunakan panduan ini saat menyusun blok `{% schema %}` pada setiap `sections/*.liquid` maupun saat memperbarui `config/settings_schema.json`.

## 1. Struktur Wajib `{% schema %}`
Setiap section baru **wajib** memiliki:
- `name`: Nama section yang jelas bagi merchant (gunakan key translasi `t:...` atau Bahasa Indonesia yang konsisten dengan starter theme).
- `tag` & `class`: Tag semantik (`section`) dan class wrapper yang konsisten.
- `settings`: Dikelompokkan secara logis menggunakan tipe `header` (misal: **Konten**, **Media**, **Tampilan & Warna**, **Jarak / Spacing**).
- `blocks`: Wajib dipakai untuk elemen berulang (kartu fitur, slide, item FAQ, kolom footer) dengan `limit` yang masuk akal agar layout tidak rusak.
- `presets`: **WAJIB ADA** (kecuali header, footer, dan section utama template seperti produk, koleksi, keranjang, pencarian, dan 404) agar section muncul di menu *"Add Section"* pada Theme Builder, lengkap dengan `blocks` default yang sudah terisi teks contoh realistis.

## 2. Aturan Kualitas Kontrol Merchant
- **Nilai Default Realistis:** Jangan biarkan `default` kosong pada teks utama, warna, atau padding. Saat merchant menekan *"Add Section"*, tampilan awal di preview harus langsung terlihat bagus dan siap pakai.
- **Rentang Aman (`range`):** Salin `min`, `max`, `step`, `unit`, dan `default` dari `handoff.md` (misal padding `0–120px`, step `4px`). Jangan beri nilai ekstrem yang bisa merusak tata letak.
- **Label & Info Jelas:** Beri `label` yang dipahami non-teknis (contoh: *"Gambar Banner Mobile"*, bukan *"Img Mob"*) dan tambahkan field `info` untuk rasio gambar ideal (contoh: *"Rekomendasi rasio 4:5 (800x1000px)"*).
- **Konsistensi Tipe Input:** Cocokkan setiap tipe `setting` (`text`, `textarea`, `richtext`, `image_picker`, `url`, `color`, `range`, `select`, `checkbox`, `product`, `collection`, dll.) dengan tipe yang terkonfirmasi didukung oleh starter theme & `jstore theme check`. Jika ada tipe dari `handoff.md` yang belum didukung, gunakan alternatif paling aman dan catat alasannya di deskripsi PR.
- **Tidak Ada Setting Mati:** Setiap setting harus dibaca di Liquid. `jstore theme check` memberi peringatan `CHECK_SETTING_UNUSED`.
- **Semua Pilihan Harus Jalan:** `jstore theme test` merender setiap preset section serta setiap pilihan `select` dan `checkbox` di theme settings.

## 3. Pengaturan Global vs Lokal
- **Global (`config/settings_schema.json`):** Hanya untuk nilai di `_prototypes/global/tokens.css` (warna brand utama, tipografi, radius, skala spacing) atau pengaturan keranjang yang memengaruhi seluruh toko. Pakai ulang key starter theme kalau artinya sama. Jangan penuhi global settings dengan kontrol spesifik satu section.
- **Lokal (`section.settings`):** Semua konten teks, banner, jumlah kolom, perataan, dan override warna/padding per section. Default override warna harus mengikuti nilai global, supaya perubahan warna brand berlaku di semua halaman.

## 4. Standar `locales/*.json`
- Seluruh label UI statis (`data-i18n`) wajib masuk ke file `locales/*.default.json` yang aktif (dan file bahasa lain jika aktif). Pakai key dari `data-i18n` apa adanya. Untuk label baru yang tidak ada di prototipe, pakai `sections.<slug>.<key>`.
- Label schema (`t:...`) ada di `locales/*.default.schema.json`, sedangkan teks storefront (`| t`) ada di `locales/*.default.json`.
- Pastikan tidak ada kunci duplikat atau JSON tidak valid (tanpa trailing comma).
