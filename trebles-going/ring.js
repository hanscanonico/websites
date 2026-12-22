'use strict';
/* Ringing one bell of the band. Times are seconds on the sound card's clock; what the eye sees follows what the ear is hearing. */
const PACE = 28; // rows a minute, about the speed of a peal
const beatOf = (n, pace) => 120 / pace / (2 * n + 1); // two rows and the short pause before every other row share the time out evenly
const blowAt = (r, p, n) => r * n + Math.floor(r / 2) + p; // in beats

/* what can be rung: rounds first, then the changes, then rounds again */
const TOUCHES = [
  { id: 'rounds', name: 'Rounds', call: '', say: 'The same order over and over, highest bell to lowest. Find the beat.' },
  { id: 'hunt', name: 'Plain hunt', call: 'Go plain hunt', m: 'hunt6', say: 'Walk your bell out to the back, one place a row, and home again.' },
  { id: 'bob4', name: 'Plain Bob, four bells', call: 'Go Plain Bob', m: 'bob4', say: 'Every order four bells can make, once each.' },
  { id: 'grandsire', name: 'Grandsire, five bells', call: 'Go Grandsire', m: 'grandsire5', say: 'Devised around 1650. The sixth bell keeps time at the back.' },
  { id: 'bob6', name: 'Plain Bob, six bells', call: 'Go Plain Bob', m: 'bob6', say: 'Plain hunt, until the first bell leads. Then some bells dodge back a place.' },
  { id: 'cambridge', name: 'Cambridge Surprise, six bells', call: 'Go Cambridge', m: 'cambridge6', say: 'A long and knotted line. Listen to it before you try.' },
];
const LEAD_IN = 4, LEAD_OUT = 2;
function rowsOf(t) {
  const m = t.m && METHODS[t.m], n = m ? m.n + m.n % 2 : 6, home = rounds(n), body = m ? course(m).rows.map(r => r.length < n ? [...r, n] : r) : Array.from({ length: 8 }, () => home);
  return { n, rows: [...Array.from({ length: LEAD_IN }, () => home), ...body, ...Array.from({ length: LEAD_OUT }, () => home)] };
}
const lengthOf = t => { const { n, rows } = rowsOf(t); return blowAt(rows.length, 0, n) * beatOf(n, PACE); };

