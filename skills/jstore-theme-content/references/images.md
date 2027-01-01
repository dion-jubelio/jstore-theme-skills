# Foto Produk

## 1. Urutan Alat
Pakai yang pertama tersedia, dan pakai alat yang sama sampai selesai supaya gayanya seragam.

1. **Generator gambar bawaan agent**, jika ada.
2. **Gemini API**, jika environment variable `GEMINI_API_KEY` terisi. Lihat bagian 3.
3. **Aplikasi Gemini di browser.** Lihat bagian 4.
4. **Tidak ada yang bisa:** selesaikan semua konten tanpa foto, lalu berikan daftar prompt kepada owner. Jangan mengambil foto dari toko lain atau hasil pencarian.

Cek ketersediaan dengan mencoba satu foto. Jangan menganggap sebuah alat ada hanya karena namanya disebut di sini.

## 2. Gaya yang Konsisten
- Tulis satu **kalimat gaya** untuk seluruh toko dari arah visual brief: latar, arah cahaya, sudut kamera, suasana, dan palet. Tempelkan di semua prompt.
- Pola prompt: `[produk + bahan + warna + bentuk], [kalimat gaya], [jenis foto], [rasio], tanpa teks, tanpa logo, tanpa watermark`.
- Rasio mengikuti kartu produk di desain. Semua foto utama memakai rasio yang sama.
- Foto pertama selalu produk utuh dengan latar bersih. Foto berikutnya: detail bahan, sudut lain, dan suasana pemakaian.
- Untuk foto kedua dan seterusnya, sertakan foto pertama sebagai acuan supaya produknya tetap sama.
- Warna varian harus cocok dengan nama variannya.

**Periksa setiap foto dengan melihatnya:** bentuk produk wajar, tangan dan wajah normal, tidak ada teks acak atau logo, dan produknya sama dengan foto pertama. Buat ulang jika gagal, maksimal 3 kali, lalu catat.

**Berkas:** WebP atau JPG, sisi panjang sekitar 1600px, di bawah 1 MB. Kecilkan sebelum diunggah.

Jika aplikasi memberi watermark yang terlihat, jangan menghapusnya. Pakai alat lain atau beri tahu owner.

## 3. Gemini API
```bash
node <folder-skill>/scripts/gemini-image.mjs --list
node <folder-skill>/scripts/gemini-image.mjs --model <id-model> --prompt "..." --out content/images/<handle>-1 [--ref <foto-acuan>] [--ratio 4:5]
```

- Nama model sering berubah. Ambil dari `--list`, jangan menebak.
- Gambar lewat API bisa berbayar. Sebutkan jumlah foto dan model kepada owner di langkah persetujuan, sebelum membuat semuanya.
- Jika muncul error kuota atau tagihan, berhenti dan laporkan. Jangan mencoba berulang-ulang.

## 4. Gemini di Browser
1. Buka `https://gemini.google.com`. Utamakan Chrome milik owner yang sudah login.
2. Jika belum login, minta owner login sendiri di jendela itu, lalu tunggu. Jangan mengetik email, password, atau OTP.
3. Google dapat menolak login di browser yang dikendalikan otomatis. Jika muncul pesan browser tidak aman, **jangan mencari cara mengakalinya.** Minta owner memakai Chrome biasa, atau pindah ke alat lain.
4. Verifikasi manusia (CAPTCHA) diselesaikan owner.
5. Satu percakapan untuk satu produk. Unduh ukuran penuh, lalu ganti namanya sesuai `content/`.
6. Jika batas harian tercapai, simpan progres di `STATUS.md`, laporkan, dan lanjutkan saat owner meminta.
