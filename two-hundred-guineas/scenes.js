'use strict';
// The locks, built from their parts. Measures are free unless said otherwise; what moves is what really moves.

/* ---- the lock from Bramah's window ---- Inches: 4 wide, body 1¼ thick, 2¾ over the boss, as a newspaper measured it in 1851. */
function windowLock() {
  const body = [...arc(0, 0, 2, rad(150), rad(390), 60), ...arc(1.24, 1.7, .46, rad(-12), rad(128), 16), [.72, 1.78], [.3, 1.7], [-.3, 1.7], [-.72, 1.78], ...arc(-1.24, 1.7, .46, rad(52), rad(192), 16)];
  const steps = [[0, .5], [1.66, .5]]; let z = .72; for (const r of [1.66, 1.42, 1.2, .98, .78]) { steps.push([r, z], [r - .05, z + .05]); z += .27; steps.push([r - .16, z - .2]); } steps.push([.62, z - .1], [.62, 2.02], [.56, 2.1], [.4, 2.1], [.4, 1.7]);
  const lock = new Part(null, 'iron',
    new Part(cut(body, -.62, .62, .09), 'iron'), new Part(lathe(steps, 96), 'iron'),
    new Part(rod(.39, 1.2, 1.72, 0), 'hole'), new Part(rod(.085, 1.2, 2.04, .03), 'bright'), new Part(box(-.07, .3, 1.75, .07, .5, 2.106, 0), 'hole'),
    ...Array.from({ length: 18 }, (_, i) => new Part(box(.2, -.02, 1.5, .36, .02, 1.86 - (i * 7 % 5) * .02, .004), 'steel').set({ rz: i * TAU / 18 + .17 })),
    ...[-1, 1].map(s => new Part(rod(.2, .6, .76, .06, 32), 'steel').set({ x: 1.24 * s, y: 1.7 })));
  const hoop = new Part(wire([[-1.2, 1.3, 0], [-1.2, 1.7, 0], [-1.2, 2.15, 0], ...arc(0, 2.5, 1.2, PI, 0, 28).map(p => [...p, 0]), [1.2, 2.15, 0], [1.2, 1.7, 0], [1.2, 1.3, 0]], .27, 22), 'steel');
  const root = new Part(null, 'iron', lock.add(hoop));
  const hang = new Part(null, 'iron', lock).set({ y: 3.45 }); lock.y = -3.45; root.kids = [hang];
  return { root, lock, hoop, hang, cam: { yaw: -.34, pitch: .1, fov: .5, to: [0, .75, .5], span: 5.2, tall: 6.6, back: .75, reach: 4.4, soft: .03 } };
}

/* ---- 1. the letter lock ---- Four rings on a rod with four studs. A bent wire springs the two ends apart. */
const WORDS = 'AMEN LOCK WOOD BOLT GOLD IRON DOOR SAFE KEYS LEAD MINT COIN SEAL WAFT JUMP QUAY VEIL HAZE FROG PLUM TWIG ONYX LYNX SWAN BUFF'.split(' '), LETTER = TAU / 26;
function letterLock(studio) {
  const c = document.createElement('canvas'); c.width = 2600; c.height = 170; const x = c.getContext('2d'); x.font = '118px "Rozha One"'; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.fillStyle = '#000';
  for (let i = 0; i < 26; i++) { x.setTransform(0, 1, 1, 0, (i + .5) * 100, 85); x.fillText(String.fromCharCode(65 + i), 0, 40); } x.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 26; i++) x.fillRect(i * 100 - 1, 0, 2, 26);
  const paint = studio.picture(c), R = 1.5, band = lathe([[1, -.27], [R - .02, -.27], [R - .02, .27], [1, .27]], 130), rim = lathe([[1, -.33], [R, -.33], [R + .05, -.3], [R + .05, -.27], [R, -.24], [R - .03, -.24], [R - .03, .24], [R, .24], [R + .05, .27], [R + .05, .3], [R, .33], [1, .33]], 130);
  const rings = [0, 1, 2, 3].map(i => new Part(null, 'brass', new Part(rim, 'brass'), new Part(band, 'pale').set({ tex: paint })).set({ z: (i - 1.5) * .7 }));
  const end = lathe([[0, -.28], [R + .02, -.28], [R + .1, -.2], [R + .1, .2], [R + .02, .28], [0, .28]], 96), mark = box(-.24, -.022, 0, .24, .022, .03, 0), lug = cut([...arc(0, 1.72, .3, 0, PI, 14), [-.3, 1.2], [.3, 1.2]], -.24, .24, .05);
  const cap = s => new Part(null, 'steel', new Part(end, 'steel').set({ ry: PI / 2 }), new Part(mark, 'hole').set({ z: R + .08 }), new Part(lug, 'steel').set({ ry: PI / 2 })).set({ x: s * 1.76 });
  const left = cap(-1), right = cap(1), row = new Part(null, 'brass', ...rings).set({ ry: PI / 2 }), stem = new Part(rod(.5, -1.7, 1.7), 'steel').set({ ry: PI / 2 });
  const hoop = new Part(wire([[-1.76, 1.35, 0], [-1.76, 1.9, 0], ...arc(0, 2.1, 1.76, PI, 0, 34).map(p => [...p, 0]), [1.76, 1.9, 0], [1.76, 1.35, 0]].map(p => [p[0] + 1.76, p[1] - 1.72, 0]), .2, 18), 'steel').set({ x: -1.76, y: 1.72 });
  const spring = new Part(wire([[-1.43, 1.4, .2], [-1.43, 1.7, .2], ...arc(0, 1.9, 1.43, PI, 0, 30).map(p => [...p, .2]), [1.43, 1.7, .2], [1.43, 1.4, .2]], .055, 10), 'blued');
  const root = new Part(null, 'steel', left, right, row, stem, hoop, spring), lock = {
    root, cam: { yaw: -.3, pitch: .17, fov: .42, to: [0, 1, 0], span: 5.4, tall: 6.8, back: 1.7, reach: 4.6, soft: .035 }, count: 4, jig: [0, 0, 0, 0], show: 0, at: -1, wobble: .2,
    fresh() { const w = WORDS[floor(Math.random() * WORDS.length)]; if (w === this.word) return this.fresh(); this.word = w; this.hold = new Hold({ gate: [...w].map(l => l.charCodeAt(0) - 65), wrap: 26, tol: .26, spring: false }); this.mix(); },
    mix() { const p = this.hold.pos; for (let i = 0; i < 4; i++) do p[i] = floor(Math.random() * 26); while (abs(p[i] - this.hold.gate[i]) < 3); },
    letter: p => String.fromCharCode(65 + ((round(p) % 26) + 26) % 26),
    pose(t) { const h = this.hold; h.pos.forEach((p, i) => { rings[i].rz = PI - (p + this.jig[i] + .5) * LETTER; for (const k of rings[i].kids) { k.tint = [1.5, 1.3, .8]; k.glow = i === this.at && !h.open ? .16 : 0; } }); this.show = lerp(this.show, h.open ? 1 : 0, t); const o = this.show; spring.show = h.on && !h.open && !this.keyed; right.x = 1.76 + (h.on ? h.b * .12 * (1 - o) : 0) + o * .62; hoop.rz = o * .95; spring.s = 1 + (h.on ? h.b * .05 : 0); return abs(o - (h.open ? 1 : 0)) > .004; },
    zone: i => [[(i - 1.5) * .7, -R, .6], [(i - 1.5) * .7, R, .6]], spot(i) { return [(i - 1.5) * .7, 0, R]; }, stroke: () => [0, LETTER * R, 0], // one letter further is this far up at the front of the ring
  }; lock.fresh(); return lock;
}

