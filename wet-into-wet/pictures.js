/* Six small pictures, each a list of things to do with a brush. Places and sizes are in hundredths of the width; the sheet is 100 by 68.
   go: a stroke along these points. size, deep (how much water), dry (0 wet to 1 bone dry), paint (parts of each pigment), at (how fast, 1 is calm).
   drop: water, with or without paint. wait: seconds of the paper's own time. tilt: how the board leans. dryer: seconds of hot air. */
const rows = (y0, y1, step, x0 = -4, x1 = 104) => { const out = []; let k = 0; for (let y = y0; y <= y1; y += step, k++) out.push(k % 2 ? [[x1, y], [x0, y]] : [[x0, y], [x1, y]]); return out; };
const fade = (a, b, t) => { const out = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) out[k] = (a[k] || 0) * (1 - t) + (b[k] || 0) * t; return out; };
const ridge = (y, amp, seed, x0 = -5, x1 = 105, n = 26) => Array.from({ length: n }, (_, i) => { const x = x0 + (x1 - x0) * i / (n - 1), s = seed; return [x, y - amp * (.55 * Math.sin(x * .071 + s) + .3 * Math.sin(x * .19 + s * 2.3) + .15 * Math.sin(x * .43 + s * 5.1))]; });
const down = (line, to, size, mix, deep = .9) => { const out = [{ go: line, size, deep, paint: mix, at: 2.4 }]; const low = Math.min(...line.map(p => p[1])); for (let y = low + size * 1.3; y < to + size; y += size * 1.35) out.push({ go: line.map(([x, a]) => [x, Math.max(a + size * .7, y)]), size, deep, paint: mix, at: 5 }); return out; };

const fir = (x, foot, tall, wide) => { const go = [[x, foot - tall]], n = Math.round(tall / 1.75); for (let k = 1; k <= n; k++) { const y = foot - tall + tall * k / (n + .6), w = wide / 2 * (.1 + .9 * k / n) * (.82 + .18 * Math.sin(k * 2.4 + x)); go.push([x, y - .7], [x - w, y + .5 + w * .16], [x, y - .3], [x + w * .94, y + .7 + w * .16], [x, y]); } return [...go, [x, foot + 1]]; };
const stalk = (x, y, lean) => [[x, y], [x + lean * .3, y + (70 - y) * .35], [x + lean, 71]];

