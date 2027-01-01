#!/usr/bin/env node
// Memeriksa kelengkapan dan konsistensi folder content/ sebelum dimasukkan ke dashboard. Hanya membaca.
// Pakai: node check-content.mjs <folder-content> [--images] [--products 15] [--collections 4] [--posts 5] [--pages 1] [--locations 3]
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const dir = args[0];
if (!dir || dir.startsWith('--') || !fs.existsSync(dir)) {
  console.error('Pakai: node check-content.mjs <folder-content> [--images] [--products 15] [--collections 4] [--posts 5] [--pages 1] [--locations 3]');
  process.exit(2);
}
const num = (name, def) => { const i = args.indexOf(`--${name}`); return i < 0 ? def : Number(args[i + 1]); };
const errors = [];
const fail = (m) => errors.push(m);
const list = (x) => (Array.isArray(x) ? x : []);
const read = (f, def) => {
  try { return JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')); } catch (e) { fail(`${f}: ${e.code === 'ENOENT' ? 'belum ada' : 'JSON tidak valid, ' + e.message}`); return def; }
};
const products = list(read('products.json', []));
const collections = list(read('collections.json', []));
const blog = read('blog.json', {}) ?? {};
const pages = list(read('pages.json', []));
const menus = list(read('menus.json', []));
const locations = list(read('locations.json', []));
const display = list(read('variant-display.json', []));
const categories = list(blog.categories);
const posts = list(blog.posts);

const min = (label, n, want) => { if (n < want) fail(`${label}: ${n}, minimal ${want}`); };
min('Produk', products.length, num('products', 15));
min('Koleksi', collections.length, num('collections', 4));
min('Kategori blog', categories.length, 2);
min('Artikel', posts.length, num('posts', 5));
min('Custom page', pages.length, num('pages', 1));
min('Lokasi', locations.length, num('locations', 3));

const unique = (label, values) => {
  const seen = new Set();
  for (const v of values) { if (seen.has(v)) fail(`${label} dobel: ${v}`); seen.add(v); }
  return seen;
};
const handles = (label, items) => {
  for (const i of items) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(i?.handle ?? '')) fail(`${label}: handle tidak valid "${i?.handle}"`);
    if (!String(i?.title ?? '').trim()) fail(`${label} ${i?.handle}: judul kosong`);
  }
  return unique(`Handle ${label}`, items.map((i) => i?.handle));
};
const prodHandles = handles('produk', products);
const colHandles = handles('koleksi', collections);
const catHandles = handles('kategori', categories);
handles('artikel', posts);
const pageHandles = handles('halaman', pages);
const locHandles = handles('lokasi', locations.map((l) => ({ ...l, title: l.name })));
const menuHandles = handles('menu', menus);
unique('Judul produk', products.map((p) => p.title));
unique('SKU', products.flatMap((p) => list(p.variants).map((v) => v.sku)));

