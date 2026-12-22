'use strict';
/* Who gave you what. Everyone in the tree is numbered: you are 1, the father of p is 2p, the mother 2p + 1.
   Each person made one egg or sperm that led to you. Which of their parents' copies it used, and where it
   switched from one to the other, is drawn from a stream of random numbers that belongs to that person, so any
   part of the tree can be worked out on its own and always comes out the same for the same seed. */
const Sim = (() => {
  const MB = 2;            // width of a map bin
  const NU = 4.3;          // crossover interference, gamma model (Broman and Weber 2000)
  const maps = CHROMOSOMES.map(([length, centromere, female, male]) => {
    const run = bins => { const t = [0]; for (const b of bins) t.push(t[t.length - 1] + b / 1000); return t; }; // Morgans
    return { length, centromere, female: run(female), male: run(male) };
  });
  const TOTAL = maps.reduce((s, m) => s + m.length, 0);

  const mix = (...v) => { let h = 0x9e3779b9; for (const x of v) { h ^= x + 0x6d2b79f5 + (h << 6) + (h >>> 2); h = Math.imul(h ^ (h >>> 16), 0x45d9f3b); h ^= h >>> 15; } return h >>> 0; };
  const stream = a => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const normal = r => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
  function gamma(r, shape) { // Marsaglia and Tsang
    const d = shape - 1 / 3, c = 1 / Math.sqrt(9 * d);
    for (;;) { let x, v; do { x = normal(r); v = 1 + c * x; } while (v <= 0); v = v * v * v; if (Math.log(1 - r()) < 0.5 * x * x + d - d * v + d * Math.log(v)) return d * v; }
  }
  const place = (table, length, x) => { // Morgans to Mb
    let lo = 0, hi = table.length - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (table[m] <= x) lo = m; else hi = m; }
    const span = table[hi] - table[lo];
    return Math.min(length, (lo + (span ? (x - table[lo]) / span : 0)) * MB);
  };

  // The copy of chromosome c that person p passed on: [first source (0 their father's copy, 1 their mother's), switch points in Mb]
  function passed(seed, p, c, child = 0) {
    const r = stream(mix(seed, p, c, p < 4 ? child : 0)), m = maps[c], table = p % 2 ? m.female : m.male, end = table[table.length - 1];
    const first = r() < 0.5 ? 0 : 1, cuts = [];
    // chiasmata are spaced by the gamma model on the four-strand bundle, half a Morgan apart on average, and each
    // reaches a given strand half the time; the first gap is one already under way, hence the longer shape and the r()
    for (let x = r() * gamma(r, NU + 1) / (2 * NU); x < end; x += gamma(r, NU) / (2 * NU)) if (r() < 0.5) cuts.push(place(table, m.length, x));
    return [first, cuts];
  }
  // the parts of [a, b] that came from each parent of p
  function split(meiosis, a, b, out) {
    let [side, cuts] = meiosis, from = 0;
    for (let i = 0; i <= cuts.length; i++) {
      const to = i < cuts.length ? cuts[i] : Infinity, lo = Math.max(a, from), hi = Math.min(b, to);
      if (hi > lo) out(side, lo, hi);
      if (to >= b) return;
      from = to; side ^= 1;
    }
  }
  // One child's ancestry, worked out a generation at a time: level(k) is a Map from person to pieces [chromosome, from, to]
  function family(seed, child = 0) {
    const whole = () => maps.map((m, c) => [c, 0, m.length]);
    const levels = [null, new Map([[2, whole()], [3, whole()]])];
    const back = from => {
      const next = new Map();
      for (const [p, pieces] of from) {
        let last = -1, meiosis = null;
        for (const [c, a, b] of pieces) {
          if (c !== last) { meiosis = passed(seed, p, c, child); last = c; }
          split(meiosis, a, b, (side, lo, hi) => { const id = 2 * p + side, list = next.get(id); if (list) list.push([c, lo, hi]); else next.set(id, [[c, lo, hi]]); });
        }
      }
      return next;
    };
    return { seed, level(k) { while (levels.length <= k) levels.push(back(levels[levels.length - 1])); return levels[k]; } };
  }
  const size = pieces => pieces ? pieces.reduce((s, [, a, b]) => s + b - a, 0) : 0;
  const share = pieces => size(pieces) / (2 * TOTAL);
  // One ancestor's DNA on its way down to you: what each descendant in the line carried
  function descent(seed, ancestor) {
    const rows = [{ id: ancestor >> 1, pieces: maps.map((m, c) => [c, 0, m.length]) }];
    for (let p = ancestor; p > 3; p >>= 1) {
      const carrier = p >> 1, side = p & 1, kept = [];
      let last = -1, meiosis = null;
      for (const [c, a, b] of rows[rows.length - 1].pieces) {
        if (c !== last) { meiosis = passed(seed, carrier, c); last = c; }
        split(meiosis, a, b, (s, lo, hi) => { if (s === side) kept.push([c, lo, hi]); });
      }
      rows.push({ id: carrier >> 1, pieces: kept });
    }
    return rows;
  }
  return { maps, TOTAL, passed, family, descent, size, share, mix, stream };
})();
if (typeof module !== 'undefined') module.exports = Sim;
