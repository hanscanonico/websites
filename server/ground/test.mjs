// node --test server/ground/test.mjs
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
import { records } from './mseed.mjs'; import { Slow, heightAt, SLOW, SEA, pack, unpack } from './signal.mjs'; import { box, unbox } from './box.mjs';
const near = (a, b, by) => assert.ok(Math.abs(a - b) <= by, `${a} is not within ${by} of ${b}`);

test('reads every packing, against records written by ObsPy', () => {
  for (const f of JSON.parse(fs.readFileSync(new URL('./test.json', import.meta.url)))) {
    const all = [...records(Buffer.from(f.file, 'base64'))], x = all.flatMap(r => [...r.samples]);
    assert.equal(x.length, f.n, f.name); assert.equal(all[0].id, 'XX.TEST.00.BHZ'); assert.equal(all[0].start, f.start, f.name); assert.equal(all[0].rate, 20);
    x.slice(0, 4).forEach((v, i) => near(v, f.first[i], 1e-3)); near(x.at(-1), f.last, 1e-3); near(x.reduce((a, b) => a + b, 0), f.sum, 1); near(x.reduce((a, b) => a + b * b, 0) / f.squares, 1, 1e-6);
  }
});
test('a slow wave keeps its height, a fast one and a steady push do not get through', () => {
  const up = (T, kernel) => { const w = 2 * Math.PI / T; return heightAt(t => w * Math.cos(w * t), T / 4, kernel); };
  for (const T of [16, 20, 30, 40, 50]) near(up(T, SLOW), 1, .05); for (const T of [3, 6, 10]) near(up(T, SLOW), 0, .01);
  for (const T of [5, 7, 10, 11]) near(up(T, SEA), 1, .02); for (const T of [3, 20, 60]) near(up(T, SEA), 0, .01);
  near(heightAt(() => 1e6, 0), 0, 1e-3); near(heightAt(t => 1e3 * t, 0), 0, 1e-3);
});
test('raw samples become heights, whole or in pieces, and a gap stays a gap', () => {
  const T = 24, high = 5e-6, scale = 6e8, rate = 40, v = t => 2 * Math.PI / T * high * scale * Math.cos(2 * Math.PI * t / T) + 12345; // five micrometres, with an offset
  const feed = pieces => { const one = new Map(), slow = new Slow(scale); for (const [a, b] of pieces) slow.add({ start: a * 1000, rate, samples: Float64Array.from({ length: (b - a) * rate }, (_, i) => v(a + i / rate)) }, (t, x) => one.set(t, x)); return one; };
  const whole = feed([[1000, 1400]]), split = feed([[1000, 1100], [1100, 1107], [1100, 1107], [1107, 1400]]), torn = feed([[1000, 1200], [1230, 1400]]);
  assert.deepEqual([...whole.keys()], [...split.keys()]); for (const [t, x] of whole) near(split.get(t), x, 1e-6);
  near(heightAt(t => whole.get(t), 1200 + T / 4) / (high * 1e9), 1, .05); assert.ok(!torn.has(1210)); assert.ok(torn.has(1190)); assert.ok(torn.has(1240));
});
test('packing keeps small and large heights, and holes', () => {
  for (const h of [0, 3, -45, 900, -2.2e5, 4e7]) near(unpack(pack(h)), h, Math.max(.4, Math.abs(h) * .02)); assert.ok(Number.isNaN(unpack(pack(NaN))));
  const n = 5, steps = 40, rows = Int16Array.from({ length: n * steps }, (_, i) => (i % 17 === 3 ? -32768 : Math.round(500 * Math.sin(i / 5)))), sea = Int16Array.from([1, -2, 300, -32768, 32000]);
  const b = unbox(box({ list: 1, t0: 1797972140, dt: 4, steps, n }, rows, sea)); assert.deepEqual(b.rows, rows); assert.deepEqual(b.more, sea); assert.equal(b.head.t0, 1797972140);
});
test('the list of stations is sound', () => {
  const { stations } = JSON.parse(fs.readFileSync(new URL('./stations.json', import.meta.url))); assert.ok(stations.length > 500); assert.equal(new Set(stations.map(s => s[0])).size, stations.length);
  for (const [id, lat, lon, , host, scale] of stations) { assert.match(id, /^\w+\.\w+\.\w*\.[BHM]HZ$/); assert.ok(Math.abs(lat) <= 90 && Math.abs(lon) <= 180 && host.includes('.') && Math.abs(scale) > 1e5, id); }
});
