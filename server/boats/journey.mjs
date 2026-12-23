// Finding the streams near a place, and telling a whole journey from one spot down to the sea: the line, the rivers, the banks, the towns and castles, the tributaries.
import { width, LAKE, ABROAD, LINK } from './rivers.mjs';
import { degrees, metres } from './lambert.mjs';
import { sea } from './fleet.mjs';

const CELL = 2000;
/** adds to R what is needed to look things up on the map: long, spot, around, find, beyond, ups */
export function index(R) {
  const { n } = R; R.span = new Float32Array(n); const cells = new Map(), add = (c, i) => { const l = cells.get(c); if (!l) cells.set(c, [i]); else if (l.at(-1) !== i) l.push(i); };
  for (let i = 0; i < n; i++) { const l = R.shape(i); let d = 0; for (let k = 2; k < l.length; k += 2) { d += Math.hypot(l[k] - l[k - 2], l[k + 1] - l[k - 1]); if (R.kind[i] & (LINK | ABROAD)) continue; const a0 = Math.floor(Math.min(l[k], l[k - 2]) / CELL), a1 = Math.floor(Math.max(l[k], l[k - 2]) / CELL), b0 = Math.floor(Math.min(l[k + 1], l[k - 1]) / CELL), b1 = Math.floor(Math.max(l[k + 1], l[k - 1]) / CELL); for (let a = a0; a <= a1; a++) for (let b = b0; b <= b1; b++) add(a * 1e4 + b, i); } R.span[i] = d; }
  /** length of the drawn line of a piece; its true length is R.len */
  R.long = i => R.span[i];
  /** where on the map a spot lies, s true metres below the start of piece i */
  R.spot = (i, s) => { const l = R.shape(i); let left = s * R.span[i] / (R.len[i] || 1); for (let k = 2; k < l.length; k += 2) { const dx = l[k] - l[k - 2], dy = l[k + 1] - l[k - 1], d = Math.hypot(dx, dy); if (left <= d) { const u = d ? left / d : 0; return [l[k - 2] + dx * u, l[k - 1] + dy * u]; } left -= d; } return l.slice(-2); };
  /** the spot of piece i nearest to a point: { i, d, s (true metres from the piece's start), x, y } */
  const touch = (i, x, y) => { const l = R.shape(i); let best = null, gone = 0; for (let k = 2; k < l.length; k += 2) { const dx = l[k] - l[k - 2], dy = l[k + 1] - l[k - 1], L = Math.hypot(dx, dy), u = L ? Math.max(0, Math.min(1, ((x - l[k - 2]) * dx + (y - l[k - 1]) * dy) / L / L)) : 0, X = l[k - 2] + u * dx, Y = l[k - 1] + u * dy, d = Math.hypot(X - x, Y - y); if (!(best?.d <= d)) best = { i, d, s: (gone + u * L) * R.len[i] / (R.span[i] || 1), x: X, y: Y }; gone += L; } return best; };
  /** the nearest spot of every piece within reach, nearest first */
  R.around = (x, y, far) => { const seen = new Set(), out = [], r = Math.ceil(far / CELL), A = Math.floor(x / CELL), B = Math.floor(y / CELL); for (let a = A - r; a <= A + r; a++) for (let b = B - r; b <= B + r; b++) for (const i of cells.get(a * 1e4 + b) || []) { if (seen.has(i)) continue; seen.add(i); const at = touch(i, x, y); if (at?.d <= far) out.push(at); } return out.sort((p, q) => p.d - q.d); };
  /** the nearest spot of a river by name, or of any river */
  R.find = (x, y, river) => { const l = R.around(x, y, 5000); return l.find(b => river && R.info.water[R.name[b.i]] === river) || l[0]; };
  /** the nearest spot of a river beyond the border, which the search above leaves out */
  R.beyond = (x, y) => { let best = null; for (let i = 0; i < n; i++) if (R.kind[i] & ABROAD && Math.hypot(R.x[i] - x, R.y[i] - y) < 5000 + R.span[i]) { const at = touch(i, x, y); if (at && at.d < (best?.d ?? 5000)) best = at; } return best; };
  R.ups = new Map(); for (let i = 0; i < n; i++) { const j = R.next[i]; if (j >= 0 && R.first[j] !== R.first[i]) { const l = R.ups.get(j); l ? l.push(i) : R.ups.set(j, [i]); } } return R;
}

