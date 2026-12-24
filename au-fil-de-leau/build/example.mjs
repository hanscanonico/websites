// Records one voyage down the Tarn for the days when the rivers cannot be loaded, and for the site's picture.   node build/example.mjs
// No boat really made it: the journey is worked out with today's water, and a boat is imagined two and a half days into it.
import fs from 'node:fs';
import path from 'node:path';
import { load } from '../../tools/rivers/format.mjs';
import { index } from '../service/journey.mjs';
import { Water } from '../service/water.mjs';
import { service } from '../service/service.mjs';
const R = index(load()), water = new Water(R); water.take(await water.fetchGauges()); const all = service({ R, water });
const near = all.near({ lat: 44.3, lon: 3.5 }), spot = near.streams.find(s => /Tarn/.test(s.name)), journey = all.journey({ i: spot.i, s: spot.s }), { from, speed, length } = journey;
const T = [0]; from.forEach((m, k) => T.push(T[k] + ((from[k + 1] ?? length) - m) / speed[k])); const when = m => { let k = from.findLastIndex(f => f <= m); return T[k] + (m - from[k]) / speed[k]; };
// the picture is taken in Millau, with the viaduct behind it, at two in the afternoon
const viaduct = journey.things.find(t => t[6] === 99236)[0], peek = viaduct - 6630, now = Math.floor(journey.read / 86400e3) * 86400e3, t0 = now - 11 * 3600e3 - when(peek) * 1000, m = (() => { let a = 0, b = length; for (let k = 0; k < 40; k++) { const c = (a + b) / 2; if (when(c) * 1000 < now - t0) a = c; else b = c; } return a; })();
const track = [[t0, 0]]; for (const f of from) if (f - track.at(-1)[1] > 2500 && f < m) track.push([Math.round(t0 + when(f) * 1000), f]); track.push([now, Math.round(m)]);
const boat = { i0: spot.i, s0: spot.s, t0: Math.round(t0), now, done: 0, paper: 0, name: 1, m: Math.round(m), speed: speed[from.findLastIndex(f => f <= m)], track };
fs.writeFileSync(process.env.OUT || path.join(import.meta.dirname, '../example.js'), `// A voyage down the Tarn, worked out with the water of ${new Date(now).toISOString().slice(0, 10)}: shown when the rivers cannot be loaded.\nwindow.EXAMPLE = ${JSON.stringify({ peek, boat, journey })};\n`);
console.log('viaduct at', viaduct, 'picture at', peek, new Date(t0 + when(peek) * 1000).toISOString(), 'left', new Date(t0).toISOString(), 'boat at', boat.m, track.length, 'points');