/* ---- 2. the warded lock ---- The bit of the key is a grid of 8 by 7 squares: out from the shank, and up from the back plate. */
const BIT = { cols: 8, rows: 7, u: .3, r0: .4 }, HOMES = [
  { name: 'a chest', wards: [{ at: 50, cells: [[3, 0], [3, 1]] }, { at: 100, cells: [[5, 6], [5, 5]] }] },
  { name: 'a street door', wards: [{ at: 40, cells: [[1, 0], [1, 1], [2, 1]] }, { at: 80, cells: [[4, 6], [4, 5], [3, 5], [5, 5], [4, 4]] }, { at: 125, cells: [[6, 0], [6, 1], [5, 1]] }] },
  { name: 'a strong-room', wards: [{ at: 35, cells: [[2, 6], [2, 5], [2, 4], [1, 4]] }, { at: 70, cells: [[4, 0], [4, 1], [4, 2], [3, 2], [5, 2]] }, { at: 105, cells: [[6, 6], [6, 5], [6, 4], [7, 5]] }, { at: 138, cells: [[2, 0], [2, 1], [2, 2]] }] },
];
// The outline of whatever squares are left, walked with the metal on the left.
function outline(has) {
  const next = new Map(), key = (x, y) => x + ',' + y, put = (a, b, c, d) => { const k = key(a, b); (next.get(k) || next.set(k, []).get(k)).push([c, d]); };
  for (let x = 0; x < BIT.cols; x++) for (let y = 0; y < BIT.rows; y++) if (has(x, y)) { if (!has(x, y - 1)) put(x, y, x + 1, y); if (!has(x + 1, y)) put(x + 1, y, x + 1, y + 1); if (!has(x, y + 1)) put(x + 1, y + 1, x, y + 1); if (!has(x - 1, y)) put(x, y + 1, x, y); }
  const loops = []; while (next.size) { const [k0] = next.keys(); let k = k0, from = null; const loop = [];
    do { const at = k.split(',').map(Number), ways = next.get(k); let j = 0; if (ways.length > 1 && from) j = ways.findIndex(w => (at[0] - from[0]) * (w[1] - at[1]) - (at[1] - from[1]) * (w[0] - at[0]) > 0); j = max(0, j); const to = ways.splice(j, 1)[0]; if (!ways.length) next.delete(k); if (!from || (at[0] - from[0]) * (to[1] - at[1]) !== (at[1] - from[1]) * (to[0] - at[0])) loop.push(at); from = at; k = key(...to); } while (k !== k0); loops.push(loop); }
  return loops;
}
function wardLock(studio) {
  const { u, r0 } = BIT, root = new Part(null, 'iron'), plate = new Part(cut(slab(-3.5, -3.3, 3.5, 3.5, .3), -.3, 0, .06, [[-2.9, 2.9], [2.9, 2.9], [-2.9, -2.7], [2.9, -2.7]].map(p => disc(...p, .16, 20))), 'iron'), post = new Part(rod(.2, 0, 2.5, .08), 'steel');
  const bolt = new Part(null, 'copper', new Part(cut([[-1.6, 2.55], [-.42, 2.55], [-.42, 2.98], [.42, 2.98], [.42, 2.55], [4.6, 2.55], [4.6, 3.2], [-1.6, 3.2]], .5, 1.6, .06), 'copper')), wards = new Part(null, 'pale'), key = new Part(null, 'brass'), bit = new Part(null, 'brass'), dents = new Part(null, 'wax');
  const shank = pipe(.4, .22, -.02, 4.3, .05), bow = wire(arc(0, 0, .78, -PI / 2, PI * 1.5, 40).map(p => [p[0], p[1], 0]), .15, 12, false).moved({ rx: PI / 2, z: 5.1 }), collar = lathe([[.4, 3.7], [.52, 3.76], [.56, 3.9], [.5, 4.02], [.56, 4.14], [.52, 4.28], [.4, 4.34]], 40);
  key.add(new Part(shank.join(bow, collar), 'brass'), bit, dents); root.add(plate, post, bolt, wards, key); const dent = box(.03, -.02, .03, u - .03, .02, u - .03, .004);
  const lock = {
    root, cam: { yaw: -.52, pitch: .42, fov: .44, to: [-.1, 0, 1.1], span: 8.4, tall: 8.9, back: 1.7, reach: 6, soft: .03 }, home: 0, angle: 0, goal: 0, slide: 0,
    fresh() { this.metal = Array.from({ length: BIT.cols }, () => Array(BIT.rows).fill(true)); this.marks = []; this.home = 0; this.broken = false; this.angle = this.goal = this.slide = 0; this.fit(); this.file(); },
    has(x, y) { return !!this.metal[x]?.[y]; },
    fit() { this.angle = this.goal = this.slide = 0; this.passed = false; for (const w of wards.kids) studio.drop(w.solid); wards.kids = HOMES[this.home].wards.flatMap(w => { const a = rad(-90 - w.at), s = rad(11), front = w.cells.some(c => c[1] === 6), out = w.cells.map(([x, y]) => new Part(lathe([[r0 + x * u, y * u], [r0 + (x + 1) * u, y * u], [r0 + (x + 1) * u, (y + 1) * u], [r0 + x * u, (y + 1) * u], [r0 + x * u, y * u]], 8, a - s, a + s), 'bright')); if (front) { const lo = min(...w.cells.filter(c => c[1] === 6).map(c => c[0])); out.push(new Part(rod(.07, r0 + lo * u, 3.12, .01, 14).moved({ ry: PI / 2, z: 7 * u + .06 }), 'steel').set({ rz: a }), new Part(rod(.1, 0, 7 * u + .16, .03, 18), 'steel').set({ x: 3.12 * cos(a), y: 3.12 * sin(a) })); } return out; }); },
    // the bolt needs the tip of the key, and the tip needs the shank
    whole() { const seen = new Set(), q = []; for (let y = 0; y < BIT.rows; y++) if (this.has(0, y)) q.push([0, y]); while (q.length) { const [x, y] = q.pop(), k = x + ',' + y; if (seen.has(k) || !this.has(x, y)) continue; seen.add(k); q.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]); } for (let x = 0; x < BIT.cols; x++) for (let y = 0; y < BIT.rows; y++) if (this.has(x, y) && !seen.has(x + ',' + y)) this.metal[x][y] = false; return [2, 3, 4].some(y => this.has(7, y)); },
    left() { return this.metal.flat().filter(Boolean).length; },
    file() { this.broken = !this.whole(); studio.drop(bit.solid); const loops = outline((x, y) => this.has(x, y)).map(l => l.map(([x, y]) => [r0 - .04 + x * u + (x ? .04 : 0), y * u])), outer = loops.filter(l => area(l) > 0), holes = loops.filter(l => area(l) < 0), S = new Solid(); for (const o of outer) S.join(cut(o, -.12, .12, .025, holes.filter(h => { const [x, y] = h[0]; return x > min(...o.map(p => p[0])) && x < max(...o.map(p => p[0])) && y > min(...o.map(p => p[1])) && y < max(...o.map(p => p[1])); }))); bit.solid = S.count ? S.moved({ rx: PI / 2 }) : null; this.dent(); },
    dent() { dents.kids = this.marks.filter(([x, y]) => this.has(x, y)).map(([x, y]) => new Part(dent, 'wax').set({ x: r0 + x * u, y: -.13, z: y * u })); },
    // Turn until something is in the way. Returns the squares that struck.
    aim() { for (const w of HOMES[this.home].wards) { const hit = w.cells.filter(([x, y]) => this.has(x, y)); if (hit.length) { this.goal = w.at - 11 - Math.atan(.14 / (r0 + min(...hit.map(c => c[0])) * u)) * 180 / PI; return hit; } } this.goal = 208; return []; },
    pose() { key.rz = rad(-90 - this.angle); const k = clamp((this.angle - 166) / 30); bolt.x = -k * 1.15; return false; },
  }; lock.fresh(); return lock;
}

