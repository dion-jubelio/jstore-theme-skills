#!/usr/bin/env node
// Menjalankan preview lokal dengan mode fulfillment tertentu. Mode bawaan data contoh CLI hanya "select".
// Pakai: node preview-mode.mjs <single|select|nearest> <theme-dir> [port] [path-paket-store-cli]
// Bekerja pada salinan sementara paket CLI. Instalasi asli, tema, dan toko tidak diubah. Hentikan dengan Ctrl+C.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execSync, spawn } from 'node:child_process';

const [mode, themeDir, port = '4331', given] = process.argv.slice(2);
const MODES = { single: [false, false], select: [true, false], nearest: [false, true] };
if (!MODES[mode] || !themeDir || !fs.existsSync(path.join(themeDir, 'jstore-theme.json')) || !/^\d+$/.test(port)) {
  console.error('Pakai: node preview-mode.mjs <single|select|nearest> <theme-dir> [port] [path-paket-store-cli]');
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
const fixture = path.join(pkg, 'dist', 'fixtures', 'site.json');
if (!fs.existsSync(fixture)) {
  console.error(`Data contoh CLI tidak ditemukan di ${fixture}. Berikan path paket @jubelio/store-cli sebagai argumen keempat.`);
  process.exit(2);
}
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'jstore-mode-'));
const clean = () => fs.rmSync(tmp, { recursive: true, force: true });
fs.cpSync(fs.realpathSync(pkg), tmp, { recursive: true });
const file = path.join(tmp, 'dist', 'fixtures', 'site.json');
const site = JSON.parse(fs.readFileSync(file, 'utf8'));
[site.store_info.multi_origin, site.store_info.nearest_system] = MODES[mode];
fs.writeFileSync(file, JSON.stringify(site));
console.log(`Mode fulfillment: ${mode}`);
const child = spawn(process.execPath, [path.join(tmp, 'dist', 'jstore.js'), 'theme', 'dev', '--path', path.resolve(themeDir), '--local', '--port', port, '--no-open'], { stdio: 'inherit' });
for (const s of ['SIGINT', 'SIGTERM']) process.on(s, () => child.kill(s));
child.on('exit', (code) => { clean(); process.exit(code ?? 0); });
