#!/usr/bin/env node
// Self-host Google Fonts for one site.
//   node tools/fonts.mjs <site-dir> "Alegreya:ital,wght@1,400..700" "Alegreya Sans:wght@400;500;700" [--subsets=latin,latin-ext]
// Writes <site-dir>/fonts/*.woff2 and <site-dir>/fonts/fonts.css. All Google Fonts families are open licensed.
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const args = process.argv.slice(2);
const flag = args.find(a => a.startsWith('--subsets='));
const subsets = (flag ? flag.split('=')[1] : 'latin').split(',');
const [dir, ...families] = args.filter(a => !a.startsWith('--'));
if (!dir || !families.length) { console.error('usage: fonts.mjs <site-dir> "Family:axis@values" ...'); process.exit(1); }

const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36';
const out = path.join(dir, 'fonts');
await mkdir(out, { recursive: true });

let css = '/* Fonts from Google Fonts, served from this folder. */\n';
const seen = new Map();
for (const f of families) {
  const url = 'https://fonts.googleapis.com/css2?family=' + f.replace(/ /g, '+') + '&display=swap';
  const r = await fetch(url, { headers: { 'user-agent': UA } });
  if (!r.ok) { console.error('FAILED', r.status, url); process.exitCode = 1; continue; }
  const text = await r.text();
  const re = /\/\*\s*([\w\[\]-]+)\s*\*\/\s*(@font-face\s*\{[^}]*\})/g;
  let m;
  while ((m = re.exec(text))) {
    const [, subset, block] = m;
    if (!subsets.includes(subset)) continue;
    const src = block.match(/url\((https:[^)]+\.woff2)\)/)[1];
    const fam = block.match(/font-family:\s*'([^']+)'/)[1];
    const wt = block.match(/font-weight:\s*([^;]+);/)[1].trim().replace(/\s+/g, '-');
    const st = block.match(/font-style:\s*([^;]+);/)[1].trim();
    let name = seen.get(src);
    if (!name) {
      name = `${fam.replace(/ /g, '')}-${wt}${st === 'italic' ? 'i' : ''}${subset === 'latin' ? '' : '-' + subset}.woff2`;
      const b = Buffer.from(await (await fetch(src)).arrayBuffer());
      await writeFile(path.join(out, name), b);
      seen.set(src, name);
      console.log(name.padEnd(48), (b.length / 1024).toFixed(1) + ' KB');
    }
    css += block.replace(/url\(https:[^)]+\)/, `url(${name})`) + '\n';
  }
}
await writeFile(path.join(out, 'fonts.css'), css);
// the licences ask to travel with the files
for (const name of new Set(families.map(f => f.split(':')[0]))) {
  const id = name.toLowerCase().replace(/ /g, '');
  let text = null;
  for (const p of [`ofl/${id}/OFL.txt`, `apache/${id}/LICENSE.txt`, `ufl/${id}/UFL.txt`]) {
    const r = await fetch('https://raw.githubusercontent.com/google/fonts/main/' + p);
    if (r.ok) { text = await r.text(); break; }
  }
  if (text) await writeFile(path.join(out, `LICENSE-${name.replace(/ /g, '')}.txt`), text);
  else { console.error('no licence found for ' + name); process.exitCode = 1; }
}
