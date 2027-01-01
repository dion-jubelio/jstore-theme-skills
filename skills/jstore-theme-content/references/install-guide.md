# Panduan Install Tema

Halaman ini dibaca merchant yang akan memakai tema. Pembacanya bukan developer.

## 1. Kumpulkan Fakta Dulu
- **Jalankan sendiri alurnya di dashboard staging** sejauh yang boleh: membuka daftar tema, melihat tema, dan membuka Theme Editor. Catat nama menu dan tombol persis seperti di layar.
- Jangan mem-publish, menghapus, atau mengganti tema aktif. Untuk langkah itu, catat nama tombolnya tanpa menekannya.
- Ambil nama setting dari `config/settings_schema.json` dan `locales/*.default.schema.json`, dan nama section dari `sections/*.liquid`.
- Ambil versi dari `jstore-theme.json`.
- Langkah yang tidak bisa dipastikan ditandai `[PERLU DIKONFIRMASI OWNER]` di `content/pages.json`. Halaman tidak boleh diterbitkan selama tanda itu masih ada.

Jangan menulis perintah CLI di halaman ini, kecuali owner mengatakan pembacanya developer.

## 2. Isi Halaman
1. **Sebelum mulai:** yang perlu disiapkan, seperti logo, warna brand, produk, dan foto dengan ukurannya.
2. **Memasang tema:** dari membuka dashboard sampai tema masuk ke daftar.
3. **Pengaturan awal:** logo, warna, font, dan menu.
4. **Menyusun beranda:** menambah, mengurutkan, dan menyembunyikan section, lalu memilih koleksi.
5. **Fitur khusus tema ini:** cara mengaktifkan dan mengisinya.
6. **Halaman lain:** produk, koleksi, blog, FAQ, dan Syarat & Ketentuan.
7. **Cek sebelum publish:** daftar singkat di HP dan desktop.
8. **Publish dan kembali ke tema lama.**
9. **Masalah umum:** minimal 5, dari masalah yang benar-benar mungkin terjadi di tema ini.
10. **Bantuan:** kontak dari owner. Jangan mengarang nomor atau email.

## 3. Aturan Tulisan
- Satu langkah = satu tindakan. Nama menu dan tombol ditebalkan.
- Tambahkan screenshot untuk langkah yang membingungkan. Pastikan tidak ada email, token, data pelanggan, atau data toko lain di dalamnya.
- Jika panjangnya lebih dari sekitar 1.200 kata, pisahkan bagian fitur khusus menjadi artikel blog dan tautkan. Artikel itu dihitung dalam minimum 5 artikel.

## 4. Uji
Ikuti panduan itu dari awal seperti merchant baru, tanpa mem-publish. Setiap langkah yang tidak cocok dengan layar harus diperbaiki.
