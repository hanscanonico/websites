'use strict';
/* A pen: its nib, the way it is moved, and the mark that leaves. Units are thousandths of the type size, with y upwards. */
const TAU = Math.PI * 2, rad = d => d * Math.PI / 180, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t;

/* ---- the nib ----
   A flat shape pressed on the paper: wide by thick, turned by angle, with round or square corners.
   flex is extra: how far a pointed nib spreads, on each side, when the pen is pulled downwards. */
class Nib {
  constructor({ wide, thick, angle = 0, corner = 0, flex = 0 }) { const a = rad(angle); this.a = wide / 2; this.b = Math.min(wide, thick) / 2; this.cos = Math.cos(a); this.sin = Math.sin(a); this.p = 2 / (1 - corner * .88); this.q = this.p / (this.p - 1); this.flex = flex; }
  /* the point of the nib that sticks out furthest in the direction (u, v) */
  edge(u, v) {
    const { a, b, cos, sin, p, q } = this, s = u * cos + v * sin, t = v * cos - u * sin, g = (a * Math.abs(s)) ** q, h = (b * Math.abs(t)) ** q, X = Math.sign(s) * a * (g / (g + h)) ** (1 / p), Y = Math.sign(t) * b * (h / (g + h)) ** (1 / p);
    return [X * cos - Y * sin, X * sin + Y * cos];
  }
  reach(u, v) { const [x, y] = this.edge(u, v); return x * u + y * v; }
  swell(f) { const down = Math.max(0, -Math.sin(f)); return this.flex * down * down * (1.6 - .6 * down); } // f: the way the pen is going
}

/* ---- the way ---- lines and curves, one after another without lifting the pen */
const cut = (c, t0, t1) => { // the part of a curve between t0 and t1
  const at = (a, b, d, e, t) => { const u = 1 - t; return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * d + t * t * t * e; }, sl = (a, b, d, e, t) => { const u = 1 - t; return 3 * (u * u * (b - a) + 2 * u * t * (d - b) + t * t * (e - d)); }, h = (t1 - t0) / 3, r = [];
  for (const i of [0, 1]) { const [a, b, d, e] = [c[i], c[i + 2], c[i + 4], c[i + 6]], p = at(a, b, d, e, t0), q = at(a, b, d, e, t1); r[i] = p; r[i + 2] = p + sl(a, b, d, e, t0) * h; r[i + 4] = q - sl(a, b, d, e, t1) * h; r[i + 6] = q; } return r;
};
class Way {
  constructor(k = .5523) { this.k = k; this.s = []; }
  m(x, y) { this.x = x; this.y = y; return this; }
  l(x, y) { if (Math.hypot(x - this.x, y - this.y) > .01) this.s.push([this.x, this.y, x, y]); return this.m(x, y); }
  c(a, b, c, d, x, y) { this.s.push([this.x, this.y, a, b, c, d, x, y]); return this.m(x, y); }
  /* part of a bowl that touches l, r, b and t. q counts quarter turns from the right: 1 is the top, 2 the left, 3 the bottom. */
  o(l, r, b, t, q0, q1, cx = (l + r) / 2, cy = (b + t) / 2) {
    const k = this.k, Q = [[r, cy], [cx, t], [l, cy], [cx, b]], quarter = i => { const j = ((i % 4) + 4) % 4, [x0, y0] = Q[j], [x1, y1] = Q[(j + 1) % 4], up = j % 2 === 0; return up ? [x0, y0, x0, mix(y0, y1, k), mix(x1, x0, k), y1, x1, y1] : [x0, y0, mix(x0, x1, k), y0, x1, mix(y1, y0, k), x1, y1]; };
    const parts = []; if (q1 > q0) for (let i = Math.floor(q0); i < q1; i++) parts.push(cut(quarter(i), Math.max(0, q0 - i), Math.min(1, q1 - i)));
    else for (let i = Math.ceil(q0) - 1; i + 1 > q1; i--) { const c = cut(quarter(i), Math.max(0, q1 - i), Math.min(1, q0 - i)); parts.push([c[6], c[7], c[4], c[5], c[2], c[3], c[0], c[1]]); }
    if (this.x === undefined) this.m(parts[0][0], parts[0][1]); else this.l(parts[0][0], parts[0][1]); for (const c of parts) this.c(...c.slice(2)); return this;
  }
  map(f) { const w = new Way(this.k); w.s = this.s.map(c => { const r = []; for (let i = 0; i < c.length; i += 2) r.push(...f(c[i], c[i + 1])); return r; }); return w; }
  back() { const w = new Way(this.k); w.s = this.s.map(c => { const r = []; for (let i = c.length - 2; i >= 0; i -= 2) r.push(c[i], c[i + 1]); return r; }).reverse(); return w; } // the same way, walked from the other end
  soft() { const w = new Way(this.k); w.s = this.s.map(c => c.length > 4 ? c : [c[0], c[1], mix(c[0], c[2], 1 / 3), mix(c[1], c[3], 1 / 3), mix(c[0], c[2], 2 / 3), mix(c[1], c[3], 2 / 3), c[2], c[3]]); return w; } // straight lines that can be bent
  long() { return this.s.map(c => { if (c.length < 5) return Math.hypot(c[2] - c[0], c[3] - c[1]); let d = 0, x = c[0], y = c[1]; for (let i = 1; i <= 10; i++) { const [, , , , , , p, q] = cut(c, 0, i / 10); d += Math.hypot(p - x, q - y); x = p; y = q; } return d; }); }
  upto(f) { const L = this.long(), w = new Way(this.k); let left = f * L.reduce((a, b) => a + b, 0); for (let i = 0; i < L.length && left > 0; i++) { const t = Math.min(1, left / L[i]), c = this.s[i]; w.s.push(t === 1 ? c : c.length < 5 ? [c[0], c[1], mix(c[0], c[2], t), mix(c[1], c[3], t)] : cut(c, 0, t)); left -= L[i]; } return w; } // the first part of it
}

