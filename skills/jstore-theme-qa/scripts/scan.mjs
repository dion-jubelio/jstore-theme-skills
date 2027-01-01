#!/usr/bin/env node
// Mencari cacat tema yang tidak ditangkap `jstore theme check` dan `test`. Hanya membaca.
// Pakai: node scan.mjs <theme-dir> [theme-dir-pembanding]
// Dengan pembanding (branch utama), hanya temuan baru yang ditampilkan.
// Setiap temuan adalah kandidat: buka barisnya dulu sebelum menyebutnya Blocker.
import fs from 'node:fs';
import path from 'node:path';

const MB = 1024 * 1024;
const TEXT = /\.(liquid|js|mjs|css|json|html|svg)$/;

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === '.git' || e.name === 'node_modules') continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.isFile()) out.push(p);
  }
  return out;
}
// Mengosongkan isi tanpa menggeser nomor baris.
const blank = (s, re) => s.replace(re, (m) => m.replace(/[^\n]/g, ' '));

function scan(root) {
  const found = [];
  const add = (rule, file, line, text) => found.push({ rule, file, line, text: String(text).trim().slice(0, 140) });
  const each = (src, re, fn) => {
    for (const m of src.matchAll(re)) fn(m, src.slice(0, m.index).split('\n').length);
  };
  const checkSettings = (settings, rel) => {
    for (const s of settings ?? []) {
      if (s?.type !== 'text' && s?.type !== 'textarea') continue;
      const d = String(s.default ?? '').trim().toLowerCase();
      if (typeof s.default === 'boolean' || d === 'true' || d === 'false' || /(_|^)(enabled?|disabled?|show|hide)$/i.test(s.id ?? ''))
        add('boolean-sebagai-teks', rel, 0, `setting "${s.id}" bertipe ${s.type}`);
    }
  };

  for (const file of walk(root)) {
    const rel = path.relative(root, file).split(path.sep).join('/');
    const size = fs.statSync(file).size;
    if (rel.startsWith('assets/') && size >= 4 * MB) add('aset-di-atas-4mb', rel, 0, `${(size / MB).toFixed(1)} MB`);
    if (/(^|\/)(\.env[^/]*|_qa-screenshots|_prototypes)(\/|$)|\.log$/.test(rel)) add('file-sementara', rel, 0, rel);
    if (!TEXT.test(rel)) continue;
    const raw = fs.readFileSync(file, 'utf8');
    each(raw, /PREVIEW MOCK DATA/gi, (m, l) => add('sisa-mock-data', rel, l, m[0]));

    if (rel === 'config/settings_schema.json') {
      try { for (const g of JSON.parse(raw)) checkSettings(g.settings, rel); } catch { /* CLI yang melaporkan JSON rusak */ }
      continue;
    }
    if (rel.endsWith('.json')) continue;

    const noComment = blank(raw, /\{%-?\s*comment\s*-?%\}[\s\S]*?\{%-?\s*endcomment\s*-?%\}|<!--[\s\S]*?-->|\/\*[\s\S]*?\*\//g);
    each(noComment, /(?:src|href)\s*=\s*["']?(?:https?:)?\/\/[^"'\s>]*(?:cdn|unpkg|jsdelivr|cloudflare|googleapis|\.js\b|\.css\b)[^"'\s>]*|@import\s+(?:url\()?["']?(?:https?:)?\/\/[^"')\s]+|import\s*\(?\s*["'](?:https?:)?\/\/[^"']+/gi,
      (m, l) => add('library-dari-cdn', rel, l, m[0]));
    if (rel.endsWith('.js')) continue;

    if (rel.endsWith('.liquid')) {
      const schema = raw.match(/\{%-?\s*schema\s*-?%\}([\s\S]*?)\{%-?\s*endschema\s*-?%\}/);
      if (schema) {
        try {
          const s = JSON.parse(schema[1]);
          checkSettings(s.settings, rel);
          for (const b of s.blocks ?? []) checkSettings(b.settings, rel);
          if (rel.startsWith('sections/') && !s.presets?.length) add('tanpa-presets', rel, 0, 'wajar hanya untuk header, footer, dan section utama template');
        } catch { /* CLI yang melaporkan */ }
      }
      const code = blank(noComment, /\{%-?\s*schema\s*-?%\}[\s\S]*?\{%-?\s*endschema\s*-?%\}/g);
      each(code, /\{%-?\s*include\s[^%]*%\}/g, (m, l) => add('tag-include', rel, l, m[0]));
      each(code, /\son[a-z]+\s*=\s*(?:"[^"]*\{\{[^"]*"|'[^']*\{\{[^']*')/gi, (m, l) => add('liquid-di-atribut-event', rel, l, m[0]));
      each(code, /<script\b[^>]*>([\s\S]*?)<\/script>/gi, (m, l) => {
        for (const o of m[1].matchAll(/\{\{[\s\S]*?\}\}/g))
          if (!/\|\s*json\b/.test(o[0]) && !/^\{\{-?\s*(section|block)\.id\s*-?\}\}$/.test(o[0]))
            add('liquid-tanpa-json-di-script', rel, l + m[1].slice(0, o.index).split('\n').length - 1, o[0]);
      });
      const markup = blank(code, /<(script|style)\b[\s\S]*?<\/\1>|\{%-?\s*(style|stylesheet|javascript|liquid)\b[\s\S]*?(?:end\2\s*-?%\}|-?%\})/gi);
      each(markup, />([^<>{}]*[A-Za-z]{3,}[^<>{}]*)</g, (m, l) => {
        const t = m[1].replace(/&[a-z#0-9]+;/gi, '').trim();
        if (/[A-Za-z]{3,}/.test(t)) add('teks-hardcode', rel, l + m[1].slice(0, m[1].search(/\S/)).split('\n').length - 1, t);
      });
      if (rel.startsWith('sections/'))
        each(code, /<style\b[^>]*>([\s\S]*?)<\/style>/gi, (m, l) => {
          for (const r of m[1].matchAll(/(?:^|[}])\s*([^{}@]+)\{(?![{%])/g))
            if (r[1].split(',').some((x) => /^\s*(\*|html|body|h[1-6]|p|a|img|button|ul|li|input)\s*$/.test(x)))
              add('reset-css-global', rel, l + m[1].slice(0, r.index).split('\n').length - 1, r[1]);
        });
    }
    if (/^assets\/section-.*\.css$/.test(rel))
      each(noComment, /(?:^|[}])\s*([^{}@]+)\{/g, (m, l) => {
        if (m[1].split(',').some((x) => /^\s*(\*|html|body|h[1-6]|p|a|img|button|ul|li|input)\s*$/.test(x))) add('reset-css-global', rel, l, m[1]);
      });
  }
  return found;
}

const [dir, base] = process.argv.slice(2);
for (const d of [dir, base].filter((x, i) => i === 0 || x)) {
  if (!d || !fs.existsSync(path.join(d, 'jstore-theme.json'))) {
    console.error('Pakai: node scan.mjs <theme-dir> [theme-dir-pembanding]. Folder harus berisi jstore-theme.json.');
    process.exit(2);
  }
}
const key = (f) => `${f.rule}|${f.file}|${f.text}`;
const old = new Set(base ? scan(base).map(key) : []);
const all = scan(dir);
const result = all.filter((f) => !old.has(key(f)));
const groups = Map.groupBy ? Map.groupBy(result, (f) => f.rule) : result.reduce((m, f) => m.set(f.rule, [...(m.get(f.rule) ?? []), f]), new Map());
for (const [rule, items] of groups) {
  console.log(`\n${rule} (${items.length})`);
  for (const f of items) console.log(`  ${f.file}${f.line ? ':' + f.line : ''}  ${f.text}`);
}
console.log(`\n${result.length} kandidat${base ? `, ${all.length - result.length} sudah ada di pembanding` : ''}.`);
