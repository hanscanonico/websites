'use strict';
// What a hand can feel. All the locks here but one are held shut by several parts at once. Nothing is made perfectly,
// so when the bolt is pressed the strain falls on one part at a time: that part is stiff, and the others are loose.
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
class Hold {
  // gate: where each part lets the bolt by. shallow: false notches. spring: loose parts fly back. over: how far past the gate trips the detector. wrap: rings go round.
  constructor(o) { Object.assign(this, { tol: .02, spring: true, over: Infinity, wrap: 0, top: 1, shallow: [] }, o); this.n = this.gate.length; this.play = shuffle(this.gate.map((_, i) => lerp(.05, .32, i / max(1, this.n - 1)))); this.lock(); }
  lock() { this.pos = this.gate.map(() => 0); this.on = this.open = false; this.tripped = -1; this.b = 0; this.stiff = -1; return this; }
  notches(i) { const w = this.wrap, near = g => w ? g + round((this.pos[i] - g) / w) * w : g; return [[near(this.gate[i]), true], ...(this.shallow[i] || []).map(g => [near(g), false])]; }
  seat(i) { const f = this.notches(i).find(([g]) => abs(this.pos[i] - g) <= this.tol + 1e-9); return f ? f[1] ? 'true' : 'false' : 'out'; }
  limit(i) { const s = this.seat(i); return s === 'true' ? 1 : s === 'false' ? .5 + this.play[i] * .4 : this.play[i]; }
  held(i) { return this.on && this.seat(i) !== 'out' && this.b > this.play[i] + 1e-9; }
  // Let the bolt creep as far as the parts allow. Returns true if it moved on.
  settle() {
    const was = this.b; if (!this.on || this.tripped >= 0) { this.b = 0; this.stiff = -1; return false; }
    let b = 1, k = -1; for (let i = 0; i < this.n; i++) { const l = this.limit(i); if (l < b) { b = l; k = i; } } this.b = b; this.stiff = k; if (b >= 1) this.open = true; return b > was + 1e-9;
  }
  press(on) { this.on = on; const moved = this.settle(); if (!on && this.spring) this.falling = true; return moved; }
  // Try to bring part i to a place. Returns what the hand feels: 'loose', 'stiff', 'set', 'false', 'held', 'trip' or 'open'.
  move(i, to) {
    if (this.open) return 'held'; if (!this.wrap) to = clamp(to, 0, this.top); const from = this.pos[i], s = this.seat(i);
    if (this.held(i)) { const [g] = this.notches(i).find(([g]) => abs(from - g) <= this.tol + 1e-9), pull = to - g; if (s === 'true' || abs(pull) < this.tol * 4) { this.pos[i] = g + clamp(pull, -this.tol, this.tol) * .6; return 'held'; } }
    if (this.on && i === this.stiff) {
      // the strained part drops into the first notch it is drawn across, however fast it is drawn
      const w = this.wrap, all = this.notches(i).flatMap(([g, t]) => w ? [[g - w, t], [g, t], [g + w, t]] : [[g, t]]);
      const hit = all.filter(([g]) => abs(g - from) > this.tol && (g - from) * (to - from) > 0 && abs(g - from) <= abs(to - from) + this.tol).sort((a, b) => abs(a[0] - from) - abs(b[0] - from))[0];
      this.pos[i] = hit ? hit[0] : to; this.settle(); return this.open ? 'open' : !hit ? 'stiff' : hit[1] ? 'set' : 'false';
    }
    this.pos[i] = to; if (to > this.gate[i] + this.over && this.on) { this.tripped = i; this.settle(); return 'trip'; }
    this.settle(); return this.open ? 'open' : 'loose';
  }
  // After the hand lets go: loose parts fall back. Returns true while something is still moving.
  relax(dt, hand = -1) {
    if (!this.spring) return false; let busy = false;
    for (let i = 0; i < this.n; i++) { if (i === hand || i === this.tripped || !this.pos[i] || this.open || this.held(i) || (this.on && i === this.stiff)) continue; this.pos[i] = max(0, this.pos[i] - dt * 5.5); busy = true; if (!this.pos[i]) this.landed?.(i); }
    if (busy) this.settle(); return busy;
  }
  clear() { this.tripped = -1; this.on = false; this.settle(); }
}

