'use strict';
/* The letters, as the strokes a hand would make. Every height and width comes from the settings, so one skeleton serves any nib.
   Strokes that should be thick under a pointed nib go downwards, and thin ones go up, as they do in handwriting. */
const CAP = 680, ASC = 740, DESC = -220;
class Hand {
  constructor(o) {
    this.o = o; const nib = this.nib = new Nib(o), ny = this.ny = nib.reach(0, 1), nx = this.nx = nib.reach(1, 0), stem = this.stem = 2 * (nx + nib.flex); this.lean = Math.tan(rad(o.lean || 0));
    const k = this.k = o.bowl < .5 ? mix(.06, .5523, o.bowl * 2) : mix(.5523, .93, o.bowl * 2 - 1), over = this.over = o.bowl < .5 ? mix(15, 10, o.bowl * 2) : mix(10, 1, o.bowl * 2 - 1);
    Object.assign(this, { X: o.tall, x: o.tall - ny, c: CAP - ny, a: ASC - ny, b: ny, d: DESC + ny }); this.T = this.x + over; this.B = this.b - over; this.H = this.T - this.B; this.CT = this.c + over; this.C = this.CT - this.B; this.feet = o.feet || 0;
    this.W = v => Math.max(v * .3, v * o.set + .6 * (stem - 80)); this.dotR = Math.max(22, stem * (.6 - .1 * o.corner)); this.dotNib = new Nib({ wide: this.dotR * 2, thick: this.dotR * 2, angle: o.angle, corner: o.corner }); this.fine = new Nib({ ...o, wide: mix(o.wide, Math.min(o.wide, 60), .7), thick: mix(Math.min(o.thick, o.wide), Math.min(o.thick, 50), .7), flex: o.flex * .4 }); /* for accents and small signs, which would clog */ this.ball = nib.flex > 12 ? Math.min(stem * .46, 10 + nib.flex * .85) : 0;
  }
  /* width of the white beside a letter: s a straight stem, o a bowl, c an open side, v a slope, z a flat bar */
  pad(kind) { const v = { s: 74, o: 42, c: 26, v: 12, z: 30 }[kind] * (.5 + .5 * this.o.set) * this.o.space - (kind === 's' || kind === 'o' ? .16 : .05) * (this.stem - 80); return kind === 's' ? Math.max(v, this.feet ? this.feet + 12 : 14) : Math.max(v, kind === 'v' ? -10 : 8); }
}
/* what a letter is made with */
class Kit {
  constructor(h) { this.h = h; this.strokes = []; this.lo = 1e9; this.hi = -1e9; }
  w() { return new Way(this.h.k); }
  s(way, o = {}) { if (!o.foot) for (const c of way.s) for (const i of [0, c.length - 2]) { this.lo = Math.min(this.lo, c[i]); this.hi = Math.max(this.hi, c[i]); } this.strokes.push({ way, nib: o.nib }); return this; }
  stem(x, y0, y1, top, foot) { this.s(this.w().m(x, y0).l(x, y1)); if (top) this.foot(x, y0, top); if (foot) this.foot(x, y1, foot); return this; }
  up(x, y0, y1, top, foot) { this.s(this.w().m(x, y0).l(x, y1)); if (top) this.foot(x, y1, top); if (foot) this.foot(x, y0, foot); return this; }
  foot(x, y, kind, thin) { const { feet: F, stem, nx, o } = this.h; if (!F) return this; const half = (thin ? 0 : stem / 2 - nx) + F, w = this.w(); if (kind === 'f') w.m(x - half, y - F * Math.tan(rad(clamp(o.angle, 0, 45))) * .55).l(x, y); else w.m(kind === 'r' ? x : x - half, y).l(kind === 'l' ? x : x + half, y); return this.s(w, { foot: 1 }); } // a serif: a short stroke with the same nib
  tip(way, at) { // a pointed pen ends a curve with a drop, hung on the inside of the curve
    const r = this.h.ball, c = way.s[at ? way.s.length - 1 : 0], n = c.length; if (!r || n < 5) return this; const [x, y, a, b, p, q] = at ? [c[n - 2], c[n - 1], c[n - 4], c[n - 3], c[n - 6], c[n - 5]] : c, u = a - x, v = b - y, d = Math.hypot(u, v) || 1, s = Math.sign(u * (q - b) - v * (p - a)) || 1, m = r - this.h.ny, X = x - v / d * s * m, Y = y + u / d * s * m;
    this.lo = Math.min(this.lo, X - r + this.h.nx); this.hi = Math.max(this.hi, X + r - this.h.nx); this.strokes.push({ way: this.w().m(X - .2, Y).l(X + .2, Y), nib: new Nib({ wide: r * 2, thick: r * 2 }), dot: 1 }); return this; }
  end(way, at, by) { const c = way.s[at ? way.s.length - 1 : 0], n = c.length; return this.beak(at ? c[n - 2] : c[0], at ? c[n - 1] : c[1], by); }
  beak(x, y, by) { const F = this.h.feet; return F ? this.s(by > 0 ? this.w().m(x, y).l(x, y + F * .55 + 26) : this.w().m(x, y - F * .55 - 26).l(x, y), { foot: 1 }) : this; } // the small upright at the end of an arm
  bar(x0, x1, y) { return this.s(this.w().m(x0, y).l(x1, y)); }
  dot(x, y, r = 1) { const h = this.h, n = r === 1 ? h.dotNib : new Nib({ wide: h.dotR * 2 * r, thick: h.dotR * 2 * r, angle: h.o.angle, corner: h.o.corner }); this.lo = Math.min(this.lo, x); this.hi = Math.max(this.hi, x); this.strokes.push({ way: this.w().m(x - .2, y).l(x + .2, y), nib: n, dot: 1 }); return this; }
  pad(l, r, half = {}) { const h = this.h, s = { s: h.stem / 2, o: h.stem / 2 }; this.left = this.lo - (half.l ?? s[l] ?? h.nx) - h.pad(l); this.right = this.hi + (half.r ?? s[r] ?? h.nx) + h.pad(r); return this; }
}
/* from a stem up and over, arriving level; and from a level curve back home to a stem */
const arch = (w, k, x, y) => { const q = clamp((k - .06) / .49, 0, 1), dx = x - w.x, dy = y - w.y; return w.c(w.x + dx * mix(.33, .07, q), w.y + dy * mix(.33, .58, q), x - dx * mix(.33, Math.max(.5, k), q), y - dy * mix(.33, 0, q), x, y); };
const home = (w, k, x, y) => { const q = clamp((k - .06) / .49, 0, 1), dx = x - w.x, dy = y - w.y; return w.c(w.x + dx * mix(.33, Math.max(.5, k), q), w.y + dy * mix(.33, 0, q), x - dx * mix(.33, .07, q), y - dy * mix(.33, .58, q), x, y); };

