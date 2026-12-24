// Joins the official river lines (BD Topage) into one network in which every point has one way down to the sea.
//   node build/network.mjs   ->  work/network.bin
import fs from 'node:fs';
import path from 'node:path';
import v8 from 'node:v8';
import { SOURCES, WORK, say, table, shapes, degrees, metres, europe, plain, dug, thin } from './read.mjs';

const t = table(path.join(SOURCES, 'topage/CoursEau_FXX')), s = shapes(path.join(SOURCES, 'topage/CoursEau_FXX')), names = Array.from({ length: t.n }, (_, i) => t.get(i, 'TopoOH')), canal = names.map(dug);
// ---- pieces between nodes; a vertex is a node when some line begins or ends there. Lengths in metres, positions in decimetres.
const key = (x, y) => Math.round(x) * 1e8 + Math.round(y), lines = [], owner = []; for (let i = 0; i < t.n; i++) for (const l of s.parts(i)) if (l.length >= 4) { lines.push(l); owner.push(i); }
const ends = new Set(); for (const l of lines) { ends.add(key(l[0], l[1])); ends.add(key(l.at(-2), l.at(-1))); }
const node = new Map(), nx = [], ny = [], P = [], place = (x, y) => nx.push(Math.round(x * 10)) && ny.push(Math.round(y * 10)) - 1, at = (x, y) => { const k = key(x, y); let n = node.get(k); if (n === undefined) node.set(k, n = place(x, y)); return n; };
lines.forEach((l, j) => { let a = 0, d = 0; for (let k = 2; k < l.length; k += 2) { d += Math.hypot(l[k] - l[k - 2], l[k + 1] - l[k - 1]); if (k === l.length - 2 || ends.has(key(l[k], l[k + 1]))) { P.push({ from: at(l[a], l[a + 1]), to: at(l[k], l[k + 1]), len: d, own: owner[j], line: thin(l, 15, a, k).flatMap(p => [Math.round(l[p] * 10), Math.round(l[p + 1] * 10)]) }); a = k; d = 0; } } }); lines.length = 0; say(P.length, 'pieces');
const length = l => { let d = 0; for (let k = 2; k < l.length; k += 2) d += Math.hypot(l[k] - l[k - 2], l[k + 1] - l[k - 1]); return d / 10; };

// ---- where is the coast? squares of a kilometre that hold a piece of the official shore line
const coast = shapes(path.join(SOURCES, 'topage/LimiteTerreEau_FXX')), shore = new Set(), sq = (x, y) => Math.floor(x / 10000) * 1e5 + Math.floor(y / 10000); for (let i = 0; i < coast.n; i++) for (const l of coast.parts(i)) for (let k = 0; k < l.length; k += 2) shore.add(sq(l[k] * 10, l[k + 1] * 10));
const byShore = n => { for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if (shore.has(sq(nx[n] + a * 10000, ny[n] + b * 10000))) return true; return false; };

// ---- finding what lies near a point: squares of 500 m
const C = 5000, grid = new Map(), enter = e => { const l = P[e].line; for (let k = 2; k < l.length; k += 2) for (let a = Math.floor(Math.min(l[k - 2], l[k]) / C); a <= Math.floor(Math.max(l[k - 2], l[k]) / C); a++) for (let b = Math.floor(Math.min(l[k - 1], l[k + 1]) / C); b <= Math.floor(Math.max(l[k - 1], l[k + 1]) / C); b++) { const c = a * 1e6 + b, g = grid.get(c); g ? g.push(e, k) : grid.set(c, [e, k]); } }; const survey = () => { grid.clear(); P.forEach((p, e) => p.link || enter(e)); }; survey();
/** the nearest spot on each river around a point: river -> { d, e, k, x, y } */
function spots(x, y, far, ok) { const best = new Map(), r = Math.ceil(far / C); for (let a = Math.floor(x / C) - r; a <= Math.floor(x / C) + r; a++) for (let b = Math.floor(y / C) - r; b <= Math.floor(y / C) + r; b++) { const g = grid.get(a * 1e6 + b); if (g) for (let i = 0; i < g.length; i += 2) { const e = g[i], k = g[i + 1], p = P[e]; if (!ok(e)) continue; const l = p.line, dx = l[k] - l[k - 2], dy = l[k + 1] - l[k - 1], L = dx * dx + dy * dy, u = L ? Math.max(0, Math.min(1, ((x - l[k - 2]) * dx + (y - l[k - 1]) * dy) / L)) : 0, X = l[k - 2] + u * dx, Y = l[k - 1] + u * dy, d = Math.hypot(X - x, Y - y); if (d <= far && !(best.get(p.own)?.d <= d)) best.set(p.own, { d, e, k, x: Math.round(X), y: Math.round(Y) }); } } return best; }

