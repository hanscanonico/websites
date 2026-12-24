'use strict';
// Reads the recordings: gzipped, a small JSON head and then sixteen-bit numbers. Heights come out in micrometres.
window.Box = (() => {
  const TABLE = Float32Array.from({ length: 65536 }, (_, i) => { const q = i > 32767 ? i - 65536 : i; return q === -32768 ? NaN : .02 * Math.sinh(q / 32); }); // even steps up to 0.02 micrometres, then steps of three per cent
  async function open(bytes) {
    const b = new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
    const len = b[0] | b[1] << 8 | b[2] << 16, head = JSON.parse(new TextDecoder().decode(b.subarray(3, 3 + len))), { n, steps } = head, size = n * steps, N = size + (head.more || 0), lo = 3 + len, hi = lo + N;
    const rows = new Float32Array(size), more = new Float32Array(N - size);
    for (let r = 0, i = 0; r < n; r++) for (let k = 0, was = 0; k < steps; k++, i++) { was = (was + (b[lo + i] | b[hi + i] << 8)) & 65535; rows[i] = TABLE[was]; }
    for (let i = size; i < N; i++) more[i - size] = TABLE[b[lo + i] | b[hi + i] << 8];
    return { head, rows, more };
  }
  const plain = text => { const s = atob(text), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b; };

  /** A stretch of heights, station by station. `at(i, k)` is the height at step k, counted from 1970 in steps of four seconds. */
  class Reel {
    constructor(n) { this.n = n; this.pieces = new Map(); this.from = Infinity; this.to = -Infinity; }
    static SPAN = 150;
    add({ head, rows }) {
      const k0 = Math.round(head.t0 / head.dt), { n, steps } = head, S = Reel.SPAN;
      for (let p = Math.floor(k0 / S); p <= Math.floor((k0 + steps - 1) / S); p++) {
        let a = this.pieces.get(p); if (!a) this.pieces.set(p, a = new Float32Array(this.n * S).fill(NaN)); const from = Math.max(p * S, k0), to = Math.min(p * S + S, k0 + steps);
        for (let i = 0; i < Math.min(n, this.n); i++) a.set(rows.subarray(i * steps + from - k0, i * steps + to - k0), i * S + from - p * S);
      }
      this.from = Math.min(this.from, k0); this.to = Math.max(this.to, k0 + steps - 1);
    }
    /** one height, at step k */
    put(i, k, v) { const S = Reel.SPAN, p = Math.floor(k / S); let a = this.pieces.get(p); if (!a) this.pieces.set(p, a = new Float32Array(this.n * S).fill(NaN)); a[i * S + k - p * S] = v; if (k < this.from) this.from = k; if (k > this.to) this.to = k; }
    at(i, k) { const p = Math.floor(k / Reel.SPAN), a = this.pieces.get(p); return a ? a[i * Reel.SPAN + k - p * Reel.SPAN] : NaN; }
    /** the height at a moment, in seconds, on a smooth line through the readings */
    height(i, t) {
      const x = t / 4, k = Math.floor(x), f = x - k, b = this.at(i, k), c = this.at(i, k + 1); if (b !== b) return NaN; if (c !== c) return b; let a = this.at(i, k - 1), d = this.at(i, k + 2); if (a !== a) a = b; if (d !== d) d = c;
      return b + .5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a)));
    }
    /** how far it swings around that moment: the furthest it gets from rest within so many steps */
    swing(i, t, reach = 5) { const k = Math.round(t / 4); let m = NaN; for (let j = k - reach; j <= k + reach; j++) { const v = Math.abs(this.at(i, j)); if (v === v && !(m > v)) m = v; } return m; }
  }
  return { open, plain, Reel };
})();
