// Draws the map of the page: the outline of the land and every river of more than 4 m3/s, coarse enough to be sent to a phone. Run after pack.mjs.
// Writes au-fil-de-leau/carte.js. Coordinates: hundreds of metres in Lambert 93, from the lower left corner of the map, each point as a step from the one before.
import fs from 'node:fs';
import path from 'node:path';
import { load } from './format.mjs';
import { index } from '../../au-fil-de-leau/service/journey.mjs';
import { metres } from '../../au-fil-de-leau/service/lambert.mjs';
import { MAPPED } from '../../au-fil-de-leau/service/service.mjs';
import { LINK } from '../../au-fil-de-leau/service/rivers.mjs';

const SOURCES = process.env.SOURCES || path.join(import.meta.dirname, 'sources'), here = import.meta.dirname, BOX = [60000, 6000000, 1300000, 7270000];
const read = f => JSON.parse(fs.readFileSync(path.join(SOURCES, 'places', f))), R = index(load());
/** Douglas and Peucker: leaves out the points nobody would miss; `keep` marks those that must stay */
function thin(l, tol, keep = new Set()) { const n = l.length, on = new Uint8Array(n); on[0] = on[n - 1] = 1; for (const k of keep) on[k] = 1; const go = (a, b) => { if (b - a < 2) return; const [x, y] = l[a], dx = l[b][0] - x, dy = l[b][1] - y, L = Math.hypot(dx, dy); let far = 0, at = -1; for (let i = a + 1; i < b; i++) { const d = L ? Math.abs((l[i][0] - x) * dy - (l[i][1] - y) * dx) / L : Math.hypot(l[i][0] - x, l[i][1] - y); if (d > far) { far = d; at = i; } } if (far > tol) { on[at] = 1; go(a, at); go(at, b); } }; let p = 0; for (let i = 1; i < n; i++) if (on[i]) { go(p, i); p = i; } return on; }
const small = v => Math.round(v / 100), steps = l => { const out = []; let x = 0, y = 0; for (const [a, b] of l) { const X = small(a - BOX[0]), Y = small(b - BOX[1]); if (out.length && X === x && Y === y) continue; out.push(X - x, Y - y); x = X; y = Y; } return out; };

// the land: France by its departments, the neighbours by country
const rings = g => (g.type === 'Polygon' ? [g.coordinates] : g.coordinates).map(p => p[0]), area = l => { let a = 0; for (let i = 0; i < l.length; i++) { const p = l[i], q = l[(i + 1) % l.length]; a += p[0] * q[1] - q[0] * p[1]; } return Math.abs(a) / 2; };
const flat = r => r.map(([lon, lat]) => metres(Math.max(38, Math.min(56, lat)), lon)), inside = l => l.some(([x, y]) => x > BOX[0] - 2e5 && x < BOX[2] + 2e5 && y > BOX[1] - 2e5 && y < BOX[3] + 2e5);
const shapes = (features, tol, least) => features.flatMap(f => rings(f.geometry)).map(flat).filter(l => inside(l) && area(l) > least).map(l => { const h = l.length >> 1, on = thin(l, tol, new Set([h])); return steps(l.filter((_, i) => on[i])); }).filter(l => l.length > 6);
const home = shapes(read('departements.geojson').features.filter(f => f.properties.code.length === 2), 420, 3e6), away = shapes(read('pays.geojson').features.filter(f => !/France/.test(f.properties.NAME || f.properties.ADMIN || '')), 1500, 5e7);

// the rivers, stem by stem; each run: [first number in the service's list, pieces, points of each piece..., steps...]
const runs = []; let n = 0, run = null; for (let i = 0; i < R.n; i++) {
  if (!(R.mean[i] >= MAPPED) || R.kind[i] & LINK) { run = null; continue; }
  const s = R.shape(i), l = []; for (let k = 0; k < s.length; k += 2) l.push([s[k], s[k + 1]]); if (!run || run.last !== i - 1 || R.first[i] !== R.first[i - 1]) runs.push(run = { at: n, pieces: [], mean: [] }); run.last = i; run.pieces.push(l); run.mean.push(R.mean[i]); n++;
}
const out = runs.map(r => { // pieces are joined by fours, one colour each: finer than anyone can see
  const parts = []; for (let k = 0; k < r.pieces.length; k += 4) { const g = r.pieces.slice(k, k + 4), l = g.flatMap((p, j) => j ? p.slice(1) : p); parts.push(l); } const whole = [], ends = new Set([0]); for (const p of parts) { whole.push(...(whole.length ? p.slice(1) : p)); ends.add(whole.length - 1); }
  const on = thin(whole, 260, ends), counts = [], pts = []; let c = 0; whole.forEach((p, i) => { if (on[i]) { pts.push(p); c++; } if (ends.has(i) && i) { counts.push(c); c = 0; } }); const X = []; let x = 0, y = 0; for (const [a, b] of pts) { const u = small(a - BOX[0]), v = small(b - BOX[1]); X.push(u - x, v - y); x = u; y = v; }
  return [r.at, r.pieces.length, parts.map((_, k) => Math.round(10 * Math.log2(r.mean[Math.min(k * 4 + 2, r.mean.length - 1)]))), counts, X];
}).sort((a, b) => Math.max(...a[2]) - Math.max(...b[2]));
const size = l => { let a = 0; for (let k = 2; k < l.length; k += 2) a += l[k - 2] * l[k + 1] - l[k] * l[k - 1]; return Math.abs(a) / 2; }, lakes = R.shores.filter(o => size(o.l) > 1e6).map(({ l }) => { const p = []; for (let k = 0; k < l.length; k += 2) p.push([l[k], l[k + 1]]); const on = thin(p, 130, new Set([p.length >> 1])); return steps(p.filter((_, i) => on[i])); }).filter(l => l.length > 6);
const text = `// The map of rivers behind the page, made by tools/rivers/map.mjs\n'use strict';\nconst CARTE = ${JSON.stringify({ v: R.info.version, n, box: BOX, home, away, lakes, runs: out })};\n`, to = path.join(here, '../../au-fil-de-leau/carte.js'); fs.writeFileSync(to, text);
console.log(n, 'pieces in', out.length, 'runs,', out.reduce((t, r) => t + r[4].length / 2, 0), 'points;', lakes.length, 'lakes,', lakes.reduce((t, r) => t + r.length / 2, 0), 'points; land', home.reduce((t, r) => t + r.length / 2, 0), '+', away.reduce((t, r) => t + r.length / 2, 0), 'points;', (text.length / 1000).toFixed(0), 'kB');