/* ---- 3. Chubb's detector lock ---- Six levers on one pin, a stud on the bolt, and a rod across the top that a lever lifted too far will push up. */
const LIFT = rad(15), REACH = 4.2, ARM = 3.36, OVER = .085;
function leverLock(studio) {
  const root = new Part(null, 'iron'), stack = new Part(null, 'brass'), K = [2, -1.9], Z = i => (2.5 - i) * .64, spare = [];
  root.add(new Part(cut(slab(-1.2, -2.7, 5.5, 2.1, .25), -2.75, -2.52, .05, [[-.8, 1.7], [5.1, 1.7], [-.8, -2.3], [5.1, -2.3]].map(p => disc(...p, .13, 18))), 'iron'), new Part(rod(.2, -2.6, 2.1, .05), 'steel'), new Part(rod(.32, 2.05, 2.2, .05), 'steel'), stack);
  const bolt = new Part(null, 'copper', new Part(cut(slab(1, -.42, 6.35, .42, .05), -2.44, -2.1, .05), 'copper'), new Part(box(0, -.13, -2.2, .34, .13, 2.05, .03), 'bright').set({ x: REACH })); root.add(bolt);
  const cross = new Part(rod(.075, -2.3, 2, .02, 20), 'blued').set({ x: 3.1, y: 1.3 }), hook = new Part(wire([[4.75, .75, -1.95], [4.7, 1.3, -1.95], [4.35, 1.62, -1.95], [3.8, 1.66, -1.95], [3.42, 1.55, -1.95]].map(p => [p[0] - 4.75, p[1] - .75, p[2]]), .07, 10), 'blued').set({ x: 4.75, y: .75 }); root.add(cross, hook, new Part(rod(.13, -2.5, -1.8, .03, 20), 'steel').set({ x: 4.75, y: .75 }));
  // Hobbs's tool: a pipe that presses on the bolt, with an arm and a weight, and over it a second pipe with a single step to lift one lever.
  const inner = new Part(null, 'steel', new Part(pipe(.17, .1, -2.4, 2.95), 'steel'), new Part(box(-.12, .1, -2.42, .12, 1.52, -2.12), 'steel'), new Part(box(-1.75, -.1, 2.72, .3, .1, 2.92, .03), 'steel')).set({ x: K[0], y: K[1] }), load = new Part(null, 'iron', new Part(rod(.018, -.6, 0, 0, 8), 'cord').set({ rx: -PI / 2 }), new Part(lathe([[0, 0], [.4, 0], [.44, .05], [.44, .6], [.38, .68], [.12, .72], [.1, .86], [0, .86]], 40), 'iron').set({ rx: -PI / 2, y: -1.42 })), outer = new Part(null, 'pale', new Part(pipe(.27, .19, -.12, 1), 'pale'), new Part(box(-.13, .2, -.09, .13, 1.8, .09), 'pale')).set({ x: K[0], y: K[1] }), grip = new Part(null, 'pale', new Part(pipe(.27, .19, 0, 2.3), 'pale'), new Part(rod(.09, -.8, .8, .05, 20), 'pale').set({ ry: PI / 2, z: 2.12 })).set({ x: K[0], y: K[1] });
  const hole = [...arc(...K, .36, rad(-62), rad(242), 24), [K[0] - .15, K[1] - .54], [K[0] + .15, K[1] - .54]], lid = new Part(null, 'iron', new Part(cut(slab(-1.2, -2.7, 5.5, 2.1, .25), -2.5, 2.1, .08, [hole]), 'iron'), new Part(cut(disc(K[0], K[1] - .04, .68, 48), 2.06, 2.16, .03, [hole]), 'brass')).set({ show: false });
  // The proper key has a step for each lever, as long as that lever needs, and one more to push the bolt.
  const reach = g => 1.28 + K[0] * Math.tan(g * LIFT), keyOf = gate => new Solid().join(pipe(.2, .1, -2.45, 2.2, .02), lathe([[.2, 1.9], [.3, 1.95], [.32, 2.05], [.26, 2.12], [.32, 2.2], [.3, 2.32], [0, 2.36]], 32), wire(arc(0, 0, .46, -PI / 2, PI * 1.5, 36).map(([a, b]) => [a, 0, b + 2.8]), .1, 12, false), box(-.11, .12, -2.4, .11, 1.5, -2.14, .02), ...gate.map((g, i) => box(-.11, .12, Z(i) - .27, .11, reach(g), Z(i) + .27, .02)));
  const key = new Part(null, 'bright').set({ x: K[0], y: K[1], show: false }); root.add(inner, load, outer, grip, lid, key); const levers = [], springs = [];
  const shape = (g, play) => { const a = g * LIFT, d = [cos(a), -sin(a)], m = [sin(a), cos(a)], L = REACH - play * .3, h = .17, on = s => { const t = (L - s * m[0] * h) / d[0]; return [L, t * d[1] + s * m[1] * h]; }, into = s => [d[0] * 3.42 + s * m[0] * h, d[1] * 3.42 + s * m[1] * h], f = 22.75 * PI / 180 - (g + OVER) * LIFT, tip = [ARM * cos(f), ARM * sin(f)];
    return [[0, -.5], [.6, -.62], [3, -.62], [3.18, -1.18], [L - .1, -1.22], [L, -1.12], on(-1), into(-1), into(1), on(1), [L, .5], [L - .12, .62], [tip[0] + .32, max(.6, tip[1] - .16)], [tip[0] + .1, tip[1]], [tip[0] - .1, tip[1] + .02], [tip[0] - .4, max(.52, tip[1] - .2)], [1.5, .52], [0, .5], ...arc(0, 0, .5, PI / 2, PI * 1.5, 14).slice(1, -1)]; };
  const lock = {
    root, cam: { yaw: .82, pitch: .3, fov: .42, to: [2.9, -.85, .3], span: 9, tall: 7.1, back: 3.4, reach: 6.4, soft: .03 }, count: 6, jig: Array(6).fill(0), show: 0, near: 0, at: 0, wobble: .05, cover(on) { lid.show = on; stack.show = cross.show = hook.show = !on; },
    fresh() { this.hold = new Hold({ gate: shuffle([.24, .33, .42, .5, .59, .67]).map(g => g + (Math.random() - .5) * .05), over: OVER }); this.show = 0; for (const s of spare.splice(0)) studio.drop(s); stack.kids = []; levers.length = springs.length = 0; key.solid = keyOf(this.hold.gate); spare.push(key.solid);
      this.hold.gate.forEach((g, i) => { const s = cut(shape(g, this.hold.play[i]), -.1, .1, .028, [disc(0, 0, .2, 24)]), l = new Part(s, i % 2 ? 'pale' : 'brass').set({ z: Z(i) }), w = wire([[0, 0, 0], [.4, .16, 0], [1, .14, 0], [1.6, -.12, 0], [1.95, -.4, 0]], .05, 8), sp = new Part(w, 'blued').set({ x: -.1, y: 1.02, z: Z(i) }); spare.push(s, w); levers.push(l); springs.push(sp); stack.add(l, sp); }); },
    pose(t) { const h = this.hold, o = this.show = lerp(this.show, h.open ? 1 : 0, t); levers.forEach((l, i) => { const p = h.pos[i] + this.jig[i]; l.rz = p * LIFT; springs[i].rz = p * LIFT * .92; });
      bolt.x = -h.b * .3 * (1 - o) - o * .72; const up = h.tripped >= 0 ? (h.pos[h.tripped] - h.gate[h.tripped] - OVER) * LIFT * 3.1 + .1 : 0; cross.y = 1.3 + up; hook.rz = h.tripped >= 0 ? .1 : 0;
      this.near = lerp(this.near, this.at || 0, min(1, t * 1.6)); const i = this.at || 0, z = lerp(Z(floor(this.near)), Z(min(5, floor(this.near) + 1)), this.near % 1), p = h.pos[i] + this.jig[i]; let a = 0, b = .82; for (let k = 0; k < 14; k++) { const m = (a + b) / 2; K[1] + 1.8 * cos(m) < -.62 + (K[0] - 1.8 * sin(m)) * Math.tan(p * LIFT) ? b = m : a = m; } outer.rz = a; outer.z = z; grip.z = max(-.1, z * .4 + .35); grip.rz = a; outer.show = grip.show = !this.keyed; key.show = !!this.keyed; if (h.open) key.set({ z: 0, rz: o * .55 });
      const q = .07 + h.b * .16 + o * .42; inner.show = load.show = (h.on || h.open) && !this.keyed; inner.rz = q; const [ex, ey] = [K[0] - 1.65 * cos(q), K[1] - 1.65 * sin(q)]; load.set({ x: ex, y: ey, z: 2.82 }); return abs(o - (h.open ? 1 : 0)) > .004 || abs(this.near - (this.at || 0)) > .01; },
    // The key goes in, then turns half round: each step raises its own lever, and at the top all six slots are level.
    use(t) { const m = -PI * (1 - ease(clamp((t - .36) / .64))); key.set({ z: 5 * (1 - ease(clamp(t / .36))), rz: m }); this.hold.gate.forEach((g, i) => { const r = reach(g); this.hold.pos[i] = max(0, Math.atan2(K[1] + r * cos(m) + .62, K[0] - r * sin(m)) / LIFT); }); },
    zone: i => [[REACH, 1, Z(i)], [REACH, -1.3, Z(i)]], spot(i) { const a = this.hold.pos[i] * LIFT; return [REACH * .97 * cos(a), REACH * .97 * sin(a) + .1, Z(i)]; }, stroke: () => [0, REACH * sin(LIFT), 0],
  }; lock.fresh(); return lock;
}

