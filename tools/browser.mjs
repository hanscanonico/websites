// Finds a playwright-core and a headless Chromium, wherever this machine keeps them.
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import os from 'node:os';

const require = createRequire(import.meta.url);
const home = os.homedir();
const list = d => existsSync(d) ? readdirSync(d) : [];

function library() {
  const npx = path.join(home, '.npm/_npx');
  const tries = [process.env.PLAYWRIGHT_CORE, 'playwright-core', ...list(npx).map(d => path.join(npx, d, 'node_modules/playwright-core'))].filter(Boolean);
  for (const t of tries) { try { return require(t); } catch {} }
  throw new Error('playwright-core not found: run `npm install --no-save playwright-core`, or set PLAYWRIGHT_CORE to its folder');
}
function shell() { // any build already in Playwright's cache will do
  const cache = path.join(home, process.platform === 'darwin' ? 'Library/Caches/ms-playwright' : '.cache/ms-playwright');
  for (const d of list(cache).filter(d => d.startsWith('chromium_headless_shell-')).sort().reverse())
    for (const sub of list(path.join(cache, d))) { const p = path.join(cache, d, sub, 'chrome-headless-shell'); if (existsSync(p)) return p; }
}
// BROWSER=webkit opens the pages in Safari's engine instead: `playwright-core install webkit` fetches it, PLAYWRIGHT_BROWSERS_PATH says where it is
// GPU=1 draws WebGL on the graphics card of a Mac, which is what visitors see; without it a page that needs WebGL gets the slow software kind, as on GitHub
export const launch = (gl = false) => process.env.BROWSER === 'webkit' ? library().webkit.launch() : library().chromium.launch({
  executablePath: process.env.CHROMIUM || shell(),
  args: process.env.GPU ? ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] : gl ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] : [],
});
export function address(target) {
  if (/^https?:|^file:/.test(target)) return target;
  const p = path.resolve(target);
  return pathToFileURL(existsSync(path.join(p, 'index.html')) ? path.join(p, 'index.html') : p).href;
}
// A page that starts a module worker cannot be opened from the disk. This serves the repository to it, and whatever a test wants to stand in for: extra(path, query) => { type, body, status } or null
const KINDS = { html: 'text/html; charset=utf-8', js: 'text/javascript', mjs: 'text/javascript', css: 'text/css', json: 'application/json', svg: 'image/svg+xml', webp: 'image/webp', png: 'image/png', woff2: 'font/woff2' };
export async function serve(root, extra) {
  const server = createServer(async (q, r) => {
    const u = new URL(q.url, 'http://x'), own = await extra?.(u.pathname, u.searchParams); if (own) { r.writeHead(own.status || 200, { 'content-type': own.type || 'application/json' }).end(own.body); return; }
    let file = path.join(root, decodeURIComponent(u.pathname)); if (!file.startsWith(root + path.sep)) { r.writeHead(404).end(); return; } if (file.endsWith(path.sep)) file += 'index.html';
    try { const b = readFileSync(file); r.writeHead(200, { 'content-type': KINDS[path.extname(file).slice(1)] || 'application/octet-stream', 'content-length': b.length }).end(b); } catch { r.writeHead(404).end(); }
  });
  await new Promise(ok => server.listen(0, '127.0.0.1', ok)); return { base: `http://127.0.0.1:${server.address().port}`, close: () => { server.close(); server.closeAllConnections(); } };
}
// opens a page and keeps a list of everything that goes wrong on it
export async function open(browser, url, { w, h, dpr = 1, dark = false, reduced = false, wait = 700, before }) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dpr, colorScheme: dark ? 'dark' : 'light', reducedMotion: reduced ? 'reduce' : 'no-preference', hasTouch: w < 500, isMobile: w < 500 });
  ctx.setDefaultNavigationTimeout(90000); // software drawing on a busy computer takes its time
  const page = await ctx.newPage(), problems = [];
  const ours = t => /GPU stall due to ReadPixels/.test(t); // the headless browser copying a WebGL canvas into its picture; the page did nothing
  page.on('console', m => { if ((m.type() === 'error' || m.type() === 'warning') && !ours(m.text())) problems.push(`${m.type()}: ${m.text()}`); });
  page.on('pageerror', e => problems.push('exception: ' + (e.stack || e.message)));
  // a download that the page itself called off is no fault
  page.on('requestfailed', r => { if (!/ABORTED|cancel/i.test(r.failure()?.errorText || '')) problems.push(`request failed: ${r.url()} (${r.failure()?.errorText})`); });
  await before?.(page); // a page that lives on a server's data gets a stand-in for it
  await page.goto(url, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready.then(() => {}));
  await page.waitForTimeout(wait);
  return { ctx, page, problems };
}
export async function overflow(page, problems) {
  const o = await page.evaluate(() => {
    const W = document.documentElement.clientWidth, out = [];
    if (document.documentElement.scrollWidth > W + 1) for (const e of document.querySelectorAll('body *')) {
      const r = e.getBoundingClientRect();
      if (r.width && r.right > W + 1 && getComputedStyle(e).position !== 'fixed') out.push(`${e.tagName.toLowerCase()}${e.id ? '#' + e.id : ''}${typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/).join('.') : ''} to ${Math.round(r.right)}`);
      if (out.length > 6) break;
    }
    return { sw: document.documentElement.scrollWidth, W, out, height: document.documentElement.scrollHeight };
  });
  if (o.sw > o.W + 1) problems.push(`sideways overflow ${o.sw} > ${o.W}: ${o.out.join(' | ')}`);
  return o.height;
}