const PICTURES = [
  { id: 'graded', name: 'Graded wash', paint: { ultramarine: 1 }, size: 5, water: .72, lean: [0, .4],
    todo: 'Lean the board towards you. Paint a band across the top, then another just under it with a little more water in the brush, and so on down.',
    why: 'The slope pulls the wet paint into a bead along the bottom of each band. The next band picks the bead up, so no edge has time to dry.',
    steps: () => [{ tilt: [0, .22] }, ...rows(2, 64, 4.6).map((go, i, a) => ({ go, size: 4.2, deep: 1.1, at: 3.2, paint: i / a.length < .55 ? fade({ ultramarine: .85, rose: .08 }, { ultramarine: .16, rose: .34 }, i / a.length / .55) : fade({ ultramarine: .16, rose: .34 }, { orange: .3, yellow: .3 }, (i / a.length - .55) / .3) })), { wait: 8 }, { tilt: [0, 0] }, { dryer: 5 },
      ...down(ridge(60, 3.2, 1.2), 70, 2.4, { ultramarine: .9, umber: .6, rose: .1 }, .7), ...[[62.6, 60.4, 12, 6], [69.6, 60.4, 20, 9.4], [77, 59.4, 13, 6.6], [82.6, 58.6, 9, 4.8]].map(([x, foot, tall, wide]) => ({ go: fir(x, foot, tall, wide), size: .4, deep: .62, at: 2.4, paint: { ultramarine: 1.1, umber: .9, green: .2 } }))] },
  { id: 'wet', name: 'Wet into wet', paint: {}, size: 5, water: .85,
    todo: 'Wet the whole sheet with clean water. While it shines, touch in some dark clouds of ultramarine and a little orange. Then lean the board towards you and let it rain.',
    why: 'In standing water nothing holds the paint back. It spreads by itself and goes wherever the water goes, until the shine is gone.',
    steps: () => [...rows(2, 70, 6).map((go, i) => ({ go, size: 5, deep: 1.1, at: 4, paint: fade({ cerulean: .1, rose: .02 }, { yellow: .1, orange: .05 }, i / 11) })),
      ...[[14, 9, 17], [40, 7, 16], [27, 14, 15], [60, 12, 10], [88, 8, 14], [78, 15, 10], [12, 19, 9], [38, 20, 9]].map(([x, y, r], i) => ({ go: [[x - r, y + 1.6], [x - r * .5, y - 1.6], [x, y + .6], [x + r * .5, y - 1], [x + r, y + 1.4]], size: 4.2 - y * .06, deep: 1.7, at: 1.8, paint: { ultramarine: .62, orange: .085, umber: .05, cerulean: .06 } })), { wait: 1 }, { tilt: [.12, .42] }, { wait: 9 }, { tilt: [0, 0] }, { wait: 5 }, { dryer: 7 },
      { go: [[-4, 59.6], [104, 59.4]], size: 1.4, deep: .9, at: 3, paint: { ultramarine: .8, green: .35, umber: .3 } }, ...rows(62, 70, 3).map(go => ({ go, size: 2.4, deep: .9, at: 4, paint: { ultramarine: .75, green: .4, umber: .3 } })), { wait: 1 }, { dryer: 5 },
      { go: [[66.5, 59.4], [68.4, 60.4], [73, 60.4], [75.4, 59.2]], size: .8, deep: .7, at: 1, paint: { umber: 1.4, ultramarine: .8 } }, { go: [[70.8, 59], [70.9, 51.5]], size: .26, deep: .7, at: 1.4, paint: { umber: 1.4, ultramarine: .8 } }, { go: [[70.2, 52.6], [67.6, 58], [70.2, 58], [70.1, 54]], size: .55, deep: .7, at: 1, paint: { red: 1.1, orange: .4 } }] },
  { id: 'dry', name: 'Dry brush', paint: { ultramarine: 2, green: 1 }, size: 3.4, water: .1,
    todo: 'Wipe most of the water out of the brush and draw it quickly, almost flat, over dry paper.',
    why: 'The brush only touches the tops of the grain. The hollows stay white, and the white reads as light on the water.',
    steps: () => [...rows(2, 24, 5.4).map((go, i) => ({ go, size: 3.8, deep: 1, at: 3, paint: fade({ cerulean: .34, ultramarine: .1 }, { yellow: .16, orange: .06 }, i / 5) })), { wait: 3 }, { dryer: 5 }, { go: [[-3, 28.4], [103, 28.4]], size: 1.3, deep: .8, at: 3, paint: { ultramarine: 1.1, green: .5, umber: .2 } },
      ...[31, 33.6, 36.6, 40, 44, 48.6, 54, 60, 66].flatMap((y, i) => { const s = 1.3 + i * .32, gap = 8 + i * 1.5, c = 56 - i * .6; return [{ go: [[-4, y], [c - gap, y + .3]], size: s, deep: .55, dry: .34 + i * .012, at: 5, paint: { ultramarine: 1.1, green: .45, umber: .1 } }, { go: [[c - gap - 4, y + .5], [c + gap + 4, y]], size: s, deep: .5, dry: .7, at: 6, paint: { ultramarine: .9, green: .4 } }, { go: [[c + gap, y - .1], [104, y + .2]], size: s, deep: .55, dry: .36 + i * .012, at: 5, paint: { ultramarine: 1.1, green: .45, umber: .1 } }]; }),
      { wait: 1 }, { go: [[24.2, 28], [27, 29], [31.4, 28.8], [33.4, 27.8]], size: .8, deep: .8, at: 1, paint: { umber: 1.4, ultramarine: .6 } }, { go: [[28.6, 27.6], [28.8, 15]], size: .28, deep: .8, at: 1.4, paint: { umber: 1.4, ultramarine: .6 } }, { go: [[29.6, 17], [29.8, 26.4], [32.6, 26.2], [29.7, 17.4], [30.6, 25], [31.6, 25.6]], size: .65, deep: .8, at: 1.2, paint: { red: 1.2, orange: .5 } }] },
  { id: 'glaze', name: 'Glaze', paint: { ultramarine: 2, rose: 1 }, size: 4, water: .7,
    todo: 'Paint a pale shape and let it dry completely. Paint the same colour over it, a little lower. Do it again.',
    why: 'Each dry layer is like coloured glass. Light passes down through all of them, bounces off the white paper and comes back up through them again.',
    steps: () => [...rows(2, 70, 6).map((go, i) => ({ go, size: 5, deep: 1, at: 4, paint: fade({ yellow: .1, orange: .05 }, { rose: .05 }, i / 9) })), { dryer: 6 }, ...[[24, 7, .4], [33, 6, 2.1], [42, 5, 3.9], [51, 4.5, 5.3], [60, 3.5, .9]].flatMap(([y, a, s], i) => [...down(ridge(y, a, s), 70, 2.8, { ultramarine: .24 + i * .035, rose: .05, umber: .03 + i * .02, green: i * .03 }, .85), { wait: 2 }, { dryer: 5 }]),
      ...[[4.6, 70, 27, 13], [13.6, 71, 36, 16], [22.6, 71, 21, 11], [83, 71, 23, 12], [91.6, 71, 33, 15], [99, 70, 26, 13]].map(([x, foot, tall, wide]) => ({ go: fir(x, foot, tall, wide), size: .58, deep: .62, at: 3, paint: { ultramarine: 1, umber: .6, green: .5 } }))] },
  { id: 'bloom', name: 'Bloom', paint: { ultramarine: 2, rose: 1 }, size: 4.6, water: .62,
    todo: 'Paint a wash and wait until the shine has just gone. Then let a few drops of clean water fall into it.',
    why: 'The damp paper drinks the drop outwards. The water sweeps loose pigment along and drops it where it stops, in a crinkled rim. It often happens by accident, and some painters do it on purpose.',
    steps: () => { const heads = [[21, 24, 2.8, 3], [45, 15, 3.4, -4], [71, 23, 3, 5], [35, 37, 2.4, 4], [58, 36, 3.2, -3], [86, 37, 2.6, -5], [11, 44, 2.4, 5]]; return [...rows(2, 72, 5.4).map((go, i) => ({ go, size: 4.6, deep: .95, at: 3.6, paint: fade({ ultramarine: .55, rose: .2 }, { green: .5, ultramarine: .16 }, Math.min(1, i / 10)) })), { wait: 13 }, ...heads.map(([x, y, s]) => ({ drop: [x, y], size: s, deep: 1.4, paint: {} })), { wait: 11 }, { dryer: 5 }, ...heads.map(([x, y, s, lean]) => ({ go: stalk(x, y + .6, lean), size: .3, deep: .8, at: 2, paint: { green: .9, umber: .5 } })), ...heads.map(([x, y]) => ({ go: [[x - .3, y], [x + .3, y + .2]], size: .7, deep: .6, at: .5, paint: { umber: .9, red: .3 } }))]; } },
  { id: 'mask', name: 'Masking fluid', paint: { orange: 2, umber: 1 }, size: 3.4, water: .62, tool: 'mask',
    todo: 'Draw what must stay white with masking fluid. Paint straight over it. When everything is dry, rub the mask off.',
    why: 'In classic watercolour nobody paints white. White is paper that was left alone, so it has to be planned.',
    steps: () => [...[[17, 1.6, .6], [33, 2.1, -.5], [47, 1.2, .3], [64, 2.4, .4], [79, 1.5, -.7], [91, 1.8, .2]].map(([x, s, lean]) => ({ hide: [[x, -3], [x + lean, 22], [x + lean * .4, 46], [x + lean * 1.4, 71]], size: s, at: 1.6 })), ...[[33.4, 22, 41, 11], [64.4, 26, 56, 13], [17.4, 28, 10, 18], [79, 18, 87, 9]].map(([a, b, c, d]) => ({ hide: [[a, b], [(a + c) / 2 + .6, (b + d) / 2 + 1.6], [c, d]], size: .5, at: 1.6 })), { wait: .5 },
      ...rows(2, 52, 5.4).map((go, i) => ({ go, size: 4.6, deep: 1.2, at: 3.6, paint: fade({ yellow: .42, orange: .06 }, { orange: .5, rose: .06 }, i / 9) })), ...Array.from({ length: 26 }, (_, i) => ({ go: [[(i * 38.2) % 100 - 3, 5 + (i * 17.3) % 42], [(i * 38.2) % 100 + 3, 6 + (i * 17.3) % 42 - i % 3]], size: 2.2 + i % 4 * .5, deep: 1.7, at: 1.4, paint: [{ rose: .3, orange: .6 }, { yellow: .9 }, { orange: .8, red: .1 }, { yellow: .5, green: .16 }][i % 4] })), ...rows(55, 70, 4.6).map(go => ({ go, size: 4, deep: 1.2, at: 3.6, paint: { umber: .4, ultramarine: .5, rose: .1 } })), { wait: 8 }, { dryer: 6 }, { rub: true }, { wait: .3 },
      ...[[17, 1.6, .6], [33, 2.1, -.5], [64, 2.4, .4], [79, 1.5, -.7], [91, 1.8, .2], [47, 1.2, .3]].flatMap(([x, s, lean], j) => [{ go: [[x + s * .62, -3], [x + lean + s * .62, 22], [x + lean * .4 + s * .62, 46], [x + lean * 1.4 + s * .62, 71]], size: s * .34, deep: .6, dry: .3, at: 3, paint: { ultramarine: .35, umber: .2 } }, ...[0, 1, 2, 3, 4].map(k => { const y = 6 + k * 12.5 + (j * 5.3) % 9, w = s * (.4 + (k * 7 + j * 3) % 5 * .16); return { go: [[x + lean * .5 - s * .8, y], [x + lean * .5 - s * .8 + w * 1.4, y + .5]], size: .42, deep: .7, dry: .25, at: 1, paint: { umber: 1.5, ultramarine: 1 } }; })])] },
];