// ---- ends that stop short of the next river are joined to it
let out, into; const wire = () => { out = new Uint8Array(nx.length); into = Array.from({ length: nx.length }, () => []); P.forEach((p, e) => { out[p.from] = 1; into[p.to].push(e); }); }; wire();
/** wanted: node -> spots; cuts the rivers at those spots and links the nodes to them */
function join(wanted) {
  const cuts = new Map(); for (const [n, list] of wanted) for (const h of list) { const c = cuts.get(h.e) || []; c.push({ ...h, n }); cuts.set(h.e, c); }
  for (const [e, list] of cuts) { const p = P[e], l = p.line, scale = p.len / (length(l) || 1); list.sort((a, b) => a.k - b.k || Math.hypot(a.x - l[a.k - 2], a.y - l[a.k - 1]) - Math.hypot(b.x - l[b.k - 2], b.y - l[b.k - 1])); let was = p.from, pts = [l[0], l[1]], i = 2; const made = [];
    for (const c of list) { while (i < c.k) pts.push(l[i++], l[i++]); pts.push(c.x, c.y); const m = nx.length; nx.push(c.x); ny.push(c.y); made.push({ ...p, from: was, to: m, len: length(pts) * scale, line: pts }); P.push({ from: c.n, to: m, len: c.d / 10, own: P[(into[c.n].filter(e => !P[e].link).sort((a, b) => names[P[b].own] && !names[P[a].own] ? 1 : 0)[0] ?? into[c.n][0])].own, line: [nx[c.n], ny[c.n], ...(c.via || []), c.x, c.y], link: true }); was = m; pts = [c.x, c.y]; }
    while (i < l.length) pts.push(l[i++], l[i++]); made.push({ ...p, from: was, len: length(pts) * scale, line: pts }); P[e] = made[0]; for (const m of made.slice(1)) P.push(m); }
}
const loose = []; into.forEach((es, n) => { if (es.length && !out[n] && !byShore(n)) loose.push(n); });
join(new Map(loose.map(n => { const es = into[n], mine = new Set(es.map(e => P[e].own)), all = spots(nx[n], ny[n], 4000, e => !es.includes(e)); return [n, [...all].sort((a, b) => a[1].d - b[1].d).filter(([o]) => !mine.has(o) || all.size === 1).slice(0, 4).map(a => a[1])]; }))); wire(); say(loose.length, 'loose ends,', P.length, 'pieces');
{ const begins = new Map(); P.forEach(p => { if (!into[p.from].length && !p.link) { const n = plain(names[p.own]); if (n) begins.set(n, [...(begins.get(n) || []), p.from]); } }); // a river that is interrupted (by a lake, a dam) goes on where a line of the same name begins
  let k = 0; for (const n of loose) { const e = into[n].find(e => !P[e].link), name = plain(names[P[e].own]); if (!name) continue; let best, bd = 80000; for (const m of begins.get(name) || []) { const d = Math.hypot(nx[m] - nx[n], ny[m] - ny[n]); if (d < bd && P[e].from !== m) { bd = d; best = m; } } if (best !== undefined) { k++; P.push({ from: n, to: best, len: bd / 10, own: P[e].own, line: [nx[n], ny[n], nx[best], ny[best]], link: true }); } } say(k, 'rivers joined to their own next line'); wire(); }