const name = (R, i) => R.info.water[R.name[i]];
/** a piece without a name is called after the next named one of its own stem, or stays nameless */
export const called = (R, i) => { for (let j = i, k = 0; j >= 0 && k < 12 && R.first[j] === R.first[i]; j = R.next[j], k++) if (name(R, j)) return name(R, j); for (let j = i, k = 0; j >= R.first[i] && k < 12; j--, k++) if (name(R, j)) return name(R, j); return ''; };
/** the great rivers one follows from here, longest first */
function through(R, i) { const km = new Map(); let last = ''; for (let j = i; j >= 0; j = R.next[j]) { const w = name(R, j) || last; if (w) km.set(w, (km.get(w) || 0) + R.len[j] / 1000); last = w; } return [...km].filter(a => a[1] > 3); }

/** what a visitor can choose from around a place */
export function near(R, water, lat, lon) {
  const [x, y] = metres(lat, lon), inside = b => { const s = Math.min(b.s, Math.max(0, R.len[b.i] - 60)); if (b.s - s < 1) return b; const [X, Y] = R.spot(b.i, s); return { ...b, s, x: X, y: Y }; }, all = R.around(x, y, 12000), out = [], stems = new Set(), took = new Set(), tell = b => { const w = water.way(b.i, b.s), end = degrees(...R.shape(w.end).slice(-2)), p = degrees(b.x, b.y), q = water.flow(b.i); return { i: b.i, s: Math.round(b.s), name: called(R, b.i), d: Math.round(b.d), lat: +p[0].toFixed(5), lon: +p[1].toFixed(5), km: Math.round(w.m / 1000), days: +(w.t / 86400).toFixed(1), sea: sea(...end), flow: +q.toPrecision(3), usual: +R.mean[b.i].toPrecision(3), wide: +width(R.mean[b.i]).toFixed(1), speed: +water.speed(b.i).toFixed(2), via: through(R, b.i).map(a => a[0]).slice(0, 6) }; };
  for (const b of all) { const w = called(R, b.i), key = w || 'stem ' + R.first[b.i]; if (took.has(key) || stems.has(R.first[b.i])) continue; if (!w && out.length && out.some(o => o.d < b.d + 1500 && called(R, o.i))) continue; took.add(key); stems.add(R.first[b.i]); out.push(b); if (out.length > 4) break; }
  const great = all.reduce((a, b) => !a || R.area[b.i] > 1.5 * R.area[a.i] ? b : a, null); if (great && !out.some(o => called(R, o.i) === called(R, great.i))) { if (out.length > 4) out.pop(); out.push(great); }
  const box = 6500, seen = new Set(), lines = []; for (const b of R.around(x, y, box * 1.2)) if (!seen.has(b.i)) { seen.add(b.i); const l = R.shape(b.i); lines.push([b.i, +width(R.mean[b.i]).toFixed(1), ...l.map((v, k) => Math.round(v - (k % 2 ? y : x)))]); }
  const lakes = R.shores.filter(({ box: b }) => b[0] < x + box && b[2] > x - box && b[1] < y + box && b[3] > y - box).map(o => o.l.map((v, k) => Math.round(v - (k % 2 ? y : x))));
  R.towns ??= R.info.communes.map(c => [c, ...metres(c[2], c[3])]); const towns = R.towns.filter(([, X, Y]) => Math.abs(X - x) < box && Math.abs(Y - y) < box).slice(0, 14).map(([c, X, Y]) => [c[0], Math.round(X - x), Math.round(Y - y), c[4]]);
  return { lat, lon, x: Math.round(x), y: Math.round(y), streams: out.map(inside).map(tell), lines, lakes, towns }; // a stream touched at its very end would hand the boat to the next river at once, so it starts a little way up
}

/** towns by the beginning of their name: the greatest first, an exact name before all others */
export const fold = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').replace(/\bst\b/g, 'saint').replace(/\bste\b/g, 'sainte').replace(/[^a-z0-9]+/g, ' ').trim();
export function towns(R, q) { R.folded ??= R.info.communes.map(c => fold(c[0])); const f = fold(q), out = []; if (!f) return out; const strip = s => s.replace(/^(le|la|les|l) /, ''); for (let k = 0; k < R.folded.length && out.length < 60; k++) { const n = R.folded[k]; if (n.startsWith(f) || strip(n).startsWith(f)) out.push([n === f ? 0 : 1, k]); } return out.sort((a, b) => a[0] - b[0] || a[1] - b[1]).slice(0, 8).map(([, k]) => { const c = R.info.communes[k]; return { name: c[0], dep: R.info.lands.find(l => l[0] === c[1])?.[1] || c[1], lat: c[2], lon: c[3], people: c[4] }; }); }

