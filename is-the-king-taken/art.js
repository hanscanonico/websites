/* Shapes: the three men and the patterns of the board, drawn after the sketch in Linnaeus's notebook. */
const { sin, cos, PI, hypot, min, max, abs, round, floor, ceil, atan2 } = Math;
const n1 = v => +v.toFixed(1), pt = (x, y) => n1(x) + ' ' + n1(y), poly = a => 'M' + a.map(p => pt(...p)).join('L') + 'Z';

/* The men stand on 0, 0 and one square is 100 wide. Each is a silhouette and its two faces, left and right, which take turns being in the light. */
const MEN = (() => {
  const both = (l, r) => ({ left: l.map(poly).join(''), right: r.map(poly).join(''), all: [...l, ...r].map(poly).join('') });
  // a block with a face to the left of m and a side to the right of it
  const block = (x0, m, x1, y0, y1, tilt = 0) => [[[x0, -y0], [m, -y0], [m, -y1], [x0, -y1]], [[m, -y0], [x1, -y0 - tilt], [x1, -y1 - tilt], [m, -y1]]];
  const stack = parts => both(parts.map(p => p[0]), parts.map(p => p[1]));
  return {
    K: stack([ // the king: a tower with three collars and a pointed roof
      [[[-25, 0], [6, 0], [4, -19], [4, -30], [-9, -30], [-10, -18]], [[6, 0], [25, 0], [11, -16], [10, -30], [4, -30], [4, -19]]],
      block(-19, 5, 20, 30, 41), block(-7, 3, 8, 41, 57), block(-21, 5, 22, 57, 70), block(-10, 3, 11, 70, 79), block(-16, 4, 17, 79, 87),
      [[[-11, -87], [3, -87], [0, -114]], [[3, -87], [12, -87], [0, -114]]]]),
    S: stack([ // a Swede: a spike on a small foot
      [[[-17, 0], [4, 0], [3, -17], [-10, -17]], [[4, 0], [17, 0], [11, -17], [3, -17]]],
      block(-5, 2, 5, 17, 26),
      [[[-15, -26], [4, -26], [1, -90]], [[4, -26], [15, -26], [1, -90]]]]),
    M: stack([ // a Muscovite: a fork on a bent neck
      block(-20, 7, 18, 0, 16),
      [[[-17, -16], [0, -16], [0, -26], [6, -40], [-15, -40], [-17, -28]], [[0, -16], [8, -16], [8, -26], [19, -40], [6, -40], [0, -26]]],
      [[[-15, -40], [6, -40], [5, -60], [-13, -94]], [[6, -40], [19, -40], [25, -90], [5, -60]]]]),
  };
})();

/* Leaves. A leaf is a curved teardrop: thin where it leaves the stem, round at the end. a is where it points, bend how far it curls. */
function leaf(x, y, a, len, fat = .3, bend = .5) {
  const p = [], q = [], n = 14; let cx = x, cy = y;
  for (let i = 0; i <= n; i++) { const t = i / n, h = a + bend * (t - .15) * 1.6, w = len * fat * (sin(PI * t ** 1.7) * .92 + .03) * .5; p.push([cx - sin(h) * w, cy + cos(h) * w]); q.push([cx + sin(h) * w, cy - cos(h) * w]); cx += cos(h) * len / n; cy += sin(h) * len / n; }
  return smooth([...p, ...q.reverse()]);
}
function smooth(p) { let d = 'M' + pt((p[0][0] + p.at(-1)[0]) / 2, (p[0][1] + p.at(-1)[1]) / 2); for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; d += 'Q' + pt(...a) + ' ' + pt((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } return d + 'Z'; }
// A stem that curls up, with leaves on its outer side.
function scroll(x, y, a, size, turn = 1, leaves = 6, thick = .05) {
  const out = [], l = [], r = [], n = 60; let cx = x, cy = y, h = a; const at = [];
  for (let i = 0; i <= n; i++) { const t = i / n, w = size * thick * (1 - t * .72); l.push([cx - sin(h) * w, cy + cos(h) * w]); r.push([cx + sin(h) * w, cy - cos(h) * w]); at.push([cx, cy, h, t]); const s = size * 2.7 / n * (1 - t * .62); cx += cos(h) * s; cy += sin(h) * s; h += turn * (.022 + t * .128); }
  out.push(smooth([...l, ...r.reverse()])); const e = at.at(-1), k = size * thick * 1.9; out.push(`M${pt(e[0] - k, e[1])}a${n1(k)} ${n1(k)} 0 1 0 ${n1(k * 2)} 0a${n1(k)} ${n1(k)} 0 1 0 ${n1(-k * 2)} 0Z`);
  for (let i = 0; i < leaves; i++) { const [px, py, ph, t] = at[round(n * (.1 + .62 * i / max(1, leaves - 1)))]; out.push(leaf(px, py, ph - turn * (.75 - t * .1), size * (.86 - t * .5), .34, -turn * .75)); if (i % 2) out.push(leaf(px, py, ph + turn * .7, size * (.4 - t * .2), .4, turn * .5)); }
  return out.join('');
}

/* The squares. Each pattern fills -50 to 50. */
const TILES = (() => {
  const mirror = f => f(1) + f(-1);
  return {
    mid: leaf(0, 40, -PI / 2, 80, .2, 0) + mirror(s => leaf(s * 5, 40, -PI / 2 + s * .36, 72, .2, s * .36) + leaf(s * 8, 41, -PI / 2 + s * .86, 43, .27, s * .5) + leaf(s * 11, 42, -PI / 2 + s * 1.5, 32, .3, -s * .5)),
    side: [[-1.5, 80, .19, .28], [-1.13, 90, .19, .2], [-.76, 94, .19, 0], [-.4, 84, .2, -.25], [-.06, 72, .21, -.3]].map(([a, l, f, b]) => leaf(-39 + cos(a) * 9, 40 + sin(a) * 9, a, l - 9, f, b)).join(''),
    in: [1, -1].map(v => [-.62, 0, .62].map(a => leaf(sin(a) * 4 * v, -v * 6, -v * PI / 2 + a, 40, .28, a * .8)).join('')).join('') + mirror(s => leaf(s * 8, 0, s > 0 ? 0 : PI, 34, .3, 0)),
    net: (() => { let d = ''; for (let i = -80; i <= 80; i += 20) d += `M${i - 50} -50l100 100M${i + 50} -50l-100 100`; return d; })(),
    star: (() => { const a = [], b = [], w = 46; for (let i = 0; i < 8; i++) { const t = i * PI / 4, R = i % 2 ? w * .74 : w, r = w * .3, u = t + PI / 8, v = t - PI / 8; a.push(poly([[0, 0], [sin(t) * R, -cos(t) * R], [sin(u) * r, -cos(u) * r]])); b.push(poly([[0, 0], [sin(t) * R, -cos(t) * R], [sin(v) * r, -cos(v) * r]])); } return [a.join(''), b.join('')]; })(),
    corner: [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => poly([[x * 48, y * 48], [x * 48, y * 26], [x * 26, y * 48]])).join(''),
  };
})();
