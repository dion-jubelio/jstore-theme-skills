# Theme Brief & README Authoring Standard

Gunakan panduan ini untuk menuliskan hasil riset ke `docs/BRIEF.md` dan `README.md` di repo aktif.

## 1. Menulis `docs/BRIEF.md`
Pakai susunan di `brief-template.md`. Jika repo sudah punya `docs/BRIEF.md` berstatus `BELUM DIISI`, ganti dengan susunan itu. Jangan mengubah nama atau urutan bagiannya, karena tahap desain membacanya berdasarkan judul tersebut.

- **Isi dengan nilai konkret**, bukan kata sifat. Tulis `#1F1B16`, bukan "cokelat tua". Tulis `4:5`, bukan "portrait".
- **Jangan mengarang untuk menutup bagian kosong.** Tulis `Belum diketahui` dan masukkan pertanyaannya ke bagian 6.
- **Warna:** Hex valid, dan kontras teks serta tombol terhadap latarnya minimal 4,5:1. Hitung, jangan dikira-kira.
- **Font:** Pasangan Google Fonts nyata beserta berat yang dipakai dan karakter penggunaannya.
- **Halaman:** Setiap halaman dari `<theme-dir>/templates/` punya baris sendiri dengan urutan section dan komponen kunci, misalnya `Hero Split 50/50` atau `USP Bar 4 Poin`. Semua halaman didesain sekaligus, jadi halaman yang tidak tertulis akan ditebak.
- **Pembanding produk:** Tulis `Perlu` hanya jika pembeli kategori ini membandingkan spesifikasi sebelum membeli. Beri alasan satu kalimat, dan owner yang memutuskan.
- **Mode fulfillment:** Tanyakan ke owner mode mana yang dipakai di demo. Jangan memilih sendiri.
- **Referensi:** URL yang sudah dibuka di sesi ini, platform, elemen yang diadaptasi, dan hal yang dihindari.
- **Satu arah utama.** Opsi alternatif cukup satu paragraf di ringkasan chat, jangan dicampur ke dalam brief.

Jika analisis tiap situs panjang, simpan di `docs/REFERENCES.md` dan tautkan dari bagian 5.

## 2. Memperbarui `README.md`
- Ganti judul dan deskripsi template menjadi nama tema, kategori, target pembeli, dan ringkasan arah desain.
- Tambahkan **Roadmap Halaman**: checklist halaman dari bagian 3 brief.
- **Wajib dipertahankan:** bagian **Skrip Tersedia**, **Struktur Repositori**, perintah `jstore`, dan catatan keamanan tentang larangan `jstore theme publish`. Jika judul bagiannya berbeda, pertahankan isinya.

## 3. Serah Terima
- Ubah status brief menjadi `SIAP DITINJAU`.
- Tampilkan ringkasan di chat: arah visual, palet, pasangan font, referensi utama, dan pertanyaan yang belum terjawab.
- Minta persetujuan owner. Tahap desain baru mulai setelah statusnya `DISETUJUI`.
