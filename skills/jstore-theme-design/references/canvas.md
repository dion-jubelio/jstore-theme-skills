# Standar Kanvas Desain

Gunakan panduan ini setiap kali merancang halaman, section baru, atau revisi visual untuk ditampilkan ke owner melalui Open Artifacts. Hasilnya selalu satu kanvas berisi beberapa artboard, bukan prototipe HTML satu file.

## 1. Persiapan Wajib Sebelum Mendesain
- Baca `docs/BRIEF.md` (dan `docs/REFERENCES.md` jika ada) di repositori aktif untuk warna, font, rasio gambar, dan urutan section.
- Baca `storefront-standards.md` untuk halaman dan flow, `ui-patterns.md` untuk layout, dan `microcopy-id.md` untuk teks.
- Baca SKILL.md tipe `design` milik Open Artifacts beserta `reference/format.md`. Untuk detail format file, dokumen itu yang berlaku.
- Kalau proyek ini sudah punya kanvas, lanjutkan di kanvas itu. Baca ulang `project/canvas.json` dan file yang akan diubah, karena owner bisa mengeditnya langsung.

## 2. Membuat Kanvas
1. Buat artifact tipe `design` (`open-artifacts://type/design`) dengan judul nama proyek. Jangan pakai tipe `page`. Kalau Open Artifacts tidak tersedia, ikuti aturan penggantinya di SKILL.md.
2. Tulis `project/canvas.json` dulu: judul, `"launch": {"view": "canvas"}`, serta `boards` dan `order` untuk semua artboard yang direncanakan.
3. Tulis artboard satu per satu. Satu halaman = satu file `project/<Nama>.dc.html`. Artboard pertama bernama `Main.dc.html`.
4. Jalankan pemeriksaan bawaan tipe `design` (`check`) dan perbaiki error-nya.

### Urutan kerja untuk satu toko penuh
1. Tentukan daftar halaman dari brief dan `storefront-standards.md` bagian 1, serta kondisinya dari bagian 8. Daftarkan semuanya di `canvas.json`. Tema penuh bisa mencapai sekitar 45 artboard, jadi kelompokkan per baris: satu baris per halaman beserta kondisinya.
2. Tulis artboard "Sistem desain": token, tombol, input, kartu produk, badge, header, footer.
3. Tulis beranda, lalu koleksi, PDP, dan keranjang karena halaman lain memakai komponennya. Setelah itu pembanding (jika dipakai), pencarian, blog, artikel, halaman kustom, FAQ, Syarat & Ketentuan, dan 404. Header, footer, dan kartu produk harus sama persis dengan "Sistem desain".
4. Setelah semua halaman ada, tulis artboard kondisi khusus.
5. Lakukan satu pemeriksaan konsistensi di seluruh kanvas: warna, font, tombol, header, footer, nama produk, dan harga.

Jangan berhenti di tengah untuk meminta persetujuan. Kalau sesi terputus, bandingkan `canvas.json` dengan file yang sudah ada, lalu lanjutkan artboard yang belum dibuat. Baca ulang "Sistem desain" dan satu halaman yang sudah jadi sebelum melanjutkan, supaya gayanya tidak bergeser. Jangan mengurangi mutu halaman belakang; kalau tidak sanggup menyelesaikan semuanya, sebutkan halaman mana yang belum ada.

### Ukuran dan susunan

| Artboard | Ukuran | Catatan di `canvas.json` |
| :--- | :--- | :--- |
| Desktop | lebar 1440, tinggi mengikuti isi | `"expand": "fill"` |
| Mobile | 375x812, sisa halaman di-scroll di dalam frame | tanpa `expand` |
| Kondisi khusus | sama dengan halaman asalnya | judul menyebut kondisinya, misalnya "Keranjang: kosong" |

- Letakkan mobile di sebelah desktop halaman yang sama. Jarak 80px antar artboard dan 120px antar baris.
- Tinggi desktop lebih baik sedikit berlebih daripada isi terpotong.

## 3. Aturan Teknis Artboard
- **Format:** Ikuti kerangka `.dc.html`: baris `support.js` persis seperti di SKILL.md tipe `design`, markup di dalam `<x-dc>`, dan blok `<script type="text/x-dc" data-dc-script>` walaupun artboard-nya statis.
- **Styling:** Pakai inline `style` supaya owner bisa mengeditnya lewat panel properti. `<helmet><style>` hanya untuk dasar halaman, class tipografi, dan warna link. Hover dan fokus memakai `style-hover` dan `style-focus-visible`.
- **Token konsisten:** Tetapkan warna, font, radius, dan spacing utama sebelum artboard pertama, lalu pakai nilai yang sama persis di semua artboard. Buat satu artboard "Sistem desain" berisi token dan komponen untuk proyek theme penuh, sebagai sumber CSS variables saat handoff.
- **Tipografi & ikon:** Boleh memuat Google Fonts lewat `<link>` di `<helmet>`. Gunakan inline SVG yang bersih untuk ikon UI (cart, search, close, chevron, star, check).
- **Visual produk & banner:** Jangan memakai URL foto stok atau link gambar luar. Unggah gambar yang diberikan owner lewat `upload`. Kalau foto belum ada, pakai slot gambar (`data-picture-slot`) dengan rasio yang benar, warna latar sesuai palet, dan label isi fotonya, atau komposisi SVG/CSS editorial.
- **Responsif:** Desktop memakai layout cair dengan `max-width` container, dan tidak rusak di lebar 375px, 768px, dan 1280px+.

## 4. Kondisi dan Interaksi
- Tampilkan kondisi penting sebagai artboard sendiri sesuai `storefront-standards.md` bagian 8.
- Untuk kondisi dari halaman yang sama, boleh memakai `<dc-import>` dengan prop kondisi awal supaya markup tidak disalin berulang.
- Hubungkan halaman dengan link antar artboard, misalnya `<a href="Keranjang.dc.html">`, supaya owner bisa menelusuri alur belanja lewat tombol Play.
- Logika yang benar-benar berjalan (hitung subtotal, ganti varian, slider) hanya dibuat kalau owner memintanya. Tandai artboard itu dengan `"is_interactive": true`. Selebihnya, interaksi dibangun saat handoff.

## 5. Larangan
- Jangan membuat file HTML yang berdiri sendiri, project React, atau server lokal pada tahap desain.
- Jangan menggabungkan beberapa halaman dalam satu artboard.
- Jangan menulis sintaks Liquid (`{% ... %}`, `{% schema %}`, atau `{{ ... }}` untuk data Liquid). `{{ nama }}` sebagai sintaks `.dc.html` boleh dipakai di dalam artboard.
- Jangan menambahkan atribut anotasi handoff (`data-section`, `data-setting`, dan sejenisnya) di artboard. Itu diatur di `references/handoff.md`.
- Jangan menggunakan Lorem Ipsum; pakai nama produk dan harga Rupiah yang realistis.

## 6. Format Penyajian ke Owner
Setelah kanvas tampil di Open Artifacts:
1. Jelaskan maksimal **3 poin keputusan desain utama** (hierarki visual, alur konversi, dan perilaku mobile).
2. Sebutkan daftar artboard, yang belum ada, dan yang interaktif jika ada. Sebutkan juga fitur yang dukungan platformnya belum dipastikan dan isi yang perlu dikonfirmasi owner.
3. Minta konfirmasi owner: apakah perlu revisi visual, atau sudah disetujui untuk diekspor ke `_prototypes/`.