/* bowls shared by several letters */
const bowlRight = (g, R, top, bot) => { const { k, T, B, H } = g.h, cx = R * .52, w = g.w().m(0, B + H * (top || .52)); arch(w, k, cx, T).o(2 * cx - R, R, B, T, 1, -1, cx); home(w, k, 0, B + H * (bot || .44)); return g.s(w); };
const bowlLeft = (g, R) => { const { k, T, B, H } = g.h, cx = R * .48, w = g.w().m(R, T - H * .44); arch(w, k, cx, T).o(0, 2 * cx, B, T, 1, 3, cx); home(w, k, R, T - H * .52); return g.s(w); };
const ring = (g, l, r, b, t, nib) => g.s(g.w().o(l, r, b, t, 1, 3), { nib }).s(g.w().o(l, r, b, t, 1, -1), { nib });
const archTo = (g, x0, x1, y1) => { const { k, T, B, H } = g.h, cx = mix(x0, x1, .54), w = g.w().m(x0, B + H * .5); arch(w, k, cx, T).o(2 * cx - x1, x1, B, T, 1, 0, cx, T - H * .42).l(x1, y1); return g.s(w); };
const curl = (g, w, l, r) => { const { d, over } = g.h, y = d + 118; return w.l(r, y).o(l, r, d - over, 2 * y - d + over, 0, -1.5, (l + r) / 2 + (r - l) * .06, y); }; // the hook below g, j and y
const curve = (g, l, r, t, b, a, z) => { const m = (t + b) / 2, H = t - b, yt = t - H * .255, yb = b + H * .27, L = l + (r - l) * .03, R = r - (r - l) * .03, c = (l + r) / 2, h = H * .27; return g.w().o(L, R, yt, t, a, 2, c, yt).c(L, yt - h, r, yb + h, r, yb).o(l, r, b, yb, 0, z, c, yb); }; // the spine of s

