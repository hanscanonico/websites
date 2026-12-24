// Readers for the sources, without any library: dBase tables, shapefiles, the French map projection, and the European river network HydroRIVERS.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { degrees, metres } from '../../au-fil-de-leau/service/lambert.mjs';
export const SOURCES = process.env.SOURCES || path.resolve('sources'); // where the downloads are, see README.md
export const WORK = process.env.WORK || path.join(SOURCES, 'work'); fs.mkdirSync(WORK, { recursive: true });
const began = Date.now(); export const say = (...a) => console.log(((Date.now() - began) / 1000).toFixed(1).padStart(6) + ' s ', ...a);

export function table(base) {
  const b = fs.readFileSync(base + '.dbf'), n = b.readUInt32LE(4), head = b.readUInt16LE(8), len = b.readUInt16LE(10), fields = {}; let off = 1;
  for (let p = 32; b[p] !== 13; p += 32) { const size = b[p + 16]; fields[b.toString('latin1', p, p + 11).replace(/\0.*$/, '')] = [off, size]; off += size; }
  return { n, get: (i, f) => b.toString('utf8', head + i * len + fields[f][0], head + i * len + fields[f][0] + fields[f][1]).trim() };
}
export function shapes(base) {
  const s = fs.readFileSync(base + '.shp'), x = fs.readFileSync(base + '.shx'), at = i => x.readInt32BE(100 + i * 8) * 2 + 8;
  return { n: (x.length - 100) / 8, box: i => [4, 12, 20, 28].map(k => s.readDoubleLE(at(i) + k)),
    /** the parts of a line or an area, each a flat list x, y */
    parts(i) { const o = at(i); if (!s.readInt32LE(o)) return []; const parts = s.readInt32LE(o + 36), pts = s.readInt32LE(o + 40), first = o + 44 + parts * 4, out = []; for (let p = 0; p < parts; p++) { const a = s.readInt32LE(o + 44 + p * 4), e = p + 1 < parts ? s.readInt32LE(o + 48 + p * 4) : pts, l = new Float64Array(2 * (e - a)); for (let k = 0; k < l.length; k++) l[k] = s.readDoubleLE(first + (a * 2 + k) * 8); out.push(l); } return out; } };
}

export { degrees, metres };

/** the lakes of five hectares and more: marshes, estuaries, basins and glaciers are left out. Areas in km2, outlines in metres */
export function* lakes() {
  const B = path.join(SOURCES, 'topage/PlanEau_FXX'), t = table(B), s = shapes(B), ring = l => { let a = 0; for (let k = 2; k < l.length; k += 2) a += l[k - 2] * l[k + 1] - l[k] * l[k - 1]; return a / 2; };
  for (let i = 0; i < t.n; i++) { const kind = t.get(i, 'NaturePE').replace("Plan d'eau - ", ''); if (/marais|estuaire|écoulement|bassin|cuvelage|glacier|canal/i.test(kind)) continue; const parts = s.parts(i), sizes = parts.map(ring), area = Math.abs(sizes.reduce((a, b) => a + b, 0)); if (area >= 5e4) yield { name: t.get(i, 'TopoOH'), kind, area: area / 1e6, box: s.box(i), parts, sizes: sizes.map(Math.abs) }; }
}

/** the coarse network that covers Europe, for the rivers that leave France */
export function europe() {
  const B = path.join(SOURCES, 'hydrorivers/HydroRIVERS_v10_eu'), t = table(B), s = shapes(B), num = f => i => +t.get(i, f), cells = new Map(), id = num('HYRIV_ID'), next = num('NEXT_DOWN'), area = num('UPLAND_SKM'), by = new Map(); for (let i = 0; i < t.n; i++) by.set(id(i), i);
  const line = i => { const l = s.parts(i)[0], out = []; for (let k = 0; k < l.length; k += 2) out.push([l[k], l[k + 1]]); return out; };
  return { area, line, km: num('LENGTH_KM'), flow: num('DIS_AV_CMS'), inland: num('ENDORHEIC'), down: i => by.get(next(i)),
    /** the reach with the largest catchment within so many kilometres */
    near(lat, lon, far = 1.6) { let best; const c = Math.cos(lat * Math.PI / 180), g = far / 80; if (!cells.size) for (let i = 0; i < t.n; i++) { const [x0, y0, x1, y1] = s.box(i); for (let a = Math.floor(x0 * 4); a <= Math.floor(x1 * 4); a++) for (let b = Math.floor(y0 * 4); b <= Math.floor(y1 * 4); b++) { const k = a * 1e4 + b, l = cells.get(k); l ? l.push(i) : cells.set(k, [i]); } }
      const seen = new Set(); for (let a = Math.floor((lon - g) * 4); a <= Math.floor((lon + g) * 4); a++) for (let b = Math.floor((lat - g) * 4); b <= Math.floor((lat + g) * 4); b++) for (const i of cells.get(a * 1e4 + b) || []) { if (seen.has(i)) continue; seen.add(i); const [x0, y0, x1, y1] = s.box(i); if (x0 > lon + g || x1 < lon - g || y0 > lat + g || y1 < lat - g) continue; let d = 1e9; for (const [x, y] of line(i)) d = Math.min(d, Math.hypot((x - lon) * c, y - lat) * 111.2); if (d < far && (best === undefined || area(i) > area(best))) best = i; } return best; } };
}

