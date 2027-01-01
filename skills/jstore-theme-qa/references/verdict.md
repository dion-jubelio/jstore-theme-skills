# Verdict & Format Laporan

## 1. Menentukan Verdict
Pakai baris pertama yang cocok:

| Kondisi | Verdict |
| :--- | :--- |
| Masih ada Blocker setelah putaran revisi ke-2 | **ESCALATE** |
| Ada Blocker yang bisa diperbaiki di kode | **REQUEST CHANGES** |
| Ada yang butuh keputusan owner: blocker owner, desain bertentangan dengan batas platform, atau pengujian yang butuh izin | **ESCALATE** |
| Masih ada `BELUM DICEK` yang bisa kamu periksa sendiri | Selesaikan dulu, jangan beri verdict |
| Tidak ada Blocker dan semua sudah dicek | **PASS** |

- PR satu toko baru PASS jika semua halaman dan audit lintas halaman PASS.
- Jika pengujian di toko asli tidak diizinkan, sebutkan risikonya di ESCALATE. Setelah owner menerima risikonya **di chat**, verdict boleh PASS dengan risiko itu tercatat di laporan.
- REQUEST CHANGES tetap mencantumkan hal yang butuh keputusan owner, supaya keduanya bisa dikerjakan bersamaan.

## 2. Blocker atau Catatan Minor
**Blocker:**
- Error atau warning baru di `theme check` atau `theme test` dibanding branch utama.
- Halaman atau section di `INDEX.md` belum dibuat atau belum terpasang.
- `_prototypes/` berubah, atau ada file sementara dan rahasia yang ikut masuk.
- Teks, warna, atau gambar utama hardcode, `presets` hilang, atau setting salah tipe.
- Tampilan berbeda jelas dari prototipe tanpa catatan yang disetujui owner.
- Overflow horizontal, console error, gambar pecah, atau tombol penting tertutup.
- XSS, CSS global bocor, atau data palsu yang tampil sebagai data asli.
- Mode fulfillment salah, checkout aktif saat stok kurang, atau harga salah.

**Catatan minor:** tidak menghalangi merchant mengedit atau pembeli berbelanja. Contohnya penamaan, kerapian kode, dan selisih kecil.

Setiap Blocker wajib punya bukti yang bisa diulang: file dan baris, output CLI, atau langkah dan viewport. Jika buktinya belum ada, itu dugaan. Periksa lagi atau pindahkan ke catatan minor.

## 3. Format Laporan
```markdown
## QA Verdict: [PASS / REQUEST CHANGES / ESCALATE]
- **PR / Branch:** `<nama-branch>`
- **Commit yang Diaudit:** `<sha>`
- **Acuan Desain:** `_prototypes/INDEX.md` atau `_prototypes/<slug>/handoff.md`

### Verdict per Halaman (mode satu toko)
| Halaman | Tahap 2 | Tahap 3 | Putaran revisi (0-2) | Verdict |
| :--- | :--- | :--- | :--- | :--- |
| Global | | | | |
| Beranda | | | | |
| Lintas halaman | | | | |

### Ringkasan 3 Tahap
- **Tahap 1 (CLI & Scope):** [PASS / FAIL] `theme check`: ..., `theme test`: ..., pemindai: ...
- **Tahap 2 (Builder & Schema):** [PASS / FAIL / BELUM DICEK]
- **Tahap 3 (Tampilan, Fungsi, Keamanan, Performa):** [PASS / FAIL / BELUM DICEK]

### Cara Fungsi Toko Diuji
| Fungsi | Cara | Hasil |
| :--- | :--- | :--- |
| Mode single / select / nearest | Preview lokal | |
| Checkout saat stok kurang | Toko asli / DICEK DARI KODE | |
| Gaya halaman platform | Preview lokal / DICEK DARI KODE | |
| Promo, voucher, free gift | Toko asli / BELUM DICEK | |

### Daftar Blocker (Wajib Diperbaiki)
1. **[Halaman] [File & Baris/Selector]:** Masalah, bukti, dan saran perbaikan.

### Catatan Minor (Opsional, Non-Blocking)
- ...

### Error Bawaan & Risiko yang Diterima Owner
- ...

### Tindak Lanjut
- [Jika PASS]: PR siap di-merge owner, lalu owner mengunggah draft dari branch utama.
- [Jika REQUEST CHANGES]: Buka sesi `jstore-theme-build` dan tempel verdict ini. Perbaiki hanya halaman yang disebut.
- [Jika ESCALATE]: Keputusan yang dibutuhkan dari owner: ...
```