const LETTERS = {
  a: g => { const { W, T, B, H, b } = g.h, R = W(272), y = B + H * .6, cx = R * .46; const w = g.w().o(R * .05, R, T - H * .66, T, 1.7, 0, R * .5, T - H * .33).l(R, b); g.s(w).tip(w, 0).foot(R, b, 'r'); g.s(g.w().m(R, y).l(cx, y).o(0, R, B, y, 1, 4, cx)); g.pad('o', 's', { r: g.h.stem / 2 }); },
  'ɑ': g => { const { W, x, b } = g.h, R = W(312); bowlLeft(g, R); g.stem(R, x, b, 0, 'r'); g.pad('o', 's'); },
  b: g => { const { W, a } = g.h, R = W(312); g.stem(0, a, g.h.b, 'f'); bowlRight(g, R); g.pad('s', 'o'); },
  c: g => { const { W, T, B } = g.h, R = W(290); const w = g.w().o(0, R, B, T, .42, 3.6, R * .53); g.s(w).tip(w, 0); g.pad('o', 'c'); },
  d: g => { const { W, a, b } = g.h, R = W(312); bowlLeft(g, R); g.stem(R, a, b, 'f', 'r'); g.pad('o', 's'); },
  e: g => { const { W, T, B, H } = g.h, R = W(304), y = B + H * .53, cx = R * .51; g.s(g.w().o(0, R, B, T, 1, 3.58, cx, y)); g.s(g.w().o(0, R, B, T, 1, 0, cx, y).l(0, y)); g.pad('o', 'c'); },
  f: g => { const { W, a, x, b, over } = g.h, R = W(214), t = a + over, y = t - 150; const w = g.w().o(0, R, y, t, .62, 2, R * .62, y).l(0, b); g.s(w).tip(w, 0).foot(0, b, 'b'); g.bar(-W(66), W(122), x); g.lo = -W(66); g.hi = W(170); g.pad('v', 'v'); },
  g: g => { const { W, x } = g.h, R = W(312); bowlLeft(g, R); const w = curl(g, g.w().m(R, x), R * .03, R); g.s(w).tip(w, 1); g.pad('o', 's'); },
  h: g => { const { W, a, b } = g.h, R = W(284); g.stem(0, a, b, 'f', 'b'); archTo(g, 0, R, b); g.foot(R, b, 'b'); g.pad('s', 's'); },
  i: g => { const { x, b, X } = g.h; g.stem(0, x, b, 'f', 'b'); g.dot(0, X + (ASC - X) * .58); g.pad('s', 's'); },
  'ı': g => { const { x, b } = g.h; g.stem(0, x, b, 'f', 'b'); g.pad('s', 's'); },
  j: g => { const { W, x, X } = g.h; const w = curl(g, g.w().m(0, x), -W(190), 0); g.s(w).tip(w, 1); g.foot(0, x, 'f'); g.dot(0, X + (ASC - X) * .58); g.lo = -W(70); g.pad('v', 's'); },
  'ȷ': g => { const { W, x } = g.h; const w = curl(g, g.w().m(0, x), -W(190), 0); g.s(w).tip(w, 1); g.foot(0, x, 'f'); g.lo = -W(70); g.pad('v', 's'); },
  k: g => { const { W, a, x, b } = g.h, R = W(258), y = b + (x - b) * .34; g.stem(0, a, b, 'f', 'b'); g.s(g.w().m(0, y).l(R, x)); g.foot(R, x, 'b', 1); g.s(g.w().m(R * .3, mix(y, x, .3)).l(R * 1.06, b)); g.foot(R * 1.06, b, 'b'); g.pad('s', 'v'); },
  l: g => { const { a, b } = g.h; g.stem(0, a, b, 'f', 'b'); g.pad('s', 's'); },
  m: g => { const { W, x, b } = g.h, R = W(262); g.stem(0, x, b, 'f', 'b'); archTo(g, 0, R, b); g.foot(R, b, 'b'); archTo(g, R, 2 * R, b); g.foot(2 * R, b, 'b'); g.pad('s', 's'); },
  n: g => { const { W, x, b } = g.h, R = W(284); g.stem(0, x, b, 'f', 'b'); archTo(g, 0, R, b); g.foot(R, b, 'b'); g.pad('s', 's'); },
  o: g => { const { W, T, B } = g.h; ring(g, 0, W(328), B, T); g.pad('o', 'o'); },
  p: g => { const { W, x, d } = g.h; g.stem(0, x, d, 'f', 'b'); bowlRight(g, W(312)); g.pad('s', 'o'); },
  q: g => { const { W, x, d } = g.h, R = W(312); bowlLeft(g, R); g.stem(R, x, d, 0, 'b'); g.pad('o', 's'); },
  r: g => { const { W, x, b, T, B, H, k } = g.h, R = W(206), cx = R * .74; g.stem(0, x, b, 'f', 'b'); const w = g.w().m(0, B + H * .5); arch(w, k, cx, T).o(0, R, T - H * .4, T, 1, .6, cx, T - H * .4); g.s(w).tip(w, 1); g.pad('s', 'v'); },
  s: g => { const { W, T, B } = g.h, R = W(250); const w = curve(g, 0, R, T, B, .42, -1.6); g.s(w).end(w, 0, 1).end(w, 1, -1); g.pad('c', 'c'); },
  t: g => { const { W, x, X, B, H } = g.h, R = W(196); g.s(g.w().m(0, x + X * .27).l(0, B + H * .32).o(0, R * 1.05, B, B + H * .64, 2, 3.5, R * .6)); g.bar(-W(62), W(150), x); g.pad('v', 'c'); },
  u: g => { const { W, x, b, B, H, k } = g.h, R = W(284), cx = R * .46, w = g.w().m(0, x).o(0, 2 * cx, B, B + H * .84, 2, 3, cx); home(w, k, R, B + H * .5); g.s(w).foot(0, x, 'f'); g.stem(R, x, b, 'f', 'r'); g.pad('s', 's'); },
  v: g => { const { W, x, b } = g.h, R = W(322); g.s(g.w().m(0, x).l(R / 2, b)).foot(0, x, 'b'); g.s(g.w().m(R / 2, b).l(R, x)).foot(R, x, 'b', 1); g.pad('v', 'v'); },
  w: g => { const { W, x, b } = g.h, R = W(502); g.s(g.w().m(0, x).l(R * .26, b)).foot(0, x, 'b'); g.s(g.w().m(R * .26, b).l(R * .5, x)); g.s(g.w().m(R * .5, x).l(R * .74, b)); g.s(g.w().m(R * .74, b).l(R, x)).foot(R, x, 'b', 1); g.pad('v', 'v'); },
  x: g => { const { W, x, b } = g.h, R = W(286); g.s(g.w().m(0, x).l(R, b)).foot(0, x, 'b').foot(R, b, 'b'); g.s(g.w().m(0, b).l(R, x)).foot(0, b, 'b', 1).foot(R, x, 'b', 1); g.pad('v', 'v'); },
  y: g => { const { W, x, b, d } = g.h, R = W(322), t = (x - d) / (x - b); g.s(g.w().m(0, x).l(R / 2, b)).foot(0, x, 'b'); g.s(g.w().m(R - R / 2 * t, d).l(R, x)).foot(R, x, 'b', 1); g.lo = 0; g.pad('v', 'v'); },
  z: g => { const { W, x, b } = g.h, R = W(262); g.s(g.w().m(R * .02, x).l(R * .97, x).l(0, b).l(R, b)); g.beak(R * .02, x, -1).beak(R, b, 1); g.pad('z', 'z'); },

  A: g => { const { W, c, b } = g.h, R = W(536), y = b + (c - b) * .3; g.s(g.w().m(0, b).l(R / 2, c)).foot(0, b, 'b', 1); g.s(g.w().m(R / 2, c).l(R, b)).foot(R, b, 'b'); g.bar(R / 2 * .3, R - R / 2 * .3, y); g.pad('v', 'v'); },
  B: g => { const { W, c, b } = g.h, r = W(290), R = W(328), y = b + (c - b) * .53, p = r * .42, q = R * .42; g.stem(0, c, b, 'l', 'l'); g.s(g.w().m(0, c).l(p, c).o(2 * p - r, r, y, c, 1, -1, p).l(0, y)); g.s(g.w().m(0, y).l(q, y).o(2 * q - R, R, b, y, 1, -1, q).l(0, b)); g.pad('s', 'o'); },
  C: g => { const { W, B, CT } = g.h, R = W(488); const w = g.w().o(0, R, B, CT, .42, 3.6, R * .53); g.s(w).end(w, 0, 1); g.pad('o', 'c'); },
  D: g => { const { W, c, b } = g.h, R = W(448), p = R * .36; g.stem(0, c, b, 'l', 'l'); g.s(g.w().m(0, c).l(p, c).o(2 * p - R, R, b, c, 1, -1, p).l(0, b)); g.pad('s', 'o'); },
  E: g => { const { W, c, b } = g.h, R = W(322), y = b + (c - b) * .53; g.stem(0, c, b, 'l', 'l'); g.bar(0, R * .97, c).beak(R * .97, c, -1); g.bar(0, R * .84, y); g.bar(0, R, b).beak(R, b, 1); g.pad('s', 'c'); },
  F: g => { const { W, c, b } = g.h, R = W(308), y = b + (c - b) * .5; g.stem(0, c, b, 'l', 'b'); g.bar(0, R, c).beak(R, c, -1); g.bar(0, R * .84, y); g.pad('s', 'v'); },
  G: g => { const { W, B, CT, C } = g.h, R = W(508), y = B + C * .45; const w = g.w().o(0, R, B, CT, .42, 4, R * .51, B + C * .4).l(R, y); g.s(w).end(w, 0, 1); g.bar(R * .58, R, y); g.pad('o', 's'); },
  H: g => { const { W, c, b } = g.h, R = W(424); g.stem(0, c, b, 'b', 'b').stem(R, c, b, 'b', 'b').bar(0, R, b + (c - b) * .52); g.pad('s', 's'); },
  I: g => { const { c, b } = g.h; g.stem(0, c, b, 'b', 'b'); g.pad('s', 's'); },
  J: g => { const { W, c, B, C } = g.h, R = W(228); const w = g.w().m(R, c).o(0, R, B, B + C * .54, 0, -1.55, R * .5); g.s(w).tip(w, 1).foot(R, c, 'b'); g.pad('c', 's'); },
  K: g => { const { W, c, b } = g.h, R = W(400), y = b + (c - b) * .36; g.stem(0, c, b, 'b', 'b'); g.s(g.w().m(0, y).l(R, c)).foot(R, c, 'b', 1); g.s(g.w().m(R * .28, mix(y, c, .28)).l(R * 1.05, b)).foot(R * 1.05, b, 'b'); g.pad('s', 'v'); },
  L: g => { const { W, c, b } = g.h, R = W(300); g.stem(0, c, b, 'b', 'l'); g.bar(0, R, b).beak(R, b, 1); g.pad('s', 'v'); },
  M: g => { const { W, c, b } = g.h, R = W(552); g.up(0, b, c, 'l', 'b'); g.s(g.w().m(0, c).l(R / 2, b)).s(g.w().m(R / 2, b).l(R, c)); g.stem(R, c, b, 'r', 'b'); g.pad('s', 's'); },
  N: g => { const { W, c, b } = g.h, R = W(440); g.up(0, b, c, 'l', 'b'); g.s(g.w().m(0, c).l(R, b)); g.up(R, b, c, 'b'); g.pad('s', 's'); },
  O: g => { const { W, B, CT } = g.h; ring(g, 0, W(538), B, CT); g.pad('o', 'o'); },
  P: g => { const { W, c, b } = g.h, R = W(316), y = b + (c - b) * .43, p = R * .42; g.stem(0, c, b, 'l', 'b'); g.s(g.w().m(0, c).l(p, c).o(2 * p - R, R, y, c, 1, -1, p).l(0, y)); g.pad('s', 'c'); },
  Q: g => { const { W, B, CT, C } = g.h, R = W(538); ring(g, 0, R, B, CT); g.hi = R; g.s(g.w().m(R * .54, B + C * .2).l(R * .96, B - C * .12)); g.hi = R; g.pad('o', 'o'); },
  R: g => { const { W, c, b } = g.h, R = W(312), y = b + (c - b) * .47, p = R * .42; g.stem(0, c, b, 'l', 'b'); g.s(g.w().m(0, c).l(p, c).o(2 * p - R, R, y, c, 1, -1, p).l(0, y)); g.s(g.w().m(R * .42, y).l(R * 1.1, b)).foot(R * 1.1, b, 'b'); g.pad('s', 'v'); },
  S: g => { const { W, B, CT } = g.h, R = W(362); const w = curve(g, 0, R, CT, B, .42, -1.6); g.s(w).end(w, 0, 1).end(w, 1, -1); g.pad('c', 'c'); },
  T: g => { const { W, c, b } = g.h, R = W(440); g.bar(0, R, c).beak(0, c, -1).beak(R, c, -1); g.stem(R / 2, c, b, 0, 'b'); g.pad('v', 'v'); },
  U: g => { const { W, c, B, C } = g.h, R = W(414); g.s(g.w().m(0, c).o(0, R, B, B + C * .66, 2, 4).l(R, c)).foot(0, c, 'b').foot(R, c, 'b', 1); g.pad('s', 's'); },
  V: g => { const { W, c, b } = g.h, R = W(510); g.s(g.w().m(0, c).l(R / 2, b)).foot(0, c, 'b'); g.s(g.w().m(R / 2, b).l(R, c)).foot(R, c, 'b', 1); g.pad('v', 'v'); },
  W: g => { const { W, c, b } = g.h, R = W(772); g.s(g.w().m(0, c).l(R * .26, b)).foot(0, c, 'b'); g.s(g.w().m(R * .26, b).l(R * .5, c)); g.s(g.w().m(R * .5, c).l(R * .74, b)); g.s(g.w().m(R * .74, b).l(R, c)).foot(R, c, 'b', 1); g.pad('v', 'v'); },
  X: g => { const { W, c, b } = g.h, R = W(450); g.s(g.w().m(R * .03, c).l(R, b)).foot(R * .03, c, 'b').foot(R, b, 'b'); g.s(g.w().m(0, b).l(R * .97, c)).foot(0, b, 'b', 1).foot(R * .97, c, 'b', 1); g.pad('v', 'v'); },
  Y: g => { const { W, c, b } = g.h, R = W(466), y = b + (c - b) * .44; g.s(g.w().m(0, c).l(R / 2, y).l(R / 2, b)).foot(0, c, 'b').foot(R / 2, b, 'b'); g.s(g.w().m(R / 2, y).l(R, c)).foot(R, c, 'b', 1); g.pad('v', 'v'); },
  Z: g => { const { W, c, b } = g.h, R = W(412); g.s(g.w().m(R * .03, c).l(R * .98, c).l(0, b).l(R, b)); g.beak(R * .03, c, -1).beak(R, b, 1); g.pad('z', 'z'); },
};
/* figures all take the same width, so that columns of numbers line up */
const FIGURES = {
  0: g => { const { W, B, CT } = g.h; ring(g, 0, W(356), B, CT); },
  1: g => { const { W, c, b, C } = g.h, x = W(170); g.s(g.w().m(0, c - C * .17).l(x, c)); g.stem(x, c, b, 0, 'b'); },
  2: g => { const { W, b, CT, C } = g.h, R = W(326), y = CT - C * .29; const w = g.w().o(0, R, y, CT, 1.62, 0, R * .5, y).c(R, y - C * .24, R * .3, b + C * .3, 0, b).l(R * 1.02, b); g.s(w).tip(w, 0); g.beak(R * 1.02, b, 1); },
  3: g => { const { W, B, CT, C } = g.h, r = W(300), R = W(330), y = B + C * .54, p = r * .5; const u = g.w().o(0, r, y, CT, 1.62, -1, p).l(p * .7, y), w = g.w().m(p * .7, y).l(R * .48, y).o(R * -.04, R, B, y, 1, -1.62, R * .48); g.s(u).tip(u, 0).s(w).tip(w, 1); },
  4: g => { const { W, c, b, C } = g.h, R = W(376), x = R * .72, y = b + C * .25; g.s(g.w().m(0, y).l(x, c)); g.bar(0, R, y); g.stem(x, c, b, 0, 'b'); },
  5: g => { const { W, c, B, C, k } = g.h, R = W(330), l = R * .1, y = B + C * .48, cx = R * .47, t = B + C * .63, w = g.w().m(l, y); arch(w, k, cx, t).o(0, R, B, t, 1, -1.62, cx); g.s(g.w().m(l, y).l(l, c)); g.bar(l, R * .94, c); g.s(w).tip(w, 1); },
  6: g => { const { W, B, CT, C } = g.h, R = W(344), t = B + C * .62, y = B + C * .31; g.s(g.w().m(R * .84, CT - C * .015).c(R * .4, CT - C * .02, 0, B + C * .66, 0, y).o(0, R, B, t, 2, 3)); g.s(g.w().o(0, R, B, t, 1, -1)); g.s(g.w().o(0, R, B, t, 2, 1)); },
  7: g => { const { W, c, b } = g.h, R = W(330); g.s(g.w().m(0, c).l(R, c).l(R * .3, b)); g.beak(0, c, -1); },
  8: g => { const { W, B, CT, C } = g.h, r = W(296), R = W(340), y = B + C * .54, i = (R - r) / 2; ring(g, i, i + r, y, CT); ring(g, 0, R, B, y); },
  9: g => { const { W, B, CT, C } = g.h, R = W(344), t = CT - C * .62, y = CT - C * .31; g.s(g.w().o(0, R, t, CT, 1, 3)); g.s(g.w().o(0, R, t, CT, 3, 4)); g.s(g.w().o(0, R, t, CT, 1, 0).c(R, CT - C * .66, R * .6, B + C * .02, R * .16, B + C * .015)); },
};