class Ringing {
  /* o: { me, auto, slow, real, heart, mute, pace } */
  constructor(touch, o = {}) {
    Object.assign(this, { touch, ...(o.rows ? { rows: o.rows, n: o.n } : rowsOf(touch)), o }); this.beat = beatOf(this.n, o.pace || (o.slow ? PACE * .66 : PACE)); this.me = Math.min(o.me || 0, this.n); this.lag = o.real ? LAG : 0;
    this.place = this.rows.map(r => { const at = []; r.forEach((b, p) => { at[b] = p; }); return at; }); this.r = seeded(1 + (o.seed || 0)); this.next = 0; this.mine = 0; this.blows = []; this.done = false;
    this.clock = o.mute ? () => performance.now() / 1000 : () => sound.heard(); this.t0 = (o.mute ? this.clock() : sound.now()) + (o.wait ?? 2.9);
    this.at = rounds(this.n).map(b => this.rows.map((_, r) => this.due(r, b))); this.stroke = rounds(this.n).map(() => 0); this.jump = { by: 0, at: -9 };
  }
  due(r, b) { return this.t0 + blowAt(r, this.place[r][b], this.n) * this.beat; }
  get end() { return this.t0 + blowAt(this.rows.length, 0, this.n) * this.beat; }
  get alone() { return !this.me || this.o.auto; } // nobody at the keyboard: the band rings every bell
  tick() { // the band: strikes are booked a little ahead, so that they are exact however busy the page is
    const now = this.o.mute ? this.clock() : sound.now(), h = this.clock();
    for (; this.next < this.rows.length * this.n; this.next++) {
      const r = Math.floor(this.next / this.n), p = this.next % this.n, b = this.rows[r][p]; let t = this.due(r, b); if (t > now + .18) break;
      if (b === this.me && !this.alone) continue; t += (this.r() + this.r() - 1) * (this.o.mute ? 0 : .012); this.at[b - 1][r] = t; if (!this.o.mute) sound.strike(b, this.n, t, this.me && !this.o.auto ? .4 : .5); // people, not machines: a few thousandths either way
    }
    if (!this.alone && this.mine < this.rows.length && h > this.due(this.mine, this.me) - this.lag + 1.6 * this.beat) this.strike(h, null); // it cannot be left hanging
    if (h > this.end + 1.6) this.done = true;
  }
  press(p) { // the ringer's own blow. p: when the key went down, on the page's clock
    if (this.alone || this.done || this.mine >= this.rows.length) return null;
    const h = sound.heard(p), off = h - (this.due(this.mine, this.me) - this.lag); if (off < -1.7 * this.beat) return 'early'; return this.strike(h, off);
  }
  strike(h, off) {
    const r = this.mine++, was = this.at[this.me - 1][r], t = h + this.lag; this.at[this.me - 1][r] = t; if (!this.lag) this.jump = { by: Math.max(0, was - t) / SWING, at: h };
    sound.strike(this.me, this.n, this.lag ? t : 0, .72); this.blows.push({ r, off }); return off;
  }
  pose(b, t = this.clock()) { // where bell b is in its swing
    const at = this.at[b - 1], you = b === this.me; let k = this.stroke[b - 1]; while (k + 1 < at.length && t >= at[k + 1] - LAG) k++; this.stroke[b - 1] = k;
    const hand = k % 2 === 0, waiting = you && !this.alone && k >= this.mine; let u = (t - at[k] + LAG) / SWING; const out = { who: you ? 'you' : b === 1 ? 'treble' : '', ring: 0 };
    if (waiting) u = this.lag ? Math.min(u, 0) : Math.min(u, STRIKE); if (you && t - this.jump.at < .5) u -= this.jump.by * Math.exp((this.jump.at - t) / .07);
    if (u < 0) { const v = clamp(1 + (t - at[0] + LAG) / .7, 0, 1), first = k === 0; const lean = first ? mix(.05, REST, ease(v)) : REST; out.phi = hand ? lean : TAU - lean; out.clapper = clapperAt(0, hand); return out; }
    if (u <= 1) { out.phi = hand ? phiAt(u) : TAU - phiAt(u); out.clapper = clapperAt(u, hand); }
    else { const last = k + 1 >= at.length, from = at[k] - LAG + SWING, hold = last ? .8 : at[k + 1] - LAG - from, v = clamp((t - from) / Math.max(.02, hold), 0, 1), lean = last ? mix(REST, .05, ease(v)) : REST * (1 - .8 * Math.min(1, hold / .8) * Math.sin(Math.PI * v)); out.phi = hand ? TAU - lean : lean; out.clapper = clapperAt(1, hand); } // held up near the balance
    const age = (t - at[k]) / .6; if (!waiting && age > 0 && age < 1) out.ring = age; return out;
  }
}