/* ---- the mark ----
   Walk along the way, and at each step ask the nib which of its points sticks out furthest to the left and to the right.
   Returns one closed outline: [x, y, on] where on = 0 marks the handle of a curve, as in a TrueType file. */
const TURN = rad(24);
function ink(way, nib) {
  const steps = []; // [x, y, heading, tangent left, tangent right, joined to the last one by a curve, straight]
  const spread = (f, flat) => { const w = nib.swell(f), u = -Math.sin(f), v = Math.cos(f); return w < .01 ? [0, 0] : flat ? [w / u, 0] : [u * w, v * w]; }; // how far the nib opens to the left. A straight stroke ends level with the line it stands on
  const side = (x, y, f, s, flat) => { const [a, b] = nib.edge(-Math.sin(f) * s, Math.cos(f) * s), [u, v] = spread(f, flat); return [x + a + u * s, y + b + v * s]; };
  for (const c of way.s) {
    if (c.length < 5) { const f = Math.atan2(c[3] - c[1], c[2] - c[0]); steps.push([c[0], c[1], f, f, f, 0, 1], [c[2], c[3], f, f, f, 1, 1]); continue; }
    const at = t => { const u = 1 - t, r = [0, 0, 0, 0]; for (const i of [0, 1]) { r[i] = u * u * u * c[i] + 3 * u * u * t * c[i + 2] + 3 * u * t * t * c[i + 4] + t * t * t * c[i + 6]; r[i + 2] = u * u * (c[i + 2] - c[i]) + 2 * u * t * (c[i + 4] - c[i + 2]) + t * t * (c[i + 6] - c[i + 4]); } return [r[0], r[1], Math.atan2(r[3], r[2])]; };
    const n = 24, turn = [0]; let last = at(.0005)[2]; for (let i = 1; i <= n; i++) { const f = at(Math.min(.9995, i / n))[2]; turn.push(turn[i - 1] + Math.abs(Math.atan2(Math.sin(f - last), Math.cos(f - last)))); last = f; }
    const N = Math.max(2, Math.ceil(turn[n] / TURN)); let j = 0;
    for (let i = 0; i <= N; i++) {
      const want = turn[n] * i / N; while (j < n - 1 && turn[j + 1] < want) j++; const t = i === 0 ? 0 : i === N ? 1 : turn[n] < .02 ? i / N : (j + clamp((want - turn[j]) / (turn[j + 1] - turn[j] || 1), 0, 1)) / n, e = .004, a = at(clamp(t, .0005, .9995)), t0 = Math.max(.0005, t - e), t1 = Math.min(.9995, t + e), p = at(t0), q = at(t1), P = at(t);
      const tan = s => { if (!nib.flex) return a[2]; const [x0, y0] = side(...p, s), [x1, y1] = side(...q, s), f = Math.atan2(y1 - y0, x1 - x0); return Math.cos(f - a[2]) < 0 ? a[2] : f; }; steps.push([P[0], P[1], a[2], tan(1), tan(-1), i ? 1 : 0, 0]);
    }
  }
  if (!steps.length) return [];
  const out = [], put = (x, y) => { const l = out[out.length - 1]; if (!l || Math.abs(l[0] - x) > .05 || Math.abs(l[1] - y) > .05) out.push([x, y, 1]); };
  const bend = (x, y, f0, f1) => { // join two points with a curve that leaves along f0 and arrives along f1
    const l = out[out.length - 1], d = Math.cos(f0) * Math.sin(f1) - Math.sin(f0) * Math.cos(f1), dx = x - l[0], dy = y - l[1]; if (Math.abs(d) < .03) return put(x, y);
    const a = (dx * Math.sin(f1) - dy * Math.cos(f1)) / d, b = (dy * Math.cos(f0) - dx * Math.sin(f0)) / d; if (a > .02 && b > .02 && a < 3 * Math.hypot(dx, dy) && b < 3 * Math.hypot(dx, dy)) out.push([l[0] + a * Math.cos(f0), l[1] + a * Math.sin(f0), 0]); put(x, y); };
  const swing = (x, y, f0, by, w) => { const n = Math.max(1, Math.ceil(Math.abs(by) / rad(30))); for (let i = 1; i <= n; i++) { const f = f0 + by * i / n, u = -Math.sin(f), v = Math.cos(f), [a, b] = nib.edge(u, v), g = f0 + by * (i - 1) / n; if (by < 0) bend(x + a + w[0], y + b + w[1], g, f); else put(x + a + w[0], y + b + w[1]); } }; // the nib turning on the spot
  const run = (list, s) => { // along one side of the way
    list.forEach((p, i) => {
      const f = s > 0 ? p[2] : p[2] + Math.PI, [x, y] = side(p[0], p[1], p[2], s, p[6]), t = s > 0 ? p[3] : p[4] + Math.PI, q = list[i - 1]; if (!q) return put(x, y);
      const joined = s > 0 ? p[5] : q[5]; if (joined) return bend(x, y, s > 0 ? q[3] : q[4] + Math.PI, t);
      const g = s > 0 ? q[2] : q[2] + Math.PI, by = Math.atan2(Math.sin(f - g), Math.cos(f - g)); if (Math.abs(by) > .01) { const w = spread(q[2], q[6]); swing(p[0], p[1], g, by, [w[0] * s, w[1] * s]); } put(x, y); // a corner
    }); };
  const cap = (p, f, s) => { const w = spread(p[2], p[6]), u = w[0] * s, v = w[1] * s; swing(p[0], p[1], f, -Math.PI / 2, [u, v]); if (u || v) { const [a, b] = nib.edge(Math.cos(f), Math.sin(f)); put(p[0] + a - u, p[1] + b - v); } swing(p[0], p[1], f - Math.PI / 2, -Math.PI / 2, [-u, -v]); };
  run(steps, 1); cap(steps[steps.length - 1], steps[steps.length - 1][2], 1); run(steps.slice().reverse(), -1); cap(steps[0], steps[0][2] + Math.PI, -1);
  const a = out[0], z = out[out.length - 1]; if (out.length > 2 && z[2] && Math.abs(a[0] - z[0]) < .05 && Math.abs(a[1] - z[1]) < .05) out.pop(); return out;
}
/* outline to canvas, turned the right way up */
function lay(pen, o, x = 0, y = 0, k = 1) {
  if (!o.length) return; const X = p => x + p[0] * k, Y = p => y - p[1] * k; pen.moveTo(X(o[0]), Y(o[0]));
  for (let i = 1; i <= o.length; i++) { const p = o[i % o.length]; if (p[2]) pen.lineTo(X(p), Y(p)); else { const q = o[(i + 1) % o.length]; pen.quadraticCurveTo(X(p), Y(p), X(q), Y(q)); i++; } } pen.closePath();
}
