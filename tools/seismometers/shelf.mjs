// Makes solid-ground/library.js from the recordings in solid-ground/rec: for each earthquake its numbers, and how one and the same station felt it.
//   node tools/seismometers/shelf.mjs
// The station is G.SSB, in a disused railway tunnel near Saint-Sauveur-en-Rue in France, one of the few dozen that recorded them all.
import fs from 'node:fs';
import vm from 'node:vm';
import { unbox } from './box.mjs';
import { unpack } from './signal.mjs';

const REC = new URL('../../solid-ground/rec/', import.meta.url), YARD = 'G.SSB.', FROM = -120, STEPS = 1905; // two hours and seven minutes
const mid = a => { const b = a.filter(Number.isFinite).sort((x, y) => x - y); return b.length ? b[b.length >> 1] : NaN; }, r3 = v => +v.toPrecision(3);
const shelf = fs.readdirSync(REC).filter(f => f.endsWith('.js')).map(f => {
  const w = {}, slug = f.slice(0, -3); vm.runInNewContext(fs.readFileSync(new URL(f, REC), 'utf8'), { window: w });
  const { quake, stations, file } = w.REC[slug], { head, rows } = unbox(Buffer.from(file, 'base64')), i = stations.findIndex(s => s[0].startsWith(YARD)); if (i < 0) throw new Error(slug + ' has no ' + YARD);
  const top = stations.map((_, j) => { let m = NaN; for (let k = 0; k < head.steps; k++) { const v = Math.abs(unpack(rows[j * head.steps + k])); if (v === v && !(m > v)) m = v; } return m / 1000; });
  const k0 = Math.round((quake[3] + FROM - head.t0) / head.dt), trace = new Int16Array(STEPS).fill(-32768); for (let k = 0; k < STEPS; k++) if (k0 + k >= 0 && k0 + k < head.steps) trace[k] = rows[i * head.steps + k0 + k];
  return { slug, quake, n: stations.length, mid: r3(mid(top)), here: r3(top[i]), trace: Buffer.from(trace.buffer).toString('base64') };
}).sort((a, b) => b.quake[3] - a.quake[3]);
fs.writeFileSync(new URL('../library.js', REC), `'use strict';\n// Made by tools/seismometers/shelf.mjs: ten earthquakes as one station in France felt them. quake: [id, magnitude, place, time, latitude, longitude, depth];\n// n: stations in the recording; mid: how far half of them moved at least, in micrometres; here: how far this one did; trace: every four seconds from two minutes before.\nwindow.LIBRARY = [\n${shelf.map(s => JSON.stringify(s)).join(',\n')}\n];\n`);
console.log(shelf.map(s => `${s.slug.padEnd(18)} M${s.quake[1]} n ${s.n}  half moved ${s.mid} µm  France ${s.here} µm`).join('\n'));
