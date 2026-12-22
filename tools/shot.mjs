#!/usr/bin/env node
// Look at a site: saves pictures, and reports console errors, failed requests and sideways overflow.
//   node tools/shot.mjs <site-dir|url> <out-prefix> [--sizes=1280x800,390x844] [--full] [--wait=700] [--script=steps.mjs] [--dark] [--reduced] [--gl] [--dpr=2]
// A steps file exports default async (page, shoot, { w, h }) => {}; shoot('name') saves a picture.
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { launch, address, open, overflow } from './browser.mjs';

const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find(x => x === '--' + k || x.startsWith('--' + k + '=')); return a ? (a.includes('=') ? a.slice(a.indexOf('=') + 1) : true) : d; };
const [target, prefix = 'shot'] = args.filter(a => !a.startsWith('--'));
const sizes = String(opt('sizes', '1280x800,390x844')).split(',').map(s => s.split('x').map(Number));
const steps = opt('script') ? (await import(pathToFileURL(path.resolve(opt('script'))).href)).default : null;
const browser = await launch(!!opt('gl'));
let bad = 0;
for (const [w, h] of sizes) {
  const { ctx, page, problems } = await open(browser, address(target), { w, h, dpr: Number(opt('dpr', w < 500 ? 2 : 1)), dark: !!opt('dark'), reduced: !!opt('reduced'), wait: Number(opt('wait', 700)) });
  const shoot = (name, o = {}) => page.screenshot({ path: `${prefix}-${w}-${name}.png`, ...o });
  if (steps) await steps(page, shoot, { w, h });
  else await page.screenshot({ path: `${prefix}-${w}.png`, fullPage: !!opt('full') });
  const height = await overflow(page, problems);
  console.log(`${w}x${h}  page height ${height}  ${problems.length ? 'PROBLEMS' : 'clean'}`);
  for (const p of problems) { bad++; console.log('   ' + p); }
  await ctx.close();
}
await browser.close();
process.exit(bad ? 1 : 0);