/* Eight bands across, left to dry, and eight bands down. The sheet is 100 by 100. */
const CHART = { from: 6.6, step: 12.4, wide: 4.5, much: [.62, .34, .5, .85, .4, .6, .72, .42] }; // much: how strong each paint is, in the order of the pans
const chart = () => { const lines = turn => PIGMENTS.map((p, i) => { const a = 1.6 + (i * 37 % 10) * .11, b = 98.4 - (i * 53 % 10) * .11, y = CHART.from + i * CHART.step; return { go: (i % 2 ? [b, a] : [a, b]).map(x => turn ? [y, x] : [x, y]), size: CHART.wide, deep: .9, at: 1.7, paint: { [p.id]: CHART.much[i] } }; }); return [...lines(false), { wait: 3 }, { dryer: 11 }, ...lines(true), { wait: 3 }, { dryer: 7 }]; };

/* A picture turned into one touch for each step of time. u is how many points of the sheet a hundredth of its width is. */
function* work(steps, u) {
  const full = m => PIGMENTS.map(p => (m || {})[p.id] || 0);
  for (const o of steps) {
    const points = o.go || o.blot || o.hide;
    if (points) {
      const mode = o.go ? 1 : o.blot ? 2 : 3, P = points.map(([x, y]) => [x * u, y * u]), L = P.slice(1).map((p, i) => Math.hypot(p[0] - P[i][0], p[1] - P[i][1])), all = L.reduce((a, b) => a + b, 0), n = Math.max(2, Math.ceil(all / ((o.at || 1) * .29 * u)));
      const at = d => { let i = 0; while (i < L.length - 1 && d > L[i]) d -= L[i++]; const t = Math.min(1, d / (L[i] || 1)); return [P[i][0] + (P[i + 1][0] - P[i][0]) * t, P[i][1] + (P[i + 1][1] - P[i][1]) * t]; };
      if (mode !== 2) yield { settle: true }; let a = at(0);
      for (let i = 1; i <= n; i++) { const b = at(all * i / n); yield { touch: { mode, x0: a[0], y0: a[1], x1: b[0], y1: b[1], size: o.size * u, depth: o.deep || 1, dry: o.dry || 0, mix: full(o.paint) } }; a = b; }
    }
    if (o.drop) { yield { settle: true }; const [x, y] = o.drop.map(v => v * u); for (let i = 0; i < 5; i++) yield { touch: { mode: 4, x0: x, y0: y, x1: x, y1: y, size: o.size * u, depth: o.deep, mix: full(o.paint) } }; }
    if (o.rub) yield { touch: { mode: 6, x0: 0, y0: 0, x1: 0, y1: 0, size: 1, depth: 0, mix: full() } };
    if (o.tilt) yield { tilt: o.tilt };
    if (o.wait) for (let i = 0; i < o.wait * 120; i++) yield { still: true };
    if (o.dryer) { yield { dryer: true }; for (let i = 0; i < o.dryer * 120; i++) yield { still: true }; yield { dryer: false }; }
  }
}