/* everything that is neither a letter nor a figure */
const flip = (g, make, y) => { const q = new Kit(g.h); make(q); for (const s of q.strokes) g.strokes.push({ ...s, way: s.way.back().map((a, b) => [-a, y - b]) }); g.lo = -q.hi; g.hi = -q.lo; return g; }; // turned upside down, thick strokes kept thick
const low = g => g.h.dotNib.reach(0, 1), comma = (g, x, y) => { const { stem: s } = g.h; return g.dot(x, y).s(g.w().m(x + s * .06, y).l(x - s * .26 - 12, y - 58 - s * .55), { foot: 1 }); };
const SIGNS = {
  '.': g => g.dot(0, low(g)).pad('c', 'c'), ',': g => comma(g, 0, low(g)).pad('c', 'c'), ':': g => g.dot(0, low(g)).dot(0, g.h.X - low(g)).pad('c', 'c'), ';': g => comma(g, 0, low(g)).dot(0, g.h.X - low(g)).pad('c', 'c'),
  '…': g => { const s = 90 + g.h.stem * .9; return g.dot(0, low(g)).dot(s, low(g)).dot(2 * s, low(g)).pad('c', 'c'); }, '·': g => g.dot(0, g.h.X * .52).pad('c', 'c'), '•': g => g.dot(0, g.h.X * .55, 1.7).pad('s', 's'),
  '!': g => g.stem(0, g.h.c, g.h.b + g.h.C * .27).dot(0, low(g)).pad('s', 's'), '¡': g => flip(g, SIGNS['!'], g.h.X).pad('s', 's'),
  '?': g => { const { W, c, b, CT, C } = g.h, R = W(286), y = CT - C * .27, w = g.w().o(0, R, y, CT, 1.62, 0, R * .5, y).c(R, y - C * .2, R * .46, b + C * .44, R * .46, b + C * .25); return g.s(w).tip(w, 0).dot(R * .46, low(g)).pad('c', 'c'); }, '¿': g => flip(g, SIGNS['?'], g.h.X).pad('c', 'c'),
  "'": g => g.stem(0, g.h.c, g.h.c - 140).pad('c', 'c'), '"': g => { const s = 70 + g.h.stem * .75; return g.stem(0, g.h.c, g.h.c - 140).stem(s, g.h.c, g.h.c - 140).pad('c', 'c'); },
  '’': g => comma(g, 0, CAP - low(g)).pad('c', 'c'), '‘': g => flip(g, q => comma(q, 0, low(q)), CAP - 40).pad('c', 'c'), '‚': g => comma(g, 0, low(g)).pad('c', 'c'),
  '”': g => { const s = 70 + g.h.stem * 1.1; comma(g, 0, CAP - low(g)); return comma(g, s, CAP - low(g)).pad('c', 'c'); }, '“': g => { const s = 70 + g.h.stem * 1.1; return flip(g, q => { comma(q, 0, low(q)); comma(q, s, low(q)); }, CAP - 40).pad('c', 'c'); }, '„': g => { const s = 70 + g.h.stem * 1.1; comma(g, 0, low(g)); return comma(g, s, low(g)).pad('c', 'c'); },
  '-': g => g.bar(0, g.h.W(176), g.h.X * .5).pad('z', 'z'), '–': g => g.bar(0, g.h.W(390), g.h.X * .5).pad('z', 'z'), '—': g => g.bar(0, g.h.W(780), g.h.X * .5).pad('z', 'z'), '_': g => g.bar(0, g.h.W(440), -120).pad('v', 'v'),
  '(': g => g.s(g.w().o(0, g.h.W(300), DESC * .8, ASC + 20, 1.24, 2.76)).pad('o', 'v'), ')': g => g.s(g.w().o(-g.h.W(300), 0, DESC * .8, ASC + 20, .76, -.76)).pad('v', 'o'),
  '[': g => { const { W, a, d } = g.h, y = d * .75; return g.stem(0, a, y).bar(0, W(120), a).bar(0, W(120), y).pad('s', 'c'); }, ']': g => { const { W, a, d } = g.h, y = d * .75; return g.stem(0, a, y).bar(-W(120), 0, a).bar(-W(120), 0, y).pad('c', 's'); },
  '{': g => { const { W, a, d } = g.h, y = d * .75, m = (a + y) / 2, p = W(64); return g.s(g.w().m(2 * p, a).c(p * .6, a, p, a, p, mix(a, m, .5)).c(p, mix(a, m, .95), p * .7, m, 0, m)).s(g.w().m(0, m).c(p * .7, m, p, mix(y, m, .95), p, mix(y, m, .5)).c(p, y, p * .6, y, 2 * p, y)).pad('c', 'c'); }, '}': g => { const { W, a, d } = g.h, y = d * .75, m = (a + y) / 2, p = -W(64); return g.s(g.w().m(2 * p, a).c(p * .6, a, p, a, p, mix(a, m, .5)).c(p, mix(a, m, .95), p * .7, m, 0, m)).s(g.w().m(0, m).c(p * .7, m, p, mix(y, m, .95), p, mix(y, m, .5)).c(p, y, p * .6, y, 2 * p, y)).pad('c', 'c'); },
  '/': g => g.s(g.w().m(0, DESC * .5).l(g.h.W(290), ASC)).pad('v', 'v'), '\\': g => g.s(g.w().m(0, ASC).l(g.h.W(290), DESC * .5)).pad('v', 'v'), '|': g => g.stem(0, ASC + 30, DESC).pad('s', 's'),
  '+': g => { const { W, C, B } = g.h, R = W(330), y = B + C * .42; return g.bar(0, R, y).stem(R / 2, y + R / 2, y - R / 2).pad('z', 'z'); }, '=': g => { const { W, C, B, ny } = g.h, R = W(330), y = B + C * .42, s = 52 + ny * .9; return g.bar(0, R, y + s).bar(0, R, y - s).pad('z', 'z'); }, '×': g => { const { W, C, B } = g.h, R = W(270), y = B + C * .42; return g.s(g.w().m(0, y + R / 2).l(R, y - R / 2)).s(g.w().m(0, y - R / 2).l(R, y + R / 2)).pad('z', 'z'); }, '÷': g => { const { W, C, B } = g.h, R = W(330), y = B + C * .42, s = 78 + g.h.dotR; return g.bar(0, R, y).dot(R / 2, y + s).dot(R / 2, y - s).pad('z', 'z'); }, '±': g => { const { W, C, B, b } = g.h, R = W(330), y = B + C * .5; return g.bar(0, R, y).stem(R / 2, y + R * .45, y - R * .4).bar(0, R, b).pad('z', 'z'); },
  '<': g => { const { W, C, B } = g.h, R = W(310), y = B + C * .42; return g.s(g.w().m(R, y + 170).l(0, y).l(R, y - 170)).pad('z', 'z'); }, '>': g => { const { W, C, B } = g.h, R = W(310), y = B + C * .42; return g.s(g.w().m(0, y + 170).l(R, y).l(0, y - 170)).pad('z', 'z'); },
  '~': g => { const y = g.h.X * .5, R = g.h.W(340); return g.s(g.w().m(0, y - 24).c(R * .2, y + 84, R * .4, y + 44, R / 2, y).c(R * .6, y - 44, R * .8, y - 84, R, y + 24)).pad('z', 'z'); }, '^': g => { const { W, c } = g.h, R = W(270); return g.s(g.w().m(0, c - 230).l(R / 2, c).l(R, c - 230)).pad('z', 'z'); }, '`': g => { marks.grave(g, 0, CAP - 100); return g.pad('c', 'c'); }, '´': g => { marks.acute(g, 0, CAP - 100); return g.pad('c', 'c'); }, '¨': g => { marks.dots(g, 0, CAP - 90); return g.pad('c', 'c'); }, '¸': g => { marks.cedilla(g, 0, 0); return g.pad('c', 'c'); },
  '*': g => { const { c, W } = g.h, r = W(116), y = c - r; for (let i = 0; i < 3; i++) { const a = rad(90 + i * 60), u = Math.cos(a) * r, v = Math.sin(a) * r; g.s(g.w().m(u, y + v).l(-u, y - v), { nib: g.h.fine }); } return g.pad('c', 'c'); },
  '°': g => { const r = 62 + g.h.stem * .35; return ring(g, 0, 2 * r, g.h.CT - 2 * r, g.h.CT, g.h.fine).pad('c', 'c'); }, '#': g => { const { W, c, b } = g.h, R = W(420), s = 46; return g.s(g.w().m(R * .36 + s, c).l(R * .3 - s, b)).s(g.w().m(R * .7 + s, c).l(R * .64 - s, b)).bar(R * .06, R, mix(b, c, .66)).bar(0, R * .94, mix(b, c, .33)).pad('c', 'c'); },
  '%': g => { const { W, c, b, B, CT, C } = g.h, r = W(196) * .92, R = W(600); ring(g, 0, r, CT - C * .46, CT, g.h.fine); ring(g, R - r, R, B, B + C * .46, g.h.fine); return g.s(g.w().m(R * .24, b).l(R * .76, c), { nib: g.h.fine }).pad('o', 'o'); },
  '&': g => { const { W, B, CT, C, b } = g.h, R = W(430), p = R * .15, q = R * .68, y = B + C * .76; return g.s(g.w().m(R * 1.04, b).c(R * .62, B + C * .34, p, B + C * .56, p, y).o(p, q, y * 2 - CT, CT, 2, 0, (p + q) / 2, y).c(q, B + C * .54, 0, B + C * .5, 0, B + C * .24).o(0, R * .86, B, B + C * .48, 2, 3, R * .4, B + C * .24).c(R * .72, B, R * .92, B + C * .2, R, B + C * .43)).pad('o', 'v'); },
  '@': g => { const { W, B, CT, C } = g.h, R = W(690), l = R * .27, r = R * .7, t = B + C * .7, y = B + C * .16; ring(g, l, r, y, t, g.h.fine); return g.s(g.w().m(r, t).l(r, y + C * .16).c(r, y - C * .03, R, y - C * .02, R, B + C * .46).o(0, R, B - 90, CT, 0, 3.42, R * .5, B + C * .46), { nib: g.h.fine }).pad('o', 'o'); },
  '$': g => { const { W, B, CT } = g.h, R = W(346); return g.s(curve(g, 0, R, CT, B, .42, -1.6)).s(g.w().m(R / 2, CT + 78).l(R / 2, B - 78), { foot: 1, nib: g.h.fine }).pad('c', 'c'); }, '€': g => { const { W, B, CT, C } = g.h, R = W(420); return g.s(g.w().o(0, R, B, CT, .5, 3.5, R * .54)).s(g.w().m(-W(70), B + C * .58).l(R * .72, B + C * .58)).s(g.w().m(-W(70), B + C * .42).l(R * .66, B + C * .42)).pad('v', 'c'); },
  '£': g => { const { W, B, CT, C, b } = g.h, R = W(340), y = CT - C * .27, l = R * .2, w = g.w().o(l, R * .98, y, CT, .5, 2, R * .62, y).l(l, b + C * .2).c(l, b + C * .06, R * .06, b, 0, b); return g.s(w).tip(w, 0).bar(0, R, b).bar(0, R * .72, B + C * .46).pad('c', 'c'); }, '¥': g => { const { W, c, b, C } = g.h, R = W(440), y = b + C * .42; return g.s(g.w().m(0, c).l(R / 2, y).l(R / 2, b)).s(g.w().m(R / 2, y).l(R, c)).bar(R * .12, R * .88, y - C * .06).bar(R * .12, R * .88, y - C * .2).pad('v', 'v'); },
  '©': g => { const { W, B, CT, C } = g.h, R = W(640), m = B + C / 2, r = C * .24; ring(g, 0, R, B, CT, g.h.fine); return g.s(g.w().o(R / 2 - r, R / 2 + r, m - r, m + r, .5, 3.5), { nib: g.h.fine }).pad('o', 'o'); },
  '«': g => { const { W, X } = g.h, s = W(120), h = X * .3, m = X * .52; for (const x of [0, s * 1.15]) g.s(g.w().m(x + s, m + h).l(x, m).l(x + s, m - h), { nib: g.h.fine }); return g.pad('c', 'c'); }, '»': g => { const { W, X } = g.h, s = W(120), h = X * .3, m = X * .52; for (const x of [0, s * 1.15]) g.s(g.w().m(x, m + h).l(x + s, m).l(x, m - h), { nib: g.h.fine }); return g.pad('c', 'c'); }, '‹': g => { const { W, X } = g.h, s = W(120), h = X * .3, m = X * .52; return g.s(g.w().m(s, m + h).l(0, m).l(s, m - h)).pad('c', 'c'); }, '›': g => { const { W, X } = g.h, s = W(120), h = X * .3, m = X * .52; return g.s(g.w().m(0, m + h).l(s, m).l(0, m - h)).pad('c', 'c'); },
};
/* letters that are built rather than accented */
const beside = (g, make, dx) => { const q = new Kit(g.h); make(q); for (const s of q.strokes) g.strokes.push({ ...s, way: s.way.map((a, b) => [a + dx, b]) }); g.lo = Math.min(g.lo, q.lo + dx); g.hi = Math.max(g.hi, q.hi + dx); return g; };
Object.assign(LETTERS, {
  'æ': g => { const { W, T, B, H } = g.h, R = W(250), y = B + H * .6, cx = R * .46, w = g.w().o(R * .05, R, T - H * .66, T, 1.7, 0, R * .5, T - H * .33).l(R, B + H * .4); g.s(w).tip(w, 0).s(g.w().m(R, y).l(cx, y).o(0, R, B, y, 1, 4, cx)); beside(g, LETTERS.e, R).pad('o', 'c'); }, 'œ': g => { const R = g.h.W(312); ring(g, 0, R, g.h.B, g.h.T); beside(g, LETTERS.e, R).pad('o', 'c'); },
  'Æ': g => { const { W, c, b } = g.h, R = W(330), E = W(300), y = b + (c - b) * .53, z = b + (c - b) * .27; g.s(g.w().m(0, b).l(R * .92, c)).foot(0, b, 'b', 1).stem(R, c, b).bar(R * .92, R + E, c).beak(R + E, c, -1).bar(R, R + E * .84, y).bar(R, R + E, b).beak(R + E, b, 1).bar(R * .27, R, z).pad('v', 'c'); }, 'Œ': g => { const { W, c, b, B, CT } = g.h, R = W(300), E = W(300), y = b + (c - b) * .53; g.s(g.w().o(0, R * 2, B, CT, 1, 3)).stem(R, c, b).bar(R, R + E, c).beak(R + E, c, -1).bar(R, R + E * .84, y).bar(R, R + E, b).beak(R + E, b, 1).pad('o', 'c'); },
  'ø': g => { const { W, T, B } = g.h, R = W(328); ring(g, 0, R, B, T).s(g.w().m(-R * .04, B - 26).l(R * 1.04, T + 26), { foot: 1 }).pad('o', 'o'); }, 'Ø': g => { const { W, CT, B } = g.h, R = W(538); ring(g, 0, R, B, CT).s(g.w().m(R * .06, B - 34).l(R * .94, CT + 34), { foot: 1 }).pad('o', 'o'); },
  'ß': g => { const { W, a, b, B, over } = g.h, r = W(228), R = W(292), t = a + over, y = t - 160, m = b + (a - b) * .56; g.s(g.w().m(0, b).o(0, r, y, t, 2, 0, r * .5, y).c(r, mix(y, m, .8), r * .44, mix(y, m, .75), r * .44, m).c(r * .44, m - 40, R, m - 70, R, B + (m - B) * .36).o(r * .2, R, B, m, 0, -1.55, R * .56, B + (m - B) * .36)).foot(0, b, 'l').pad('s', 'c'); },
  'ł': g => { const { a, b, W } = g.h; g.stem(0, a, b, 'f', 'b').s(g.w().m(-W(84), a * .42).l(W(84), a * .42 + 110), { foot: 1 }).pad('s', 's'); }, 'Ł': g => { LETTERS.L(g); g.s(g.w().m(-g.h.W(76), g.h.C * .42).l(g.h.W(150), g.h.C * .42 + 120), { foot: 1 }).pad('s', 'v'); }, 'đ': g => { LETTERS.d(g); const R = g.h.W(312); g.s(g.w().m(R * .5, mix(g.h.X, ASC, .56)).l(R * 1.24, mix(g.h.X, ASC, .56)), { foot: 1 }); }, 'Đ': g => { LETTERS.D(g); g.s(g.w().m(-g.h.W(70), g.h.b + g.h.C * .5).l(g.h.W(170), g.h.b + g.h.C * .5), { foot: 1 }); },
});
Object.assign(LETTERS, {
  'þ': g => { const { a, d, W } = g.h; g.stem(0, a, d, 'f', 'b'); bowlRight(g, W(312)); g.pad('s', 'o'); }, 'Þ': g => { const { W, c, b, C } = g.h, R = W(316), t = b + C * .78, y = b + C * .24, p = R * .42; g.stem(0, c, b, 'b', 'b'); g.s(g.w().m(0, t).l(p, t).o(2 * p - R, R, y, t, 1, -1, p).l(0, y)); g.pad('s', 'c'); }, 'Ð': g => LETTERS['Đ'](g),
  'ð': g => { const { W, B, T, a, H } = g.h, R = W(328), t = B + H * .94, y = B + H * .5; g.s(g.w().o(0, R, B, t, 1, 3, R / 2, y)).s(g.w().o(0, R, B, t, 1, 0, R / 2, y)).s(g.w().m(R * .2, a).c(R * .62, a - 40, R, mix(T, a, .3), R, y).o(0, R, B, t, 0, -1, R / 2, y)); g.s(g.w().m(R * .3, mix(T, a, .36)).l(R * .86, mix(T, a, .86)), { foot: 1 }).pad('o', 'o'); },
  'ħ': g => { LETTERS.h(g); g.s(g.w().m(-g.h.W(70), mix(g.h.X, ASC, .56)).l(g.h.W(140), mix(g.h.X, ASC, .56)), { foot: 1 }); }, 'Ħ': g => { LETTERS.H(g); g.s(g.w().m(-g.h.W(64), g.h.b + g.h.C * .74).l(g.h.W(424 + 64), g.h.b + g.h.C * .74), { foot: 1 }); },
});
/* accents: drawn round x = 0 with their foot at y */
const marks = {
  grave: (g, x, y) => g.s(g.w().m(x - 58, y + 104).l(x + 22, y + 12), { nib: g.h.fine }), acute: (g, x, y) => g.s(g.w().m(x + 58, y + 104).l(x - 22, y + 12), { nib: g.h.fine }), hat: (g, x, y) => g.s(g.w().m(x - 78, y + 14).l(x, y + 98).l(x + 78, y + 14), { nib: g.h.fine }), caron: (g, x, y) => g.s(g.w().m(x - 78, y + 98).l(x, y + 14).l(x + 78, y + 98), { nib: g.h.fine }), dots: (g, x, y) => { const s = 48 + g.h.stem * .45; return g.dot(x - s, y + 56, .88).dot(x + s, y + 56, .88); }, dot: (g, x, y) => g.dot(x, y + 60, .94),
  tilde: (g, x, y) => g.s(g.w().m(x - 92, y + 30).c(x - 62, y + 106, x - 24, y + 84, x, y + 60).c(x + 24, y + 36, x + 62, y + 14, x + 92, y + 90), { nib: g.h.fine }), ring: (g, x, y) => { const r = 40 + g.h.stem * .2; return ring(g, x - r, x + r, y + 4, y + 4 + 2 * r, g.h.fine); }, macron: (g, x, y) => g.bar(x - 90, x + 90, y + 56), breve: (g, x, y) => g.s(g.w().o(x - 78, x + 78, y + 14, y + 180, 2, 4, x, y + 98), { nib: g.h.fine }), pair: (g, x, y) => g.s(g.w().m(x - 14, y + 104).l(x - 74, y + 12), { nib: g.h.fine }).s(g.w().m(x + 96, y + 104).l(x + 36, y + 12)),
  cedilla: (g, x) => g.s(g.w().m(x + 6, g.h.b).l(x - 6, -50).c(x + 86, -46, x + 80, -160, x - 56, -146), { nib: g.h.fine }), tail: (g, x) => g.s(g.w().m(x, g.h.b).c(x - 70, -40, x - 84, -140, x + 34, -136), { nib: g.h.fine }), below: (g, x) => comma(g, x, -62), slip: (g, x, y) => comma(g, x, y), over: (g, x, y) => flip(g, q => comma(q, -x, low(q)), y * 2 + 130),
};
/* accented letters: base, accent, and where it goes when that is not the middle */
const ACCENTED = (() => { const t = {}, add = (mark, list) => { for (const s of list.split(' ')) t[s[0]] = [s[1], mark]; };
  add('grave', 'àa èe ìı òo ùu ÀA ÈE ÌI ÒO ÙU'); add('acute', 'áa ée íı óo úu ýy ćc ńn śs źz ÁA ÉE ÍI ÓO ÚU ÝY ĆC ŃN ŚS ŹZ ĺl ŕr ĹL ŔR'); add('hat', 'âa êe îı ôo ûu ŵw ŷy ÂA ÊE ÎI ÔO ÛU ŴW ŶY ĉc ĝg ĥh ĵȷ ŝs ĈC ĜG ĤH ĴJ ŜS'); add('dots', 'äa ëe ïı öo üu ÿy ÄA ËE ÏI ÖO ÜU ŸY'); add('tilde', 'ãa ñn õo ÃA ÑN ÕO'); add('ring', 'åa ůu ÅA ŮU'); add('caron', 'čc ěe ňn řr šs žz ČC ĎD ĚE ŇN ŘR ŠS ŤT ŽZ'); add('macron', 'āa ēe īı ōo ūu ĀA ĒE ĪI ŌO ŪU'); add('breve', 'ăa ğg ĂA ĞG ŭu ŬU'); add('dot', 'żz ėe ŻZ ĖE İI ċc ġg ĊC ĠG'); add('pair', 'őo űu ŐO ŰU'); add('cedilla', 'çc şs ÇC ŞS'); add('tail', 'ąa ęe įi ĄA ĘE ĮI ųu ŲU'); add('below', 'șs țt ȘS ȚT ķk ļl ņn ŗr ĢG ĶK ĻL ŅN ŖR'); add('over', 'ģg'); add('slip', 'ďd ťt ľl ĽL'); return t; })();
const NORMAL = ' ' + Object.keys(LETTERS).join('') + Object.keys(FIGURES).join('') + Object.keys(SIGNS).join('');
