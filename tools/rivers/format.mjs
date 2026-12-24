// The packed rivers: how they are written (`pack`), and read back from the file (`load`). Columns of small numbers, compressed with gzip, which every browser can undo.
import fs from 'node:fs';
import zlib from 'node:zlib';
import { load as read } from '../../au-fil-de-leau/service/network.mjs';

class Out { b = Buffer.allocUnsafe(1 << 16); n = 0; room(k) { if (this.n + k > this.b.length) { const c = Buffer.allocUnsafe(this.b.length * 2); this.b.copy(c, 0, 0, this.n); this.b = c; } } byte(v) { this.room(1); this.b[this.n++] = v; } num(v) { this.room(6); while (v > 127) { this.b[this.n++] = v % 128 | 128; v = Math.floor(v / 128); } this.b[this.n++] = v; } sign(v) { this.num(v < 0 ? -2 * v - 1 : 2 * v); } get bytes() { return this.b.subarray(0, this.n); } }
const UNIT = 10, LOG = 200; // positions in tens of metres; areas and flows in steps of half a per cent
const text = o => Buffer.from(JSON.stringify(o));

/** R: columns as in rivers.mjs, plus `shape(i)` -> the points of piece i from its start to its end, [x, y, x, y...] in metres */
export function pack(R, shape, extra) {
  const c = Object.fromEntries(['stems', 'points', 'bend', 'area', 'flow', 'slope', 'alt', 'names', 'kind', 'deep', 'land', 'lakes', 'banks', 'sides', 'skies', 'sky', 'places', 'shores'].map(k => [k, new Out()])), q = v => Math.round(v / UNIT), X = new Int32Array(R.n), Y = new Int32Array(R.n), line = i => { const l = shape(i), out = []; for (let k = 0; k < l.length; k += 2) out.push(q(l[k]), q(l[k + 1])); return out; };
  for (let i = 0; i < R.n; i++) { const l = line(i); X[i] = l[0]; Y[i] = l[1]; }
  for (let a = 0; a < R.n;) { let b = a; while (b + 1 < R.n && R.first[b + 1] === a) b++; const parent = R.next[b]; c.stems.num(b - a + 1); c.stems.num(parent < 0 ? 0 : a - parent); let x, y, name, run = 0; if (parent < 0) { const l = line(b); [x, y] = l.slice(-2); c.stems.num(x); c.stems.num(y); } else { x = X[parent]; y = Y[parent]; }
    for (let i = b; i >= a; i--) { const l = line(i); let long = 0; c.points.num(l.length / 2 - 1); for (let k = l.length - 4; k >= 0; k -= 2) { c.points.sign(l[k] - x); c.points.sign(l[k + 1] - y); long += Math.hypot(l[k] - x, l[k + 1] - y); x = l[k]; y = l[k + 1]; } long *= UNIT; c.bend.num(long ? Math.max(0, Math.round((R.len[i] / long - 1) * 200)) : Math.round(R.len[i])); }
    let A = 0, F = 0, H = 0; for (let i = a; i <= b; i++) { const g = Math.round(Math.log(Math.max(R.area[i], .01)) * LOG), f = Math.round(Math.log(Math.max(R.mean[i], 1e-5) / Math.max(R.area[i], .01)) * LOG), h = Math.round(R.alt[i]); c.area.sign(g - A); c.flow.sign(f - F); c.alt.sign(h - H); A = g; F = f; H = h; c.slope.byte(Math.max(0, Math.min(255, Math.round((Math.log(R.slope[i]) + 11) * 28)))); c.kind.byte(R.kind[i]); c.deep.byte(R.deep[i]); c.land.byte(R.land[i]); if (R.name[i] !== name) { if (run) c.names.num(run); c.names.num(name = R.name[i]); run = 0; } run++; } c.names.num(run); a = b + 1; }
  let last = 0; for (let i = 0; i < R.n; i++) if (R.lake[i] >= 0) { c.lakes.num(i - last); c.lakes.num(R.lake[i]); last = i; }
  for (let i = 0; i < R.n; i++) { c.banks.num(R.banks.first[i + 1] - R.banks.first[i]); c.skies.num(R.banks.firstSky[i + 1] - R.banks.firstSky[i]); } for (let k = 0; k < 5; k++) for (let s = k; s < R.banks.side.length; s += 5) c.sides.byte(R.banks.side[s]); for (const v of R.banks.sky) c.sky.byte(v);
  last = 0; for (const [i, u, kind, left, d, w, name, id] of extra.places) { c.places.num(i - last); last = i; c.places.byte(u); c.places.byte(kind * 2 + left); c.places.byte(d); c.places.byte(w); c.places.num(name); c.places.num(id); }
  for (const l of extra.shores) { c.shores.num(l.length / 2); let x = 0, y = 0; for (let k = 0; k < l.length; k += 2) { const u = q(l[k]), v = q(l[k + 1]); c.shores.sign(u - x); c.shores.sign(v - y); x = u; y = v; } }
  const { places, shores, ...rest } = extra, parts = [['info', text({ ...rest, n: R.n, places: places.length })], ...Object.entries(c).map(([k, o]) => [k, o.bytes])], head = text(parts.map(([k, b]) => [k, b.length])), size = Buffer.alloc(4); size.writeUInt32LE(head.length); return { raw: Buffer.concat([size, head, ...parts.map(p => p[1])]), parts: parts.map(([k, b]) => [k, b.length]) };
}

export const FILE = new URL('../../au-fil-de-leau/service/rivers.bin.gz', import.meta.url), load = (file = FILE) => read(new Uint8Array(zlib.gunzipSync(fs.readFileSync(file))));