const html = (label, s, minWords) => {
  const words = String(s ?? '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  if (words < minWords) fail(`${label}: ${words} kata, minimal ${minWords}`);
  if (/<(script|style|iframe)\b|\s(on[a-z]+|style|class)\s*=/i.test(s ?? '')) fail(`${label}: ada script, style, atau class`);
  if (/PERLU DIKONFIRMASI|lorem ipsum|TODO/i.test(s ?? '')) fail(`${label}: masih ada bagian yang belum selesai`);
};
const image = (label, i) => {
  if (!i?.file || !String(i.alt ?? '').trim()) return fail(`${label}: file atau alt gambar kosong`);
  if (!args.includes('--images')) return;
  const f = path.join(dir, i.file);
  if (!fs.existsSync(f)) fail(`${label}: ${i.file} belum ada`);
  else if (fs.statSync(f).size > 1024 * 1024) fail(`${label}: ${i.file} lebih dari 1 MB`);
};

const perCollection = new Map([...colHandles].map((h) => [h, 0]));
for (const p of products) {
  const l = `Produk ${p.handle}`;
  html(l, p.description_html, 40);
  if (!(p.weight_grams > 0)) fail(`${l}: berat kosong`);
  if (!list(p.images).length) fail(`${l}: tidak punya foto`);
  list(p.images).forEach((i) => image(l, i));
  if (!list(p.variants).length) fail(`${l}: tidak punya varian`);
  unique(`${l}, kombinasi varian`, list(p.variants).map((v) => list(v.values).join(' / ')));
  for (const v of list(p.variants)) {
    if (!v.sku) fail(`${l}: SKU kosong`);
    if (list(v.values).length !== list(p.options).length) fail(`${l} ${v.sku}: jumlah nilai varian tidak cocok dengan options`);
    if (!Number.isInteger(v.price) || v.price < 1000) fail(`${l} ${v.sku}: harga harus rupiah penuh, sekarang ${v.price}`);
    if (v.compare_at_price != null && !(v.compare_at_price > v.price)) fail(`${l} ${v.sku}: compare_at_price harus lebih besar dari price`);
    const stock = v.stock && typeof v.stock === 'object' ? v.stock : {};
    for (const h of locHandles) if (!Number.isInteger(stock[h]) || stock[h] < 0) fail(`${l} ${v.sku}: stok di lokasi "${h}" belum diisi`);
    for (const h of Object.keys(stock)) if (!locHandles.has(h)) fail(`${l} ${v.sku}: lokasi "${h}" tidak ada`);
  }
  if (list(p.options).length > 3) fail(`${l}: maksimal 3 opsi`);
  if (!list(p.collections).length) fail(`${l}: tidak masuk koleksi mana pun`);
  for (const c of list(p.collections)) perCollection.has(c) ? perCollection.set(c, perCollection.get(c) + 1) : fail(`${l}: koleksi "${c}" tidak ada`);
}
for (const [c, n] of perCollection) if (n < 4) fail(`Koleksi ${c}: ${n} produk, minimal 4`);
for (const c of collections) if (c.image) image(`Koleksi ${c.handle}`, c.image);
for (const a of posts) {
  html(`Artikel ${a.handle}`, a.content_html, 400);
  if (!catHandles.has(a.category)) fail(`Artikel ${a.handle}: kategori "${a.category}" tidak ada`);
  image(`Artikel ${a.handle}`, a.image);
}
for (const p of pages) html(`Halaman ${p.handle}`, p.content_html, 100);

// Lokasi
const km = (a, b) => {
  const r = Math.PI / 180, x = Math.sin(((b.latitude - a.latitude) * r) / 2), y = Math.sin(((b.longitude - a.longitude) * r) / 2);
  return 12742 * Math.asin(Math.sqrt(x * x + Math.cos(a.latitude * r) * Math.cos(b.latitude * r) * y * y));
};
locations.forEach((a, i) => {
  if (![a.latitude, a.longitude].every(Number.isFinite) || !(a.latitude >= -11.5 && a.latitude <= 6.5 && a.longitude >= 94.5 && a.longitude <= 141.5)) return fail(`Lokasi ${a.handle}: koordinat kosong atau di luar Indonesia`);
  if (!a.address || !a.city || !a.province) fail(`Lokasi ${a.handle}: alamat, kota, atau provinsi kosong`);
  if (!list(a.hours).length) fail(`Lokasi ${a.handle}: jam buka kosong`);
  for (const b of locations.slice(i + 1)) if (km(a, b) < 20) fail(`Lokasi ${a.handle} dan ${b.handle}: jaraknya di bawah 20 km`);
});
if (locations.length) {
  const defaults = locations.filter((l) => l.is_default === true).length;
  if (defaults !== 1) fail(`Lokasi default: ${defaults}, harus tepat 1`);
  if (!locations.some((l) => l.pickup === true)) fail('Lokasi: belum ada yang bisa ambil di toko');
  if (!locations.some((l) => l.pickup === false)) fail('Lokasi: belum ada yang hanya kirim kurir');
}

// Variant display
const same = (s) => String(s ?? '').trim().toLowerCase();
const settings = new Map(display.map((d) => [d.option, d]));
unique('Variant display', display.map((d) => same(d.option)));
for (const d of display) {
  const l = `Variant display ${d.option}`;
  if (!['color', 'image', 'text'].includes(d.display_mode)) fail(`${l}: display_mode harus color, image, atau text`);
  for (const v of list(d.values)) {
    if (d.display_mode === 'color' && !/^#[0-9a-f]{6}$/i.test(v.color ?? '')) fail(`${l}, ${v.value}: kode warna harus #RRGGBB`);
    if (d.display_mode === 'image' && v.image) image(`${l}, ${v.value}`, { file: v.image, alt: v.value });
  }
}
const missing = new Set();
for (const p of products) {
  list(p.options).forEach((o, i) => {
    const d = settings.get(o);
    if (!d) return missing.add(`Opsi "${o}" belum ada di variant-display.json. Nama harus persis sama`);
    const known = new Set(list(d.values).map((v) => v.value));
    for (const v of list(p.variants)) if (!known.has(list(v.values)[i])) missing.add(`Variant display ${o}: nilai "${list(v.values)[i]}" belum ada`);
  });
  if (list(p.options).filter((o) => settings.get(o)?.show_on_card).length > 1) fail(`Produk ${p.handle}: lebih dari satu opsi tampil di kartu`);
}
missing.forEach(fail);
if (!display.some((d) => d.display_mode === 'color' || d.display_mode === 'image')) fail('Variant display: minimal satu opsi memakai color atau image');

// Menu
const paths = new Set(['/', '/search', '/cart', '/account', '/account/orders', '/collections', '/collections/all', '/pages/faq', '/pages/about-us', '/policies/terms-of-service',
  ...[...colHandles].map((h) => `/collections/${h}`), ...[...prodHandles].map((h) => `/products/${h}`), ...[...pageHandles].map((h) => `/pages/${h}`),
  ...[...catHandles].map((h) => `/blogs/${h}`), ...posts.map((a) => `/blogs/${a.category}/${a.handle}`)]);
const depth = (label, links, level) => {
  let deepest = level;
  for (const k of links) {
    if (!String(k.title ?? '').trim()) fail(`${label}: ada tautan tanpa judul`);
    const url = String(k.url ?? '');
    if (!/^https:\/\//.test(url) && !paths.has(url.split(/[?#]/)[0])) fail(`${label}: "${k.title}" mengarah ke ${url || '(kosong)'} yang tidak ada di content/`);
    if (list(k.links).length) deepest = Math.max(deepest, depth(label, k.links, level + 1));
  }
  return deepest;
};
for (const m of menus) {
  const d = depth(`Menu ${m.handle}`, list(m.links), 1);
  if (d > 3) fail(`Menu ${m.handle}: ${d} tingkat, maksimal 3`);
  if (m.handle === 'main-menu') { min('Tautan utama di main-menu', list(m.links).length, 5); min('Tingkat main-menu', d, 3); }
  if (m.handle === 'footer') min('Tautan di footer', list(m.links).length, 4);
}
for (const h of ['main-menu', 'footer']) if (!menuHandles.has(h)) fail(`Menu ${h} belum ada`);

const V = (p) => list(p.variants);
const at = (p, h) => V(p).reduce((n, v) => n + (v.stock?.[h] || 0), 0);
const total = (v) => Object.values(v.stock ?? {}).reduce((a, b) => a + b, 0);
const main = locations.find((l) => l.is_default === true)?.handle;
const count = (fn) => products.filter(fn).length;
min('Produk dengan 2 pilihan', count((p) => list(p.options).length >= 2), 3);
min('Produk tanpa varian', count((p) => V(p).length === 1 && !list(p.options).length), 2);
min('Produk diskon', count((p) => V(p).some((v) => v.compare_at_price > v.price)), 4);
min('Produk dengan satu varian habis', count((p) => V(p).some((v) => total(v) === 0) && V(p).some((v) => total(v) > 0)), 1);
min('Produk habis total', count((p) => V(p).length && V(p).every((v) => total(v) === 0)), 1);
min('Judul 50 karakter atau lebih', count((p) => String(p.title ?? '').length >= 50), 2);
min('Produk dengan 4 foto atau lebih', count((p) => list(p.images).length >= 4), 3);
min('Produk habis di lokasi default tetapi ada di lokasi lain', count((p) => at(p, main) === 0 && V(p).some((v) => total(v) > 0)), 2);
min('Produk yang hanya ada di satu lokasi', count((p) => [...locHandles].filter((h) => at(p, h) > 0).length === 1), 1);
min('Produk dengan 6 pilihan di opsi yang tampil di kartu', count((p) => list(p.options).some((o, i) => settings.get(o)?.show_on_card && new Set(V(p).map((v) => list(v.values)[i])).size >= 6)), 1);

const photos = products.reduce((n, p) => n + list(p.images).length, 0) + collections.filter((c) => c.image).length + posts.filter((a) => a.image).length;
console.log(`Produk ${products.length}, koleksi ${collections.length}, kategori blog ${categories.length}, artikel ${posts.length}, halaman ${pages.length}, menu ${menus.length}, lokasi ${locations.length}, variant display ${display.length}, gambar ${photos}.`);
if (errors.length) { console.log(`\n${errors.length} masalah:`); for (const e of errors) console.log(`- ${e}`); process.exit(1); }
console.log('Semua pemeriksaan lulus.');
