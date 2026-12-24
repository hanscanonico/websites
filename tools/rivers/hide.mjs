// How far can one trust the flow of a river nobody measures? Hides every gauge in turn, works out the land it drains, its mean flow and today's flow
// from the others alone, and compares with what it reads.   node hide.mjs [readings.json: a list of code, m3/s]
import fs from 'node:fs';
import path from 'node:path';
import v8 from 'node:v8';
import { WORK, plain } from './read.mjs';
import { neighbours, blend, agree, ratio, speed } from '../../au-fil-de-leau/service/rivers.mjs';
const { R, names } = v8.deserialize(fs.readFileSync(path.join(WORK, 'pieces.bin'))), G = JSON.parse(fs.readFileSync(path.join(WORK, 'gauges.json')), (k, v) => v === null ? NaN : v), kept = process.argv[2];
const known = new Map([['', 0]]), river = Int32Array.from(R.own, o => { const s = o < 0 ? '' : plain(names[o]); if (!known.has(s)) known.set(s, known.size); return known.get(s); }), near = neighbours(R, G, R.km, river);
let read; if (kept) read = new Map(JSON.parse(fs.readFileSync(kept)).map(([code, q]) => [code, q])); else { const { Water } = await import('../../au-fil-de-leau/service/water.mjs'); read = new Map((await new Water({ gauges: [] }).fetchGauges(Date.now(), 6)).reverse().map(([code, q]) => [code, q])); }
for (const g of G) g.now = ratio(read.get(g.code) ?? NaN, g.mean); const off = { land: [], mean: [], today: [], pace: [] }; let n = 0;
G.forEach((g, me) => {
  if (!(g.now > 0 && g.area > 0 && g.mean > 0)) return; n++; const i = g.at, not = f => k => k !== me && f(G[k]), l = near(i, not(o => o.k > 0)), w = l.find(([k]) => G[k].wild)?.[0], area = w !== undefined ? G[w].area + 1.25 * (R.km[i] - R.km[G[w].at]) : R.km[i] * blend(l, k => G[k].k);
  const mean = area * blend(near(i, not(o => o.spec > 0)), k => G[k].spec), q = mean * (agree(near(i, not(o => o.now > 0)), k => G[k].now) || 1), real = g.now * g.mean, as = (a, m) => ({ kind: [0], area: [a], mean: [m], slope: [R.slope[i]], deep: [R.deep[i]] });
  if (area > 0) off.land.push(area / g.area); if (mean > 0) off.mean.push(mean / g.mean); if (q > 0) { off.today.push(q / real); off.pace.push(speed(as(area, mean), 0, q) / speed(as(g.area, g.mean), 0, real)); }
});
const within = (l, by) => { const c = l.filter(v => Math.abs(Math.log(v)) <= Math.log(by)).length; return `${c} of ${l.length}, ${Math.round(100 * c / l.length)} %`; };
console.log(n, 'gauges hidden in turn'); for (const [k, what] of [['land', 'land drained'], ['mean', 'mean flow'], ['today', 'flow today'], ['pace', 'speed of the water']]) console.log(`${what}: within a quarter ${within(off[k], 1.25)}; within a half ${within(off[k], 1.5)}; within a factor of two ${within(off[k], 2)}`);