/* ---- the paper with the rows on it ---- */
class Sheet {
  constructor(canvas) { this.c = canvas; this.x = canvas.getContext('2d'); }
  fit(n) { const k = Math.min(2, window.devicePixelRatio || 1), w = this.c.clientWidth, h = this.c.clientHeight; if (w !== this.w || h !== this.h || k !== this.k) { Object.assign(this, { w, h, k }); this.c.width = w * k; this.c.height = h * k; } this.cw = Math.min(60, (w - 28) / n); this.rh = clamp(h / 8.2, 30, 48); this.left = (w - this.cw * n) / 2; }
  draw(g) {
    const n = g.n; this.fit(n); const { x, w, h, k, cw, rh } = this, t = g.clock() + g.lag, me = g.me, X = p => this.left + (p + .5) * cw, gap = rh * .3, Y = r => r * rh + Math.floor(r / 2) * gap;
    // where the pointer is: between the last blow and the next one
    const beats = (t - g.t0) / g.beat, R = g.rows.length; let r = 0; while (r + 1 < R && beats >= blowAt(r + 1, 0, n) - .5) r++;
    const start = blowAt(r, 0, n), px = clamp(beats - start, 0, n - 1), back = clamp((beats - start + .5) / .6, 0, 1), from = Math.max(0, r - 1), top = h * .4 - mix(Y(from), Y(r), r ? ease(back) : 1);
    x.setTransform(k, 0, 0, k, 0, 0); x.clearRect(0, 0, w, h); const a = Math.max(0, r - 6), b = Math.min(R - 1, r + 7), known = i => !g.o.heart || i < r || (i === r && beats - start > g.place[r][me]), fs = rh * .56;
    const line = (bell, c, lw, upto) => { x.strokeStyle = c; x.lineWidth = lw; x.lineJoin = x.lineCap = 'round'; x.beginPath(); for (let i = a; i <= upto; i++) x.lineTo(X(g.place[i][bell]), top + Y(i)); x.stroke(); };
    const upto = g.o.heart ? Math.max(a, r - 1) : b; if (me !== 1) line(1, RED, 2, upto); if (me) line(me, BLUE, 5, upto);
    if (me !== 1) { x.fillStyle = '#fff'; for (let i = a; i <= b; i++) if (known(i)) { x.beginPath(); x.arc(X(g.place[i][1]), top + Y(i), rh * .3, 0, TAU); x.fill(); } } // a gap in the red line for each 1
    if (beats > -1.2 && beats < blowAt(R, 0, n)) { x.fillStyle = WALL; x.beginPath(); x.arc(X(beats < 0 ? 0 : px), top + Y(r) , rh * .46, 0, TAU); x.fill(); }
    x.textAlign = 'center'; x.textBaseline = 'middle';
    for (let i = a; i <= b; i++) for (let p = 0; p < n; p++) {
      const bell = g.rows[i][p], y = top + Y(i), mine = bell === me; if (!known(i)) { x.fillStyle = 'rgba(27,37,64,.18)'; x.beginPath(); x.arc(X(p), y, 2, 0, TAU); x.fill(); continue; }
      const hit = mine && !g.alone && g.blows[i]; if (mine) { const ok = hit && hit.off !== null && Math.abs(hit.off) <= FAIR, r0 = rh * .37; x.fillStyle = hit && !ok ? '#fff' : BLUE; x.beginPath(); x.arc(X(p), y, r0, 0, TAU); x.fill(); if (hit && !ok) { x.strokeStyle = hit.off === null ? RED : BLUE; x.lineWidth = 2.5; x.stroke(); } x.fillStyle = hit && !ok ? (hit.off === null ? RED : BLUE) : '#fff'; }
      else x.fillStyle = bell === 1 && me !== 1 ? RED : INK;
      x.font = `${mine ? 700 : 500} ${fs}px Besley, serif`; x.fillText(bell, X(p), y + fs * .03);
    }
    if (me && !g.alone && !g.o.heart && g.mine < R) { // a ring closes on your number: strike when it touches
      const wait = (g.due(g.mine, me) - t) / g.beat; if (wait > -.6 && wait < 2.2) { const f = clamp(wait / 2.2, 0, 1); x.strokeStyle = BLUE; x.globalAlpha = 1 - f * .8; x.lineWidth = 2.5; x.beginPath(); x.arc(X(g.place[g.mine][me]), top + Y(g.mine), rh * (.4 + f * 1.5), 0, TAU); x.stroke(); x.globalAlpha = 1; } }
  }
}
const FINE = .07, FAIR = .13; // seconds: in place, and near enough
function verdict(g) {
  const b = g.blows, hit = b.filter(v => v.off !== null), fine = hit.filter(v => Math.abs(v.off) <= FINE).length, fair = hit.filter(v => Math.abs(v.off) > FINE && Math.abs(v.off) <= FAIR).length, mean = hit.length ? hit.reduce((s, v) => s + v.off, 0) / hit.length : 0;
  return { n: b.length, fine, fair, wild: hit.length - fine - fair, missed: b.length - hit.length, mean, share: b.length ? (fine + fair) / b.length : 0 };
}