/* ---- sound: struck metal, made here ---- */
const Sound = {
  on: true, ctx: null,
  wake() { if (!this.on || this.ctx) return this.ctx?.resume?.(); const C = self.AudioContext || self.webkitAudioContext; if (!C) return; if (navigator.audioSession) navigator.audioSession.type = 'playback'; const c = this.ctx = new C(), n = c.createBuffer(1, c.sampleRate, c.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; this.noise = n; this.out = c.createDynamicsCompressor(); this.gain = c.createGain(); this.gain.gain.value = .8; this.gain.connect(this.out).connect(c.destination); },
  // partials: [pitch, loudness, seconds]
  hit(partials, thud = 0, hiss = .2, at = 0) {
    const c = this.ctx; if (!c || !this.on || c.state === 'closed') return; const t = c.currentTime + at + .002;
    for (const [f, g, s] of partials) { const o = c.createOscillator(), a = c.createGain(); o.frequency.value = f * (1 + (Math.random() - .5) * .03); a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(g, t + .0012); a.gain.exponentialRampToValueAtTime(.0002, t + s); o.connect(a).connect(this.gain); o.start(t); o.stop(t + s + .02); }
    if (hiss) { const s = c.createBufferSource(), f = c.createBiquadFilter(), a = c.createGain(); s.buffer = this.noise; f.type = 'bandpass'; f.frequency.value = thud ? 900 : 4200; f.Q.value = .8; a.gain.setValueAtTime(hiss, t); a.gain.exponentialRampToValueAtTime(.0002, t + (thud ? .09 : .03)); s.connect(f).connect(a).connect(this.gain); s.start(t, Math.random() * .8, .12); }
    if (thud) { const o = c.createOscillator(), a = c.createGain(); o.frequency.setValueAtTime(170, t); o.frequency.exponentialRampToValueAtTime(62, t + .12); a.gain.setValueAtTime(thud, t); a.gain.exponentialRampToValueAtTime(.0002, t + .22); o.connect(a).connect(this.gain); o.start(t); o.stop(t + .25); }
  },
  loose(i = 0) { this.hit([[2700 + i * 90, .16, .06], [4600 + i * 130, .09, .04]], 0, .2); },
  dull() { this.hit([[420, .3, .05], [760, .14, .035]], 0, .12); },
  set() { this.hit([[1750, .2, .1], [3120, .14, .08], [5300, .08, .05]], .4, .3); },
  half() { this.hit([[1180, .16, .06], [2050, .09, .045]], .22, .2); },
  open() { this.hit([[640, .16, .35], [1430, .12, .5], [2380, .07, .6], [3950, .03, .5]], .8, .5); this.hit([[980, .1, .4], [2210, .06, .5]], .5, .35, .13); },
  trip() { this.hit([[3300, .16, .3], [4870, .12, .35], [7100, .06, .25]], .1, .4); this.hit([[3300, .06, .25]], 0, .1, .07); },
  bump() { this.hit([[310, .12, .06], [890, .07, .08], [1620, .04, .06]], .5, .25); },
  file() { for (let i = 0; i < 3; i++) this.hit([[2900 + i * 200, .012, .03]], 0, .13, i * .045); },
  // The scrape of a strained part, fed with how fast it is dragged.
  scrape(v) { const c = this.ctx; if (!c || !this.on) return; if (!this.rub) { const s = c.createBufferSource(), f = c.createBiquadFilter(), g = this.rub = c.createGain(); s.buffer = this.noise; s.loop = true; f.type = 'bandpass'; f.frequency.value = 1500; f.Q.value = 2.2; g.gain.value = 0; s.connect(f).connect(g).connect(this.gain); s.start(); } this.rub.gain.setTargetAtTime(min(.16, v), c.currentTime, .02); this.rub.gain.setTargetAtTime(0, c.currentTime + .05, .04); },
};
const buzz = ms => { if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(ms); }; // browsers refuse it before the first tap
