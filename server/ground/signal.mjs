// From raw counts to the slow movement of the ground.
// 1. Down to one value a second, in nanometres a second, with everything faster than 0.4 Hz taken out.
// 2. A band filter that keeps waves between about 14 and 80 seconds long: the ones that cross the whole planet. Shorter ones are mostly the sea.
// Both filters are symmetrical, so nothing is shifted in time.

export const HALF = 4;                 // seconds of raw data needed on each side of a one-second value
const FINE = 64;                       // the kernel is drawn once, this many points a second

const sinc = x => (x ? Math.sin(Math.PI * x) / (Math.PI * x) : 1), hann = u => (Math.abs(u) < 1 ? .5 + .5 * Math.cos(Math.PI * u) : 0);
const LOW = Float64Array.from({ length: HALF * FINE + 2 }, (_, i) => { const t = i / FINE; return .7 * sinc(.7 * t) * hann(t / HALF); }); // cut at 0.35 Hz

/** Keeps the raw samples of one channel just long enough to turn them into one value a second. */
export class Slow {
  constructor(scale) { this.k = 1e9 / scale; this.raw = new Float64Array(0); this.start = 0; this.rate = 0; this.next = 0; }
  /** calls out(second, value) for each full second that can be worked out now */
  add({ start, rate, samples }, out) {
    const end = this.start + this.raw.length / this.rate * 1000;
    if (this.rate !== rate || !this.raw.length || Math.abs(start - end) > 600 / rate) {
      if (this.rate === rate && this.raw.length && start < end && start + samples.length / rate * 1000 <= end + 1) return; // seen before
      if (this.rate === rate && this.raw.length && start < end) { const skip = Math.round((end - start) / 1000 * rate); samples = samples.subarray(skip); start = end; } // overlaps
      else { this.raw = new Float64Array(0); this.start = start; this.rate = rate; this.next = Math.ceil(start / 1000) + HALF; }
    }
    const raw = new Float64Array(this.raw.length + samples.length); raw.set(this.raw); raw.set(samples, this.raw.length); this.raw = raw;
    const dt = 1 / rate, t0 = this.start / 1000, last = t0 + (raw.length - 1) * dt;
    for (; this.next + HALF <= last; this.next++) {
      const a = Math.ceil((this.next - HALF - t0) * rate), z = Math.floor((this.next + HALF - t0) * rate); let sum = 0, w = 0;
      for (let i = Math.max(0, a); i <= z; i++) { const u = Math.abs(t0 + i * dt - this.next) * FINE, j = u | 0, g = LOW[j] + (LOW[j + 1] - LOW[j]) * (u - j); sum += g * raw[i]; w += g; }
      out(this.next, sum / w * this.k);
    }
    const drop = Math.max(0, Math.floor((this.next - HALF - t0) * rate) - 2); if (drop > rate * 2) { this.raw = raw.slice(drop); this.start += drop * dt * 1000; }
  }
}

export const REACH = 80;               // seconds needed on each side by the band filters
/** Seismometers measure speed. This kernel adds speed up into height, but only for waves whose period lies between `short` and `long` seconds.
 *  It is antisymmetric, so a steady offset gives exactly nothing, and a slow drift next to nothing. */
const height = (long, short) => {
  const si = x => { let s = 0; const n = Math.ceil(Math.abs(x) * 6) + 8, h = x / n; for (let i = 0; i < n; i++) s += sinc((i + .5) * h / Math.PI) * h; return s; }; // the integral of sin(x)/x
  const t = i => i - REACH, w = i => hann(t(i) / (REACH + 1)), g = Float64Array.from({ length: 2 * REACH + 1 }, (_, i) => (si(2 * Math.PI * t(i) / short) - si(2 * Math.PI * t(i) / long)) / Math.PI * w(i));
  let a = 0, b = 0; for (let i = 0; i < g.length; i++) { a += t(i) * g[i]; b += t(i) * t(i) * w(i); }
  return g.map((v, i) => v - a / b * t(i) * w(i));
};
export const SLOW = height(90, 13.5), SEA = height(13.5, 4.2);

/** the height of the ground at a second, in nanometres above or below where it usually is, from a function that gives the one-second speeds */
export function heightAt(speed, second, kernel = SLOW) {
  let s = 0; for (let i = -REACH; i <= REACH; i++) s -= kernel[i + REACH] * speed(second + i);
  return s;
}

/** Loud and quiet both fit in sixteen bits: even steps for small values, then steps of `1/fine`. */
export const pack = (v, unit = 20, fine = 32) => (Number.isFinite(v) ? Math.max(-32000, Math.min(32000, Math.round(fine * Math.asinh(v / unit)))) : -32768);
export const unpack = (q, unit = 20, fine = 32) => (q === -32768 ? NaN : unit * Math.sinh(q / fine));