/* ---- 4. the Bramah lock ---- Eighteen slides round a barrel, and a fixed plate whose teeth reach in between them. */
const DEEP = .95, SLIDES = 18, STEP = TAU / SLIDES, LOOK = rad(38);
function slideLock(studio) {
  const root = new Part(null, 'brass'), turnp = new Part(null, 'brass'), barrel = new Part(null, 'brass'), slides = [], spare = [], up = { rx: -PI / 2 };
  const wedge = (y0, y1, r) => { const S = new Solid(); for (let i = 0; i < SLIDES; i++) { const a = (i + .5) * STEP, h = STEP / 2 - .05 / r - .012; S.join(cut([...arc(0, 0, r, a - h, a + h, 5), ...arc(0, 0, .5, a + h - .05, a - h + .05, 3)], y0, y1, .02)); } return S.moved(up); };
  barrel.add(new Part(wedge(-1.55, -.09, .9), 'brass'), new Part(wedge(.09, 1.5, .9), 'brass'), new Part(rod(.55, -1.6, 1.2, .03).moved(up), 'dark'), new Part(rod(.17, 1, 1.75, .05).moved(up), 'bright'), new Part(rod(1.02, -1.75, -1.55, .05, 72).moved(up), 'brass'));
  const teeth = []; for (let i = 0; i < SLIDES; i++) { const a = i * STEP, w = .075; teeth.push([1.56 * cos(a - w / 1.56), 1.56 * sin(a - w / 1.56)], [1.56 * cos(a + w / 1.56), 1.56 * sin(a + w / 1.56)], ...arc(0, 0, 1.02, a + w / 1.02, a + STEP - w / 1.02, 4)); }
  const ring = new Part(cut(disc(0, 0, 2, 96), -.045, .045, .012, [teeth]).moved(up), 'blued'), shell = new Part(pipe(2.24, 2, -1.75, 1.62, .04, 60, rad(48), rad(48 + 196)).moved(up), 'brass'), lip = new Part(lathe([[1.62, 1.62], [2.24, 1.62], [2.24, 1.8], [2.16, 1.86], [1.7, 1.86], [1.62, 1.8], [1.62, 1.62]], 60, rad(48), rad(48 + 196)).moved(up), 'brass');
  const arm = new Part(null, 'steel', new Part(wire([[0, 1.55, 0], [0, 2.25, 0], [-.12, 2.42, 0], [-.4, 2.46, 0], [-2.5, 2.46, 0]], .075, 10), 'steel')), needle = new Part(new Solid().join(wire([[0, 0, 0], [0, .55, .01], [0, .8, .02]], t => lerp(.03, .06, min(1, t * 2)), 10)).join(lathe([[0, .72], [.07, .72], [.09, .78], [.075, .86], [.1, 1.02], [.1, 1.24], [.07, 1.34], [0, 1.36]], 24).moved({ rx: -PI / 2 })), 'bright'), eye = new Part(new Solid().join(rod(.13, .05, .9, .06).moved({ rx: -PI / 2 })), 'blued');
  const back = new Part(null, 'brass', shell, lip), lid = new Part(null, 'brass', new Part(pipe(2.24, 2, -1.75, 1.62, .04, 80).moved(up), 'brass'), new Part(lathe([[1.62, 1.62], [2.24, 1.62], [2.24, 1.8], [2.16, 1.86], [1.7, 1.86], [1.62, 1.8], [1.62, 1.62]], 80).moved(up), 'brass')).set({ show: false }); turnp.add(ring); root.add(turnp, back, lid, barrel, arm, needle); barrel.add(eye.set({ y: 1.6 }));
  // The proper key is a tube with a slot for each slide, cut to a different depth. Pushed in, it sets them all at once.
  const key = new Part(null, 'bright').set({ show: false }), at = (r, a, y) => [r * cos(a), y, -r * sin(a)], keyOf = gate => {
    const S = new Solid(), h = .062, lots = gate.flatMap((_, i) => [[i * STEP - h, i * STEP + h, 1.94 - gate[(SLIDES - i) % SLIDES] * DEEP], [i * STEP + h, (i + 1) * STEP - h, 1.08]]);
    lots.forEach(([a, b, y], k) => { const z = lots[(k + 1) % lots.length][2]; for (let j = 0; j < 3; j++) { const p = lerp(a, b, j / 3), q = lerp(a, b, (j + 1) / 3); for (const [r, s] of [[1.24, 1], [.96, -1]]) S.face([at(r, p, y), at(r, q, y), at(r, q, 2.6), at(r, p, 2.6)], [at(s, p, 0), at(s, q, 0), at(s, q, 0), at(s, p, 0)]); S.face([at(.96, p, y), at(1.24, p, y), at(1.24, q, y), at(.96, q, y)], Array(4).fill([0, -1, 0])); } S.face([at(.96, b, y), at(1.24, b, y), at(1.24, b, z), at(.96, b, z)], Array(4).fill([sin(b), 0, cos(b)])); });
    return S.join(lathe([[0, 2.6], [1.24, 2.6], [1.24, 2.66], [1.18, 2.74], [.4, 2.8], [.27, 2.88], [.25, 3.02], [0, 3.04]], 72).moved(up), wire(arc(0, 3.36, .36, -PI / 2, PI * 1.5, 34).map(p => [...p, 0]), .1, 12, false));
  };
  barrel.add(key);
  const lock = {
    root, cam: { yaw: 0, pitch: .56, fov: .4, to: [0, .5, 0], span: 5.6, tall: 6.3, back: 2.6, reach: 4.2, soft: .03 }, count: SLIDES, jig: Array(SLIDES).fill(0), show: 0, at: 0, spin: 0, wheel: true, wobble: .035, cover(on) { lid.show = on; back.show = !on; },
    fresh() { const gate = Array.from({ length: SLIDES }, () => lerp(.34, .8, Math.random())), odd = shuffle(gate.map((_, i) => i)).slice(0, 6), shallow = gate.map((g, i) => odd.includes(i) ? [g - lerp(.17, .23, Math.random())] : [g + lerp(.17, .2, Math.random())]); this.hold = new Hold({ gate, shallow, spring: false, tol: .018 }); this.show = 0; for (const s of spare.splice(0)) studio.drop(s); barrel.kids = barrel.kids.filter(k => !slides.includes(k)); slides.length = 0;
      gate.forEach((g, i) => { const cutaway = [[g, .98, .125], ...shallow[i].map(s => [s, 1.33, .115])].sort((a, b) => a[0] - b[0]), side = cutaway.flatMap(([q, r, w]) => [[1.5, q * DEEP - w / 2], [r, q * DEEP - w / 2], [r, q * DEEP + w / 2], [1.5, q * DEEP + w / 2]]), s = cut([[.6, -.5], [1.5, -.5], ...side, [1.5, 1.86], [1.42, 1.94], [.68, 1.94], [.6, 1.86]], -.045, .045, .014), p = new Part(null, 'steel', new Part(s, 'steel')); p.ry = -i * STEP; spare.push(s); slides.push(p); }); barrel.add(...slides); key.solid = keyOf(gate); spare.push(key.solid); },
    // the lock is turned in the hand so that the slide being tried always stands in the same place, a little to the right
    pose(t) { const h = this.hold, o = this.show = lerp(this.show, h.open ? 1 : 0, t); let d = this.at - this.spin; d -= round(d / SLIDES) * SLIDES; this.spin += d * min(1, t * 2.2); const face = -(PI / 2 - LOOK) + this.spin * STEP; root.ry = face; back.ry = -face; const b = h.b * rad(9) * (1 - o) + o * rad(70); barrel.ry = b;
      slides.forEach((s, i) => { s.kids[0].y = -(h.pos[i] + this.jig[i]) * DEEP; s.kids[0].glow = 0; }); const i = ((round(this.at) % SLIDES) + SLIDES) % SLIDES, y = 1.94 - (h.pos[i] + this.jig[i]) * DEEP, a = -i * STEP + b; needle.set({ x: 1.08 * cos(a), y: y + .02, z: -1.08 * sin(a), ry: -face, show: !h.open && !this.keyed }); arm.ry = -face + .25 + b; arm.show = (h.on || h.open) && !this.keyed; key.show = !!this.keyed; if (h.open) key.y = 0; return abs(o - (h.open ? 1 : 0)) > .004 || abs(d) > .003; },
    use(t) { key.y = 2.3 * (1 - ease(t)); this.hold.gate.forEach((g, i) => { this.hold.pos[i] = max(0, g - key.y / DEEP); }); },
    spot(i) { const a = -i * STEP + barrel.ry + root.ry; return [1.1 * cos(a), 1.94 - this.hold.pos[i] * DEEP, -1.1 * sin(a)]; }, stroke: () => [0, -DEEP, 0],
  }; lock.fresh(); return lock;
}

