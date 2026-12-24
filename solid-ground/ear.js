'use strict';
// Listens to the seismometers by itself. EarthScope passes on what they send to anybody who asks; this file asks, unpacks the numbers and works out how far the ground rises and sinks.
window.Ear = (() => {
  const LINE = 'wss://rtserve.earthscope.org/datalink', ARCHIVE = 'https://service.earthscope.org/fdsnws/';

  // ---- miniSEED, the format seismometers all over the world send their numbers in: records of 512 bytes or more, each number packed as the difference to the last (Steim's way)
  const TWO = [[1, 30], [2, 15], [3, 10]], THREE = [[5, 6], [6, 5], [7, 4]], latin = new TextDecoder('latin1');
  /** one record: { id: 'NET.STA.LOC.CHA', start in seconds since 1970, rate, samples }, or null */
  function record(b) {
    const v = new DataView(b.buffer, b.byteOffset, b.byteLength), year = v.getUint16(20), le = year < 1950 || year > 2100, u16 = o => v.getUint16(o, le), i16 = o => v.getInt16(o, le), str = (a, z) => latin.decode(b.subarray(a, z)).trim();
    const n = u16(30), f = i16(32), m = i16(34); if (!n || !f || !m) return null;
    let start = Date.UTC(u16(20), 0, u16(22), b[24], b[25], b[26]) / 1000 + u16(28) / 1e4; if (!(b[36] & 2)) start += v.getInt32(40, le) / 1e4;
    let enc = 11, big = true; for (let o = u16(46), k = 0; o && o + 8 <= b.length && k < 8; o = u16(o + 2), k++) { if (u16(o) === 1000) { enc = b[o + 4]; big = b[o + 5] === 1; } else if (u16(o) === 1001) start += v.getInt8(o + 5) / 1e6; }
    const samples = numbers(b, v, u16(44), n, enc, !big); return samples && { id: [str(18, 20), str(8, 13), str(13, 15), str(15, 18)].join('.'), start, rate: (f > 0 ? f : -1 / f) * (m > 0 ? m : -1 / m), samples };
  }
  function numbers(b, v, at, n, enc, le) {
    const out = new Float64Array(n), wide = { 1: 2, 3: 4, 4: 4 }[enc]; if (wide) { if (at + n * wide > b.length) return null; for (let i = 0; i < n; i++) { const o = at + i * wide; out[i] = enc === 1 ? v.getInt16(o, le) : enc === 3 ? v.getInt32(o, le) : v.getFloat32(o, le); } return out; }
    if (enc !== 10 && enc !== 11) return null; let k = 0, x = 0, last = 0; const add = d => { if (k < n) { x = k ? x + d : x; out[k++] = x; } }, split = (w, [count, bits]) => { for (let i = count - 1; i >= 0; i--) add((w << (32 - bits * (i + 1))) >> (32 - bits)); };
    for (let frame = at; frame + 64 <= b.length && k < n; frame += 64) { // frames of sixteen words; the first says how the others are packed
      const how = v.getInt32(frame, le); for (let w = 1; w < 16 && k < n; w++) {
        const o = frame + 4 * w, c = (how >> (30 - 2 * w)) & 3; if (frame === at && w === 1) { x = v.getInt32(o, le); continue; } if (frame === at && w === 2) { last = v.getInt32(o, le); continue; }
        if (c === 1) for (let i = 0; i < 4; i++) add(v.getInt8(o + i)); else if (enc === 10 && c === 2) { add(v.getInt16(o, le)); add(v.getInt16(o + 2, le)); } else if (c) { const q = v.getInt32(o, le), d = q >>> 30; if (enc === 10) add(q); else if (c === 2) { if (d) split(q, TWO[d - 1]); } else if (d < 3) split(q, THREE[d]); }
      }
    } return k === n && out[n - 1] === last ? out : null; // the record carries its own last number: a check that costs nothing
  }
  /** all the records of a file from the archive */
  function* records(b) { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); for (let o = 0; o + 64 <= b.length;) { const year = v.getUint16(o + 20), le = year < 1950 || year > 2100; let size = 512; for (let at = v.getUint16(o + 46, le), k = 0; at && k < 8; at = v.getUint16(o + at + 2, le), k++) if (v.getUint16(o + at, le) === 1000) size = 1 << b[o + at + 6]; const r = record(b.subarray(o, o + size)); if (r) yield r; o += size; } }

  // ---- filters. All of them are symmetrical in time, so nothing is shifted
  const sinc = x => (x ? Math.sin(Math.PI * x) / (Math.PI * x) : 1), hann = u => (Math.abs(u) < 1 ? .5 + .5 * Math.cos(Math.PI * u) : 0), HALF = 4, FINE = 64, LOW = Float64Array.from({ length: HALF * FINE + 2 }, (_, i) => .7 * sinc(.7 * i / FINE) * hann(i / FINE / HALF));
  /** From a fast channel to one value a second, without anything quicker than 0.35 swings a second. */
  class Slow {
    constructor() { this.raw = new Float64Array(0); this.start = 0; this.rate = 0; this.next = 0; }
    /** the full seconds that can be worked out now: { t0, samples }, or null */
    add({ start, rate, samples }) {
      let end = this.start + this.raw.length / this.rate; if (this.rate !== rate || !this.raw.length || Math.abs(start - end) > .6 / rate) {
        if (this.rate === rate && this.raw.length && start < end && start > this.start) { if (start + samples.length / rate <= end + .001) return null; samples = samples.subarray(Math.round((end - start) * rate)); } // an overlap
        else { this.raw = new Float64Array(0); this.start = start; this.rate = rate; this.next = Math.ceil(start) + HALF; } }
      const raw = new Float64Array(this.raw.length + samples.length); raw.set(this.raw); raw.set(samples, this.raw.length); this.raw = raw; const last = this.start + (raw.length - 1) / rate, t0 = this.next, out = [];
      for (; this.next + HALF <= last; this.next++) { const a = Math.max(0, Math.ceil((this.next - HALF - this.start) * rate)), z = Math.floor((this.next + HALF - this.start) * rate); let sum = 0, w = 0; for (let i = a; i <= z; i++) { const u = Math.abs(this.start + i / rate - this.next) * FINE, j = u | 0, g = LOW[j] + (LOW[j + 1] - LOW[j]) * (u - j); sum += g * raw[i]; w += g; } out.push(sum / w); }
      const drop = Math.max(0, Math.floor((this.next - HALF - this.start) * rate) - 2); if (drop > rate * 2) { this.raw = raw.slice(drop); this.start += drop / rate; } return out.length ? { t0, samples: out } : null;
    }
  }
  const REACH = 80; // seconds needed on each side of a moment
  /** Seismometers measure speed. This adds speed up into height, but only for waves that take between `short` and `long` seconds. A steady offset gives nothing, a slow drift next to nothing. */
  const height = (long, short) => { const si = x => { let s = 0; const n = Math.ceil(Math.abs(x) * 6) + 8, h = x / n; for (let i = 0; i < n; i++) s += sinc((i + .5) * h / Math.PI) * h; return s; }, t = i => i - REACH, w = i => hann(t(i) / (REACH + 1)), g = Float64Array.from({ length: 2 * REACH + 1 }, (_, i) => (si(2 * Math.PI * t(i) / short) - si(2 * Math.PI * t(i) / long)) / Math.PI * w(i)); let a = 0, b = 0; for (let i = 0; i < g.length; i++) { a += t(i) * g[i]; b += t(i) * t(i) * w(i); } return g.map((v, i) => v - a / b * t(i) * w(i)); };
  const SLOW = height(90, 13.5), SEA = height(13.5, 4.2);

  /** One speed a second for each station, in nanometres a second, for the last `hold` seconds. */
  class Tape {
    constructor(n, hold = 7200) { this.hold = hold; this.rows = new Array(n).fill(null); this.newest = new Float64Array(n); this.win = new Float64Array(2 * REACH + 1); }
    keep(i, t0, samples, k) {
      const H = this.hold; let a = this.rows[i]; if (!a) { a = this.rows[i] = new Float32Array(H).fill(NaN); this.newest[i] = t0 - 1; } let newest = this.newest[i];
      for (let j = 0; j < samples.length; j++) { const t = t0 + j; if (t <= newest - H) continue; if (t > newest) { for (let u = Math.max(newest + 1, t - H + 1); u < t; u++) a[u % H] = NaN; newest = t; } a[t % H] = samples[j] * k; } this.newest[i] = newest;
    }
    /** The height at second t, in micrometres above or below where the ground usually is. Up to two missing seconds are bridged; longer gaps give no answer. */
    height(i, t, kernel = SLOW) {
      const a = this.rows[i], H = this.hold, w = this.win; if (!a || this.newest[i] < t + REACH - 3 || this.newest[i] - H >= t - REACH) return NaN; let sum = 0, last = -1;
      for (let k = 0; k <= 2 * REACH; k++) { const s = t - REACH + k, v = s > this.newest[i] ? NaN : a[s % H]; w[k] = v; if (v !== v) continue; if (last < 0 ? k > 3 : k - last > 3) return NaN; if (last >= 0) for (let j = last + 1; j < k; j++) { w[j] = w[last] + (v - w[last]) * (j - last) / (k - last); sum -= kernel[j] * w[j]; } sum -= kernel[k] * v; last = k; }
      return last < 2 * REACH - 3 ? NaN : sum / 1000;
    }
  }

  // ---- the line: DataLink, spoken through a WebSocket. Every parcel that comes in gets a number, and the last hour and forty minutes can still be asked for
  const enc = new TextEncoder(), dec = new TextDecoder(), frame = (head, data = '') => { const h = enc.encode(head), d = enc.encode(data), b = new Uint8Array(3 + h.length + d.length); b[0] = 68; b[1] = 76; b[2] = h.length; b.set(h, 3); b.set(d, 3 + h.length); return b; };
  class Line {
    constructor() { this.answers = []; this.onpacket = null; this.onend = () => {}; this.heard = 0; }
    open(ms = 12000) { return new Promise((done, no) => { const ws = this.ws = new WebSocket(LINE, ['DataLink1.0']), late = setTimeout(() => { ws.close(); no(new Error('no answer')); }, ms); ws.binaryType = 'arraybuffer'; ws.onopen = () => { clearTimeout(late); done(); }; ws.onerror = () => { clearTimeout(late); no(new Error('no line')); };
      ws.onclose = () => { this.shut = true; for (const a of this.answers.splice(0)) a.no(new Error('closed')); this.onend(); };
      ws.onmessage = e => { const b = new Uint8Array(e.data), len = b[2], head = dec.decode(b.subarray(3, 3 + len)), body = b.subarray(3 + len); this.heard = Date.now(); if (this.onpacket && head.startsWith('PACKET')) { const p = head.split(' '); return this.onpacket({ stream: p[1], id: +p[2], at: p[3] / 1e6, end: p[5] / 1e6, body }); } this.answers.shift()?.done({ head, body }); }; }); }
    ask(head, data) { return new Promise((done, no) => { this.answers.push({ done, no }); this.ws.send(frame(head, data)); }); }
    close() { this.onend = () => {}; this.onpacket = null; this.ws?.close(); }
    /** when a parcel came in, or nothing if it is no longer there */
    async time(id) { const r = await this.ask('READ ' + id); return r.head.startsWith('PACKET') ? r.head.split(' ')[3] / 1e6 : null; }
    async latest() { const r = await this.ask('POSITION SET LATEST'), id = +r.head.split(' ')[1]; if (!r.head.startsWith('OK')) throw new Error(r.head); return { id, t: await this.time(id) }; }
    /** the number of the parcel that came in at a moment, found by a few guesses */
    async find(t, top) { let hi = top, lo = null, rate = 5000; for (let i = 0; i < 9; i++) { const id = Math.round(hi.id - (hi.t - t) * rate), at = await this.time(id); if (at === null) { rate *= .8; continue; } lo = { id, t: at }; if (Math.abs(at - t) < 5) break; if (top.t - at > 1) rate = (top.id - id) / (top.t - at); hi = lo; } return lo; }
    /** everything of the wanted streams since that parcel, and whatever comes from then on */
    async stream(match, id, onpacket) { const m = await this.ask('MATCH ' + enc.encode(match).length, match); if (!m.head.startsWith('OK')) throw new Error(m.head); const p = await this.ask('POSITION SET ' + id); if (!p.head.startsWith('OK')) throw new Error(p.head); this.onpacket = onpacket; this.ws.send(frame('STREAM')); }
  }

  return { ARCHIVE, REACH, SLOW, SEA, record, records, Slow, Tape, Line };
})();