// ---- the way down, worked out from the sea upwards. In a choice between two arms, the one the river is named after.
const whole = new Map(); P.forEach(p => { if (!p.link && names[p.own]) whole.set(p.own, (whole.get(p.own) || 0) + p.len); });
const side = /^(bras|noue|boire|raie|morte|vieux|vieille|ancien|ancienne|petit bras|faux bras|fausse|petite|d[ée]lestage|d[ée]charge)\b/i, taste = p => { if (canal[p.own]) return 25; const n = plain(names[p.own] || ''), l = whole.get(p.own) || 0; return !n ? 3 : side.test(n) && l < 40000 ? 3 : l > 100000 ? 1 : l > 30000 ? 1.5 : l > 10000 ? 2.2 : 3; };
function flood(mouths, kept, canals) {
  const N = nx.length, cost = new Float64Array(N).fill(Infinity), way = new Int32Array(N).fill(-1), heap = []; if (kept) { cost.set(kept.cost); way.set(kept.way); } const old = kept ? kept.cost : [];
  const push = (c, n) => { let i = heap.length; heap.push([c, n]); while (i) { const p = i - 1 >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } }, pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let i = 0; for (;;) { let c = 2 * i + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[i][0] <= heap[c][0]) break; [heap[i], heap[c]] = [heap[c], heap[i]]; i = c; } } return top; };
  for (const n of mouths) cost[n] = 0; for (let n = 0; n < N; n++) if (cost[n] < Infinity && (canals || cost[n] === 0)) push(cost[n], n);
  while (heap.length) { const [c, n] = pop(); if (c > cost[n]) continue; for (const e of into[n]) { const p = P[e]; if (canal[p.own] && !p.link && !canals) continue; const k = c + .01 + p.len * (p.abroad !== undefined ? 1 : taste(p)) + (p.link ? 500 : 0); /* the .01 keeps pieces without length in order */ if (k < cost[p.from] && !(old[p.from] < Infinity)) { cost[p.from] = k; way[p.from] = e; push(k, p.from); } } }
  return { cost, way };
}
/** kilometres of river above each node */
const above = ({ cost, way }) => { const W = new Float64Array(nx.length), order = []; for (let n = 0; n < nx.length; n++) if (way[n] >= 0) order.push(n); order.sort((a, b) => cost[b] - cost[a]); for (const n of order) { const p = P[way[n]]; W[p.to] += W[n] + (p.link || p.abroad !== undefined || canal[p.own] ? 0 : p.len / 1000); } return W; };
const shut = () => { const l = []; into.forEach((es, n) => { if (es.length && !out[n] && byShore(n)) l.push(n); }); return l; };
survey(); let net = flood(shut()), W = above(net);
{ // by the tide: a small side channel that ends next to a big river belongs to the river, not to the sea
  const big = new Set(); P.forEach((p, e) => { if (net.way[p.from] === e && W[p.to] > 2500 && !canal[p.own]) big.add(e); }); const wanted = new Map(); for (const n of shut()) { const mine = new Set(into[n].map(e => plain(names[P[e].own]))), near = [...spots(nx[n], ny[n], 15000, e => big.has(e) && !into[n].includes(e) && W[P[e].to] > 20 * W[n])].filter(([o]) => !mine.has(plain(names[o]))).sort((a, b) => a[1].d - b[1].d)[0]; if (near) wanted.set(n, [near[1]]); }
  join(wanted); wire(); say(wanted.size, 'side channels given back to their river');
}
// the two long estuaries, drawn by hand from the last sure point of the rivers to the open sea
const GIRONDE = names.push('la Gironde') - 1, LOIRE = names.findIndex(n => plain(n) === 'la Loire'); canal.push(false); whole.set(GIRONDE, 75000);
const drawn = new Map(), spot = (lat, lon) => { const k = lat + ',' + lon; if (!drawn.has(k)) drawn.set(k, place(...metres(lat, lon))); return drawn.get(k); }, mouth = [];
function extend(name, lat, lon, points, own) {
  const [x, y] = metres(lat, lon); let was, bd = Infinity; into.forEach((es, n) => { if (es.some(e => plain(names[P[e].own]) === name)) { const d = Math.hypot(nx[n] / 10 - x, ny[n] / 10 - y); if (d < bd) { bd = d; was = n; } } }); say(name, 'goes on', bd.toFixed(0), 'm from where I expected it');
  for (const [a, b] of points) { const n = spot(a, b); if (!P.some(p => p.sea && p.from === was)) P.push({ from: was, to: n, len: Math.hypot(nx[n] - nx[was], ny[n] - ny[was]) / 10, own, line: [nx[was], ny[was], nx[n], ny[n]], sea: true }); was = n; } mouth.push(was);
}
const gironde = [[45.07, -.615], [45.13, -.66], [45.2, -.72], [45.28, -.765], [45.36, -.82], [45.44, -.9], [45.51, -.98], [45.56, -1.05], [45.58, -1.12]], loire = [[47.21, -1.785], [47.217, -1.811], [47.231, -1.834], [47.245, -1.87], [47.262, -1.91], [47.275, -1.95], [47.29, -2], [47.297, -2.05], [47.295, -2.1], [47.285, -2.14], [47.27, -2.17], [47.235, -2.26]];
extend('la Garonne', 45.045, -.61, gironde, GIRONDE); extend('la Dordogne', 45.045, -.6, gironde, GIRONDE); extend('la Loire', 47.208, -1.772, loire, LOIRE); wire(); survey();
// where the tide comes far inland the shore line does too: there only the true mouth counts, and every other end joins the river
const TIDAL = [[47.15, -2.25, 47.36, -1.4], [44.75, -1.08, 45.62, .1], [44.5, -.75, 44.75, .1], [43.42, -1.56, 43.62, -1.05]], tidal = n => { const [a, b] = degrees(nx[n] / 10, ny[n] / 10); return TIDAL.some(([s, w, no, e]) => a > s && a < no && b > w && b < e); };
{ const [x, y] = metres(43.53, -1.524); mouth.push(shut().filter(tidal).map(n => [Math.hypot(nx[n] / 10 - x, ny[n] / 10 - y), n]).sort((a, b) => a[0] - b[0])[0][1]); }
const seaside = () => [...shut().filter(n => !tidal(n)), ...mouth]; net = flood(seaside());
{ const wanted = new Map(); for (const n of shut()) { if (!tidal(n) || mouth.includes(n)) continue; const near = [...spots(nx[n], ny[n], 70000, e => net.cost[P[e].from] < Infinity && !canal[P[e].own])].sort((a, b) => a[1].d - b[1].d)[0]; if (near) wanted.set(n, [near[1]]); } join(wanted); wire(); net = flood(seaside()); say(wanted.size, 'ends by tidal water joined to their river'); }
const reach = () => { let ok = 0, all = 0; for (const p of P) if (!p.link && p.abroad === undefined) { all += p.len; if (net.cost[p.from] < Infinity) ok += p.len; } return (100 * ok / all).toFixed(2) + ' % of the length reaches the sea'; }; say('without canals', reach());

