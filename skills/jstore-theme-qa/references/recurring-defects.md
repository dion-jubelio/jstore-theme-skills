# Katalog Pola Bug Berulang

> Periksa semua pola ini di setiap audit. Owner menambahkan isi dari "Usulan catatan" di laporan.

- Lupa menyertakan `presets` (di luar header, footer, dan section utama template) di `{% schema %}` sehingga section tidak muncul di menu "Add Section".
- Key translasi `| t` lupa didaftarkan di `locales/*.default.json`, atau label schema `t:...` lupa didaftarkan di `locales/*.default.schema.json`.
- CSS reset global atau selector tag polos (`h1`, `p`, `a`) bocor keluar dari scope `#section-{{ section.id }}`.
- Lupa kondisi fallback saat `image_picker` masih kosong (`== blank`), membuat tampilan awal di Theme Builder kolaps.
- Sisa `PREVIEW MOCK DATA` dari prototipe masih tertinggal di file `.liquid` atau `.js`.
- [2026-12-26] Presedensi rantai filter Liquid pada `| t:` (mis. `| t: pct: a | minus: b` atau `'{"all":"' | append: 'key' | t`) menyebabkan aritmetika/`append` memotong key atau output translasi; selalu `assign` nilai atau bangun JSON dengan `{% capture %}` + `| json` terpisah.
- [2026-12-26] Mengoper nilai harga/sisa integer sen mentah langsung ke parameter `| t: amount:` tanpa filter `| money` terlebih dulu (terjadi di cart drawer & cart main).
- [2026-12-26] Membuat array JSON di Liquid dengan `{% continue %}` + `{% unless forloop.last %},{% endunless %}` menghasilkan trailing comma bila item terakhir di-skip; selalu pakai flag `emitted`.
- [2026-12-26] Setting boolean baru di settings_schema.json salah ditulis `"type": "text"` (bukan `checkbox`) (contoh: `mr_compare_enabled` di Merona PR #6); di Theme Builder jadi input teks dan string "false" tetap truthy. Cek type setting boolean tiap audit.
- Tombol WhatsApp melayang menutupi tombol kartu produk dan sticky ATC di mobile, dan ringkasan keranjang menutupi upsell.