/* ---- 5. Yale's pin lock ---- Cut in half along the key. Each pin is in two pieces, and the barrel turns when every joint is level with its edge. */
const RISE = 1.1;
function pinLock(studio) {
  const root = new Part(null, 'brass'), plug = new Part(null, 'brass'), X = i => (i - 2) * .82, w = .28, spare = [];
  // outlines are drawn as (depth, height); depth runs away from the viewer
  const run = (o, x0, x1, ends) => cut(o, x0, x1, 0, [], ends), wall = (S, x, d0, d1, y0, y1) => S.face([[d0, y0, x], [d1, y0, x], [d1, y1, x], [d0, y1, x]], Array(4).fill([0, 0, 1])), shell = q => [[q, .9 + (q ? .06 : .1)], [q, 3.5], [1, 3.5], [1.1, 3.4], [1.1, 1.05], ...arc(0, 0, 1.5, rad(44), rad(-90), 16), ...arc(0, 0, 1, rad(-90), q ? rad(73) : rad(90), 24)], core = q => q ? [[q, -.5], [q, .945], ...arc(0, 0, .985, rad(73), rad(-90), 22), [0, -.78], [.1, -.78], [.1, -.5]] : [[.1, .52], [0, .52], [0, .985], ...arc(0, 0, .985, rad(88), rad(-90), 24), [0, -.78], [.1, -.78]];
  let block = new Solid(), barrel = new Solid(); const ends = [-2.75, ...[0, 1, 2, 3, 4].flatMap(i => [X(i) - w, X(i) + w]), 2.6], last = ends.length - 2;
  for (let k = 0; k <= last; k++) { const q = k % 2 ? w : 0, caps = [!k, k === last]; block.join(run(shell(q), ends[k], ends[k + 1], caps)); barrel.join(run(core(q), ends[k] - (k ? 0 : .25), ends[k + 1] + (k === last ? .5 : 0), caps)); if (k) { wall(block, ends[k], 0, w, .97, 3.5); wall(barrel, ends[k], .1, w, -.5, .52); wall(barrel, ends[k], 0, w, .52, .965); } }
  block = block.moved({ ry: PI / 2 }); barrel = barrel.moved({ ry: PI / 2 });
  const plate = [...arc(0, 0, 1.32, rad(90), rad(270), 30), [0, -.78], [-.1, -.78], [-.1, .52], [0, .52]], half = [[0, 3.5], [-1, 3.5], [-1.1, 3.4], [-1.1, 1.05], ...arc(0, 0, 1.5, rad(136), rad(270), 20)];
  const face = new Part(cut(plate.map(([d, y]) => [-d, y]), 0, .16, .03).moved({ ry: PI / 2, x: -3.15 }), 'pale'), lid = new Part(cut([[-.02, 3.5], [1.12, 3.5], [1.12, 3.62], [-.02, 3.62]], -2.75, 2.6, .02).moved({ ry: PI / 2 }), 'brass');
  // moved() turned depth into -z: away from the viewer
  root.add(new Part(block, 'brass'), lid, plug); plug.add(new Part(barrel, 'pale'), face); const low = [], high = [], springs = [], coilS = coil(.17, 0, 1, 6, .032), drive = rod(.24, 0, .78, .05, 28).moved({ rx: -PI / 2 });
  const pick = new Part(wire([[0, .02, 0], [-.05, -.1, 0], [-.2, -.17, 0], [-4.4, -.17, 0]], .05, 10), 'blued'), grip = new Part(box(-6.1, -.3, -.07, -4.2, -.04, .07, .03), 'blued'), arm = new Part(null, 'steel', new Part(wire([[-2.2, -.68, -.06], [-3.42, -.68, -.06], [-3.5, -.68, .02], [-3.5, -.68, 1.35]], .07, 10), 'steel')), load = new Part(null, 'iron', new Part(rod(.014, -.3, 0, 0, 8).moved({ rx: -PI / 2 }), 'cord'), new Part(lathe([[0, 0], [.3, 0], [.33, .04], [.33, .46], [.28, .52], [.09, .55], [.08, .66], [0, .66]], 36).moved({ rx: -PI / 2 }), 'iron').set({ y: -.92 })); pick.add(grip);
  // the half of the lock that was cut away
  const mask = new Part(null, 'brass', new Part(cut(half, -2.75, 2.6, .05).moved({ ry: PI / 2 }), 'brass'), new Part(cut([[-1.12, 3.5], [.02, 3.5], [.02, 3.62], [-1.12, 3.62]], -2.75, 2.6, .02).moved({ ry: PI / 2 }), 'brass'), new Part(cut(plate, 0, .16, .03).moved({ ry: PI / 2, x: -3.15 }), 'pale'), new Part(cut([...arc(0, 0, .97, rad(90), rad(270), 24)], 2.6, 3.1, .03).moved({ ry: PI / 2 }), 'pale')).set({ show: false }); root.add(pick, arm, load, mask);
  // The proper key: each notch is as deep as its pin is long, and the pins ride over the ridges as it goes in.
  const TIP = 2.45, crest = (x, gate) => x > TIP ? -9 : min(.47, (TIP - x) * 1.1 - .74, ...gate.map((g, i) => -.45 + g * RISE + max(0, abs(x - X(i)) - .1))), key = new Part(null, 'bright').set({ show: false, tint: [1.15, 1.25, 1.4], glow: .2 }); plug.add(key);
  const keyOf = gate => {
    const line = []; for (let k = 0; k <= 566; k++) { const x = min(TIP, -3.21 + k / 100), p = [x, crest(x, gate)], n = line.length; if (n > 1 && abs(turn(line[n - 2], line[n - 1], p)) < 1e-6) line[n - 1] = p; else line.push(p); }
    for (let k = 1; k < line.length - 2; k++) { const [a, b, c, d] = line.slice(k - 1, k + 3); if (hypot(c[0] - b[0], c[1] - b[1]) > .03) continue; const u = [b[0] - a[0], b[1] - a[1]], v = [d[0] - c[0], d[1] - c[1]], t = ((c[0] - a[0]) * v[1] - (c[1] - a[1]) * v[0]) / (u[0] * v[1] - u[1] * v[0]); line.splice(k, 2, [a[0] + u[0] * t, a[1] + u[1] * t]); } // two samples either side of a corner become the corner
    return cut([...arc(-4.02, -.13, .82, rad(52), rad(308), 34), [-3.4, -.98], [-3.22, -.98], [-3.22, -.74], ...line.reverse(), [-3.22, .72], [-3.4, .72]], -.075, .075, .022, [disc(-4.35, -.13, .2, 26)]);
  };
  const lock = {
    root, cam: { yaw: -.42, pitch: .2, fov: .4, to: [-.8, .58, 0], span: 8, tall: 7.1, back: 2.4, reach: 5.6, soft: .03 }, count: 5, jig: Array(5).fill(0), show: 0, at: 0, near: 0, wobble: .05, cover(on) { mask.show = on; },
    fresh() { this.hold = new Hold({ gate: Array.from({ length: 5 }, () => lerp(.2, .82, Math.random())) }); this.show = 0; for (const s of spare.splice(0)) studio.drop(s); for (const p of low) plug.kids.splice(plug.kids.indexOf(p), 1); for (const p of [...high, ...springs]) root.kids.splice(root.kids.indexOf(p), 1); low.length = high.length = springs.length = 0;
      this.hold.gate.forEach((g, i) => { const len = 1.45 - g * RISE, s = lathe([[0, 0], [.1, 0], [.24, .14], [.24, len - .03], [.21, len], [0, len]], 28).moved({ rx: -PI / 2 }), a = new Part(s, 'copper').set({ x: X(i) }), b = new Part(drive, 'bright').set({ x: X(i) }), c = new Part(coilS, 'blued').set({ x: X(i) }); a.len = len; c.rx = -PI / 2; spare.push(s); low.push(a); high.push(b); springs.push(c); }); plug.add(...low); root.add(...high, ...springs); key.solid = keyOf(this.hold.gate); spare.push(key.solid); },
    pose(t) { const h = this.hold, o = this.show = lerp(this.show, h.open ? 1 : 0, t); plug.rx = h.b * rad(5) * (1 - o) + o * rad(62); low.forEach((p, i) => { const y = -.45 + (h.pos[i] + this.jig[i]) * RISE; p.y = y; const top = max(y + p.len, h.open || (h.held(i)) ? .985 : -9); high[i].y = top; springs[i].y = top + .78; springs[i].sz = 3.5 - top - .78; });
      this.near = lerp(this.near, this.at, min(1, t * 1.8)); const i = round(this.at), y = -.45 + (h.pos[i] + this.jig[i]) * RISE; pick.set({ x: lerp(X(floor(this.near)), X(min(4, floor(this.near) + 1)), this.near % 1), y: y - .06, rz: (h.pos[i]) * -.12, show: !h.open && !this.keyed }); arm.show = load.show = (h.on || h.open) && !this.keyed; key.show = !!this.keyed; if (h.open) key.x = 0; arm.rx = plug.rx; load.set({ x: -3.5, y: -.68 * cos(arm.rx) - 1.35 * sin(arm.rx), z: 1.35 * cos(arm.rx) - .68 * sin(arm.rx) }); return abs(o - (h.open ? 1 : 0)) > .004 || abs(this.near - this.at) > .01; },
    use(t) { const s = key.x = -5.7 * (1 - ease(t)), g = this.hold.gate; g.forEach((_, i) => { let y = -.45; for (let d = -.24; d <= .241; d += .03) y = max(y, crest(X(i) + d - s, g) - max(0, abs(d) - .1)); this.hold.pos[i] = (y + .45) / RISE; }); },
    zone: i => [[X(i), -.7, 0], [X(i), 3.4, 0]], spot(i) { return [X(i), .2 + this.hold.pos[i] * RISE, 0]; }, stroke: () => [0, RISE, 0],
  }; lock.fresh(); return lock;
}
