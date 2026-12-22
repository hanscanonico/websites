'use strict';
/* The sound of the bells, made here rather than recorded. A tuned church bell rings five named notes at once:
   the hum an octave down, the prime, the tierce (a minor third, which is why bells sound a little sad), the quint and the nominal. */
const PARTIALS = [ // ratio to the strike note, loudness, seconds to die away
  [.5, .3, 13], [1, .46, 8], [1.2, .5, 7.5], [1.5, .15, 4], [2, .8, 4.2], [2.5, .14, 2.2], [2.67, .1, 2], [3, .4, 2.2], [4.05, .3, 1.3], [5.2, .17, .7], [6.4, .1, .45], [7.7, .06, .3]];
const SCALE = [1, 9 / 8, 5 / 4, 4 / 3, 3 / 2, 5 / 3, 15 / 8, 2];
const noteOf = (bell, n) => (n > 6 ? 329.6 : 392) * SCALE[n - bell]; // the tenor, bell n, is the keynote: G for up to six bells, E for eight
function cast(note, rate) { // one stroke of one bell, as samples
  const out = new Float32Array(Math.round(rate * 5)), size = Math.sqrt(392 / note);
  const add = (f, a, t60) => { // a decaying sine by recurrence: y = 2r cos(w) y' - r2 y''
    const w = TAU * f / rate, r = Math.exp(-6.91 / (t60 * rate)), c = 2 * r * Math.cos(w), d = r * r, m = Math.min(out.length, Math.ceil(t60 * rate * 1.3)); let y1 = 0, y2 = -a * Math.sin(w) / r; // starts at zero, rising
    for (let i = 0; i < m; i++) { const y = c * y1 - d * y2; y2 = y1; y1 = y; out[i] += y; } };
  PARTIALS.forEach(([q, a, t], i) => { const f = note * q, beat = .25 + i * .13; // each note is a close pair, so it wavers. The clapper rests on the bell after striking, which takes the first of the sound away quickly
    add(f, a * .42, t * size * .16); add(f - beat / 2, a * .34, t * size); add(f + beat / 2, a * .24, t * size * .9); });
  const r = seeded(Math.round(note)); let low = 0; for (let i = 0; i < rate * .03; i++) { low += ((r() * 2 - 1) - low) * .55; out[i] += low * .5 * Math.exp(-i / rate / .006); } // the knock of iron on bronze
  let top = 0; for (const v of out) top = Math.max(top, Math.abs(v)); for (let i = 0; i < out.length; i++) out[i] *= .9 / top; return out;
}
const sound = {
  ctx: null, bus: null, bells: new Map(), live: [],
  open() { // must follow a click or a key
    if (navigator.audioSession) navigator.audioSession.type = 'playback'; // iPhones: play even when the phone is set to silent
    if (!this.ctx) {
      const c = this.ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' }), n = Math.round(c.sampleRate * 1.9), ir = c.createBuffer(2, n, c.sampleRate), r = seeded(1715);
      for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); let low = 0; for (let i = 0; i < n; i++) { const t = i / c.sampleRate; low += ((r() * 2 - 1) - low) * (.12 + .4 * Math.exp(-t * 3)); d[i] = low * Math.exp(-t * 3.6) * Math.min(1, t / .012); } }
      const wet = c.createConvolver(), g = c.createGain(), dry = c.createGain(), lim = c.createDynamicsCompressor(); wet.buffer = ir; g.gain.value = .5; dry.gain.value = .8; lim.threshold.value = -9; lim.ratio.value = 5; lim.release.value = .2;
      this.in = c.createGain(); this.in.connect(dry).connect(lim); this.in.connect(wet).connect(g).connect(lim); lim.connect(c.destination);
    }
    this.ctx.resume(); return this;
  },
  bell(i, n) { const f = noteOf(i, n), id = Math.round(f * 100); if (!this.bells.has(id)) { const d = cast(f, 44100), b = new AudioBuffer({ length: d.length, sampleRate: 44100, numberOfChannels: 1 }); b.copyToChannel(d, 0); this.bells.set(id, b); } return this.bells.get(id); },
  tune(n) { const later = window.requestIdleCallback || (f => setTimeout(f, 60)); let i = n; const next = () => { if (i) { this.bell(i--, n); later(next); } }; later(next); }, // cast them while nothing else is going on
  strike(i, n, when, loud = .5) {
    const c = this.ctx, s = c.createBufferSource(), g = c.createGain(), p = c.createStereoPanner ? c.createStereoPanner() : c.createGain(); s.buffer = this.bell(i, n); g.gain.value = loud; if (p.pan) p.pan.value = n > 1 ? ((i - 1) / (n - 1) - .5) * .9 : 0;
    s.connect(g).connect(p).connect(this.in); s.start(Math.max(when, c.currentTime)); const v = { s, g }; this.live.push(v); s.onended = () => { const k = this.live.indexOf(v); if (k >= 0) this.live.splice(k, 1); };
  },
  hush(t = .5) { if (!this.ctx) return; const now = this.ctx.currentTime; for (const { s, g } of this.live) { g.gain.setTargetAtTime(0, now, t / 4); try { s.stop(now + t); } catch { /* it had not begun */ } } this.live.length = 0; },
  now() { return this.ctx ? this.ctx.currentTime : 0; },
  /* The moment of the performance that is coming out of the speakers when the page's clock says p. What you hear is a little behind what is being computed. */
  heard(p = performance.now()) {
    const c = this.ctx, ago = (performance.now() - p) / 1000; let late = c.outputLatency || c.baseLatency || .01;
    if (c.getOutputTimestamp) { const o = c.getOutputTimestamp(), h = o.contextTime + (performance.now() - o.performanceTime) / 1000; if (o.performanceTime > 0 && c.currentTime - h >= 0 && c.currentTime - h < .6) late = c.currentTime - h; }
    this.late = this.late === undefined ? late : this.late + (late - this.late) * .08; return c.currentTime - this.late - ago;
  },
};
