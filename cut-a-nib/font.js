'use strict';
/* From strokes to a font file. cast() puts every letter on its width; forge() writes the TrueType file, table by table. */
const SPACE_LIKE = { '\u00a0': ' ', '\u00ad': '-', '\u2212': '–' };
function strike(hand, ch) { // one drawn letter: its strokes, moved so that it starts at 0
  const g = new Kit(hand), make = LETTERS[ch] || FIGURES[ch] || SIGNS[ch]; make(g); if (FIGURES[ch]) { const m = (g.lo + g.hi) / 2, half = hand.W(356) / 2 + hand.stem / 2 + hand.pad('o'); g.left = m - half; g.right = m + half; }
  return { ch, adv: Math.round(g.right - g.left), mid: (g.lo + g.hi) / 2 - g.left, end: g.hi - g.left, strokes: settle(g, -g.left, ch) };
}
/* lean the letter over, let the hand shake, and slide it along by dx */
function settle(g, dx, ch) {
  const { lean, X, o, nib } = g.h, amp = (o.shake || 0) * 13; let n = 0, shift = (a, b) => [a + (b - X / 2) * lean + dx, b]; if (amp) { let h = 7; for (const c of ch) h = (h * 31 + c.codePointAt(0)) % 9973; const p = i => h * (i + 1) * .7131, still = shift; shift = (a, b) => { const [x, y] = still(a, b), q = n * 1.9; return [x + amp * (Math.sin(y / 71 + p(0) + q) + .7 * Math.sin((x + y) / 47 + p(1))), y + amp * (.8 * Math.sin(x / 63 + p(2) + q) + .6 * Math.sin((x - y) / 41 + p(3)))]; }; }
  return g.strokes.map(s => { n++; return { way: (amp ? s.way.soft() : s.way).map(shift), nib: s.nib || nib, dot: s.dot }; });
}
const outline = q => q.outs ||= q.strokes.map(s => ink(s.way, s.nib).map(([x, y, on]) => [Math.round(x), Math.round(y), on]));
/* a type case: every letter of one hand, made the first time it is wanted */
class Case {
  constructor(o) { this.o = o; this.hand = new Hand(o); this.kept = new Map(); this.pairs = new Map(); }
  has(ch) { return ch === ' ' || !!(LETTERS[ch] || FIGURES[ch] || SIGNS[ch] || ACCENTED[ch]); }
  get(ch) { let q = this.kept.get(ch); if (!q) this.kept.set(ch, q = this.make(ch)); return q; }
  make(ch) {
    const { hand, o } = this; if (ch === ' ') return { ch, adv: Math.round(236 * (.5 + .5 * o.set) * o.space), strokes: [] }; if (ch === 'a' && o.school) return { ...this.get('ɑ'), ch }; if (ACCENTED[ch]) return compose(hand, ch, c => this.get(c));
    if (ch.length > 1) { const g = new Kit(hand), m = ch.slice(1); marks[m](g, 0, 0); return { ch, adv: 0, strokes: settle(g, hand.X / 2 * hand.lean, m) }; } return strike(hand, ch);
  }
  strokes(ch) { const q = this.get(ch); return q.parts ? q.parts.flatMap(([p, dx, dy]) => this.get(p).strokes.map(s => ({ ...s, dx, dy }))) : q.strokes; }
  gap(a, b) { a = this.get(a).of || a; b = this.get(b).of || b; if (!LEFT.includes(a) || !RIGHT.includes(b)) return 0; let k = this.pairs.get(a + b); if (k === undefined) this.pairs.set(a + b, k = between(this.hand, this.get(a), this.get(b), this.get('H'))); return k; }
}
const ALL = [...NORMAL, ...Object.keys(marks).map(m => '+' + m), ...Object.keys(ACCENTED)];
/* fill the case a little at a time, so that the page can breathe */
function* casting(box) { for (const c of ALL) { const q = box.get(c); if (!q.parts) outline(q); yield; } for (const a of LEFT) { for (const b of RIGHT) box.gap(a, b); yield; } return box; }
const cast = o => { const c = casting(new Case(o)); let r; do r = c.next(); while (!r.done); return r.value; };
const LOW = new Set(['cedilla', 'tail', 'below']);
function compose(hand, ch, get) { const [base, mark] = ACCENTED[ch], b = get(base), big = base < 'a', slip = mark === 'slip', dy = LOW.has(mark) ? 0 : slip ? ASC - 70 : big ? CAP + 6 + hand.ny * .6 : 'hl'.includes(base) ? ASC + 6 + hand.ny * .6 : hand.X + 18 + hand.ny * .7, dx = (slip ? base === 'L' ? b.mid + 40 : b.end + 74 + hand.stem * .62 : mark === 'tail' ? mix(b.mid, b.end, .7) : b.mid) + (dy - hand.X / 2) * hand.lean; return { ch, adv: b.adv + (slip && !big ? Math.round(56 + hand.stem * .5) : 0), of: base, parts: [[base, 0, 0], ['+' + mark, Math.round(dx), Math.round(dy)]] }; }

