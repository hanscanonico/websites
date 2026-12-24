#!/usr/bin/env node
// The gate: every site opens cleanly at three sizes, is listed in the gallery with a picture,
// and its own test in tools/tests/<slug>.mjs plays through it.
//   node tools/check.mjs [slug ...]     "gallery" is the page that lists them all
//   node tools/check.mjs --list         the names it knows, as JSON
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import vm from 'node:vm';
import { launch, address, open, overflow, serve } from './browser.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const only = process.argv.slice(2);
const SITES = vm.runInNewContext(readFileSync(path.join(root, 'gallery/sites.js'), 'utf8') + ';SITES');
const folders = readdirSync(root, { withFileTypes: true }).filter(d => d.isDirectory() && !['gallery', 'tools', 'node_modules'].includes(d.name) && !d.name.startsWith('.') && existsSync(path.join(root, d.name, 'index.html'))).map(d => d.name);
if (only[0] === '--list') { console.log(JSON.stringify(['gallery', ...folders])); process.exit(); }
for (const o of only) if (o !== 'gallery' && !folders.includes(o)) { console.error(`no such site: ${o}`); process.exit(1); }
const fails = [];
for (const f of folders) if (!SITES.some(s => s.slug === f)) fails.push(`${f}: not listed in gallery/sites.js`);
for (const s of SITES) {
  if (!folders.includes(s.slug)) fails.push(`${s.slug}: listed in the gallery but has no folder`);
  if (!existsSync(path.join(root, 'gallery/shots', s.slug + '.webp'))) fails.push(`${s.slug}: no gallery picture`);
  if (!existsSync(path.join(root, 'tools/tests', s.slug + '.mjs'))) fails.push(`${s.slug}: no test`);
}
for (const slug of ['', ...folders].filter(s => !only.length || only.includes(s || 'gallery'))) {
  const name = slug || 'gallery page', before = fails.length, began = Date.now();
  const file = path.join(root, 'tools/tests', slug + '.mjs'), test = slug && existsSync(file) ? await import(pathToFileURL(file).href) : null;
  const web = test?.served && await serve(root, test.served), url = web ? `${web.base}/${slug}/` : address(path.join(root, slug)); // a page that needs a web server says so with `export const served`, and may answer some addresses itself
  const browser = await launch(test?.gl); // a test that needs WebGL says so with `export const gl = true`
  const look = async (w, h) => {
    const { ctx, page, problems } = await open(browser, url, { w, h, before: test?.before });
    await overflow(page, problems);
    if (!(await page.title())) problems.push('no title');
    await ctx.close();
    return problems.map(p => `${name} at ${w}: ${p}`);
  };
  const play = async w => {
    const { ctx, page, problems } = await open(browser, url + '#peek', { w, h: 844, before: test.before });
    try { await test.default(page, { w }); } catch (e) { problems.push('test: ' + e.message.split('\n')[0]); }
    await ctx.close();
    return problems.map(p => `${name} test at ${w}: ${p}`);
  };
  // one page at a time: these pages animate, and several at once would swamp a small machine
  for (const [w, h] of [[1280, 800], [720, 900], [390, 844]]) fails.push(...await look(w, h));
  if (test) for (const w of [1280, 390]) fails.push(...await play(w));
  await browser.close(); web?.close?.();
  console.log(`${fails.length === before ? 'ok  ' : 'FAIL'}  ${name}  ${((Date.now() - began) / 1000).toFixed(0)} s`);
}
for (const f of fails) console.log('  ' + f);
process.exit(fails.length ? 1 : 0);
