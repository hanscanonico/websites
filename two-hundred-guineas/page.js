'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
addEventListener('hashchange', () => { if (location.hash === '#peek') location.reload(); });
const peek = location.hash === '#peek', calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (peek) { let a = 41; Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

/* ---- the brass the page is made of ---- */
{ const n = 420, c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d'), d = x.createImageData(n, n);
  for (let y = 0; y < n; y++) { const w = [1, 2, 3, 5].map(k => [k, Math.random() * TAU, Math.random()]), base = Math.random() - .5; for (let i = 0; i < n; i++) { const v = base + w.reduce((s, [k, p, a]) => s + a * cos(i / n * TAU * k + p), 0) * .1, o = (y * n + i) * 4, l = v > 0 ? 255 : 40; d.data[o] = l; d.data[o + 1] = l * .93; d.data[o + 2] = l * .7; d.data[o + 3] = min(255, abs(v) * (l > 99 ? 34 : 17)); } }
  x.putImageData(d, 0, 0); document.documentElement.style.setProperty('--grain', `url(${c.toDataURL()})`); }

const span = s => { s = max(1, round(s)); const m = floor(s / 60), r = s % 60; return [m && `${m} minute${m > 1 ? 's' : ''}`, (r || !m) && `${r} second${r === 1 ? '' : 's'}`].filter(Boolean).join(' '); };
const ORDER = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth'];

/* ---- what has been opened ---- */
const HOBBS = { letters: ['The letter lock', 'A few minutes, on a safe in Liverpool'], wards: ['The warded lock', 'No time recorded'], levers: ['Chubb’s detector lock', '25 minutes'], slides: ['The lock in the window', '51 hours, on 16 days'], pins: ['Yale’s pin lock', 'No time recorded'] };
const Log = {
  got: {}, load() { try { this.got = JSON.parse(localStorage.getItem('guineas')) || {}; } catch {} }, save() { if (!peek) try { localStorage.setItem('guineas', JSON.stringify(this.got)); } catch {} },
  add(id, secs, covered) { const o = this.got[id]; if (!o || secs < o.secs || (covered && !o.covered)) this.got[id] = { secs: o && !covered ? min(o.secs, secs) : secs, covered: covered || !!o?.covered }; this.save(); this.show(); },
  line(id) { const o = this.got[id]; return o ? span(o.secs) + (o.covered ? ', with the cover on' : '') : 'Not yet'; },
  show() {
    $('#opened tbody').replaceChildren(...Object.entries(HOBBS).map(([id, [name, his]]) => { const r = document.createElement('tr'); for (const [t, v] of [['th', name], ['td', this.line(id)], ['td', his]]) { const c = document.createElement(t); c.textContent = v; if (t === 'th') c.scope = 'row'; r.append(c); } return r; }));
    $('#copy').disabled = $('#forget').disabled = !Object.keys(this.got).length;
    for (const id of Object.keys(HOBBS)) { const t = $(`#${id} .tale`), s = $('.seal', t); if (!this.got[id]) s?.remove(); else if (!s) t.insertAdjacentHTML('afterbegin', '<svg class="seal" viewBox="0 0 104 104" role="img" aria-label="A wax seal: you opened this lock"><path d="M52 3c9 0 13 5 21 8s15 3 20 11 1 14 4 22 6 11 3 20-10 11-15 18-6 14-14 18-14-1-22 1-13 4-21-1-10-11-16-17S4 73 4 64s6-12 7-20 1-14 7-21 14-5 20-11S43 3 52 3z"/><circle cx="52" cy="52" r="33"/><text x="52" y="50">Fairly</text><text x="52" y="67">opened</text></svg>'); }
  },
};

/* ---- one clock for everything that moves ---- */
let studio = null, raf = 0, last = 0, slow = 0, level = 0, rest = 0; const shown = [];
const wake = () => { if (!raf) { last = performance.now() - 16; raf = requestAnimationFrame(tick); } };
function tick(now) {
  raf = 0; const dt = clamp((now - last) / 1000, .001, .12); let busy = false; studio.rough = level;
  for (const b of shown) if (b.near && (b.dirty || b.busy)) { b.dirty = false; b.busy = b.frame(dt); busy ||= b.busy; }
  // If frames keep coming late, draw a rougher picture while things move, and a fine one when they stop.
  requestAnimationFrame(t => { slow = t - now > 65 && t - now < 2500 ? slow + 1 : max(0, slow - 1); if (slow > 3 && level < 2) { level++; slow = 0; } });
  clearTimeout(rest); rest = level && level < 3 ? setTimeout(() => { rest = 0; if (raf) return; studio.rough = 0; for (const b of shown) if (b.near) b.shoot(); }, 280) : 0;
  if (busy && !raf) { last = now; raf = requestAnimationFrame(tick); }
}
class Show {
  constructor(cv, lock) { this.cv = cv; this.lock = lock; this.near = this.dirty = this.busy = false; shown.push(this); new IntersectionObserver(e => { this.near = e.at(-1).isIntersecting; this.stir(); }, { rootMargin: '150px' }).observe(cv); new ResizeObserver(() => this.stir()).observe(cv); }
  stir() { this.dirty = true; wake(); }
  shoot() { if (this.cv.clientWidth) this.shot = studio.shoot(this.lock.root, this.lock.cam, this.cv); }
}
class Hero extends Show {
  t = 0; x = 0; y = 0; ax = 0; ay = 0;
  constructor(cv) { super(cv, windowLock()); this.t = calm || peek ? 9 : 0; if (!calm) $('.hero').addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = cv.getBoundingClientRect(); this.ax = clamp((e.clientX - r.left - r.width / 2) / innerWidth, -1, 1); this.ay = clamp((e.clientY - r.top - r.height / 2) / innerHeight, -1, 1); this.stir(); }); }
  frame(dt) { const k = 1 - Math.exp(-dt * 6); this.t += dt; this.x += (this.ax - this.x) * k; this.y += (this.ay - this.y) * k; const s = this.t < 4 ? .13 * Math.exp(-this.t * 1.1) * cos(this.t * 4.2) : 0; this.lock.hang.rz = s; this.lock.cam.yaw = -.2 + this.x * .5; this.lock.cam.pitch = .1 - this.y * .4; this.shoot(); return s !== 0 || abs(this.ax - this.x) + abs(this.ay - this.y) > .004; }
}