/* ---- kerning: look at the white between two letters, height by height, and close it up when there is too much ---- */
const LEFT = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyzæœßøØłŁđĐ.,-–’”\'"»)'], RIGHT = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyzæœßøØłŁđĐ.,-–’”\'"«:;?!'];
const RUNG = 36, RUNGS = Math.ceil((ASC - DESC + 60) / RUNG), FAR = 1e4, small = c => c >= 'a' && c !== c.toUpperCase();
function sides(q) { // how far the ink stands from each edge of its width, at every height
  if (q.sides) return q.sides; const l = new Float64Array(RUNGS).fill(FAR), r = new Float64Array(RUNGS).fill(FAR), near = new Float64Array(RUNGS);
  for (const o of outline(q)) for (let i = 0; i < o.length; i++) { const a = o[i], b = o[(i + 1) % o.length], [p, s] = a[1] < b[1] ? [a, b] : [b, a], j0 = Math.max(0, Math.ceil((p[1] - DESC) / RUNG)), j1 = Math.min(RUNGS - 1, Math.floor((s[1] - DESC) / RUNG)); for (let j = j0; j <= j1; j++) { const y = DESC + j * RUNG, x = s[1] === p[1] ? Math.min(p[0], s[0]) : p[0] + (s[0] - p[0]) * (y - p[1]) / (s[1] - p[1]); if (x < l[j]) l[j] = x; if (q.adv - x < r[j]) r[j] = q.adv - x; } }
  for (let j = 0; j < RUNGS; j++) near[j] = Math.min(l[j], (j ? l[j - 1] : FAR) + 14, (j < RUNGS - 1 ? l[j + 1] : FAR) + 14); return q.sides = { l, r, near };
}
function white(a, b, most) { const r = sides(a).r, { l, near } = sides(b); let sum = 0, n = 0, min = FAR; for (let j = 0; j < RUNGS; j++) { if (r[j] + near[j] < min) min = r[j] + near[j]; if (r[j] < 9e3 && l[j] < 9e3) { sum += Math.min(most, r[j] + l[j]); n++; } } return [n > 1 ? sum / n : most, min]; }
function between(hand, a, b, H) { // how much closer (or further apart) a and b should stand
  const T = H.white ||= white(H, H, 1e3)[0], both = small(a.ch) && small(b.ch), [g, min] = white(a, b, T * 2.3); let k = both && STRAIGHT.has(b.ch) ? 0 : Math.min(0, (T * 1.08 - g) * (both ? .34 : .6)); k = Math.max(k, Math.min(60, (hand.feet ? 14 : T * .3) - min)); k = Math.round(k / 4) * 4; return Math.abs(k) > 6 ? k : 0;
}
const STRAIGHT = new Set('bhiklmnpruß');