// names: "Fleuve la Loire" and "la Loire" are one river
export const plain = s => (s || '').replace(/^(fleuve|rivi[èe]re|torrent|ruisseau|gave) (?=(la|le|les|l') ?)/i, '').replace(/ canalis[ée]e?$/i, '');
export const dug = s => /\bcanal\b|rigole|aqueduc|d[ée]rivation|galerie|conduite|adduction|\bbief\b|b[ée]al|[ée]cluse|foss[ée]|chenal/i.test(s);
/** keeps the points a line needs to stay within `tol` of the original */
export function thin(l, tol, a = 0, b = l.length - 2) { const keep = new Set([a, b]), st = [[a, b]]; while (st.length) { const [p, q] = st.pop(), x0 = l[p], y0 = l[p + 1], dx = l[q] - x0, dy = l[q + 1] - y0, L = dx * dx + dy * dy; let far = 0, at = -1; for (let k = p + 2; k < q; k += 2) { const u = L ? Math.max(0, Math.min(1, ((l[k] - x0) * dx + (l[k + 1] - y0) * dy) / L)) : 0, d = Math.hypot(l[k] - x0 - u * dx, l[k + 1] - y0 - u * dy); if (d > far) { far = d; at = k; } } if (far > tol) { keep.add(at); st.push([p, at], [at, q]); } } return [...keep].sort((x, y) => x - y); }

/** a plain 8-bit PNG, as { w, h, at(x, y) -> 0xRRGGBB, or -1 where it is transparent } */
export function png(file) {
  const b = fs.readFileSync(file), w = b.readUInt32BE(16), h = b.readUInt32BE(20), type = b[25], ch = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 }[type], parts = []; let pal; if (b[24] !== 8 || b[28]) throw new Error('not a plain PNG');
  for (let p = 8; p < b.length;) { const len = b.readUInt32BE(p), kind = b.toString('latin1', p + 4, p + 8), data = b.subarray(p + 8, p + 8 + len); if (kind === 'IDAT') parts.push(data); if (kind === 'PLTE') pal = data; p += 12 + len; }
  const raw = zlib.inflateSync(Buffer.concat(parts)), line = w * ch, out = new Uint8Array(line * h);
  for (let y = 0; y < h; y++) { const f = raw[y * (line + 1)], o = y * line, up = o - line; for (let i = 0; i < line; i++) { const v = raw[y * (line + 1) + 1 + i], a = i >= ch ? out[o + i - ch] : 0, u = y ? out[up + i] : 0, c = y && i >= ch ? out[up + i - ch] : 0; let q = 0; if (f === 1) q = a; else if (f === 2) q = u; else if (f === 3) q = (a + u) >> 1; else if (f === 4) { const t = a + u - c, A = Math.abs(t - a), U = Math.abs(t - u), K = Math.abs(t - c); q = A <= U && A <= K ? a : U <= K ? u : c; } out[o + i] = v + q; } }
  return { w, h, at(x, y) { const i = (y * w + x) * ch; if (type === 3) { const k = out[i] * 3; return pal[k] << 16 | pal[k + 1] << 8 | pal[k + 2]; } if (type === 6 && out[i + 3] < 128) return -1; return ch >= 3 ? out[i] << 16 | out[i + 1] << 8 | out[i + 2] : out[i] * 0x10101; } };
}