/* ---- a lock held by several parts ---- */
const TALK = {
  letters: { key: '', part: i => `The ${ORDER[i]} ring`, off: 'Put the wire in first. Until something pulls, every ring is loose.', loose: 'wobbles.', stiff: 'doesn’t wobble. It has the strain. Turn it until it gives.', set: 'gave, and the rod crept a little. Another ring has the strain now.', held: 'is caught in place.', open: 'The rod slides out.', on: 'Take the wire out', idle: 'Put the wire in', press: 'The wire pushes the ends apart. One ring has the strain. Which one won’t wobble?', drop: 'Without the wire, every ring is loose again.' },
  levers: { key: 'Each step of the key lifts one lever, just as far as it needs.', part: i => `Lever ${i + 1}`, off: 'Hang the weight first. Until something presses on the bolt, every lever is loose.', loose: 'bounces.', stiff: 'doesn’t bounce. It has the strain. Lift it gently.', set: 'gave, and the bar slipped into its slot. Another lever has the strain now.', held: 'is in place.', open: 'The bar slides into six slots and the bolt draws back.', on: 'Take the weight off', idle: 'Hang the weight', press: 'The bar presses on the levers. One has the strain. Which one won’t bounce?', drop: 'Without the weight, the levers all drop.', trip: 'was lifted too high. The blue rod has caught it, and the bolt is stuck.' },
  slides: { key: 'The key is a tube. Each slot in its end pushes one slide to its own depth.', part: () => 'This slide', off: 'Press on the barrel first. Until something turns it, every slide is loose.', loose: 'rattles.', stiff: 'doesn’t rattle. It has the strain. Push it in.', set: 'caught cleanly. Another slide has the strain now.', false: 'caught, but it sounded dull.', held: 'is caught.', soft: 'is stiff, but it gives a little. This is a shallow notch: move it on.', half: 'The barrel turned a little way and stuck. A slide somewhere is in a shallow notch, and it will feel stiff.', open: 'All eighteen notches are level, and the barrel turns.', on: 'Let go of the barrel', idle: 'Press on the barrel', press: 'You are pressing on the barrel. One slide has the strain. Turn the lock and find the one that won’t rattle.', drop: 'You let go. The slides stay where you left them.' },
  pins: { key: 'The pins ride over the key, and each notch leaves one pin at its own height.', part: i => `Pin ${i + 1}`, off: 'Hang the weight first. Until something turns the barrel, every pin is loose.', loose: 'bounces.', stiff: 'doesn’t bounce. It has the strain. Lift it gently.', set: 'clicked, and the barrel turned a hair. Another pin has the strain now.', held: 'is set.', open: 'Five cuts in a row, and the barrel turns.', on: 'Take the weight off', idle: 'Hang the weight', press: 'The weight turns the barrel as far as it will go. One pin has the strain. Which one won’t bounce?', drop: 'Without the weight, the pins all drop.' },
};
class Bench extends Show {
  shake = []; grab = null; t0 = 0; withKey = false; covered = false; keying = false;
  constructor(id, make) {
    super($(`#${id} canvas`), make(studio)); this.id = id; this.el = $('#' + id); this.talk = TALK[id]; this.at = max(0, this.lock.at); const cv = this.cv;
    for (const b of $$('[data-do]', this.el)) b.addEventListener('click', () => { Sound.wake(); this['do_' + b.dataset.do](b); this.stir(); });
    cv.addEventListener('pointerdown', e => { if (e.button) return; Sound.wake(); cv.focus({ preventScroll: true }); const [x, y] = this.place(e); if (!this.over(x, y)) return; try { cv.setPointerCapture(e.pointerId); } catch {} if (!this.lock.wheel) this.touch(this.nearest(x, y)); this.snap = undefined; this.grab = { x, y, lx: x, ly: y, id: e.pointerId, from: this.lock.at, mode: '', rough: e.pointerType === 'touch' ? 8 : 4 }; cv.classList.add('held'); this.stir(); });
    cv.addEventListener('pointermove', e => this.drag(e)); for (const t of ['pointerup', 'pointercancel']) cv.addEventListener(t, e => this.drop(e));
    cv.addEventListener('touchstart', e => { const t = e.touches[0], r = cv.getBoundingClientRect(); if (e.touches.length === 1 && this.over(t.clientX - r.left, t.clientY - r.top)) e.preventDefault(); }, { passive: false });
    cv.addEventListener('keydown', e => this.key(e)); this.say(this.talk.off); this.tell();
  }
  get hold() { return this.lock.hold; }
  place(e) { const r = this.cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  say(t) { const f = $('.feel', this.el); if (f.textContent !== t) f.textContent = t; }
  // how far a point is from the part a hand could take hold of
  gap(i, x, y) { const [a, b] = this.lock.zone(i).map(p => onscreen(this.shot, p, this.cv)), l = (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2, t = clamp(((x - a[0]) * (b[0] - a[0]) + (y - a[1]) * (b[1] - a[1])) / l); return hypot(x - lerp(a[0], b[0], t), y - lerp(a[1], b[1], t)); }
  nearest(x, y) { let k = 0, m = 1e9; for (let i = 0; i < this.lock.count; i++) { const d = this.gap(i, x, y); if (d < m) { m = d; k = i; } } return k; }
  over(x, y) { if (!this.shot) return false; if (this.lock.wheel) { const [a, b] = onscreen(this.shot, [0, .3, 0], this.cv), [c] = onscreen(this.shot, [2.5, .3, 0], this.cv); return hypot(x - a, y - b) < abs(c - a) * 1.15; } return this.gap(this.nearest(x, y), x, y) < 48; }
  // Lay the pick against a part. What comes back is the whole of what a hand can know.
  touch(i, again) {
    if (i === this.at && !again && this.felt) return; this.at = i; this.felt = true; if (!this.lock.wheel) this.lock.at = i; const h = this.hold, t = this.talk, who = t.part(i); if (h.open) return;
    if (!h.on) { this.jiggle(i); Sound.loose(i % 6); this.say(h.tripped >= 0 ? 'The detector has caught. Turn it back to start again.' : t.off); return this.stir(); }
    if (i === h.stiff) { Sound.dull(); buzz(12); this.say(`${who} ${h.seat(i) === 'false' ? t.soft : t.stiff}`); if (h.seat(i) === 'false') this.jiggle(i, .35); }
    else if (h.held(i)) { Sound.hit([[900, .03, .03]], 0, .04); this.say(`${who} ${t.held}`); } else { this.jiggle(i); Sound.loose(i % 6); buzz(4); this.say(`${who} ${t.loose}`); }
    this.stir();
  }
  jiggle(i, k = 1) { if (!calm) this.shake[i] = { t: 0, k }; }
  drag(e) {
    const [x, y] = this.place(e), g = this.grab; if (!this.shot) return;
    if (!g) { if (e.pointerType === 'mouse' && !this.lock.wheel && this.over(x, y)) this.touch(this.nearest(x, y)); return; }
    if (g.id !== e.pointerId || g.done) return; const dx = x - g.x, dy = y - g.y;
    if (!g.mode) { if (hypot(dx, dy) < g.rough) return; g.mode = abs(dy) > abs(dx) ? 'pull' : 'sweep'; g.lx = x; g.ly = y; if (g.mode === 'pull' && this.lock.wheel) this.turnTo(round(this.lock.at)); return; }
    if (g.mode === 'sweep') { if (this.lock.wheel) this.turnTo(g.from - dx / this.pitch(), true); else this.touch(this.nearest(x, y)); return; }
    const i = this.at, p = this.lock.spot(i), s = this.lock.stroke(i), a = onscreen(this.shot, p, this.cv), b = onscreen(this.shot, p.map((v, k) => v + s[k]), this.cv), vx = b[0] - a[0], vy = b[1] - a[1]; const d = ((x - g.lx) * vx + (y - g.ly) * vy) / (vx * vx + vy * vy); g.lx = x; g.ly = y; this.push(d);
  }
  pitch() { const [a] = onscreen(this.shot, [0, 1.9, 0], this.cv), [b] = onscreen(this.shot, [1.5, 1.9, 0], this.cv); return max(16, abs(b - a) * STEP * 1.15); }
  turnTo(v, free) { this.lock.at = free ? v : round(v); const n = this.lock.count, i = ((round(v) % n) + n) % n; if (i !== this.at) this.touch(i); this.stir(); }
  drop(e) {
    const g = this.grab; if (!g || g.id !== e.pointerId) return; this.grab = null; this.cv.classList.remove('held');
    if (this.lock.wheel) { if (!g.mode && e.type === 'pointerup') { const [x, y] = this.place(e); let k = -1, m = 40; for (let i = 0; i < this.lock.count; i++) { const [a, b] = onscreen(this.shot, this.lock.spot(i), this.cv), d = hypot(a - x, b - y); if (d < m) { m = d; k = i; } } if (k >= 0) { const n = this.lock.count; let d = k - this.lock.at; d -= round(d / n) * n; this.turnTo(this.lock.at + d); this.touch(k, true); } } else this.turnTo(this.lock.at); }
    if (this.id === 'letters' && !this.hold.held(this.at)) this.snap = this.at; this.stir();
  }
  push(d) {
    const h = this.hold, i = this.at; if (h.open || !d) return; const stiff = h.on && i === h.stiff, was = h.pos[i], f = h.move(i, was + d * (stiff ? .55 : 1)), t = this.talk, who = t.part(i); this.stir();
    if (this.id === 'letters' && round(was) !== round(h.pos[i]) && f !== 'set') Sound.loose(round(h.pos[i]) & 3);
    if (f === 'stiff') Sound.scrape(abs(h.pos[i] - was) * (h.wrap ? .4 : 6));
    else if (f === 'open') this.opened();
    else if (f === 'set' || f === 'false') { if (this.grab) this.grab.done = true; Sound[f === 'set' ? 'set' : 'half'](); buzz(f === 'set' ? 18 : 8); this.tell(); const all = h.b >= .5; this.say(all && t.half ? t.half : `${who} ${t[f]}`); }
    else if (f === 'trip') { if (this.grab) this.grab.done = true; Sound.trip(); buzz([25, 40, 25]); this.say(`${who} ${t.trip}`); this.tell(); }
  }
  key(e) {
    const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (!k || e.metaKey || e.ctrlKey || e.altKey) return; e.preventDefault(); Sound.wake(); const n = this.lock.count;
    if (k[0]) { if (this.lock.wheel) this.turnTo(round(this.lock.at) + k[0]); else this.touch(clamp(this.at + (this.felt ? k[0] : 0), 0, n - 1), !this.felt); } else { if (!this.felt) this.touch(this.at, true); this.push(this.id === 'letters' ? k[1] * (this.hold.on && this.at === this.hold.stiff ? 1 / .55 : 1) : this.lock.wheel ? -k[1] * .1 : k[1] * .1); }
  }
  // the same lock, shut again
  relock() { this.hold.lock(); this.lock.mix?.(); this.reset(); }
  reset() { this.felt = this.withKey = this.keying = this.lock.keyed = false; this.t0 = 0; this.shake = []; this.at = 0; if (!this.lock.wheel) this.lock.at = this.id === 'letters' ? -1 : 0; this.say(this.talk.off); this.tell(); Sound.half(); }
  do_press() { const h = this.hold; if (h.open || this.keying) return this.relock(); if (h.tripped >= 0) return this.say('The detector has caught. Turn it back first.'); h.press(!h.on); if (h.on) { if (!this.t0) { this.t0 = performance.now(); this.blind = this.covered; } Sound.half(); } else Sound.loose(2); this.felt = false; this.say(h.open ? this.talk.open : h.on ? this.talk.press : this.talk.drop); if (h.open) this.opened(); this.tell(); }
  do_clear() { this.hold.clear(); Sound.set(); this.say('Turned back. The levers have dropped, and you start again.'); this.tell(); }
  do_cover(b) { this.covered = !this.covered; if (!this.covered) this.blind = false; this.lock.cover(this.covered); b.setAttribute('aria-pressed', this.covered); b.textContent = this.covered ? b.dataset.off : b.dataset.on; Sound.half(); }
  // the proper key, with the cover off so that you can see what it does
  do_key() { const c = $('[data-do=cover]', this.el); if (this.covered) this.do_cover(c); this.relock(); this.keying = this.withKey = this.lock.keyed = true; this.turned = 0; this.say(this.id === 'letters' ? `The word is ${this.lock.word}.` : this.talk.key); this.tell(); }
  do_again() { this.lock.fresh(); this.reset(); }
  tell() { const h = this.hold, p = $('[data-do=press]', this.el), c = $('[data-do=clear]', this.el), stuck = h.tripped >= 0; p.textContent = h.open ? 'Lock it again' : h.on ? this.talk.on : this.talk.idle; p.setAttribute('aria-pressed', h.on && !h.open); if (c) { const f = document.activeElement; c.hidden = !stuck; p.hidden = stuck; if (stuck && f === p) c.focus({ preventScroll: true }); else if (!stuck && f === c) p.focus({ preventScroll: true }); } p.disabled = $('[data-do=key]', this.el).disabled = this.keying; }
  opened() { this.keying = false; this.grab = null; this.hold.open = true; this.hold.b = 1; const s = (performance.now() - this.t0) / 1000; Sound.open(); buzz([30, 50, 70]); this.say(this.talk.open + (this.withKey ? '' : ` That took you ${span(s)}.`)); if (!this.withKey) Log.add(this.id, s, this.blind); this.tell(); this.stir(); }
  frame(dt) {
    const L = this.lock, h = this.hold, k = calm ? 1 : 1 - Math.exp(-dt * 11); let busy = false;
    for (let i = 0; i < L.count; i++) { const s = this.shake[i]; L.jig[i] = 0; if (!s) continue; s.t += dt; if (s.t > .42) this.shake[i] = null; else { L.jig[i] = L.wobble * s.k * Math.exp(-s.t * 9) * sin(s.t * 44); if (!h.wrap && h.pos[i] <= 0) L.jig[i] = abs(L.jig[i]); busy = true; } }
    if (this.keying && L.use) { const was = h.pos.map(p => p > .03); this.turned = calm ? 1 : this.turned + dt / 1.9; L.use(clamp(this.turned)); h.pos.forEach((p, i) => { if (p > .03 && !was[i]) Sound.loose(i % 6); }); if (this.turned > 1.12 || calm) { h.pos = [...h.gate]; this.opened(); } busy = true; }
    else if (this.keying) { let far = 0; h.gate.forEach((g, i) => { const d = h.wrap ? g + round((h.pos[i] - g) / 26) * 26 - h.pos[i] : g - h.pos[i]; h.pos[i] += d * (calm ? 1 : 1 - Math.exp(-dt * 7)); far = max(far, abs(d)); }); if (far < .012) { h.pos = h.gate.map((g, i) => h.wrap ? g + round((h.pos[i] - g) / 26) * 26 : g); this.opened(); } busy = true; }
    else if (h.relax(calm ? 1 : dt, this.grab?.mode === 'pull' && !this.grab.done ? this.at : -1)) busy = true;
    if (this.snap !== undefined && !this.keying) { const i = this.snap, to = round(h.pos[i]), d = to - h.pos[i]; if (abs(d) < .004 || h.open) { if (!h.open && !h.held(i)) h.pos[i] = to; this.snap = undefined; } else { const f = h.move(i, abs(d) < .03 ? to : h.pos[i] + d * (1 - Math.exp(-dt * 16))); if (f === 'set') { Sound.set(); buzz(18); this.say(`${this.talk.part(i)} ${this.talk.set}`); this.snap = undefined; } else if (f === 'open') { this.snap = undefined; this.opened(); } } busy = true; }
    busy = L.pose(k) || busy; this.shoot(); return busy;
  }
}

/* ---- the strip of brass on which the depths are scratched ---- */
class Wheel extends Bench {
  marks = [];
  constructor(id, make) {
    super(id, make); const s = this.strip = $('.strip', this.el), n = this.lock.count; s.append(...Array.from({ length: n }, () => document.createElement('i')));
    const go = (e, first) => { const r = s.getBoundingClientRect(), i = clamp(floor((e.clientX - r.left) / r.width * n), 0, n - 1); let d = i - this.lock.at; d -= round(d / n) * n; if (round(d)) this.turnTo(this.lock.at + d); else if (first) this.touch(i, true); };
    s.addEventListener('pointerdown', e => { if (e.button) return; Sound.wake(); try { s.setPointerCapture(e.pointerId); } catch {} this.run = true; go(e, true); }); s.addEventListener('pointermove', e => { if (this.run) go(e); }); for (const t of ['pointerup', 'pointercancel']) s.addEventListener(t, () => { this.run = false; });
  }
  do_again() { super.do_again(); this.marks = []; }
  // a scratch stays on the strip when the barrel is let go, so that you can begin again where you left off
  frame(dt) { const b = super.frame(dt), h = this.hold; [...this.strip.children].forEach((e, i) => { if (h.held(i)) this.marks[i] = h.pos[i]; e.className = i === this.at ? 'at' : ''; e.style.setProperty('--d', (this.marks[i] || 0).toFixed(3)); }); return b; }
}

/* ---- the key and the wards ---- */
class Filing extends Show {
  t0 = 0; turning = false; done = 0;
  constructor() {
    super($('#wards canvas'), wardLock(studio)); this.id = 'wards'; this.el = $('#wards'); const box = $('.blank', this.el); this.squares = []; let last = null;
    for (let y = BIT.rows - 1; y >= 0; y--) for (let x = 0; x < BIT.cols; x++) { const b = document.createElement('button'); b.type = 'button'; b.x = x; b.y = y; b.tabIndex = x || y !== BIT.rows - 1 ? -1 : 0; this.squares.push(b); box.append(b); }
    const at = (x, y) => this.squares[(BIT.rows - 1 - y) * BIT.cols + x], rub = e => { const b = document.elementFromPoint(e.clientX, e.clientY); if (b && b !== last && b.parentNode === box) { last = b; this.cut([[b.x, b.y]]); } };
    box.addEventListener('pointerdown', e => { if (e.button) return; Sound.wake(); last = null; e.target.releasePointerCapture?.(e.pointerId); this.rubbing = true; rub(e); }); box.addEventListener('pointermove', e => { if (this.rubbing && e.buttons) rub(e); }); addEventListener('pointerup', () => { this.rubbing = false; });
    box.addEventListener('click', e => { if (!e.detail && e.target.parentNode === box) this.cut([[e.target.x, e.target.y]]); });
    box.addEventListener('keydown', e => { const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key], b = e.target; if (!k || b.parentNode !== box) return; e.preventDefault(); const n = at(clamp(b.x + k[0], 0, BIT.cols - 1), clamp(b.y + k[1], 0, BIT.rows - 1)); b.tabIndex = -1; n.tabIndex = 0; n.focus(); });
    for (const b of $$('[data-do]', this.el)) b.addEventListener('click', () => { Sound.wake(); this['do_' + b.dataset.do](); this.stir(); }); this.say(`Lock 1 of 3: ${HOMES[0].name}. Turn the key and see what it hits.`); this.paint();
  }
  say(t) { $('.feel', this.el).textContent = t; }
  dented() { return this.lock.marks.filter(([x, y]) => this.lock.has(x, y)); }
  paint() { const L = this.lock, d = new Set(this.dented().map(String)); for (const b of this.squares) { const has = L.has(b.x, b.y), m = d.has(b.x + ',' + b.y); b.className = has ? m ? 'dent' : '' : 'gone'; b.setAttribute('aria-label', `Row ${BIT.rows - b.y}, column ${b.x + 1}: ${has ? m ? 'dented' : 'metal' : 'filed away'}`); } $('[data-do=file]', this.el).disabled = !d.size; $('[data-do=turn]', this.el).textContent = L.broken ? 'Take a new blank' : L.passed ? this.lock.home < 2 ? `Try it in lock ${this.lock.home + 2}` : 'Start again' : 'Turn the key'; }
  cut(list) { const L = this.lock; if (this.turning || L.broken || L.passed) return; const go = list.filter(([x, y]) => L.has(x, y)); if (!go.length) return; for (const [x, y] of go) L.metal[x][y] = false; Sound.file(); buzz(5); L.file(); this.paint(); this.say(L.broken ? 'You filed through it. Nothing is left to reach the bolt.' : this.dented().length ? 'Keep filing.' : 'Nothing dented is left. Turn it again.'); this.stir(); }
  do_file() { this.cut(this.dented()); }
  do_again() { this.lock.fresh(); this.t0 = 0; this.turning = false; this.say(`A new blank. Lock 1 of 3: ${HOMES[0].name}.`); this.paint(); }
  do_turn() { const L = this.lock; if (this.turning) return; if (L.broken || (L.passed && L.home === 2)) return this.do_again(); if (L.passed) { L.home++; L.marks = []; L.fit(); L.dent(); this.say(`Lock ${L.home + 1} of 3: ${HOMES[L.home].name}. The same key, filed a little further.`); return this.paint(); } this.t0 ||= performance.now(); this.struck = L.aim(); this.turning = true; }
  frame(dt) {
    const L = this.lock; let busy = false;
    if (this.turning) { const d = L.goal - L.angle, s = (calm ? 1e4 : 150) * dt; L.angle += clamp(d, -s, s); busy = true;
      if (abs(L.goal - L.angle) < .01) { this.turning = false; const n = this.struck.length; if (n) { L.marks = this.struck; L.dent(); this.back = L.angle - 9; Sound.bump(); buzz(22); this.say(`It struck a ward. ${n === 1 ? 'One square is' : n + ' squares are'} dented.`); } else { L.passed = true; Sound.open(); buzz([30, 40, 50]); if (L.home === 2) { const t = (performance.now() - this.t0) / 1000; this.say(`It passes every ward in all three. You have made a skeleton key in ${span(t)}, with ${L.left()} squares of metal left out of 56.`); Log.add('wards', t, false); } else this.say(`It clears the wards and throws the bolt. ${HOMES[L.home].name.replace(/^./, c => c.toUpperCase())} is open.`); } this.paint(); } }
    else if (this.back !== undefined) { L.angle = max(this.back, L.angle - 60 * dt); busy = true; if (L.angle <= this.back) this.back = undefined; }
    L.pose(); this.shoot(); return busy;
  }
}

/* ---- begin ---- */
for (const b of $$('[data-do=cover]')) { b.dataset.on = b.textContent; b.dataset.off = b.textContent.replace('Put the', 'Take the').replace(/ on$/, ' off'); }
$('#sound').addEventListener('click', e => { Sound.on = !Sound.on; e.currentTarget.setAttribute('aria-pressed', Sound.on); e.currentTarget.textContent = Sound.on ? 'Sound is on' : 'Sound is off'; if (Sound.on) { Sound.wake(); Sound.set(); } });
$('#copy').addEventListener('click', async e => { const t = ['Two hundred guineas: the locks I opened', ...Object.entries(HOBBS).filter(([id]) => Log.got[id]).map(([id, [n, his]]) => `${n}: ${Log.line(id)} (Hobbs: ${his.replace(/^./, c => c.toLowerCase())})`), 'https://hanscanonico.github.io/websites/two-hundred-guineas/'].join('\n'), b = e.currentTarget; let ok = true; try { await navigator.clipboard.writeText(t); } catch { const a = document.createElement('textarea'); a.value = t; document.body.append(a); a.select(); ok = document.execCommand('copy'); a.remove(); } b.textContent = ok ? 'Copied' : 'Copying didn’t work'; setTimeout(() => { b.textContent = 'Copy this list'; }, 2200); });
$('#forget').addEventListener('click', () => { Log.got = {}; Log.save(); Log.show(); });
if (!peek) Log.load(); Log.show();
(async () => {
  try { await Promise.race([document.fonts.load('60px "Rozha One"'), new Promise(r => setTimeout(r, 2500))]); studio = new Studio(); } catch (err) { console.info(err.message); }
  if (!studio) { $('#window').remove(); for (const c of $$('canvas')) { const p = document.createElement('p'); p.className = 'none'; p.textContent = 'The locks are drawn with WebGL 2, which this browser doesn’t have or has turned off. The text still tells the story.'; c.replaceWith(p); } for (const p of $$('.tools, .feel, .key, .strip, .how')) p.hidden = true; document.documentElement.dataset.ready = '1'; return; }
  studio.canvas.addEventListener('webglcontextrestored', () => location.reload()); studio.canvas.addEventListener('webglcontextlost', e => e.preventDefault());
  const hero = new Hero($('#window')), locks = { letters: new Bench('letters', letterLock), wards: new Filing(), levers: new Bench('levers', leverLock), slides: new Wheel('slides', slideLock), pins: new Bench('pins', pinLock) };
  if (peek) window.PEEK = { hero, locks, Log, studio, quick: () => { level = 3; }, still: async () => { for (let i = 0; i < 400 && (raf || rest || shown.some(s => s.near && (s.busy || s.dirty))); i++) await new Promise(r => setTimeout(r, 15)); } };
  requestAnimationFrame(() => requestAnimationFrame(() => { document.documentElement.dataset.ready = '1'; }));
})();
