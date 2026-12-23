// Folding a sheet of A4 into a boat. Every facet remembers where it lay on the sheet, so whatever is drawn there before folding turns up
// in its right place on the boat. Lengths in millimetres; x to the right, y up, z towards the reader. Works in the browser and in Node.
(function (root) {
  'use strict';
  const W = 210, H = 297, Q = 105, HALF = 148.5, D = Q * Math.SQRT2 / 2, S = Math.SQRT1_2; // Q: height of the hat. D: height of the small triangle, 74.2 mm
  // ---- small plane geometry
  const mul = (m, p) => [m[0] * p[0] + m[2] * p[1] + m[4], m[1] * p[0] + m[3] * p[1] + m[5]]; // m: [a b c d e f] as in a canvas
  const join = (n, m) => [n[0] * m[0] + n[2] * m[1], n[1] * m[0] + n[3] * m[1], n[0] * m[2] + n[2] * m[3], n[1] * m[2] + n[3] * m[3], n[0] * m[4] + n[2] * m[5] + n[4], n[1] * m[4] + n[3] * m[5] + n[5]]; // first m, then n
  const mirror = (px, py, dx, dy) => { const l = Math.hypot(dx, dy), c = dx / l, s = dy / l, a = c * c - s * s, b = 2 * c * s; return [a, b, b, -a, px - a * px - b * py, py - b * px + a * py]; };
  function clip(poly, m, px, py, nx, ny) { const out = [], n = poly.length, at = p => { const q = mul(m, p); return (q[0] - px) * nx + (q[1] - py) * ny; }; for (let i = 0; i < n; i++) { const a = poly[i], b = poly[(i + 1) % n], u = at(a), v = at(b); if (u >= -1e-6) out.push(a); if (u > 1e-6 && v < -1e-6 || u < -1e-6 && v > 1e-6) { const t = u / (u - v); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } } let area = 0; for (let i = 0; i < out.length; i++) { const a = out[i], b = out[(i + 1) % out.length]; area += a[0] * b[1] - a[1] * b[0]; } return out.length > 2 && Math.abs(area) > .5 ? out : null; }

  // a facet: uv = its corners on the sheet; m = where the sheet's plane lies now; z = place in the pile; w = 1 in front of the pocket, -1 behind it;
  // up = 1 when the sheet's face looks at the reader; flap = 1 for the two points that end up as bow and stern
  const start = () => [{ uv: [[0, 0], [W, 0], [W, H], [0, H]], m: [1, 0, 0, -1, -Q, HALF], z: 0, w: 1, up: 1, flap: 0 }];
  /** folds part of the pile. move: { p, d (crease), n (towards the moving side), pick, to: 1 front or -1 behind } */
  function fold(pile, moves) {
    const still = [], gone = moves.map(() => []);
    for (const f of pile) { let rest = f; for (let k = 0; k < moves.length && rest; k++) { const v = moves[k]; if (v.pick && !v.pick(f)) continue; const go = clip(rest.uv, rest.m, v.p[0], v.p[1], v.n[0], v.n[1]); if (!go) continue; gone[k].push({ ...rest, uv: go }); const left = clip(rest.uv, rest.m, v.p[0], v.p[1], -v.n[0], -v.n[1]); rest = left && { ...rest, uv: left }; } if (rest) still.push(rest); }
    const parts = [...still.map(f => ({ ...f, k: -1 })), ...gone.flatMap((l, k) => l.map(f => ({ ...f, k })))], top = Math.max(...pile.map(f => f.z)), low = Math.min(...pile.map(f => f.z)), after = still.map(f => ({ ...f }));
    moves.forEach((v, k) => { const r = mirror(...v.p, ...v.d), l = gone[k], hi = Math.max(...l.map(f => f.z)), lo = Math.min(...l.map(f => f.z)); for (const f of l) after.push({ ...f, m: join(r, f.m), up: -f.up, w: v.to, z: v.to > 0 ? top + 1 + hi - f.z : low - 1 - (f.z - lo), flap: v.flap ? 1 : f.flap }); });
    return { kind: 'fold', parts, moves, after };
  }
  /** opens the pocket of a triangle whose point is at 0,0 and flattens it the other way */
  function squash(pile) {
    const parts = []; for (const f of pile) for (const s of [-1, 1]) { const uv = clip(f.uv, f.m, 0, 0, s, 0); if (uv) parts.push({ ...f, uv, s }); }
    const after = parts.map(f => { const e0 = [f.s * S, -S], m = [[e0[0], e0[1]], [0, -1]], to = [[0, -1], [f.w > 0 ? -S : S, -S]], det = m[0][0] * m[1][1] - m[1][0] * m[0][1], inv = [m[1][1] / det, -m[0][1] / det, -m[1][0] / det, m[0][0] / det], t = [to[0][0] * inv[0] + to[1][0] * inv[1], to[0][1] * inv[0] + to[1][1] * inv[1], to[0][0] * inv[2] + to[1][0] * inv[3], to[0][1] * inv[2] + to[1][1] * inv[3], 0, 0], flips = t[0] * t[3] - t[1] * t[2] < 0; return { ...f, m: join(t, f.m), up: flips ? -f.up : f.up, z: f.s * (100 + f.w * f.z), w: f.s }; });
    const { s, ...none } = {}; return { kind: 'squash', parts, after: after.map(({ s: _, ...f }) => f) };
  }
  const flat = (y, to, pick, flap) => ({ p: [0, y], d: [1, 0], n: [0, -1], to, pick, flap });
  const slope = (s, to, pick) => ({ p: [0, 0], d: [s, -1], n: [s, 1], to, pick }); // the slanted edge of the hat, left (-1) or right (1)

  /** all the steps, each { kind, parts, moves, after } or, for the last, the pile before the pull */
  function steps() {
    const out = []; let pile = start(); const go = s => { out.push(s); pile = s.after; };
    go(fold(pile, [{ p: [0, 0], d: [1, 0], n: [0, 1], to: 1 }])); pile.forEach(f => f.w = f.z > 0 ? 1 : -1);
    go(fold(pile, [slope(-1, 1), slope(1, 1)])); pile.forEach(f => { f.w = f.w; });
    go(fold(pile, [flat(-Q, 1, f => f.w > 0)])); go(fold(pile, [slope(-1, -1, f => f.w > 0), slope(1, -1, f => f.w > 0)]));
    go(fold(pile, [flat(-Q, -1, f => f.w < 0)])); go(fold(pile, [slope(-1, 1, f => f.w < 0), slope(1, 1, f => f.w < 0)]));
    go(squash(pile)); go(fold(pile, [flat(-D, -1, f => f.w < 0, 1)])); go(fold(pile, [flat(-D, 1, f => f.w > 0, 1)])); go(squash(pile));
    out.pile = pile; return out;
  }
  /** a point of a part, at progress t of its step, in space */
  function pose(step, t) {
    if (step.kind === 'fold') { const turns = step.moves.map(v => { const l = Math.hypot(...v.d), c = v.d[0] / l, s = v.d[1] / l, a = Math.PI * t; return (x, y) => { const X = x - v.p[0], Y = y - v.p[1], along = X * c + Y * s, off = -X * s + Y * c; return [v.p[0] + along * c - off * Math.cos(a) * s, v.p[1] + along * s + off * Math.cos(a) * c, v.to * Math.abs(off) * Math.sin(a)]; }; }); return (f, x, y) => f.k < 0 ? [x, y, 0] : turns[f.k](x, y); }
    const al = Math.PI / 4 * (1 - t), be = Math.acos(Math.min(1, S / Math.cos(al))), fi = -Math.PI / 2 * t, c = Math.cos(fi), s = Math.sin(fi); // two pairs of rays from the point: one closes while the other opens, always 45 degrees apart
    return (f, x, y) => { const a = Math.abs(x) / S, b = -y - a * S, X = f.s * a * Math.sin(al), Y = -a * Math.cos(al) - b * Math.cos(be), Z = f.w * b * Math.sin(be); return [X * c + Z * s, Y, -X * s + Z * c]; };
  }

  // ---- the last gesture: the two points are pulled apart and the paper bends. Eight stiff triangles, finely meshed and hinged along the folds.
  // The square before the pull: A on top, M left and right, P below (one in front, one behind), T the two points, lying on A
  const N = 6, side = D, C = { A: [0, 0], T: [0, 0], M: [-S, -S], P: [0, -Math.SQRT2] };
  function mesh() {
    const key = new Map(), points = [], tris = []; const put = (k, x, y) => { if (!key.has(k)) { key.set(k, points.length); points.push([x, y]); } return key.get(k); };
    for (const flap of [0, 1]) for (const sx of [-1, 1]) for (const sy of [1, -1]) { const at = {}, top = flap ? 'T' : 'A', name = (i, j, l) => i === N ? (flap ? 'T' + sx : 'A') : j === N ? 'M' + sx : l === N ? 'P' + sy : l === 0 ? top + 'M' + sx + ',' + i : i === 0 ? 'MP' + sx + sy + ',' + j : j === 0 ? (flap ? 'TP' + sx + sy : 'AP' + sy) + ',' + i : [flap, sx, sy, i, j].join();
      for (let i = 0; i <= N; i++) for (let j = 0; i + j <= N; j++) { const l = N - i - j; at[i + ',' + j] = put(name(i, j, l), (C.M[0] * j / N) * -sx, (C.M[1] * j + C.P[1] * l) / N); }
      for (let i = 0; i < N; i++) for (let j = 0; i + j < N; j++) { tris.push({ v: [at[i + ',' + j], at[(i + 1) + ',' + j], at[i + ',' + (j + 1)]], flap, sx, sy }); if (i + j < N - 1) tris.push({ v: [at[(i + 1) + ',' + j], at[(i + 1) + ',' + (j + 1)], at[i + ',' + (j + 1)]], flap, sx, sy }); } }
    return { points, tris, key, N, side };
  }
  /** where the points of the mesh are when the pull has gone from 0 to 1; the table holds a quarter, the rest is mirrored */
  let whole = null;
  function bent(t) {
    if (!whole) { const { key } = mesh(), n = key.size, take = [], F = root.Fold.PULL; const at = new Map(F.names.map((k, i) => [k, i])), flip = (k, fx, fy) => { const f = v => fx ? -v : +v, g = v => fy ? -v : +v; let m; if (k === 'A') return k; if (m = /^([TM])(-?1)$/.exec(k)) return m[1] + f(m[2]); if (m = /^P(-?1)$/.exec(k)) return 'P' + g(m[1]); if (m = /^([TA]M)(-?1),(\d+)$/.exec(k)) return m[1] + f(m[2]) + ',' + m[3]; if (m = /^([MT]P)(-?1)(-?1),(\d+)$/.exec(k)) return m[1] + f(m[2]) + g(m[3]) + ',' + m[4]; if (m = /^AP(-?1),(\d+)$/.exec(k)) return 'AP' + g(m[1]) + ',' + m[2]; m = /^(\d),(-?1),(-?1),(.*)$/.exec(k); return [m[1], f(m[2]), g(m[3]), m[4]].join(); };
      for (const k of key.keys()) for (const [fx, fy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const i = at.get(flip(k, fx, fy)); if (i !== undefined) { take.push([i, fx ? -1 : 1, fy ? -1 : 1]); break; } } if (take.length !== n) throw new Error('the table of the pull does not fit the mesh'); whole = take; }
    const F = root.Fold.PULL, v = t * F.keys.at(-1); let k = 0; while (k < F.keys.length - 2 && v > F.keys[k + 1]) k++; const u = Math.max(0, Math.min(1, (v - F.keys[k]) / (F.keys[k + 1] - F.keys[k]))), a = F.frames[k], b = F.frames[k + 1]; return whole.map(([i, sx, sz]) => [0, 1, 2].map(q => (a[3 * i + q] + (b[3 * i + q] - a[3 * i + q]) * u) / 1000 * (q === 0 ? sx : q === 2 ? -sz : 1))) /* the table looks at the boat from behind */;
  }
  root.Fold = { W, H, Q, D, steps, pose, mul, clip, mesh, bent };
})(typeof globalThis !== 'undefined' ? globalThis : this);
