// What the build and the server both need to know about a river: which gauges speak for it, how much water runs in it, and how fast.
//
// The network is a list of pieces, each with one piece below it (`next`, -1 at the sea). Pieces are stored river by river: along a main stem
// piece i + 1 follows piece i, and `first` is where the stem begins.
export const LAKE = 1, ABROAD = 2, LINK = 4, TIDE = 8;

/** Which gauges say something about a piece, and how much: those up and down the same water, and those nearby on rivers of a similar size.
 *  gauges: [{ at: piece, x, y (metres), size, wild }]; `size` measures rivers the same way (land drained, or length of river above).
 *  A wild gauge drains land without streams, or land the network doesn't know (the Rhine comes from Switzerland): it speaks for its own river alone,
 *  not for the brooks that join it, and there nothing else does. `river` tells which pieces bear the same name; 0 is no name.
 *  Returns near(i, ok) -> [[gauge, weight]...], at most six, weights adding up to 1. */
export function neighbours(R, gauges, size = R.area, river = R.name) {
  const on = new Map(), cells = new Map(), C = 20000, cell = (a, b) => a * 1e4 + b;
  gauges.forEach((g, i) => { const l = on.get(g.at); l ? l.push(i) : on.set(g.at, [i]); if (g.wild) return; const c = cell(Math.floor(g.x / C), Math.floor(g.y / C)), m = cells.get(c); m ? m.push(i) : cells.set(c, [i]); });
  const like = (i, s, soft) => Math.exp(-Math.abs(Math.log((gauges[i].size + 1) / (s + 1))) / soft);
  const heard = (g, i) => { const a = gauges[g].at; return !gauges[g].wild || (river[i] > 0 ? river[i] === river[a] : R.first[i] === R.first[a]); };
  return (i, ok) => {
    const s = size[i], out = new Map(); let alone = false; const put = (g, v) => { if (v > (out.get(g) || 0)) out.set(g, v); if (gauges[g].wild) alone = true; };
    for (const g of on.get(i) || []) if (ok(g)) put(g, 12);
    for (let j = R.next[i], k = 0, found = 0; j >= 0 && k < 900 && found < 2; j = R.next[j], k++) for (const g of on.get(j) || []) if (ok(g) && heard(g, i)) { put(g, 8 * like(g, s, .55)); found++; }
    for (let j = i - 1, k = 0, found = 0; j >= R.first[i] && k < 900 && found < 2; j--, k++) for (const g of on.get(j) || []) if (ok(g)) { put(g, 8 * like(g, s, .55)); found += gauges[g].wild ? 2 : 1; } // nothing above a wild one matters any more
    if (R.kind[i] & ABROAD && out.size) alone = true; // beyond the border only the river itself is known
    const x = R.x[i], y = R.y[i], a = Math.floor(x / C), b = Math.floor(y / C); let around = [];
    for (let r = 1; !alone && r < 6 && around.length < 6; r++) { around = []; for (let p = -r; p <= r; p++) for (let q = -r; q <= r; q++) for (const g of cells.get(cell(a + p, b + q)) || []) if (ok(g)) { const d = Math.hypot(gauges[g].x - x, gauges[g].y - y) / 1000; if (d < r * 20) around.push([g, Math.exp(-d / 18) * like(g, s, 1.6)]); } }
    around.sort((p, q) => q[1] - p[1]); for (const [g, v] of around.slice(0, 6)) put(g, v);
    const l = [...out].sort((p, q) => q[1] - p[1]).slice(0, 6), sum = l.reduce((t, p) => t + p[1], 0); return l.map(([g, v]) => [g, v / sum]);
  };
}
/** today's flow over the mean flow; a big river that reads nothing is a gauge behind a closed dam, and says nothing */
export const ratio = (now, mean) => !(mean > 0) || !(now >= 0) || now === 0 && mean > .5 || now < .02 * mean && mean > 5 ? NaN : Math.max(now, mean / 100) / mean;
/** the weighted middle of what they say, on a logarithmic scale */
export const blend = (list, value) => { let s = 0, w = 0; for (const [g, v] of list) { const x = value(g); if (x > 0) { s += v * Math.log(x); w += v; } } return w ? Math.exp(s / w) : NaN; };
/** the same for today's readings, where one gauge may be stuck in the sand: nobody counts for more than twice, or less than half, of what the middle one says */
export const agree = (list, value) => {
  const l = list.map(([g, v]) => [value(g), v]).filter(a => a[0] > 0).sort((a, b) => a[0] - b[0]), half = l.reduce((t, a) => t + a[1], 0) / 2; let sum = 0, low = 0, high = 0;
  for (const [x, v] of l) { sum += v; if (!low && sum > half - 1e-9) low = x; if (sum > half + 1e-9) { high = x; break; } } const mid = Math.sqrt(low * (high || low)); return blend(l.map(([x, v]) => [Math.max(mid / 2, Math.min(mid * 2, x)), v]), x => x);
};

/** width in metres of a river that carries so many cubic metres a second on average: the usual rule of thumb */
export const width = q => 7.2 * Math.sqrt(q);
export const DRIFT = .06, EBB = .15; // metres a second: what a light breeze makes of a boat on a lake; the way made to the sea over a tide

/** How fast the water runs, in metres a second, when Q cubic metres a second pass.
 *  Jobson (1996) timed dye in 90 American rivers; this is his equation for the middle of the cloud, with the slope of the river.
 *  Where weirs and locks hold a river back (R.deep, in decimetres), it cannot run faster than its water divided by its bed. */
export function speed(R, i, Q) {
  if (R.kind[i] & LAKE) return DRIFT; if (R.kind[i] & TIDE) return EBB;
  const A = Math.max(R.area[i], .5) * 1e6, m = Math.max(R.mean[i], 1e-3); Q = Math.max(Q, m / 50);
  const v = .094 + .0143 * Math.pow(Math.pow(A, 1.25) * Math.sqrt(9.81) / m, .919) * Math.pow(Q / m, -.469) * Math.pow(R.slope[i], .159) * Q / A;
  return Math.max(.03, Math.min(3, R.deep[i] ? Math.min(v, Q / (width(m) * R.deep[i] / 10)) : v));
}