// ---- what still ends nowhere and lies on a river of the European network follows that one: Meuse, Moselle, Rhine, Scheldt... The great ones first;
// the others leave it again as soon as it meets a river of ours that is already on its way to the sea
const chief = n => into[n].filter(e => !P[e].link).sort((a, b) => (whole.get(P[b].own) || 0) - (whole.get(P[a].own) || 0))[0] ?? into[n][0]; // of the rivers that end here, the longest
const H = europe(), starts = new Map(), sea = [], weight = n => { let w = 0; const seen = new Set([n]), st = [n]; while (st.length && w < 1e6) for (const e of into[st.pop()]) { const p = P[e]; if (p.link || seen.has(p.from)) continue; w += p.len; seen.add(p.from); st.push(p.from); } return w / 1000; };
for (let round = 0; round < 40; round++) { // an end waits until those further down the same water have found their way: so it can join them
  const lost = loose.filter(n => net.cost[n] === Infinity).map(n => { const e = chief(n); if (canal[P[e].own] || weight(n) < 6) return []; const r = H.near(...degrees(nx[n] / 10, ny[n] / 10)); return r === undefined ? [] : [n, e, r]; }).filter(l => l.length), wanted = new Map(); let back = 0; survey();
  const ours = (l, land) => { const via = []; let gone = 0; for (const [x, y] of l) { if (via.length) gone += Math.hypot(x * 10 - via.at(-2), y * 10 - via.at(-1)); via.push(Math.round(x * 10), Math.round(y * 10)); const h = [...spots(x * 10, y * 10, 4000, e => net.cost[P[e].from] < Infinity && !canal[P[e].own] && P[e].abroad === undefined && (W[P[e].to] * 1.25 > .3 * land || land > 30000 && /Rhin$/.test(names[P[e].own])))].sort((a, b) => a[1].d - b[1].d)[0]; if (h) return { ...h[1], d: h[1].d + gone, via }; } };
  const shape = j => H.line(j).map(([x, y]) => metres(y, x)), on = new Map(); for (const l of lost) { const o = on.get(l[2]); if (!o || weight(l[0]) > weight(o[0])) on.set(l[2], l); }
  const batch = lost.filter(l => { if (on.get(l[2]) !== l) return false; for (let j = H.down(l[2]); j !== undefined; j = H.down(j)) if (on.has(j)) return false; return true; }); if (!batch.length) break;
  for (const [n, e, r] of batch) { let was = n;
    for (let j = r; ; j = H.down(j)) { // reach by reach
      const known = starts.get(j), l = shape(j), here = known ?? place(...l[0]); if (was === n) P.push({ from: n, to: here, len: Math.hypot(nx[n] - nx[here], ny[n] - ny[here]) / 10, own: P[e].own, line: [nx[n], ny[n], nx[here], ny[here]], link: true, border: true }); else P[was].to = here; if (known !== undefined) break; starts.set(j, here);
      const meet = ours(l, H.area(j)); if (meet) { wanted.set(here, [meet]); back++; break; }
      was = P.push({ from: here, to: -1, len: H.km(j) * 1000, own: -1, line: l.flatMap(p => p.map(v => Math.round(v * 10))), abroad: j }) - 1; if (H.down(j) === undefined) { P[was].to = place(...l.at(-1)); if (!H.inland(j)) sea.push(P[was].to); break; } } }
  wire(); join(wanted); wire(); net = flood([...seaside(), ...sea]); W = above(net); say(batch.length, 'ends follow the European network,', back, 'of them back to a river of ours;', reach());
}
net = flood([], net, true); say('with canals as a last resort', reach()); W = above(net);
let long = 0, fine = 0; const by = new Map(); P.forEach(p => { if (p.link || p.own < 0 || !names[p.own] || canal[p.own]) return; const o = by.get(p.own) || [0, 0]; o[0] += p.len; if (net.cost[p.from] < Infinity) o[1] += p.len; by.set(p.own, o); }); for (const [a, b] of by.values()) if (a > 5000) { long++; if (b / a > .9) fine++; } say(fine, 'of', long, 'named rivers longer than 5 km reach the sea');
fs.writeFileSync(path.join(WORK, 'network.bin'), v8.serialize({ P: P.map(p => ({ ...p, line: Int32Array.from(p.line) })), nx: Float64Array.from(nx), ny: Float64Array.from(ny), cost: net.cost, way: net.way, W, names })); say('written');
