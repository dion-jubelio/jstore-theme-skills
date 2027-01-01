# Mengisi Dashboard

## 1. Pastikan Toko yang Benar
| Yang dicek | Nilai staging |
| :--- | :--- |
| Dashboard | `<alamat-dashboard-staging>` |
| Toko | `<alamat-toko-staging>` |

- Alamat asli sengaja tidak ditulis karena repo skill ini public. Minta kedua alamat itu ke owner di chat sebelum membuka dashboard. Jangan menebaknya.
- Jika alamat di browser berbeda dari yang diberikan owner, berhenti dan minta konfirmasi sebelum menyimpan apa pun.
- Cocokkan nama toko di dashboard dengan nama yang disetujui owner. Cek lagi setiap kali sesi login berganti.
- Catat alamat dashboard, alamat toko, dan nama toko di bagian atas `content/STATUS.md`.

## 2. Pilih Jalur
1. **Open API**, hanya jika owner memberi dokumentasinya dan API key ada di environment variable. Jangan menebak endpoint, dan jangan memakai endpoint internal yang terlihat di Network browser.
2. **Impor file** di dashboard, jika tersedia untuk jenis konten itu. Unduh templatenya dulu dan ikuti kolomnya.
3. **Mengisi form lewat browser.** Jalur default.

Kelompok konten yang berbeda boleh memakai jalur yang berbeda.

## 3. Urutan
1. **Lokasi**, karena stok diisi per lokasi.
2. **Koleksi**, karena produk membutuhkannya. Jika dashboard mengatur sebaliknya, buat produk lebih dulu.
3. **Satu produk percobaan** lengkap dengan varian, stok, dan foto. Buka di toko, lalu cek harga, pilihan varian, foto, dan stok di setiap lokasi.
4. **Variant display**, lalu cek swatch di produk percobaan.
5. **Produk sisanya.** Jika ada nilai opsi baru, lengkapi variant display.
6. **Kategori blog**, lalu **artikel**.
7. **Custom page.**
8. **Menu navigasi.**
9. **Uji mode fulfillment.**

Format dan aturan lokasi, variant display, menu, dan uji mode ada di `store-setup.md`.

## 4. Cara Kerja di Browser
- Owner login sendiri. Tunggu sampai dashboard terbuka.
- Pelajari form-nya sekali di item pertama: kolom wajib, format harga, cara menambah varian, dan batas ukuran foto. Catat di `STATUS.md` supaya item berikutnya lebih cepat.
- Baca isi halaman untuk menemukan kolom. Jangan mengandalkan posisi klik yang dihafal.
- Setelah menyimpan, pastikan item muncul di daftar. Pesan sukses saja tidak cukup.
- **Jika hasil simpan tidak jelas, cari dulu di daftar sebelum mencoba lagi**, supaya tidak dobel.
- Jika item yang sama gagal dua kali, lewati, catat pesan errornya, dan lanjutkan. Jika tiga item berturut-turut gagal, berhenti dan laporkan.
- Terbitkan konten supaya terlihat di toko demo.

## 5. `content/STATUS.md`
Perbarui **setelah setiap item**, bukan di akhir:

```markdown
# Status Konten
- Dashboard: ... | Toko: ... | Nama toko: ...
- Catatan form: ...
- Mode fulfillment awal: ... | akhir: ...
- Isi menu sebelum diubah: ...

| Jenis | Handle | ID / URL di dashboard | Status | Catatan |
| :--- | :--- | :--- | :--- | :--- |
| Produk | kemeja-linen-sagara | ... | Dicek di toko | |
```

Status: `Ditulis`, `Tersimpan`, `Dicek di toko`, atau `Gagal`.

Sebelum membuat item, cek tabel ini dan daftar di dashboard. Jika sudah ada, lewati. Handle di toko bisa berbeda dari rencana, jadi catat handle yang sebenarnya dan perbarui tautan di artikel dan halaman.
