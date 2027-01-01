#!/usr/bin/env node
// Membuat satu gambar lewat Gemini API. Membutuhkan environment variable GEMINI_API_KEY.
// Pakai: node gemini-image.mjs --list
//        node gemini-image.mjs --model <id> --prompt "..." --out <path tanpa ekstensi> [--ref <gambar>] [--ratio 4:5]
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const opt = (n) => { const i = args.indexOf(`--${n}`); return i < 0 ? undefined : args[i + 1]; };
const key = process.env.GEMINI_API_KEY;
const base = process.env.GEMINI_API_BASE ?? 'https://generativelanguage.googleapis.com/v1beta';
const die = (m, c = 1) => { console.error(m); process.exit(c); };
if (!key) die('GEMINI_API_KEY belum diisi. Pakai alat lain, atau minta owner mengisinya di environment variable.', 2);

async function call(url, body) {
  const res = await fetch(url, { method: body ? 'POST' : 'GET', headers: { 'x-goog-api-key': key, 'content-type': 'application/json' }, ...(body ? { body: JSON.stringify(body) } : {}) })
    .catch((e) => die(`Tidak bisa menghubungi Gemini API: ${e.cause?.code ?? e.message}`));
  const data = await res.json().catch(() => ({}));
  if (!res.ok) die(`Gemini API menolak (${res.status}): ${data.error?.message ?? 'tanpa keterangan'}`);
  return data;
}

if (args.includes('--list')) {
  const names = [];
  for (let token = ''; ;) {
    const d = await call(`${base}/models?pageSize=1000${token ? `&pageToken=${encodeURIComponent(token)}` : ''}`);
    for (const m of d.models ?? []) if (/image/i.test(m.name) && m.supportedGenerationMethods?.includes('generateContent')) names.push(m.name.replace('models/', ''));
    token = d.nextPageToken;
    if (!token) break;
  }
  console.log(names.join('\n') || 'Tidak ada model gambar yang tersedia untuk API key ini.');
} else {
  const [model, prompt, out, ref, ratio] = ['model', 'prompt', 'out', 'ref', 'ratio'].map(opt);
  if (!model || !prompt || !out) die('Wajib: --model, --prompt, --out. Lihat model dengan --list.', 2);
  const parts = [{ text: prompt }];
  if (ref) {
    const mime = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' }[path.extname(ref).toLowerCase()];
    if (!mime || !fs.existsSync(ref)) die(`Foto acuan tidak ada atau formatnya tidak didukung: ${ref}`, 2);
    parts.push({ inlineData: { mimeType: mime, data: fs.readFileSync(ref).toString('base64') } });
  }
  const d = await call(`${base}/models/${encodeURIComponent(model)}:generateContent`, {
    contents: [{ role: 'user', parts }],
    generationConfig: { responseModalities: ['TEXT', 'IMAGE'], ...(ratio ? { imageConfig: { aspectRatio: ratio } } : {}) },
  });
  const c = d.candidates?.[0];
  const img = c?.content?.parts?.find((p) => p.inlineData?.data && !p.thought)?.inlineData;
  if (!img) die(`Tidak ada gambar yang dihasilkan. Alasan: ${d.promptFeedback?.blockReason ?? c?.finishReason ?? 'tidak diketahui'}`);
  const file = out + ({ 'image/jpeg': '.jpg', 'image/webp': '.webp' }[img.mimeType] ?? '.png');
  if (fs.existsSync(file)) die(`${file} sudah ada. Hapus atau pakai nama lain.`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, Buffer.from(img.data, 'base64'));
  console.log(file);
}
