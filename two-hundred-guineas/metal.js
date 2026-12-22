'use strict';
// A small WebGL2 renderer for machined parts: bevelled metal that mirrors a painted studio, one lamp, soft shadows.
const { sin, cos, abs, min, max, hypot, PI, round, floor } = Math, TAU = PI * 2;
const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a = 0, b = 1) => min(b, max(a, v));
const ease = t => { t = clamp(t); return t * t * (3 - 2 * t); }, rad = d => d * PI / 180;

/* ---- 4 by 4 matrices, column by column ---- */
const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; };
const UNIT = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
const pose = p => {
  const a = cos(p.rx), b = sin(p.rx), c = cos(p.ry), d = sin(p.ry), e = cos(p.rz), f = sin(p.rz), s = p.s, z = p.sz ?? 1; // sz stretches along the part's own length: springs
  return new Float32Array([c * e * s, c * f * s, -d * s, 0, (b * d * e - a * f) * s, (b * d * f + a * e) * s, b * c * s, 0, (a * d * e + b * f) * s * z, (a * d * f - b * e) * s * z, a * c * s * z, 0, p.x, p.y, p.z, 1]);
};
const thru = (m, p, w = 1) => [0, 1, 2, 3].map(r => m[r] * p[0] + m[4 + r] * p[1] + m[8 + r] * p[2] + m[12 + r] * w);
const unit = v => { const l = hypot(...v) || 1; return v.map(c => c / l); };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const facing = (eye, to, up = [0, 1, 0]) => {
  const z = unit([eye[0] - to[0], eye[1] - to[1], eye[2] - to[2]]), x = unit(cross(up, z)), y = cross(z, x);
  return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, eye), -dot(y, eye), -dot(z, eye), 1]);
};
const lens = (fov, asp, n, f) => { const t = 1 / Math.tan(fov / 2); return new Float32Array([t / asp, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0]); };
const flat = (r, n, f) => new Float32Array([1 / r, 0, 0, 0, 0, 1 / r, 0, 0, 0, 0, 2 / (n - f), 0, 0, 0, (f + n) / (n - f), 1]);