const SCORE = { commune: 0, ville: 0 }, score = p => p.w * (p.kind in SCORE ? 1 : 0) + (p.kind in SCORE ? 0 : 95 + 22 * Math.log(1 + p.w));
/** everything along the way from a spot down to the sea. Distances in metres from the start */
export function journey(R, water, i0, s0 = 0) {
  const line = [], rivers = [], lands = [], lakes = [], things = [], joins = [], banks = [], skies = [], gauges = [], cols = { from: [], points: [], wide: [], flow: [], usual: [], speed: [], alt: [], area: [] }; let m = -s0, was = null; const onRoute = new Map();
  for (let i = i0; i >= 0; i = R.next[i]) { onRoute.set(i, m); const l = R.shape(i), grow = R.len[i] / (R.span[i] || 1); let from = 0, x0, y0;
    if (i === i0 && s0 > 0) { let left = s0 / grow, k = 2; for (; k < l.length - 2; k += 2) { const d = Math.hypot(l[k] - l[k - 2], l[k + 1] - l[k - 1]); if (left <= d) break; left -= d; } const d = Math.hypot(l[k] - l[k - 2], l[k + 1] - l[k - 1]) || 1, u = Math.min(1, left / d); x0 = l[k - 2] + u * (l[k] - l[k - 2]); y0 = l[k - 1] + u * (l[k + 1] - l[k - 1]); from = k - 2; }
    const start = line.length / 2; line.push(Math.round((x0 ?? l[0]) / 10), Math.round((y0 ?? l[1]) / 10)); for (let k = from + 2; k < l.length - 2; k += 2) line.push(Math.round(l[k] / 10), Math.round(l[k + 1] / 10));
    const begin = Math.max(0, m), q = water.flow(i), nm = name(R, i); cols.from.push(Math.round(begin)); cols.points.push(line.length / 2 - start); cols.wide.push(+width(R.mean[i]).toFixed(1)); cols.flow.push(+q.toPrecision(3)); cols.usual.push(+R.mean[i].toPrecision(3)); cols.speed.push(+water.speed(i).toFixed(3)); cols.alt.push(Math.round(R.alt[i])); cols.area.push(Math.round(R.area[i]));
    if (nm && nm !== rivers.at(-1)?.[1] && !(R.kind[i] & LINK)) rivers.push([Math.round(begin), nm]); if (R.land[i] < 255 && R.land[i] !== lands.at(-1)?.[1]) lands.push([Math.round(begin), R.land[i]]);
    if (R.lake[i] >= 0) { const at = lakes.at(-1), k = R.lake[i]; if (at && at[2] === k && begin - at[1] < 3000) at[1] = Math.round(m + R.len[i]); else lakes.push([Math.round(begin), Math.round(m + R.len[i]), k]); }
    for (let k = R.placeAt[i]; k < R.placeAt[i + 1]; k++) { const p = R.places[k], at = m + p.u * R.len[i]; if (at > 30) things.push({ m: Math.round(at), ...p, score: score(p) }); }
    for (const j of R.ups.get(i) || []) if (R.first[j] !== R.first[was ?? i0] || was === null) { if (j === was || was !== null && R.first[j] === R.first[was]) continue; join(j); } if (was !== null && R.first[was] !== R.first[i] && i > R.first[i]) join(i - 1);
    const a = R.banks.first[i], b = R.banks.first[i + 1]; for (let k = a; k < b; k++) { const at = m + (k - a + .5) / (b - a) * R.len[i]; if (at >= -800) banks.push(Math.max(0, Math.round(at)), ...R.banks.side.subarray(k * 5, k * 5 + 5)); } const c = R.banks.firstSky[i], d = R.banks.firstSky[i + 1]; for (let k = c; k < d; k++) skies.push(Math.max(0, Math.round(m + (k - c + .5) / (d - c) * R.len[i])), ...R.banks.sky.subarray(k * 4, k * 4 + 4)); m += R.len[i]; was = i;
    function join(j) { const other = R.area[j], mine = was !== null ? R.area[was] : R.area[i]; if (other < .12 * mine && other < 400 || m < 0) return; let k = j; while (k > R.first[j] && !name(R, k)) k--; const who = name(R, k); if (!who || who === (rivers.at(-1)?.[1])) { if (!(was !== null && who && who === rivers.at(-1)?.[1] && who !== called(R, was))) return; } const ox = R.x[j], oy = R.y[j], hx = R.x[i], hy = R.y[i], ref = was !== null ? [R.x[was], R.y[was]] : [hx, hy]; joins.push([Math.round(m), who, Math.round(other), +water.flow(j).toPrecision(3), (hx - ref[0]) * (oy - ref[1]) - (hy - ref[1]) * (ox - ref[0]) > 0 ? 1 : 0, other > mine ? 1 : 0]); }
  }
  const at0 = degrees(line[0] * 10, line[1] * 10), here = R.info.communes.reduce((best, c) => { if (Math.abs(c[2] - at0[0]) > .06 || Math.abs(c[3] - at0[1]) > .09) return best; const d = Math.hypot((c[2] - at0[0]) * 111200, (c[3] - at0[1]) * 111200 * Math.cos(at0[0] * Math.PI / 180)), far = d / (1 + Math.pow(c[4] / 2000, .35)); return best && best.far <= far ? best : { far, d, c }; }, null); // the town it starts from: near, or large
  const last = R.shape(was).slice(-2); line.push(Math.round(last[0] / 10), Math.round(last[1] / 10)); const end = degrees(...last), whole = m;
  // of the things that crowd one stretch, the best known
  const kept = []; for (const p of things.sort((a, b) => b.score - a.score)) { let same = 0, all = 0; for (const o of kept) { const d = Math.abs(o.m - p.m); if (d < 900) all++; if (o.kind === p.kind && (d < 1100 || o.name === p.name)) same++; } if (!same && all < 3) kept.push(p); } kept.sort((a, b) => a.m - b.m);
  const calm = l => { const out = []; for (let k = 0; k < l.length; k++) { const stay = (l[k + 1]?.[0] ?? whole) - l[k][0]; if (k && stay < 3000 && k < l.length - 1 || out.at(-1)?.[1] === l[k][1]) continue; out.push(l[k]); } return out; }; // a river that is itself the border is not crossed at every bend
  R.info.gaugesAt ??= R.gauges.reduce((o, g, k) => ((o.get(g.at) || o.set(g.at, []).get(g.at)).push(k), o), new Map()); for (const [i, at] of onRoute) for (const k of R.info.gaugesAt.get(i) || []) { const g = R.gauges[k], r = water.read.get(g.code); if (at >= 0 && r) gauges.push([Math.round(at), g.name, +r[0].toPrecision(3), +g.mean.toPrecision(3), r[1]]); }
  for (let k = line.length - 2; k >= 2; k -= 2) { line[k] -= line[k - 2]; line[k + 1] -= line[k - 1]; } const way = water.way(i0, s0), used = new Set(lands.map(l => l[1]));
  return { v: R.info.version, i: i0, s: Math.round(s0), lat: +at0[0].toFixed(5), lon: +at0[1].toFixed(5), start: here && [here.c[0], here.c[4], Math.round(here.d)], end: end.map(v => +v.toFixed(4)), sea: sea(...end), length: Math.round(whole), time: Math.round(way.t), read: water.at, line, ...cols, rivers, lands: calm(lands), landNames: Object.fromEntries([...used].map(k => [k, R.info.lands[k]])), lakes: lakes.filter(l => l[1] - l[0] > 250).map(([a, b, k]) => [a, b, ...R.info.lakes[k]]), things: kept.map(p => [p.m, p.kind, p.left ? 1 : 0, p.d, p.w, p.name, p.id]), joins, gauges, banks: Buffer.from(bytes(banks, 5)).toString('base64'), skies: Buffer.from(bytes(skies, 4)).toString('base64') };
}
/** [metres, then n small numbers] as records of 3 + n bytes, the distance in tens of metres */
function bytes(l, n) { const out = []; for (let k = 0; k < l.length; k += n + 1) { const at = Math.round(l[k] / 10); out.push(at & 255, at >> 8 & 255, at >> 16, ...l.slice(k + 1, k + 1 + n)); } return out; }
