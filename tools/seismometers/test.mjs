// node --test tools/seismometers/test.mjs
// What Solid ground's listener (solid-ground/ear.js) makes of the numbers the seismometers send, and the tools the ten recordings were made with.
import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs'; import * as tools from './mseed.mjs'; import { heightIn, SLOW, SEA, REACH, pack, unpack } from './signal.mjs'; import { box, unbox } from './box.mjs';
globalThis.window = globalThis; const page = f => (0, eval)(readFileSync(new URL('../../solid-ground/' + f, import.meta.url), 'utf8')); page('ear.js'); page('stations.js'); const { Ear, STATIONS, OTHERS } = globalThis;
const near = (a, b, by, what = '') => assert.ok(Math.abs(a - b) <= by, `${what} ${a} is not within ${by} of ${b}`);

test('reads every packing, against records written by ObsPy', () => {
  for (const f of JSON.parse(readFileSync(new URL('./test.json', import.meta.url)))) for (const records of [b => [...Ear.records(new Uint8Array(b))], b => [...tools.records(b)].map(r => ({ ...r, start: r.start / 1000 }))]) {
    const all = records(Buffer.from(f.file, 'base64')), x = all.flatMap(r => [...r.samples]); assert.equal(x.length, f.n, f.name); assert.equal(all[0].id, 'XX.TEST.00.BHZ'); near(all[0].start, f.start / 1000, 1e-6, f.name); assert.equal(all[0].rate, 20);
    x.slice(0, 4).forEach((v, i) => near(v, f.first[i], 1e-3)); near(x.at(-1), f.last, 1e-3); near(x.reduce((a, b) => a + b, 0), f.sum, 1); near(x.reduce((a, b) => a + b * b, 0) / f.squares, 1, 1e-6);
  }
});
/** the height the page finds at its crest for a wave of one micrometre that takes T seconds */
const crest = (T, kernel, extra = () => 0) => { const tape = new Ear.Tape(1), w = 2 * Math.PI / T, t0 = 1.8e9; tape.keep(0, t0, Array.from({ length: 400 }, (_, i) => 1000 * w * Math.cos(w * i) + extra(i)), 1); let top = 0; for (let t = t0 + 100; t < t0 + 300; t++) top = Math.max(top, Math.abs(tape.height(0, t, kernel))); return top; };
test('a slow wave keeps its height, a fast one and a steady push do not get through', () => {
  for (const T of [16, 20, 30, 40, 50]) near(crest(T, Ear.SLOW), 1, .06, T + ' s'); for (const T of [3, 6, 10]) near(crest(T, Ear.SLOW), 0, .012, T + ' s'); for (const T of [7, 10, 11]) near(crest(T, Ear.SEA), 1, .1, T + ' s'); for (const T of [20, 60]) near(crest(T, Ear.SEA), 0, .01, T + ' s');
  near(crest(24, Ear.SLOW, () => 5e5), crest(24, Ear.SLOW), 1e-3); near(crest(24, Ear.SLOW, t => 50 * t), crest(24, Ear.SLOW), 1e-2); assert.deepEqual([...Ear.SLOW], [...SLOW]); assert.deepEqual([...Ear.SEA], [...SEA]); assert.equal(Ear.REACH, REACH);
});
test('two missing seconds are bridged, a longer hole gives no height rather than a wrong one, and what comes late fits in', () => {
  const t0 = 1.8e9, v = i => 2e3 * Math.cos(2 * Math.PI * i / 30) + 7e4, whole = new Ear.Tape(1), torn = new Ear.Tape(1), all = Array.from({ length: 600 }, (_, i) => v(i)); whole.keep(0, t0, all, 1); torn.keep(0, t0, all.slice(0, 300), 1); torn.keep(0, t0 + 302, all.slice(302), 1); near(torn.height(0, t0 + 301), whole.height(0, t0 + 301), .02);
  const hole = new Ear.Tape(1); hole.keep(0, t0, all.slice(0, 300), 1); hole.keep(0, t0 + 310, all.slice(310), 1); assert.ok(Number.isNaN(hole.height(0, t0 + 300)) && Number.isNaN(hole.height(0, t0 + 240))); near(hole.height(0, t0 + 200), whole.height(0, t0 + 200), 1e-3); assert.ok(Number.isNaN(hole.height(0, t0 + 560)) && Number.isNaN(hole.height(0, t0 + 40)));
  hole.keep(0, t0 + 300, all.slice(300, 310), 1); near(hole.height(0, t0 + 300), whole.height(0, t0 + 300), 1e-3); assert.ok(Number.isNaN(new Ear.Tape(1).height(0, t0)));
  const short = new Ear.Tape(1, 400); short.keep(0, t0, all, 1); near(short.height(0, t0 + 400), whole.height(0, t0 + 400), 1e-3); assert.ok(Number.isNaN(short.height(0, t0 + 250)), 'what has been written over is gone');
});
test('a fast channel gives the same as a slow one, whole or in pieces', () => {
  const rate = 40, wave = t => 900 * Math.cos(2 * Math.PI * t / 24) + 400 * Math.sin(2 * Math.PI * t * 3) + 5000, run = cuts => { const s = new Ear.Slow(), out = new Map(); for (const [a, b] of cuts) { const r = s.add({ start: a, rate, samples: Float64Array.from({ length: Math.round((b - a) * rate) }, (_, i) => wave(a + i / rate)) }); r?.samples.forEach((v, i) => out.set(r.t0 + i, v)); } return out; };
  const whole = run([[1000, 1300]]), bits = run([[1000, 1100], [1100, 1107], [1100, 1107], [1107, 1300]]); assert.deepEqual([...whole.keys()], [...bits.keys()]); for (const [t, v] of whole) { near(bits.get(t), v, 1e-6); near(v, 900 * Math.cos(2 * Math.PI * t / 24) + 5000, 12); } const torn = run([[1000, 1100], [1130, 1300]]); assert.ok(torn.has(1090) && !torn.has(1110) && torn.has(1140));
});
test('the list of stations is sound', () => {
  assert.ok(STATIONS.length > 380); assert.equal(new Set(STATIONS.map(s => s[0])).size, STATIONS.length); assert.ok(STATIONS.filter(s => s[6]).length >= 100);
  for (const [code, cha, lat, lon, name, nm] of STATIONS) { assert.match(code, /^\w+_\w+_\w*$/); assert.match(cha, /^[LBH]$/); assert.ok(Math.abs(lat) <= 90 && Math.abs(lon) <= 180 && name && Math.abs(nm) > 1e-3 && Math.abs(nm) < 1e3, code); } assert.ok(Object.keys(OTHERS).length > 50);
  const text = readFileSync(new URL('../../solid-ground/index.html', import.meta.url), 'utf8'); assert.ok(text.includes(`asks for ${STATIONS.length} of them`), 'the page names their number');
});
test('packing keeps small and large heights, and holes', () => {
  for (const h of [0, 3, -45, 900, -2.2e5, 4e7]) near(unpack(pack(h)), h, Math.max(.4, Math.abs(h) * .02)); assert.ok(Number.isNaN(unpack(pack(NaN)))); assert.ok(Number.isNaN(heightIn(new Float64Array(2 * REACH + 1).fill(NaN), SLOW)));
  const n = 5, steps = 40, rows = Int16Array.from({ length: n * steps }, (_, i) => (i % 17 === 3 ? -32768 : Math.round(500 * Math.sin(i / 5)))), sea = Int16Array.from([1, -2, 300, -32768, 32000]), b = unbox(box({ list: 1, t0: 1797972140, dt: 4, steps, n }, rows, sea)); assert.deepEqual(b.rows, rows); assert.deepEqual(b.more, sea); assert.equal(b.head.t0, 1797972140);
});