/* ---- outlines ---- */
const arc = (x, y, r, a, b, n = 16) => Array.from({ length: n + 1 }, (_, i) => { const t = lerp(a, b, i / n); return [x + r * cos(t), y + r * sin(t)]; });
const disc = (x, y, r, n = 48) => arc(x, y, r, 0, TAU, n).slice(0, -1);
const slab = (x0, y0, x1, y1, r = 0) => r ? [...arc(x1 - r, y0 + r, r, -PI / 2, 0, 6), ...arc(x1 - r, y1 - r, r, 0, PI / 2, 6), ...arc(x0 + r, y1 - r, r, PI / 2, PI, 6), ...arc(x0 + r, y0 + r, r, PI, PI * 1.5, 6)] : [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const area = q => q.reduce((s, p, i) => { const n = q[(i + 1) % q.length]; return s + p[0] * n[1] - n[0] * p[1]; }, 0) / 2;
const turn = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
const crossing = (a, b, c, d) => turn(a, b, c) * turn(a, b, d) < 0 && turn(c, d, a) * turn(c, d, b) < 0;

// Holes are joined to the outline by a bridge, then ears are clipped.
const same = (a, b) => abs(a[0] - b[0]) + abs(a[1] - b[1]) < 1e-9;
const tidy = q => { for (let i = 0; i < q.length && q.length > 3;) { const n = q.length, a = q[(i + n - 1) % n], b = q[i], c = q[(i + 1) % n]; if (same(a, b) || abs(turn(a, b, c)) < 1e-10) { q.splice(i, 1); i = max(0, i - 1); } else i++; } return q; };
function triangles(outer, holes) {
  let ring = [...outer]; const rest = holes.map(h => [...h]).sort((a, b) => max(...b.map(p => p[0])) - max(...a.map(p => p[0])));
  while (rest.length) {
    const h = rest.shift(), k = h.reduce((m, p, i) => p[0] > h[m][0] ? i : m, 0), from = h[k], walls = [ring, h, ...rest], n = ring.length;
    const clear = p => walls.every(q => q.every((a, i) => { const b = q[(i + 1) % q.length]; return a === p || b === p || a === from || b === from || !crossing(from, p, a, b); }));
    const inside = i => { const a = ring[(i + n - 1) % n], p = ring[i], c = ring[(i + 1) % n], l = turn(a, p, from) > 0, r = turn(p, c, from) > 0; return turn(a, p, c) > 0 ? l && r : l || r; }; // a corner met twice has two sides: enter by the right one
    const far = i => hypot(ring[i][0] - from[0], ring[i][1] - from[1]), j = ring.map((_, i) => i).sort((a, b) => far(a) - far(b)).find(i => inside(i) && clear(ring[i]));
    ring = [...ring.slice(0, j + 1), ...h.slice(k), ...h.slice(0, k + 1), ...ring.slice(j)];
  }
  const out = [], q = tidy(ring);
  while (q.length > 3) {
    const n = q.length, at = i => q[(i + n) % n], bent = q.map((p, i) => turn(at(i - 1), p, at(i + 1)) <= 0);
    let i = q.findIndex((b, i) => { const a = at(i - 1), c = at(i + 1); return !bent[i] && !q.some((p, k) => bent[k] && !same(p, a) && !same(p, b) && !same(p, c) && turn(a, b, p) > -1e-10 && turn(b, c, p) > -1e-10 && turn(c, a, p) > -1e-10); });
    if (i < 0) i = max(0, bent.indexOf(false)); out.push([at(i - 1), q[i], at(i + 1)]); q.splice(i, 1); tidy(q);
  }
  if (q.length === 3) out.push([...q]); return out;
}

/* ---- solids ---- */
class Solid {
  v = []; count = 0;
  face(ps, ns, us = [[0, 0], [1, 0], [1, 1], [0, 1]]) { for (const i of ps.length === 4 ? [0, 1, 2, 0, 2, 3] : [0, 1, 2]) { this.v.push(...ps[i], ...ns[i], ...us[i]); this.count++; } return this; }
  join(...s) { for (const o of s) { for (const n of o.v) this.v.push(n); this.count += o.count; } return this; }
  moved(p) { const m = pose({ x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, s: 1, ...p }), o = new Solid(); o.count = this.count; for (let i = 0; i < this.v.length; i += 8) { const a = thru(m, this.v.slice(i, i + 3)), n = unit(thru(m, this.v.slice(i + 3, i + 6), 0).slice(0, 3)); o.v.push(a[0], a[1], a[2], ...n, this.v[i + 6], this.v[i + 7]); } return o; }
}
const between = (a, b) => unit([a[0] + b[0], a[1] + b[1]]), SOFT = .78;
function cut(outer, z0, z1, bev = .03, holes = [], ends = [true, true]) {
  const S = new Solid(), rings = [area(outer) < 0 ? [...outer].reverse() : outer, ...holes.map(h => area(h) > 0 ? [...h].reverse() : h)], inner = [];
  for (const q of rings) {
    const n = q.length, e = q.map((p, i) => { const b = q[(i + 1) % n], l = hypot(b[0] - p[0], b[1] - p[1]) || 1; return [(b[1] - p[1]) / l, (p[0] - b[0]) / l]; });
    const like = i => e[(i + n - 1) % n][0] * e[i][0] + e[(i + n - 1) % n][1] * e[i][1];
    const inn = q.map((p, i) => { const a = e[(i + n - 1) % n], b = e[i], k = bev / max(1 + like(i), .4); return [p[0] - (a[0] + b[0]) * k, p[1] - (a[1] + b[1]) * k]; }); inner.push(inn);
    q.forEach((a, i) => {
      const j = (i + 1) % n, b = q[j], na = like(i) > SOFT ? between(e[(i + n - 1) % n], e[i]) : e[i], nb = like(j) > SOFT ? between(e[i], e[j]) : e[i], A = inn[i], B = inn[j], r = Math.SQRT1_2;
      S.face([[...a, z0 + bev], [...b, z0 + bev], [...b, z1 - bev], [...a, z1 - bev]], [[...na, 0], [...nb, 0], [...nb, 0], [...na, 0]]);
      if (bev) for (const [z, y, d] of [[z1 - bev, z1, 1], [z0 + bev, z0, -1]]) S.face([[...a, z], [...b, z], [...B, y], [...A, y]], [[na[0] * r, na[1] * r, d * r], [nb[0] * r, nb[1] * r, d * r], [nb[0] * r, nb[1] * r, d * r], [na[0] * r, na[1] * r, d * r]]);
    });
  }
  if (ends[0] || ends[1]) for (const t of triangles(inner[0], inner.slice(1))) for (const [z, d, on] of [[z1, 1, ends[1]], [z0, -1, ends[0]]]) if (on) S.face(t.map(p => [...p, z]), t.map(() => [0, 0, d]), t);
  return S;
}
const box = (x0, y0, z0, x1, y1, z1, bev = .03) => cut(slab(x0, y0, x1, y1), z0, z1, bev);
// Turned on a lathe round the z axis. The profile is [radius, z], walked with the outside on the right.
function lathe(pro, seg = 64, a0 = 0, a1 = TAU) {
  const S = new Solid(), n = pro.length, z = pro.map(p => p[1]), lo = min(...z), hi = max(...z), e = pro.slice(1).map((p, i) => { const l = hypot(p[0] - pro[i][0], p[1] - pro[i][1]) || 1; return [(p[1] - pro[i][1]) / l, (pro[i][0] - p[0]) / l]; });
  const at = (i, k) => k >= 0 && k < n - 1 && e[k][0] * e[i][0] + e[k][1] * e[i][1] > SOFT ? between(e[i], e[k]) : e[i];
  for (let i = 0; i < n - 1; i++) { const p = pro[i], q = pro[i + 1], na = at(i, i - 1), nb = at(i, i + 1);
    for (let s = 0; s < seg; s++) { const a = lerp(a0, a1, s / seg), b = lerp(a0, a1, (s + 1) / seg), ca = cos(a), sa = sin(a), cb = cos(b), sb = sin(b), va = (p[1] - lo) / (hi - lo || 1), vb = (q[1] - lo) / (hi - lo || 1);
      S.face([[p[0] * ca, p[0] * sa, p[1]], [p[0] * cb, p[0] * sb, p[1]], [q[0] * cb, q[0] * sb, q[1]], [q[0] * ca, q[0] * sa, q[1]]], [[na[0] * ca, na[0] * sa, na[1]], [na[0] * cb, na[0] * sb, na[1]], [nb[0] * cb, nb[0] * sb, nb[1]], [nb[0] * ca, nb[0] * sa, nb[1]]], [[a / TAU, va], [b / TAU, va], [b / TAU, vb], [a / TAU, vb]]); } }
  if (a1 - a0 < TAU - .001) { const q = pro.slice(0, -1); for (const t of triangles(area(q) < 0 ? [...q].reverse() : q, [])) for (const [a, d] of [[a0, -1], [a1, 1]]) S.face(t.map(p => [p[0] * cos(a), p[0] * sin(a), p[1]]), t.map(() => [-sin(a) * d, cos(a) * d, 0]), t); }
  return S;
}
const rod = (r, z0, z1, bev = .03, seg = 40) => lathe([[0, z0], [r - bev, z0], [r, z0 + bev], [r, z1 - bev], [r - bev, z1], [0, z1]], seg);
const pipe = (r, q, z0, z1, bev = .02, seg = 48, a0 = 0, a1 = TAU) => lathe([[q, z0], [r - bev, z0], [r, z0 + bev], [r, z1 - bev], [r - bev, z1], [q, z1], [q, z0]], seg, a0, a1);
function wire(path, r, seg = 10, caps = true) {
  const S = new Solid(), n = path.length, d = path.map((p, i) => unit([0, 1, 2].map(k => path[min(n - 1, i + 1)][k] - path[max(0, i - 1)][k])));
  let u = unit(cross(d[0], abs(d[0][1]) < .9 ? [0, 1, 0] : [1, 0, 0])); const ring = path.map((p, i) => { const k = dot(u, d[i]); u = unit([0, 1, 2].map(j => u[j] - d[i][j] * k)); const w = cross(d[i], u), rr = typeof r === 'function' ? r(i / (n - 1)) : r; return Array.from({ length: seg }, (_, s) => { const a = s / seg * TAU, c = [0, 1, 2].map(j => u[j] * cos(a) + w[j] * sin(a)); return [p.map((v, j) => v + c[j] * rr), c]; }); });
  for (let i = 0; i < n - 1; i++) for (let s = 0; s < seg; s++) { const t = (s + 1) % seg, a = ring[i][s], b = ring[i][t], c = ring[i + 1][t], e = ring[i + 1][s]; S.face([a[0], b[0], c[0], e[0]], [a[1], b[1], c[1], e[1]]); }
  if (caps) for (const [i, k] of [[0, -1], [n - 1, 1]]) for (let s = 0; s < seg; s++) S.face([path[i], ring[i][s][0], ring[i][(s + 1) % seg][0]], Array(3).fill(d[i].map(v => v * k)));
  return S;
}
const coil = (r, z0, z1, turns, t = .04) => wire(Array.from({ length: turns * 14 + 1 }, (_, i) => { const a = i / 14 * TAU; return [r * cos(a), r * sin(a), lerp(z0, z1, i / (turns * 14))]; }), t, 7);

/* ---- parts ---- */
const METAL = {
  brass: { c: [.83, .56, .2], m: 1, r: .3, b: 1 }, pale: { c: [.9, .7, .36], m: 1, r: .32, b: 1 }, steel: { c: [.6, .62, .65], m: 1, r: .26, b: 1 }, bright: { c: [.78, .8, .82], m: 1, r: .18, b: .5 }, blued: { c: [.12, .2, .46], m: 1, r: .24, b: .4 },
  iron: { c: [.17, .18, .21], m: 1, r: .46, b: 1.4 }, dark: { c: [.075, .08, .105], m: 1, r: .4, b: 1 }, copper: { c: [.86, .45, .3], m: 1, r: .32, b: 1 }, hole: { c: [.012, .012, .016], m: 0, r: .9, b: 0 }, wax: { c: [.42, .02, .018], m: 0, r: .34, b: 0 }, cord: { c: [.42, .3, .15], m: 0, r: .9, b: 0 },
};
class Part {
  constructor(solid, mat, ...kids) { Object.assign(this, { solid, mat: METAL[mat] || mat, kids, x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, s: 1, show: true, glow: 0, tex: null, w: UNIT }); }
  set(o) { return Object.assign(this, o); }
  add(...k) { this.kids.push(...k); return this; }
  walk(m, f) { if (!this.show) return; this.w = mul(m, pose(this)); if (this.solid) f(this); for (const k of this.kids) k.walk(this.w, f); }
  at(p = [0, 0, 0]) { return thru(this.w, p).slice(0, 3); }
}

/* ---- the studio ---- */
const VERT = `#version 300 es
layout(location=0) in vec3 p; layout(location=1) in vec3 n; layout(location=2) in vec2 u;
uniform mat4 world, view, proj, lamp; out vec3 P, N; out vec2 U; out vec3 O; out vec4 S;
void main() { vec4 w = world * vec4(p, 1.); P = w.xyz; N = mat3(world) * n; U = u; O = p; S = lamp * w; gl_Position = proj * view * w; }`;
const FRAG = `#version 300 es
precision highp float; precision highp sampler2DShadow;
in vec3 P, N; in vec2 U; in vec3 O; in vec4 S; out vec4 o;
uniform mat4 view; uniform vec3 eye, col, lit; uniform vec4 mat; uniform vec4 glow; uniform sampler2DShadow shade; uniform sampler2D tex; uniform float page, soft; uniform vec2 wide; uniform ivec2 taps;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float grain(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float sun(float r, int n) { vec3 q = S.xyz / S.w * .5 + .5; if (q.z > 1. || q.x < 0. || q.y < 0. || q.x > 1. || q.y > 1.) return 1.; float s = 0., a = hash(gl_FragCoord.xy * .37) * 6.283; for (int i = 0; i < n; i++) { float k = float(i) + .5, d = sqrt(k / float(n)) * r, t = k * 2.39996 + a; s += texture(shade, vec3(q.xy + d * vec2(cos(t), sin(t)), q.z - .0022)); } return s / float(n); }
float pane(vec3 r, vec3 c, vec2 h, float w) { vec3 x = normalize(cross(vec3(0, 1, 0), c)), y = cross(c, x); float t = dot(r, c); vec2 q = abs(vec2(dot(r, x), dot(r, y)) / max(t, .001)) - h; return (1. - smoothstep(-w, w, q.x)) * (1. - smoothstep(-w, w, q.y)) * smoothstep(0., .25, t); }
vec3 room(vec3 r, float k) {
  float w = .05 + k * 1.1; vec3 a = mix(vec3(.36, .25, .1), vec3(.5, .55, .62), smoothstep(-.5 - k, .5 + k, r.y)) * .62;
  a *= 1. - .6 * exp(-pow((r.y + .06) * 3.4, 2.)) * (1. - k);
  a += vec3(1., .97, .9) * 3.3 * pane(r, normalize(vec3(-.55, .8, .45)), vec2(.62, .3), w);
  a += vec3(.8, .9, 1.) * 1.5 * pane(r, normalize(vec3(1., .12, .3)), vec2(.13, .8), w);
  a += vec3(1., .95, .85) * .62 * pane(r, normalize(vec3(-.2, .25, 1.)), vec2(.75, .42), w + .15);
  a += vec3(1., .85, .6) * .5 * pane(r, normalize(vec3(-.9, -.35, .3)), vec2(.2, .5), w);
  return a; }
void main() {
  vec2 e = min(gl_FragCoord.xy, wide - gl_FragCoord.xy) / min(wide.x, wide.y); float edge = smoothstep(0., .06, e.x) * smoothstep(0., .06, e.y);
  if (page > .5) { float s = 1. - sun(soft, taps.x); o = vec4(vec3(.07, .045, .02), 1.) * s * .5 * smoothstep(0., .17, e.x) * smoothstep(0., .17, e.y); return; } // nothing ends abruptly at the edge of the picture
  vec3 n = normalize(N), V = normalize(eye - P); if (dot(n, V) < 0.) n = -n;
  float rough = mat.y; vec2 g = vec2(O.x * 3., (O.y + O.z * .7) * 95.); float far = max(fwidth(g.x), fwidth(g.y));
  float b = (grain(g) - .5) * mat.z * smoothstep(1.4, .3, far); n = normalize(n + vec3(.0, .1, .06) * b); rough = clamp(rough + (grain(O.xy * 1.7 + O.z) + grain(O.yx * 4.1 - O.z) - 1.) * .03 * mat.z, .06, 1.);
  vec4 t = texture(tex, U); vec3 base = mix(col, vec3(.02, .018, .025), t.a); float metal = mat.x * (1. - t.a); rough = mix(rough, .7, t.a);
  vec3 r = mat3(view) * reflect(-V, n), f0 = mix(vec3(.04), base, metal), f = f0 + (max(vec3(1. - rough), f0) - f0) * pow(1. - max(dot(n, V), 0.), 5.);
  float s = sun(.0016, taps.y), nl = max(dot(n, lit), 0.); vec3 h = normalize(V + lit); float a2 = pow(max(rough, .12), 4.), d = pow(max(dot(n, h), 0.), 2.) * (a2 - 1.) + 1.;
  vec3 c = room(r, rough) * f * mix(.4, 1., s) + f * min(a2 / (3.14159 * d * d), 14.) * nl * .5 * s;
  vec3 nv = mat3(view) * n; c += (1. - metal) * base * (mix(vec3(.3, .22, .12), vec3(.62, .66, .74), nv.y * .5 + .5) * .7 + nl * s * vec3(1.7, 1.6, 1.4));
  c = mix(c, glow.rgb * (.35 + dot(c, vec3(.5))), glow.a);
  c = c * (2.51 * c + .03) / (c * (2.43 * c + .59) + .14); o = vec4(pow(clamp(c, 0., 1.), vec3(1. / 2.2)), 1.) * edge; }`;
const DARK = `#version 300 es
layout(location=0) in vec3 p; uniform mat4 world, lamp; void main() { gl_Position = lamp * world * vec4(p, 1.); }`;
const NONE = `#version 300 es
precision mediump float; void main() {}`;

class Studio {
  static WANT = { antialias: true, alpha: true, premultipliedAlpha: true };
  rough = 0; // 0 is the fine picture; 1 and 2 are quicker, for machines without a graphics card while something moves; 3 is for the tests
  constructor() {
    // One hidden canvas draws every lock; each finished frame is handed over whole to the canvas on the page.
    const off = self.OffscreenCanvas && self.ImageBitmapRenderingContext && new OffscreenCanvas(16, 16), c = this.canvas = off && off.getContext('webgl2', Studio.WANT) ? off : document.createElement('canvas'); this.hand = c === off;
    const gl = this.gl = c.getContext('webgl2', Studio.WANT); if (!gl) throw new Error('This browser has no WebGL 2');
    this.ink = this.program(VERT, FRAG); this.cast = this.program(DARK, NONE); this.size = 1536;
    const t = this.shadow = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, this.size, this.size);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    const f = this.frame = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, t, 0); gl.drawBuffers([gl.NONE]); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    this.blank = this.picture(null); this.sheet = new Solid().face([[-1, -1, 0], [1, -1, 0], [1, 1, 0], [-1, 1, 0]], Array(4).fill([0, 0, 1])); gl.enable(gl.DEPTH_TEST); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  }
  program(v, f) {
    const gl = this.gl, p = gl.createProgram();
    for (const [k, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(k); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); }
    gl.linkProgram(p); const u = {}; for (let i = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) - 1; i >= 0; i--) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); } return { p, u };
  }
  picture(c) {
    const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    if (c) { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); const x = gl.getExtension('EXT_texture_filter_anisotropic'); if (x) gl.texParameterf(gl.TEXTURE_2D, x.TEXTURE_MAX_ANISOTROPY_EXT, 8); }
    else { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); } return t;
  }
  bind(s) {
    const gl = this.gl; if (s.vao) return gl.bindVertexArray(s.vao);
    gl.bindVertexArray(s.vao = gl.createVertexArray()); gl.bindBuffer(gl.ARRAY_BUFFER, s.buf = gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(s.v), gl.STATIC_DRAW); s.v = null;
    for (const [i, n, o] of [[0, 3, 0], [1, 3, 12], [2, 2, 24]]) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 32, o); }
  }
  drop(s) { if (s?.vao) { this.gl.deleteVertexArray(s.vao); this.gl.deleteBuffer(s.buf); s.vao = null; } }
  // cam: yaw, pitch, dist, fov, to, span (how much width must fit), back (how far behind the object the page lies), reach (radius for the lamp)
  shoot(root, cam, out, sharp = min(2, devicePixelRatio) * [1, .7, .5, .25][this.rough]) {
    const gl = this.gl, W = max(8, round(out.clientWidth * sharp)), H = max(8, round(out.clientHeight * sharp)), asp = W / H; if (gl.isContextLost()) return;
    if (this.canvas.width !== W || this.canvas.height !== H) { this.canvas.width = W; this.canvas.height = H; }
    const need = cam.span / asp, dist = max(cam.tall, need) / 2 / Math.tan(cam.fov / 2), cp = cos(cam.pitch), dir = [sin(cam.yaw) * cp, sin(cam.pitch), cos(cam.yaw) * cp], eye = cam.to.map((v, i) => v + dir[i] * dist);
    const view = facing(eye, cam.to), proj = lens(cam.fov, asp, dist * .12, dist * 3), list = []; if (cam.off) { proj[8] = -cam.off[0]; proj[9] = -cam.off[1]; }
    const back = [0, 1, 2].map(r => [view[r], view[4 + r], view[8 + r]]), world = v => [0, 1, 2].map(i => back[0][i] * v[0] + back[1][i] * v[1] + back[2][i] * v[2]);
    root.walk(UNIT, p => list.push(p)); const lit = unit(world(cam.lamp || [-.5, .72, .62])), R = cam.reach, lamp = mul(flat(R, .1, R * 6), facing(cam.to.map((v, i) => v + lit[i] * R * 3), cam.to, unit(world([.3, 1, 0]))));
    this.last = { m: mul(proj, view), W, H };
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.frame); gl.viewport(0, 0, this.size, this.size); gl.clear(gl.DEPTH_BUFFER_BIT); gl.disable(gl.BLEND); gl.useProgram(this.cast.p); gl.uniformMatrix4fv(this.cast.u.lamp, false, lamp); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.5, 2);
    for (const p of list) { if (p.ghost) continue; gl.uniformMatrix4fv(this.cast.u.world, false, p.w); this.bind(p.solid); gl.drawArrays(gl.TRIANGLES, 0, p.solid.count); } gl.disable(gl.POLYGON_OFFSET_FILL);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); const { p: prog, u } = this.ink; gl.useProgram(prog);
    for (const [k, v] of [['view', view], ['proj', proj], ['lamp', lamp]]) gl.uniformMatrix4fv(u[k], false, v); gl.uniform2f(u.wide, W, H); gl.uniform2i(u.taps, [28, 14, 8, 3][this.rough], [8, 5, 3, 1][this.rough]); gl.uniform3fv(u.eye, eye); gl.uniform3fv(u.lit, lit); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.shadow); gl.uniform1i(u.shade, 0); gl.activeTexture(gl.TEXTURE1); gl.uniform1i(u.tex, 1); gl.bindTexture(gl.TEXTURE_2D, this.blank);
    if (cam.back !== null) { const h = Math.tan(cam.fov / 2) * (dist + cam.back) * 1.25, at = world([0, 0, -cam.back]), m = new Float32Array(16), s = [world([h * asp, 0, 0]), world([0, h, 0]), world([0, 0, 1])]; s.forEach((v, c) => v.forEach((n, r) => m[c * 4 + r] = n)); cam.to.forEach((v, i) => m[12 + i] = v + at[i]); m[15] = 1;
      gl.enable(gl.BLEND); gl.depthMask(false); gl.uniform1f(u.page, 1); gl.uniform1f(u.soft, cam.soft ?? .02); gl.uniformMatrix4fv(u.world, false, m); this.bind(this.sheet); gl.drawArrays(gl.TRIANGLES, 0, 6); gl.disable(gl.BLEND); gl.depthMask(true); }
    gl.uniform1f(u.page, 0);
    for (const p of list) { gl.uniformMatrix4fv(u.world, false, p.w); gl.uniform3fv(u.col, p.mat.c); gl.uniform4f(u.mat, p.mat.m, p.mat.r, p.mat.b, 0); gl.uniform4f(u.glow, ...(p.tint || [1.6, .28, .2]), p.glow); gl.bindTexture(gl.TEXTURE_2D, p.tex || this.blank); this.bind(p.solid); gl.drawArrays(gl.TRIANGLES, 0, p.solid.count); }
    if (this.hand) (out.sheet ||= out.getContext('bitmaprenderer')).transferFromImageBitmap(this.canvas.transferToImageBitmap());
    else { out.width = W; out.height = H; (out.sheet ||= out.getContext('2d')).drawImage(this.canvas, 0, 0); }
    return this.last;
  }
}
// Where a point of the scene falls on a canvas, in CSS pixels.
const onscreen = (shot, p, el) => { const q = thru(shot.m, p); return [(q[0] / q[3] * .5 + .5) * el.clientWidth, (.5 - q[1] / q[3] * .5) * el.clientHeight]; };
