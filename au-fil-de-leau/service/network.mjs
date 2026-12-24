// Reads the packed rivers: columns of small numbers, as tools/rivers/format.mjs writes them.
import { neighbours } from './rivers.mjs';

class In { constructor(b) { this.b = b; this.n = 0; } byte() { return this.b[this.n++]; } num() { let v = 0, m = 1, c; do { c = this.b[this.n++]; v += (c & 127) * m; m *= 128; } while (c > 127); return v; } sign() { const v = this.num(); return v & 1 ? -(v + 1) / 2 : v / 2; } }
const UNIT = 10, LOG = 200; // positions in tens of metres; areas and flows in steps of half a per cent

/** b: the packed file as bytes, already decompressed */
export function load(b) {
  const words = new TextDecoder(), size = b[0] | b[1] << 8 | b[2] << 16 | b[3] << 24, c = {}; let at = 4 + size; for (const [k, len] of JSON.parse(words.decode(b.subarray(4, at)))) { c[k] = new In(b.subarray(at, at + len)); at += len; }
  const info = JSON.parse(words.decode(c.info.b)), n = info.n, i32 = () => new Int32Array(n), f32 = () => new Float32Array(n), R = { n, first: i32(), next: i32(), x: i32(), y: i32(), len: f32(), area: f32(), mean: f32(), slope: f32(), alt: f32(), deep: c.deep.b, kind: c.kind.b, land: c.land.b, name: i32(), lake: i32().fill(-1), start: new Uint32Array(n + 1), info };
  let P = new Int32Array(1 << 22), m = 0; // points of piece i: from start[i], stored from its end up to its start, the end itself included
  const add = (x, y) => { if (m + 2 > P.length) { const q = new Int32Array(P.length * 2); q.set(P); P = q; } P[m++] = x; P[m++] = y; }, begin = i32(), end = i32();
  for (let a = 0; a < n;) { const count = c.stems.num(), up = c.stems.num(), parent = up ? a - up : -1, z = a + count - 1; let x, y; if (parent < 0) { x = c.stems.num() * UNIT; y = c.stems.num() * UNIT; } else { x = R.x[parent]; y = R.y[parent]; }
    for (let i = z; i >= a; i--) { R.first[i] = a; R.next[i] = i === z ? parent : i + 1; let long = 0; begin[i] = m; add(x, y); for (let k = c.points.num(); k > 0; k--) { const u = x + c.points.sign() * UNIT, v = y + c.points.sign() * UNIT; long += Math.hypot(u - x, v - y); add(x = u, y = v); } end[i] = m; R.x[i] = x; R.y[i] = y; const bend = c.bend.num(); R.len[i] = long ? long * (1 + bend / 200) : bend; }
    let A = 0, F = 0, H = 0, run = 0, name = 0; for (let i = a; i <= z; i++) { A += c.area.sign(); F += c.flow.sign(); H += c.alt.sign(); R.area[i] = Math.exp(A / LOG); R.mean[i] = R.area[i] * Math.exp(F / LOG); R.alt[i] = H; R.slope[i] = Math.exp(c.slope.byte() / 28 - 11); if (!run) { name = c.names.num(); run = c.names.num(); } R.name[i] = name; run--; } a = z + 1; }
  /** the points of piece i from its start to its end */
  R.shape = i => { const l = []; for (let k = end[i] - 2; k >= begin[i]; k -= 2) l.push(P[k], P[k + 1]); return l; };
  for (let last = 0; c.lakes.n < c.lakes.b.length;) { last += c.lakes.num(); R.lake[last] = c.lakes.num(); }
  const first = new Uint32Array(n + 1), firstSky = new Uint32Array(n + 1); for (let i = 0; i < n; i++) { first[i + 1] = first[i] + c.banks.num(); firstSky[i + 1] = firstSky[i] + c.skies.num(); } const m5 = first[n], side = new Uint8Array(m5 * 5); for (let k = 0, s = 0; k < 5; k++) for (let j = 0; j < m5; j++) side[j * 5 + k] = c.sides.b[s++]; R.banks = { first, side, firstSky, sky: c.sky.b };
  R.placeAt = new Uint32Array(n + 1); R.places = []; for (let k = 0, last = 0; k < info.places; k++) { last += c.places.num(); const u = c.places.byte() / 255, s = c.places.byte(); R.places.push({ i: last, u, kind: info.kinds[s >> 1], left: !!(s & 1), d: c.places.byte() * 10, w: c.places.byte(), name: info.placeNames[c.places.num()], id: c.places.num() }); R.placeAt[last + 1]++; } for (let i = 0; i < n; i++) R.placeAt[i + 1] += R.placeAt[i];
  R.shores = []; while (c.shores.n < c.shores.b.length) { const l = [], b = [1e9, 1e9, -1e9, -1e9]; let x = 0, y = 0; for (let k = c.shores.num(); k > 0; k--) { l.push(x += c.shores.sign() * UNIT, y += c.shores.sign() * UNIT); b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], y); b[2] = Math.max(b[2], x); b[3] = Math.max(b[3], y); } R.shores.push({ l, box: b }); }
  R.gauges = info.gauges.map(([code, name, at, x, y, mean, wild]) => ({ code, name, at, x, y, mean, wild: !!wild, size: R.area[at] })); R.near = neighbours(R, R.gauges); return R;
}
