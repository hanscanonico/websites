// In November 1986 a fire at Schweizerhalle, near Basel, washed pesticides into the Rhine, and their passage was timed all the way to the Netherlands.
// How long would a boat of ours take, at the mean flow?   node build/rhine.mjs
import { load } from '../data.mjs'; import { index } from '../journey.mjs'; import { metres } from '../lambert.mjs'; import { speed } from '../rivers.mjs';
const R = index(load(new URL('../data/rivers.bin.br', import.meta.url))), TIMED = [['Mayence', 50.0, 8.28, 5.3], ['Bad Honnef', 50.64, 7.21, 6.6], ['Lobith', 51.86, 6.1, 8.3]]; // days, as published
const from = R.find(...metres(47.56, 7.6), 'le Rhin'), way = []; let m = -from.s, t = -from.s / speed(R, from.i, R.mean[from.i]); for (let i = from.i; i >= 0; i = R.next[i]) { way.push([R.x[i], R.y[i], m, t, R.mean[i]]); m += R.len[i]; t += R.len[i] / speed(R, i, R.mean[i]); }
for (const [name, lat, lon, days] of TIMED) { const [x, y] = metres(lat, lon), best = way.reduce((a, b) => Math.hypot(b[0] - x, b[1] - y) < Math.hypot(a[0] - x, a[1] - y) ? b : a); console.log(`${name}: ${(best[2] / 1000).toFixed(0)} km, ${(best[3] / 86400).toFixed(1)} days at ${best[4].toFixed(0)} m3/s; timed ${days} days`); }