/* ---- the file ---- */
class Bytes { constructor() { this.a = []; } u8(...v) { for (const x of v) this.a.push(x & 255); return this; } u16(...v) { for (const x of v) this.a.push(x >> 8 & 255, x & 255); return this; } u32(...v) { for (const x of v) this.a.push(x >>> 24 & 255, x >>> 16 & 255, x >>> 8 & 255, x & 255); return this; } tag(s) { for (const c of s) this.a.push(c.charCodeAt(0)); return this; } add(b) { for (const x of b.a) this.a.push(x); return this; } fill(n = 4) { while (this.a.length % n) this.a.push(0); return this; } get size() { return this.a.length; } }
function boxOf(outs) { // the smallest box round the ink: a curve's handle can lie outside it
  if (!outs.length) return null; const r = [1e9, 1e9, -1e9, -1e9], hit = (i, v) => { if (v < r[i]) r[i] = v; if (v > r[i + 2]) r[i + 2] = v; };
  for (const o of outs) o.forEach((p, i) => { if (p[2]) { hit(0, p[0]); hit(1, p[1]); return; } const a = o[(i || o.length) - 1], b = o[(i + 1) % o.length]; for (const k of [0, 1]) { const d = a[k] - 2 * p[k] + b[k], t = d ? (a[k] - p[k]) / d : 0; if (t > 0 && t < 1) hit(k, (1 - t) ** 2 * a[k] + 2 * t * (1 - t) * p[k] + t * t * b[k]); } });
  return [Math.floor(r[0]), Math.floor(r[1]), Math.ceil(r[2]), Math.ceil(r[3])];
}
function forge(f, name = 'Untitled', when = new Date()) {
  const { hand, o } = f, all = f, order = ['.notdef', ...ALL], id = new Map(order.map((c, i) => [c, i])), tables = {}, B = () => new Bytes(), n = order.length;
  const none = { adv: 520, strokes: [{ way: new Way().m(70, 40).l(70, 640).l(450, 640).l(450, 40).l(70, 40), nib: new Nib({ wide: 36, thick: 36 }) }] }, glyph = c => c === '.notdef' ? none : all.get(c);
  // glyf and loca: the outlines, and where each one starts
  const glyf = B(), loca = B(), box = []; let maxP = 0, maxC = 0, maxCP = 0, maxCC = 0;
  const starts = []; for (const c of order) {
    starts.push(glyf.size); loca.u32(glyf.size); const q = glyph(c);
    if (q.parts) { const outs = q.parts.flatMap(([p, dx, dy]) => outline(all.get(p)).map(s => s.map(([x, y, on]) => [x + dx, y + dy, on]))), b = boxOf(outs); box.push(b); maxCP = Math.max(maxCP, outs.reduce((s, r) => s + r.length, 0)); maxCC = Math.max(maxCC, outs.length); glyf.u16(-1, ...b); q.parts.forEach(([p, dx, dy], i) => glyf.u16(0x0003 | (i < q.parts.length - 1 ? 0x20 : 0) | (i ? 0 : 0x0400), id.get(p), dx, dy)); glyf.fill(); continue; }
    const outs = outline(q).filter(s => s.length > 2), b = boxOf(outs); box.push(b); if (!b) continue; const points = outs.flat(); maxP = Math.max(maxP, points.length); maxC = Math.max(maxC, outs.length);
    glyf.u16(outs.length, ...b); let end = -1; for (const s of outs) glyf.u16(end += s.length); glyf.u16(0); const fl = B(), xs = B(), ys = B(); let px = 0, py = 0;
    points.forEach(([x, y, on], i) => { const dx = x - px, dy = y - py; let g = (on ? 1 : 0) | (i ? 0 : 0x40); if (!dx) g |= 16; else if (Math.abs(dx) < 256) { g |= 2 | (dx > 0 ? 16 : 0); xs.u8(Math.abs(dx)); } else xs.u16(dx); if (!dy) g |= 32; else if (Math.abs(dy) < 256) { g |= 4 | (dy > 0 ? 32 : 0); ys.u8(Math.abs(dy)); } else ys.u16(dy); fl.u8(g); px = x; py = y; }); glyf.add(fl).add(xs).add(ys).fill(); // 0x40: strokes overlap on purpose
  }
  loca.u32(glyf.size); tables.glyf = glyf; tables.loca = loca; const boxes = box.filter(Boolean), X0 = Math.min(...boxes.map(b => b[0])), Y0 = Math.min(...boxes.map(b => b[1])), X1 = Math.max(...boxes.map(b => b[2])), Y1 = Math.max(...boxes.map(b => b[3]));
  const adv = order.map(c => glyph(c).adv), up = 930, down = -260, italic = o.lean ? 1 : 0, weight = clamp(Math.round((hand.stem * .62 + hand.ny * .7) / 10) * 60 + 20, 100, 900), bold = weight >= 700 ? 1 : 0;
  tables.hmtx = B(); order.forEach((c, i) => tables.hmtx.u16(adv[i], box[i] ? box[i][0] : 0));
  tables.hhea = B().u32(0x10000).u16(up, down, 0, Math.max(...adv), Math.min(...order.map((c, i) => box[i] ? box[i][0] : 0)), Math.min(...order.map((c, i) => box[i] ? adv[i] - box[i][2] : 0)), X1, italic ? 1000 : 1, italic ? Math.round(hand.lean * 1000) : 0, 0, 0, 0, 0, 0, 0, n);
  tables.maxp = B().u32(0x10000).u16(n, maxP, maxC, maxCP, maxCC, 2, 0, 0, 0, 0, 256, 0, 2, 1);
  const secs = Math.floor(when.getTime() / 1000) + 2082844800; tables.head = B().u32(0x10000, 0x10000, 0, 0x5f0f3cf5).u16(3, 1000).u32(Math.floor(secs / 2 ** 32), secs % 2 ** 32, Math.floor(secs / 2 ** 32), secs % 2 ** 32).u16(X0, Y0, X1, Y1, bold | italic << 1, 8, 2, 1, 0);
  // cmap: from characters to outlines
  const codes = ALL.filter(c => c.length === 1).map(c => [c.codePointAt(0), id.get(c)]).concat(Object.entries(SPACE_LIKE).map(([c, t]) => [c.codePointAt(0), id.get(t)])).sort((a, b) => a[0] - b[0]), runs = []; for (const [c, g] of codes) { const r = runs[runs.length - 1]; if (r && c === r.to + 1 && g - c === r.by) r.to = c; else runs.push({ from: c, to: c, by: g - c }); } runs.push({ from: 0xffff, to: 0xffff, by: 1 });
  const seg = runs.length, pow = 2 ** Math.floor(Math.log2(seg)), sub = B().u16(4, 16 + seg * 8, 0, seg * 2, pow * 2, Math.log2(pow), seg * 2 - pow * 2, ...runs.map(r => r.to), 0, ...runs.map(r => r.from), ...runs.map(r => r.by), ...runs.map(() => 0)); tables.cmap = B().u16(0, 2, 0, 3).u32(20).u16(3, 1).u32(20).add(sub);
  // name: what the font is called
  const clean = name.trim().slice(0, 40) || 'Untitled', post = clean.normalize('NFD').replace(/[^A-Za-z0-9]/g, '') || 'Untitled', style = bold && italic ? 'Bold Italic' : bold ? 'Bold' : italic ? 'Italic' : 'Regular', texts = [[0, `${clean}: made with Cut a nib. Yours to use, change and share.`], [1, clean], [2, style], [3, `${post}-${style.replace(' ', '')} ${when.toISOString().slice(0, 16)}`], [4, style === 'Regular' ? clean : `${clean} ${style}`], [5, 'Version 1.000'], [6, `${post}-${style.replace(' ', '')}`], [13, 'The person who made this font may use it for anything, change it, sell it and give it away.']], store = B(), rec = B();
  for (const [i, t] of texts) { rec.u16(3, 1, 0x409, i, t.length * 2, store.size); for (const c of t) store.u16(c.charCodeAt(0)); } tables.name = B().u16(0, texts.length, 6 + texts.length * 12).add(rec).add(store);
  tables.post = B().u32(0x30000, Math.round(-(o.lean || 0) * 65536)).u16(-110, Math.max(20, Math.round(hand.ny * 2))).u32(0, 0, 0, 0, 0);
  const last = codes[codes.length - 1][0]; tables['OS/2'] = B().u16(4, Math.round(adv.reduce((s, v) => s + v, 0) / n), weight, 5, 0, 650, 600, 0, 75, 650, 600, 0, 350, Math.max(20, Math.round(hand.ny * 2)), Math.round(hand.X * .52), 0).u8(0, 0, 0, 0, 0, 0, 0, 0, 0, 0).u32(0x80000007, 0x00000002, 0, 0).tag('NIB ').u16((italic ? 1 : 0) | (bold ? 32 : 0) | (italic || bold ? 0 : 64) | 128, 32, last, up, down, 0, Math.max(up, Y1), Math.max(-down, -Y0)).u32(0x00000093, 0).u16(Math.round(hand.X), CAP, 0, 32, 2);
  tables.gasp = B().u16(1, 1, 0xffff, 0x000a); tables.prep = B().u8(0xb8, 0x01, 0xff, 0x85, 0xb0, 0x04, 0x8d); tables.GPOS = pairs(f, id, B);
  // the directory, and the sums that let a computer check nothing was lost
  const sum = a => { let s = 0; for (let i = 0; i < a.length; i += 4) s = (s + ((a[i] << 24 | (a[i + 1] || 0) << 16 | (a[i + 2] || 0) << 8 | (a[i + 3] || 0)) >>> 0)) % 2 ** 32; return s; }, tags = Object.keys(tables).sort((a, b) => a < b ? -1 : 1), t = tags.length, p2 = 2 ** Math.floor(Math.log2(t)), dir = B().u32(0x10000).u16(t, p2 * 16, Math.log2(p2), t * 16 - p2 * 16), map = []; let at = 12 + t * 16;
  for (const g of tags) { const b = tables[g], size = b.size; dir.tag(g).u32(sum(b.a), at, size); map.push({ tag: g, at, size }); b.fill(); at += b.size; } const file = new Uint8Array(at); file.set(dir.a); for (const m of map) file.set(tables[m.tag].a, m.at); const fix = (0xb1b0afba - sum(file) + 2 ** 32) % 2 ** 32, h = map.find(m => m.tag === 'head').at + 8; new DataView(file.buffer).setUint32(h, fix); return { file, map, name: clean, ps: post, count: codes.length, weight, order, starts };
}
/* GPOS: the kerning. Letters that behave alike share a class, and accented letters follow their base */
function pairs(f, id, B) {
  const lefts = LEFT.filter(a => RIGHT.some(b => f.gap(a, b))), rights = RIGHT.filter(b => LEFT.some(a => f.gap(a, b))), group = (keys, sign) => { const m = new Map(); for (const k of keys) { const s = sign(k); m.has(s) ? m.get(s).push(k) : m.set(s, [k]); } return [...m.values()]; };
  const R = group(rights, b => lefts.map(a => f.gap(a, b)).join()), L = group(lefts, a => R.map(r => f.gap(a, r[0])).join()), family = c => [c, ...Object.keys(ACCENTED).filter(q => ACCENTED[q][0] === c)].map(q => id.get(q)), spread = cs => cs.flatMap((c, i) => c.flatMap(family).map(g => [g, i + 1])).sort((a, b) => a[0] - b[0]);
  const l = spread(L), r = spread(R), classes = list => { const runs = []; for (const [g, c] of list) { const q = runs[runs.length - 1]; if (q && g === q[1] + 1 && c === q[2]) q[1] = g; else runs.push([g, g, c]); } return B().u16(2, runs.length, ...runs.flat()); }, cover = B().u16(1, l.length, ...l.map(x => x[0])), c1 = classes(l), c2 = classes(r), rows = L.length + 1, cols = R.length + 1, body = B(); for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) body.u16(i && j ? f.gap(L[i - 1][0], R[j - 1][0]) : 0);
  const at = 16 + body.size, sub = B().u16(2, at, 4, 0, at + cover.size, at + cover.size + c1.size, rows, cols).add(body).add(cover).add(c1).add(c2);
  const script = B().u16(4, 0, 0, 0xffff, 1, 0), scripts = B().u16(2).tag('DFLT').u16(14).tag('latn').u16(14 + script.size).add(script).add(script), features = B().u16(1).tag('kern').u16(8, 0, 1, 0), lookups = B().u16(1, 4, 2, 0, 1, 8).add(sub);
  return B().u16(1, 0, 10, 10 + scripts.size, 10 + scripts.size + features.size).add(scripts).add(features).add(lookups);
}
