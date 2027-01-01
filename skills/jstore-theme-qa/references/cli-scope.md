# Tahap 1: CLI & Scope

Hanya error CLI baru (bagian 2) yang menghentikan audit. Temuan di bagian 1, 3, dan 4 dicatat, lalu audit dilanjutkan supaya semua masalah terkirim dalam satu putaran.

## 1. Pemeriksaan Scope Perubahan (Git Diff)
Periksa daftar file yang berubah di PR:
- **Larangan Sentuh `_prototypes/`:** Pastikan tidak ada modifikasi atau penghapusan pada folder `_prototypes/`.
- **Bebas File Sampah:** Pastikan tidak ada file prototipe, screenshot sementara, `.env`, atau `node_modules` yang masuk ke dalam direktori tema target `--path`.
- **Branch Aman:** Pastikan perubahan dikerjakan di branch fitur (`feat/*`, `fix/*`, `chore/*`) dan target merge sesuai branch integrasi repositori aktif (bukan push langsung tanpa review).
- **Kelengkapan (mode satu toko):** Setiap halaman di `_prototypes/INDEX.md` ada di tabel status PR, dan setiap `data-section` di `index.html` punya file `sections/<id>.liquid` serta terpasang di `templates/*.json` atau `sections/*-group.json`. Section yang ditandai sebagai blocker owner tidak dihitung gagal di sini; tandai ESCALATE.
- **Satu halaman bukan satu section:** Tolak jika seluruh isi halaman digabung dalam satu file section.

## 2. Validasi Deterministik CLI
Jalankan di worktree PR dan di worktree branch utama:
1. `jstore theme check --path <theme-dir>`
2. `jstore theme test --path <theme-dir>`

Kriteria lulus:
- `theme test` selesai dengan exit code `0`, tanpa error sintaks Liquid, JSON tidak valid, manifest rusak, atau referensi snippet/asset yang hilang.
- Jika masih ada error, bandingkan dengan hasil di branch utama. Error yang sudah ada di sana dan tidak terkait PR dicatat sebagai error bawaan dan dilaporkan ke owner, bukan Blocker. Error baru selalu Blocker.
- **Jangan hanya melihat exit code `theme check`.** Perintah itu tetap `0` saat ada warning, sedangkan `theme test` gagal. Warning baru juga Blocker.

## 3. Kebersihan Kode Dasar
- Pastikan tidak ada sisa `PREVIEW MOCK DATA` atau data contoh dari prototipe.
- Pastikan tidak ada penggunaan tag deprecated seperti `{% include %}` (wajib `{% render %}`).

## 4. Cacat yang Lolos dari CLI
`theme check` dan `theme test` bisa hijau walaupun tema punya XSS, teks hardcode, setting boolean bertipe `text`, library dari CDN, atau section tanpa `presets`. Jalankan pemindai ini, dengan branch utama sebagai pembanding supaya hanya temuan baru yang muncul:

```bash
node <folder-skill>/scripts/scan.mjs <theme-dir PR> <theme-dir branch utama>
```

- Hasilnya **kandidat**, bukan vonis. Buka barisnya dulu, lalu nilai.
- `tanpa-presets` wajar untuk header, footer, dan section utama template.
- `teks-hardcode` wajar untuk nama merek seperti Shopee atau Tokopedia.
- `liquid-tanpa-json-di-script` wajar jika nilainya sudah berupa JSON, misalnya hasil `capture` dengan `| json`.
- Nol kandidat bukan berarti aman. Tahap 2 dan 3 tetap dijalankan.
