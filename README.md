# jstore-theme-skills

Skill AI agent (Claude Code, Codex, Cursor, Antigravity, dan lainnya) untuk membuat tema Jubelio Store, dari riset, isi toko demo, sampai audit PR.

Sumber tunggal: ubah di repo ini, jangan di folder hasil instalasi.

## Daftar skill

| Skill | Tahap | Hasil | Butuh |
| :--- | :--- | :--- | :--- |
| [`jstore-theme-research`](skills/jstore-theme-research/SKILL.md) | Riset & brief | `docs/BRIEF.md`, `docs/REFERENCES.md`, `README.md` tema | Pencarian web dan browser |
| [`jstore-theme-design`](skills/jstore-theme-design/SKILL.md) | Desain kanvas & handoff | Kanvas multi-halaman, lalu `_prototypes/` | Open Artifacts, atau tipe Design bawaan aplikasi |
| [`jstore-theme-build`](skills/jstore-theme-build/SKILL.md) | Implementasi Liquid & PR | Kode tema dan PR | CLI `jstore`, Node.js, browser |
| [`jstore-theme-content`](skills/jstore-theme-content/SKILL.md) | Isi toko demo | `content/`, lalu produk, koleksi, blog, halaman, menu, lokasi, swatch, dan foto di toko staging | Browser dengan login dashboard oleh owner, Node.js, generator gambar atau Gemini |
| [`jstore-theme-qa`](skills/jstore-theme-qa/SKILL.md) | Audit PR & verdict | PASS, REQUEST CHANGES, atau ESCALATE | CLI `jstore`, Node.js, browser |

## Pasang

Butuh Node.js dan Git. Tidak perlu akun GitHub.

```bash
npx skills add dion-jubelio/jstore-theme-skills
```

Installer akan menanyakan:

1. **Skill** yang dipasang. Tekan `ctrl+a` untuk memilih semua.
2. **Agent** tujuan. Dilewati jika hanya satu agent yang terdeteksi.
3. **Lokasi:** Project (folder ini saja) atau Global (semua proyek).
4. **Metode:** Symlink (disarankan) atau Copy. Di Windows, pilih Copy jika symlink ditolak.

Urutan pertanyaan bisa sedikit berbeda.

### Tanpa pertanyaan

```bash
npx skills add dion-jubelio/jstore-theme-skills -g -s '*' -y
```

- Pilih agent sendiri: tambahkan `-a claude-code codex`, atau `-a '*'` untuk semua agent.
- Pasang di proyek: ganti `-g` dengan `-p`.
- Salin file, bukan symlink: tambahkan `--copy`.

## Mulai tema baru

Disarankan memakai [jstore-theme-template](https://github.com/dion-jubelio/jstore-theme-template). Isinya sudah mengikuti alur skill ini: aturan agent di `AGENTS.md`, brief kosong di `docs/BRIEF.md`, folder `_prototypes/`, template PR, dan skrip npm.

1. Buka template, klik **Use this template**, lalu clone repo barunya.
2. Di folder repo, unduh starter theme Arunika dan pastikan validasinya lulus:

   ```bash
   jstore theme init theme
   npm run validate
   ```

3. Isi bagian **0. Konfigurasi Proyek** di `AGENTS.md`. Biarkan `docs/BRIEF.md`, karena tahap riset yang mengisinya.
4. Commit dan push, lalu mulai dari tahap riset di bawah.

Repo tema yang sudah ada tetap bisa dipakai tanpa template.

## Pakai

Jalankan di repo tema. Buka sesi baru untuk setiap tahap. Ini wajib untuk QA, supaya agent tidak mengaudit kodenya sendiri.

1. **Riset.** Panggil `jstore-theme-research`, misalnya: "Riset referensi dan susun brief untuk tema skincare."
   Tinjau `docs/BRIEF.md`, lalu nyatakan setuju agar statusnya menjadi `DISETUJUI`.
2. **Desain.** Panggil `jstore-theme-design`, misalnya: "Desain semua halaman sesuai brief."
   Revisi di kanvas. Setelah kamu setuju, hasilnya diekspor ke `_prototypes/`.
3. **Implementasi.** Panggil `jstore-theme-build`, misalnya: "Implementasikan semua halaman di `_prototypes/`."
   Hasilnya satu PR yang siap diaudit. Gaya checkout, akun, dan sign in juga disesuaikan di tahap ini.
4. **Isi toko demo.** Panggil `jstore-theme-content`, misalnya: "Isi toko staging dengan konten demo sesuai brief."
   Boleh berjalan bersamaan dengan implementasi di sesi lain, asalkan selesai sebelum QA. Hanya untuk toko staging.
5. **QA.** Panggil `jstore-theme-qa`, misalnya: "Audit PR #12."
   Jika hasilnya REQUEST CHANGES, tempel verdict ke sesi `jstore-theme-build`, lalu audit ulang. Maksimal 2 putaran revisi.

Merge dan publish tema tetap dilakukan owner. Login ke toko asli untuk menguji promo, voucher, atau checkout juga butuh izin owner.

## Perbarui

```bash
npx skills update -g -y              # instalasi Global
npx skills update -p -y              # instalasi Project, jalankan di folder proyeknya
```

Tambahkan `--discover` untuk sekaligus memasang skill baru dari repo ini. Perintah ini memperbarui semua skill di lokasi tersebut, bukan hanya dari repo ini.

### Jika update tidak masuk

`skills update` kadang melaporkan "up to date" padahal versi baru sudah ada di GitHub. Pasang ulang dengan perintah ini:

```bash
npx skills add dion-jubelio/jstore-theme-skills -g -s '*' -y
```

- Instalasi Project: ganti `-g` dengan `-p`, lalu jalankan di folder proyeknya.
- Agent tertentu: tambahkan `-a`, misalnya `-a claude-code codex antigravity`.
- Perubahan yang dibuat langsung di folder hasil instalasi akan tertimpa.

Setelah itu, buka sesi agent baru supaya versi terbaru terbaca.

## Ubah skill

Tiap skill ada di `skills/<nama>/`: `SKILL.md` berisi alur dan batasan, `references/` berisi panduan rinci, dan `scripts/` berisi alat bantu.

`scan.mjs`, `preview-mode.mjs`, dan `platform-preview.mjs` ada di `jstore-theme-build` dan `jstore-theme-qa` dengan isi yang sama. Jika salah satu diubah, salin ke yang lain.

Jika laporan agent memuat **Usulan catatan**, tempelkan ke file yang disebutkan, lalu commit dan push:

| Catatan | File |
| :--- | :--- |
| Referensi toko | `skills/jstore-theme-research/references/category-benchmarks.md` |
| Standar semua tema | `skills/jstore-theme-design/references/storefront-standards.md` |
| Pola Liquid | `skills/jstore-theme-build/references/liquid-gotchas.md` |
| Data dan batas platform | `skills/jstore-theme-build/references/platform-contract.md` |
| Bug berulang | `skills/jstore-theme-qa/references/recurring-defects.md` |
