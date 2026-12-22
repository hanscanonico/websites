// node --test server/ground/test.mjs
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
import { records } from './mseed.mjs'; import { Slow, heightAt, heightIn, SLOW, SEA, REACH, pack, unpack } from './signal.mjs'; import { box, unbox } from './box.mjs'; import { freeze, thaw } from './state.mjs';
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
test('a restart leaves no trace, half a second missing hardly any, and a real hole gives no height rather than a wrong one', () => {
  const rate = 40, scale = 6e8, wave = (T, um) => t => 2 * Math.PI / T * um * 1e-6 * scale * Math.sin(2 * Math.PI * t / T + 1), sea = wave(6, 2), swell = wave(30, .1), v = t => sea(t) + swell(t) + 5000; // a strong sea over a faint slow wave
  const piece = (a, b) => ({ start: a * 1000, rate, samples: Float64Array.from({ length: Math.round((b - a) * rate) }, (_, i) => v(a + i / rate)) }), run = (list, turn = s => s) => { const m = new Map(); let slow = new Slow(scale); list.forEach(([a, b], i) => { slow.add(piece(a, b), (t, x) => m.set(t, x)); if (i === 0) slow = turn(slow); }); return m; };
  const at = (m, t) => heightIn(Float64Array.from({ length: 2 * REACH + 1 }, (_, i) => m.get(t - REACH + i) ?? NaN), SLOW), whole = run([[1000, 1400]]), again = s => { const o = JSON.parse(JSON.stringify([s.start, s.rate, s.next])), r = new Slow(scale); [r.start, r.rate, r.next] = o; r.raw = s.raw.slice(); return r; };
  const restarted = run([[1000, 1203.4], [1197, 1203.4], [1203.4, 1400]], again), torn = run([[1000, 1200], [1200.5, 1400]]), hole = run([[1000, 1200], [1200, 1400]], () => new Slow(scale));
  assert.equal(restarted.size, whole.size); for (let t = 1100; t <= 1300; t += 4) { near(at(restarted, t), at(whole, t), 1e-6); near(at(torn, t), at(whole, t), 40); }
  assert.ok(Number.isNaN(at(hole, 1200)) && Number.isNaN(at(hole, 1130))); near(at(hole, 1300), at(whole, 1300), 1e-6);
});
test('what is handed over to the next start comes back whole, or not at all', () => {
  const HOLD = 600, make = () => ({ speed: new Float32Array(3 * HOLD).fill(NaN), newest: new Float64Array(3), slow: [6e8, 5e8, -2e9].map(k => new Slow(k)) }), was = make(), rate = 40, v = t => 900 * Math.sin(t / 3) + 77;
  const send = (o, i, a, b) => o.slow[i].add({ start: a * 1000, rate, samples: Float64Array.from({ length: Math.round((b - a) * rate) }, (_, k) => v(a + k / rate)) }, (t, x) => { o.newest[i] = t; o.speed[i * HOLD + t % HOLD] = x; });
  send(was, 0, 1000, 1290.35); send(was, 2, 1000, 1222.1); // the second station has never sent anything
  const at = 1300, file = freeze({ list: 1, at, step: 291, part: 2, numbers: new Map([['A', '00FF12'], ['C', '0B0001']]), ...was }), ask = (b, now = at + 90, o = make(), list = 1) => [thaw(b, { list, now, oldest: 5400, ...o }), o], [got, now] = ask(file);
  assert.deepEqual([got.at, got.step, got.part, got.numbers.get('C')], [at, 291, 2, '0B0001']); assert.deepEqual(now.speed, was.speed); assert.deepEqual(now.newest, was.newest); assert.deepEqual(now.slow.map(s => [s.start, s.rate, s.next, s.raw.length]), was.slow.map(s => [s.start, s.rate, s.next, s.raw.length]));
  for (const o of [was, now]) { send(o, 0, 1290.35, 1400); send(o, 1, 1290, 1400); send(o, 2, 1222.1, 1400); } assert.deepEqual(now.speed, was.speed); for (let t = 1005; t < 1395; t++) assert.ok(now.speed[t % HOLD] === now.speed[t % HOLD], 'no gap at ' + t); // and the new data joins on
  const empty = make(); for (const [b, when, list] of [[file.subarray(0, file.length - 8)], [file.subarray(0, 900)], [Buffer.alloc(0)], [Buffer.from('nonsense nonsense')], [Buffer.concat([file, Buffer.alloc(8)])], [file, at + 6000], [file, at + 90, 2]]) { const [r, o] = ask(b, when, make(), list); assert.equal(r, null); assert.deepEqual(o, empty); }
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
