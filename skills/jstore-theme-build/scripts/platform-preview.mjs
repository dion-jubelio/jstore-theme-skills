#!/usr/bin/env node
// Preview halaman platform (checkout, akun, sign in, order, invoice) dengan assets/platform.css tema, tanpa login.
// Pakai: node platform-preview.mjs <theme-dir> [port] [path-paket-store-cli]
// Membuka server lokal di <port> (default 4341) dan preview tema di <port>+1. Hanya membaca tema. Hentikan dengan Ctrl+C.
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { execSync, spawn } from 'node:child_process';

const PAGES = ['checkout', 'signin', 'signup', 'forgot-password', 'reset-password', 'verify-email', 'account', 'orders', 'order-detail', 'addresses', 'reviews', 'wishlist', 'invoice', 'invoice-dropshipper'];
const [themeDir, portArg = '4341', given] = process.argv.slice(2);
if (!themeDir || !fs.existsSync(path.join(themeDir, 'jstore-theme.json')) || !/^\d+$/.test(portArg)) {
  console.error('Pakai: node platform-preview.mjs <theme-dir> [port] [path-paket-store-cli]');
  process.exit(2);
}
// Mencari paket CLI dari perintah jstore di PATH (npm, Bun), lalu folder global Bun dan npm.
function findCli() {
  const ok = (p) => fs.existsSync(path.join(p, 'dist', 'jstore.js'));
  for (const d of (process.env.PATH ?? '').split(path.delimiter)) {
    try { const p = path.resolve(fs.realpathSync(path.join(d, 'jstore')), '..', '..'); if (ok(p)) return p; } catch { /* tidak ada di folder ini */ }
  }
  const bun = path.join(process.env.BUN_INSTALL ?? path.join(os.homedir(), '.bun'), 'install', 'global', 'node_modules', '@jubelio', 'store-cli');
  if (ok(bun)) return bun;
  try { return path.join(execSync('npm root -g', { encoding: 'utf8' }).trim(), '@jubelio', 'store-cli'); } catch { return bun; }
}
const pkg = given ?? findCli();
const cli = path.join(pkg, 'dist', 'jstore.js');
if (!fs.existsSync(cli)) {
  console.error(`CLI tidak ditemukan di ${cli}. Berikan path paket @jubelio/store-cli sebagai argumen ketiga.`);
  process.exit(2);
}
const port = Number(portArg);
const upstream = `http://127.0.0.1:${port + 1}`;

// Selector yang salah ketik tidak menimbulkan error, jadi dicocokkan dengan kode platform di CLI.
const cssFile = path.join(themeDir, 'assets', 'platform.css');
if (fs.existsSync(cssFile)) {
  const names = (s) => new Set(s.match(/\bpp(?:-[a-z0-9]+)+/g) ?? []);
  const known = names(fs.readFileSync(cli, 'utf8'));
  const css = fs.readFileSync(cssFile, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const bad = [...new Set((css.match(/\.pp(?:-[a-z0-9]+)+/g) ?? []).map((x) => x.slice(1)))].filter((x) => !known.has(x));
  console.log(bad.length ? `Selector tidak dikenal platform: ${bad.map((x) => '.' + x).join(', ')}` : 'Semua selector .pp-* dikenal platform.');
  const colors = css.match(/#[0-9a-f]{3,8}\b(?=[^{}]*[;}])/gi);
  if (colors) console.log(`Warna tetap di platform.css: ${[...new Set(colors)].join(', ')}`);
} else console.log('assets/platform.css belum ada.');

const child = spawn(process.execPath, [cli, 'theme', 'dev', '--path', path.resolve(themeDir), '--local', '--port', String(port + 1), '--no-open'], { stdio: 'ignore' });
const stop = () => { child.kill(); process.exit(0); };
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
child.on('exit', () => { console.error('Preview tema berhenti. Cek apakah port sedang dipakai.'); process.exit(1); });

// Branding yang diwarisi dari settings tema dibaca dari halaman sign in yang dirender platform.
async function branding() {
  const html = await (await fetch(`${upstream}/account/signin`)).text();
  const get = (k) => html.match(new RegExp(`${k}:\\s*(#[0-9a-fA-F]{6})`))?.[1];
  const data = JSON.parse(fs.readFileSync(path.join(themeDir, 'config', 'settings_data.json'), 'utf8').replace(/^\s*\/\*[\s\S]*?\*\//, ''));
  const s = (typeof data.current === 'string' ? data.presets?.[data.current] : data.current) ?? {};
  const font = Object.entries(s).find(([id, v]) => /body/i.test(id) && /font/i.test(id) && /^(system|sans|serif|[a-z][a-z0-9]*(_[a-z0-9]+)*_n[1-9])$/.test(v))?.[1];
  const logo = ['logo', 'site_logo', 'header_logo', 'brand_logo'].map((k) => s[k]).find((v) => typeof v === 'string' && /^(https:\/\/|\/media\/)/.test(v));
  return { logo_url: logo ?? null, accent_color: get('--pp-accent') ?? '#111111', background_color: get('--pp-bg') ?? '#ffffff', font: font ?? 'system' };
}

for (let i = 0; ; i++) {
  try { await fetch(upstream); break; } catch { if (i > 60) { console.error('Preview tema tidak menyala dalam 60 detik.'); stop(); } await new Promise((r) => setTimeout(r, 1000)); }
}
http.createServer(async (req, res) => {
  const page = new URL(req.url, 'http://x').pathname.slice(1);
  const html = { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' };
  if (!page) return res.writeHead(200, html).end(`<!doctype html><title>Halaman platform</title><ul>${PAGES.map((p) => `<li><a href="/${p}">${p}</a>`).join('')}</ul>`);
  if (!PAGES.includes(page)) return res.writeHead(404).end();
  try {
    const r = await fetch(`${upstream}/api/platform-pages/preview/${page}`, { method: 'POST', headers: { 'content-type': 'application/json', origin: upstream }, body: JSON.stringify({ branding: await branding() }) });
    res.writeHead(r.status, html).end(await r.text());
  } catch (e) { res.writeHead(502).end(String(e)); }
}).listen(port, '127.0.0.1', async () => {
  const b = await branding();
  console.log(`Diwarisi dari tema: warna utama ${b.accent_color}, font ${b.font}, logo ${b.logo_url ?? '(kosong)'}`);
  console.log(`Buka http://127.0.0.1:${port}`);
});
