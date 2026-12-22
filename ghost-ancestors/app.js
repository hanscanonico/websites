'use strict';
const $ = s => document.querySelector(s);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const touchy = matchMedia('(hover: none)').matches;
const TAU = Math.PI * 2, DEEP = 20, SPAN = 28, BORN = 1995;
const INK = '#2b0b1c', GROUND = '#f9cdd6', PALE = '#fde8ec', RULE = '#e3a5b3';
const nf = n => Math.round(n).toLocaleString('en-GB');

/* ---------- people: you are 1, a father is 2p, a mother 2p + 1 ---------- */
const gen = id => 31 - Math.clz32(id);
const woman = id => id % 2 === 1;
const up = (id, n) => id >> n;
const quarter = id => { const k = gen(id); return k > 1 ? up(id, k - 2) - 4 : id === 2 ? 4 : 5; };
const born = k => Math.round((BORN - SPAN * k) / 5) * 5;
function kin(id) {
  const k = gen(id), w = woman(id);
  if (k === 1) return w ? 'mother' : 'father';
  const g = k - 2, base = w ? 'grandmother' : 'grandfather';
  return g === 0 ? base : g === 1 ? 'great-' + base : g === 2 ? 'great-great-' + base : `${g}× great-${base}`;
}
const side = id => { const k = gen(id), f = up(id, k - 1) === 2 ? 'father’s' : 'mother’s'; return k === 1 ? '' : k === 2 ? ` on your ${f} side` : ` on your ${f} ${up(id, k - 2) % 2 ? 'mother’s' : 'father’s'} side`; };
const pct = s => { const p = s * 100; return p >= 10 ? p.toFixed(0) + '%' : p >= 1 ? p.toFixed(1) + '%' : p >= .01 ? p.toFixed(2) + '%' : 'less than 0.01%'; };
const letters = mb => mb >= 1.5 ? `${nf(mb)} million letters` : mb >= .95 ? 'a million letters' : `${nf(Math.max(1, Math.round(mb * 100) * 10))},000 letters`;
const words = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
const count = n => words[n] || nf(n);

/* ---------- colour: a hue for each grandparent, shades to tell neighbours apart ---------- */
const HUES = [[.45, .21, 266], [.55, .108, 178], [.6, .21, 35], [.435, .155, 5], [.5, .16, 245], [.53, .2, 22]];
function rgb(L, C, H) {
  const h = H * Math.PI / 180, a = C * Math.cos(h), b = C * Math.sin(h);
  const l = (L + .3963377774 * a + .2158037573 * b) ** 3, m = (L - .1055613458 * a - .0638541728 * b) ** 3, s = (L - .0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.707614701 * s]
    .map(x => 255 * Math.min(1, Math.max(0, x <= .0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - .055)));
}
const inks = new Map(), tints = new Map(), groundRGB = [249, 205, 214];
function shade(id) { // the first two branchings after the grandparent, and the last one
  const k = gen(id); let s = 0;
  if (k > 2) s += up(id, k - 3) % 2 ? 4 : 0;
  if (k > 3) s += up(id, k - 4) % 2 ? 2 : 0;
  if (k > 4) s += id % 2;
  return quarter(id) * 8 + s + (k > 2 ? 100 : 0) + (k > 3 ? 100 : 0) + (k > 4 ? 100 : 0);
}
function ink(id, faint) {
  const key = shade(id), store = faint ? tints : inks; let c = store.get(key);
  if (!c) {
    const k = gen(id), [L, C, H] = HUES[quarter(id)];
    let l = L; if (k > 2) l += up(id, k - 3) % 2 ? .035 : -.03; if (k > 3) l += up(id, k - 4) % 2 ? .02 : -.02; if (k > 4) l += id % 2 ? .028 : -.028;
    let v = rgb(l, C, H); if (faint) v = v.map((x, i) => x * .45 + groundRGB[i] * .55);
    store.set(key, c = `rgb(${v.map(Math.round).join(',')})`);
  }
  return c;
}

/* ---------- state ---------- */
const S = { seed: (Math.random() * 2 ** 31) | 0, depth: 10, view: 1, sibs: 0, hover: null, pick: null };
let me, kids; // you, and your brothers and sisters
function reroll() { me = Sim.family(S.seed); kids = Array.from({ length: 4 }, (_, j) => Sim.family(S.seed, j + 1)); }
const has = id => me.level(gen(id)).has(id);
const others = id => kids.slice(0, S.sibs).filter(f => f.level(gen(id)).has(id)).length;
function reached(k) { // ancestors with DNA in at least one of you
  if (!S.sibs) return me.level(k).size;
  const all = new Set(me.level(k).keys()); for (const f of kids.slice(0, S.sibs)) for (const id of f.level(k).keys()) all.add(id); return all.size;
}

/* ---------- canvas that follows its box ---------- */
function fit(canvas, draw) {
  const c = { canvas, x: canvas.getContext('2d'), w: 0, h: 0, dpr: 1 };
  const size = () => { const r = canvas.getBoundingClientRect(), d = Math.min(3, devicePixelRatio || 1); c.w = r.width; c.h = r.height; c.dpr = d; canvas.width = Math.round(r.width * d); canvas.height = Math.round(r.height * d); };
  c.clear = () => { c.x.setTransform(c.dpr, 0, 0, c.dpr, 0, 0); c.x.clearRect(0, 0, c.w, c.h); };
  size(); new ResizeObserver(() => { size(); draw(); }).observe(canvas);
  return c;
}

/* ---------- the disc ---------- */
// angle 0 is straight down; the father's half goes up the left side, the mother's comes down the right
const start = id => Math.PI / 2 + TAU * (id - 2 ** gen(id)) / 2 ** gen(id);
const inner = (R, d) => R * Math.max(.07, .3 / (d + .6));
const edge = (R, d, k) => { const r = inner(R, d); return r + (R - r) * Math.min(k, d) / d; };
function sector(x, cx, cy, a, b, t, step, thin) {
  const w = step * (a + b) / 2;
  if (w < 3) { const half = Math.max(w, thin) / 2, m = t + step / 2, c = Math.cos(m), s = Math.sin(m), px = -s * half, py = c * half; x.moveTo(cx + c * a + px, cy + s * a + py); x.lineTo(cx + c * b + px, cy + s * b + py); x.lineTo(cx + c * b - px, cy + s * b - py); x.lineTo(cx + c * a - px, cy + s * a - py); x.closePath(); return; }
  const g = w > 9 ? .55 : .2; // half the seam between neighbours
  x.moveTo(cx + Math.cos(t) * b, cy + Math.sin(t) * b); x.arc(cx, cy, b, t + g / b, t + step - g / b); x.arc(cx, cy, a, t + step - g / Math.max(a, 4), t + g / Math.max(a, 4), true); x.closePath();
}
function rings(x, cx, cy, R, d, members, colour, thin) {
  for (let k = 1; k <= Math.ceil(d - 1e-6); k++) {
    const a = edge(R, d, k - 1), b = edge(R, d, k) - (R > 90 && k < 12 ? 1 : 0), step = TAU / 2 ** k, by = new Map();
    if (b <= a) continue;
    for (const id of members(k)) { const c = colour(id); const list = by.get(c); if (list) list.push(id); else by.set(c, [id]); }
    for (const [c, ids] of by) { x.fillStyle = c; x.beginPath(); for (const id of ids) sector(x, cx, cy, a, b, start(id), step, thin); x.fill(); }
  }
}
const disc = fit($('#disc'), () => { baked = null; drawDisc(); });
let baked = null; // the disc without any highlight, kept as a picture
const mid = () => ({ cx: disc.w / 2, cy: disc.h / 2, R: Math.min(disc.w, disc.h) / 2 - 15 });
function bake() {
  const o = document.createElement('canvas'); o.width = disc.canvas.width; o.height = disc.canvas.height;
  const x = o.getContext('2d'), { cx, cy, R } = mid(); x.scale(disc.dpr, disc.dpr);
  const thin = disc.dpr > 1 ? .5 : .7;
  for (const f of kids.slice(0, S.sibs)) rings(x, cx, cy, R, S.view, k => [...f.level(k).keys()].filter(id => !me.level(k).has(id)), id => ink(id, true), thin);
  rings(x, cx, cy, R, S.view, k => me.level(k).keys(), id => ink(id), thin);
  baked = o;
}
function drawDisc() {
  if (!disc) return;
  if (!baked) bake();
  const { x } = disc, { cx, cy, R } = mid(), d = S.view, id = S.hover || S.pick;
  disc.clear(); x.drawImage(baked, 0, 0, disc.w, disc.h);
  const r0 = inner(R, d) - 2;
  if (id && gen(id) <= d + 1e-6) {
    if (S.hover) { x.fillStyle = 'rgba(249,205,214,.55)'; x.beginPath(); x.arc(cx, cy, R + 1, 0, TAU); x.fill(); }
    const K = gen(id);
    for (let k = 1; k <= K; k++) {
      const p = up(id, K - k), on = has(p), step = TAU / 2 ** k, a = edge(R, d, k - 1), b = edge(R, d, k) - 1;
      x.beginPath(); sector(x, cx, cy, a, b, start(p), step, 3.4);
      x.fillStyle = on ? ink(p) : others(p) ? ink(p, true) : PALE; x.fill(); x.strokeStyle = INK; x.lineWidth = step * b > 12 ? 1.6 : 1; x.lineJoin = 'round'; x.stroke();
    }
    const m = start(id) + TAU / 2 ** K / 2, c = Math.cos(m), s = Math.sin(m), b = edge(R, d, K);
    x.strokeStyle = INK; x.lineWidth = 1.6; x.beginPath(); x.moveTo(cx + c * b, cy + s * b); x.lineTo(cx + c * (R + 4), cy + s * (R + 4)); x.stroke();
    x.beginPath(); if (woman(id)) x.arc(cx + c * (R + 8), cy + s * (R + 8), 6, 0, TAU); else x.rect(cx + c * (R + 8) - 5.5, cy + s * (R + 8) - 5.5, 11, 11);
    x.fillStyle = has(id) ? ink(id) : PALE; x.fill(); x.lineWidth = 1.8; x.stroke();
  }
  x.fillStyle = INK; x.beginPath(); x.arc(cx, cy, r0, 0, TAU); x.fill();
  x.fillStyle = GROUND; x.font = `700 ${Math.min(22, r0 * .72)}px "Familjen Grotesk", sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('you', cx, cy - r0 * .04);
}
function discAt(e) {
  const r = disc.canvas.getBoundingClientRect(), { cx, cy, R } = mid(), dx = e.clientX - r.left - cx, dy = e.clientY - r.top - cy, q = Math.hypot(dx, dy);
  if (q < inner(R, S.view) || q > R + 6) return null;
  let k = 1; while (k < S.depth && q > edge(R, S.view, k)) k++;
  const t = ((Math.atan2(dy, dx) - Math.PI / 2) % TAU + TAU) % TAU;
  return 2 ** k + Math.min(2 ** k - 1, Math.floor(t / TAU * 2 ** k));
}

/* ---------- chromosomes ---------- */
const kar = fit($('#kar'), drawKar);
let bars = [];
function layKar() { // 22 side by side, or two rows of 11 on a narrow screen
  const rows = kar.canvas.clientWidth < 760 ? 2 : 1, per = 22 / rows, col = kar.canvas.clientWidth / per, w = Math.min(15, col * .3), scale = rows === 2 ? .86 : matchMedia('(min-width:1100px)').matches ? 1.6 : 1.22, gap = Math.max(2, w * .22);
  bars = []; let y = 2, tall = 0;
  Sim.maps.forEach((m, c) => {
    if (c === per) { y += tall + 44; tall = 0; }
    const x = (c % per) * col + (rows === 1 ? 0 : (col - 2 * w - gap) / 2), h = m.length * scale; tall = Math.max(tall, h);
    for (const s of [0, 1]) bars.push({ c, s, x: x + s * (w + gap), y, w, h, scale, cen: m.centromere * scale, last: s });
  });
  const total = Math.ceil(y + tall + 28); if (kar.canvas.style.height !== total + 'px') kar.canvas.style.height = total + 'px';
}
function chromosome(x, b) {
  const r = b.w / 2, arm = (y, h) => x.roundRect(b.x, y, b.w, h, Math.min(r, h / 2));
  x.beginPath(); arm(b.y, b.cen + .6); arm(b.y + b.cen - .6, b.h - b.cen + .6);
}
function drawKar() {
  if (!kar) return;
  layKar(); kar.clear();
  const { x } = kar, level = me.level(S.depth), id = S.hover, g = id && gen(id), own = Array.from({ length: 44 }, () => []);
  for (const [p, list] of level) for (const [c, a, b] of list) own[2 * c + (up(p, S.depth - 1) - 2)].push([a, b, p]);
  bars.forEach((b, i) => {
    b.pieces = own[i];
    x.save(); chromosome(x, b); x.clip();
    for (const [f, t, p] of own[i]) { const mine = !id || up(p, S.depth - g) === id; x.globalAlpha = mine ? 1 : .22; x.fillStyle = ink(p); x.fillRect(b.x, b.y + f * b.scale, b.w, Math.max(.6, (t - f) * b.scale - (t - f > 2 ? .6 : 0))); }
    x.restore();
    if (!b.s) { x.fillStyle = INK; x.font = '500 14px "Familjen Grotesk", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'top'; x.fillText(b.c + 1, b.x + b.w + Math.max(1, b.w * .11), b.y + b.h + 8); }
  });
}
function karAt(e) {
  const r = kar.canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  const b = bars.find(b => x >= b.x - 1.5 && x <= b.x + b.w + 1.5 && y >= b.y && y <= b.y + b.h); if (!b) return null;
  const at = (y - b.y) / b.scale, hit = b.pieces.find(([f, t]) => at >= f && at <= t); return hit ? hit[2] : null;
}

/* ---------- one ancestor's DNA on its way down ---------- */
const drip = fit($('#drip'), drawDrip);
let rows = [];
function drawDrip() {
  if (!drip || !rows.length) return;
  drip.clear();
  const { x, w } = drip, H = parseFloat(getComputedStyle($('.drip')).getPropertyValue('--row')), narrow = H > 50, gap = w < 500 ? 1.5 : 4, u = (w - gap * 21) / Sim.TOTAL, bar = 16, y0 = narrow ? 24 : 1;
  const off = []; let o = 0; for (const m of Sim.maps) { off.push(o); o += m.length * u + gap; }
  const c = ink(S.pick), light = ink(S.pick, true), px = Math.max(1.2, 1 / drip.dpr);
  rows.forEach((row, i) => {
    const y = i * H + y0;
    x.fillStyle = PALE; Sim.maps.forEach((m, k) => x.fillRect(off[k], y, m.length * u, bar));
    const next = rows[i + 1];
    for (const [k, a, b] of row.pieces) {
      const X = off[k] + a * u, W = Math.max(px, (b - a) * u);
      if (next) { // what is not handed on ends in a short drip
        const len = 6 + 9 * ((Math.sin(k * 12.9 + a * 7.7 + i * 3.1) * 43758.5 % 1 + 1) % 1), r = Math.min(W / 2, 5);
        x.fillStyle = light; x.beginPath(); x.roundRect(X, y + bar - 1, W, len, [0, 0, r, r]); x.fill();
      }
      x.fillStyle = c; x.fillRect(X, y, W, bar);
    }
    if (next) { x.fillStyle = light; for (const [k, a, b] of next.pieces) x.fillRect(off[k] + a * u, y + bar - .5, Math.max(px, (b - a) * u), H - bar + 1); }
  });
  // the solid bars go over the light bands that fall between them
  x.fillStyle = c; rows.forEach((row, i) => { for (const [k, a, b] of row.pieces) x.fillRect(off[k] + a * u, i * H + y0, Math.max(px, (b - a) * u), bar); });
}
function follow() {
  const id = S.pick, w = woman(id), k = gen(id); rows = Sim.descent(S.seed, id);
  $('#dripname').textContent = `Your ${kin(id)}’s DNA on its way to you`;
  const child = i => { const p = rows[i].id, above = i ? woman(rows[i - 1].id) : w; return `${above ? 'her' : 'his'} ${p === 1 ? 'child' : woman(p) ? 'daughter' : 'son'}`; };
  $('#rows').replaceChildren(...rows.map((r, i) => {
    const li = document.createElement('li'), a = document.createElement('span'), b = document.createElement('span'), t = child(i);
    a.textContent = r.id === 1 ? 'You' : t[0].toUpperCase() + t.slice(1) + (i ? '' : `, born about ${born(k - 1)}`); if (r.id === 1) a.style.fontWeight = 700;
    b.textContent = r.pieces.length ? pct(Sim.share(r.pieces)) : 'nothing'; li.append(a, b); return li;
  }));
  $('#drip').style.height = '100%';
  const end = rows.findIndex(r => !r.pieces.length), last = rows[rows.length - 1].pieces.length;
  $('#dripend').textContent = k === 1 ? 'Each parent hands you one full set of chromosomes. Pick someone further back to see it break up.'
    : end < 0 ? `Each bar is one person’s set of chromosomes, 1 to 22, with the percentage of their DNA that was once ${w ? 'hers' : 'his'}. ${last === 1 ? 'One piece' : count(last)[0].toUpperCase() + count(last).slice(1) + ' pieces'} made it all the way to you.`
      : `Each bar is one person’s set of chromosomes, 1 to 22, with the percentage of their DNA that was once ${w ? 'hers' : 'his'}. The last of it was in ${up(id, end) === 1 ? 'you' : `your ${kin(up(id, end))}`}${up(id, end + 1) === 1 ? ', and you got the other half' : ''}.`;
  drawDrip();
}

/* ---------- words ---------- */
function say() {
  const k = Math.max(1, Math.round(S.view)), n = 2 ** k, alone = n - me.level(k).size, lost = n - reached(k), fam = S.sibs + 1;
  $('#n').textContent = k; $('#less').disabled = S.depth <= 1; $('#more').disabled = S.depth >= DEEP;
  const who = S.sibs === 0 ? 'gave you no DNA' : S.sibs === 1 ? 'gave neither of you any DNA' : `gave none of the ${count(fam)} of you any DNA`;
  $('#line').textContent = `generation${k > 1 ? 's' : ''} and you have ${nf(n)} ancestors. ` + (k === 1 ? 'Each gave you half your DNA.' : lost === 0 ? 'All of them gave you some DNA.' : `${lost === 1 ? 'One' : nf(lost)} of them ${who}.`);
  let best = 0; for (const v of me.level(k).values()) best = Math.max(best, Sim.share(v));
  const back = alone - lost;
  $('#sub').textContent = (k === 1 ? '' : `They were born around ${born(k)}. ` + (alone === 0 ? 'So far nobody is missing, but the shares are already uneven. ' : k > 11 ? 'The slivers out here are drawn wider than life: at their true width you would see nothing. ' : 'You descend from every one of them, but DNA is handed down in long pieces, and there aren’t enough pieces to go round. ') + `The most any of them left you is ${pct(best)}; an even split would be ${pct(1 / n)}. `)
    + (S.sibs && back > 0 ? `Your ${S.sibs === 1 ? 'sibling brings' : count(S.sibs) + ' siblings bring'} back ${nf(back)} of your ${nf(alone)} ghosts. ` : '') + 'This is a simulated person: your own disc would differ in detail, not in pattern.';
  $('#sib').textContent = S.sibs === 4 ? 'Back to just you' : S.sibs ? 'Add another' : 'Add a brother or sister';
  disc.canvas.setAttribute('aria-label', `Family tree drawn as a disc, ${k} generations deep. In the outer ring ${nf(n - alone)} of ${nf(n)} people are coloured because you carry some of their DNA; the rest are blank.`);
  $('#kartext').textContent = `Your 22 ordinary pairs of chromosomes, coloured by the ancestor each piece came from, ${count(S.depth)} generation${S.depth > 1 ? 's' : ''} back. The left of each pair came through your father, the right through your mother. ${touchy ? 'Tap' : 'Point at'} a piece to find its owner on the disc.`;
}
function tellWho() {
  const id = S.hover || S.pick, K = gen(id), w = woman(id), P = me.level(K).get(id), She = w ? 'She' : 'He', her = w ? 'her' : 'his';
  // the line of descent in pedigree signs: square for a man, circle for a woman, filled if you carry their DNA
  const step = 23, W = K * step + 20; let g = `<path d="M9 9H${W - 9}" stroke="${INK}" stroke-width="1.6"/><path d="M9 1.5 16.5 9 9 16.5 1.5 9z" fill="${INK}" stroke="${INK}" stroke-width="1.6"/>`;
  for (let k = 1; k <= K; k++) { const p = up(id, K - k), X = 9 + k * step, fill = has(p) ? ink(p) : PALE; g += woman(p) ? `<circle cx="${X}" cy="9" r="7" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>` : `<rect x="${X - 6.5}" y="2.5" width="13" height="13" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`; }
  $('#path').innerHTML = `<svg viewBox="0 0 ${W} 18" width="${W}" role="img" aria-label="Line of descent from you">${g}</svg>`;
  $('#whoname').textContent = `Your ${kin(id)}${side(id)}`;
  let t;
  if (P) {
    const n = P.length, big = [...P].sort((a, b) => b[2] - b[1] - a[2] + a[1]), len = p => `${letters(p[2] - p[1])} on chromosome ${p[0] + 1}`;
    t = K === 1 ? `${She} gave you one whole copy of each chromosome: half your DNA.`
      : n === 1 ? `${She} left you a single piece: ${len(P[0])}. ` : n === 2 ? `${She} left you two pieces: ${len(big[0])} and ${len(big[1])}. ` : `${She} left you ${count(n)} pieces, the longest ${len(big[0])}. `;
    if (K > 1) t += `That is ${pct(Sim.share(P))} of your DNA; an even split would be ${pct(1 / 2 ** K)}.`;
  } else {
    let k = 1; while (me.level(k).has(up(id, K - k))) k++; // where the line goes blank
    const blank = up(id, K - k), carrier = up(blank, 1), m = woman(blank), hers = woman(carrier);
    const Her = hers ? 'Her' : 'His';
    t = blank === id ? `None of ${her} DNA reached you. ${w ? 'Her' : 'His'} ${hers ? 'daughter' : 'son'}, your ${kin(carrier)}, did leave you some, but all of it came from ${hers ? 'her' : 'his'} ${m ? 'father' : 'mother'}.`
      : `None of ${her} DNA reached you. The line went blank before ${w ? 'her' : 'him'}: your ${kin(carrier)} left you some, but all of it came from ${hers ? 'her' : 'his'} ${m ? 'father' : 'mother'}. ${Her} ${m ? 'mother' : 'father'}, and everyone behind ${m ? 'her' : 'him'}, left you nothing.`;
    const o = others(id); if (o) t += o === 1 ? ' One of your siblings does carry some.' : ` ${count(o)[0].toUpperCase() + count(o).slice(1)} of your siblings do carry some.`;
  }
  $('#whotext').textContent = t;
  $('#up-f').textContent = `${w ? 'Her' : 'His'} father`; $('#up-m').textContent = `${w ? 'Her' : 'His'} mother`; $('#down').textContent = `${w ? 'Her' : 'His'} ${woman(up(id, 1)) ? 'daughter' : 'son'}`;
  $('#up-f').disabled = $('#up-m').disabled = K >= DEEP; $('#down').disabled = K === 1;
}

/* ---------- the graph ---------- */
// average number of ancestors who left DNA, by generation, from 250 simulated people
const MEAN = [2, 4, 8, 16, 32, 63.8, 123.9, 219, 340.8, 469, 589.4, 697.9, 791.8, 876.3, 955.1, 1028.8, 1100.9, 1171, 1239.7, 1307.8];
const NS = 'http://www.w3.org/2000/svg';
const el = (tag, at, text) => { const n = document.createElementNS(NS, tag); for (const k in at) n.setAttribute(k, at[k]); if (text !== undefined) n.textContent = text; return n; };
let plot = null;
function drawGraph() {
  const box = $('#graph'), W = box.clientWidth, narrow = W < 460, H = narrow ? 330 : 400, L = 46, R = 14, T = 12, B = 46, TOP = 1400, X = k => L + (W - L - R) * (k - 1) / (DEEP - 1), Y = v => H - B - (H - T - B) * v / TOP;
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, width: W, height: H, role: 'img', 'aria-label': 'Line graph. People in the tree double each generation and leave the graph after the tenth. People whose DNA you carry rise in a nearly straight line to about 1,300 at generation 20.' });
  for (const v of [0, 400, 800, 1200]) svg.append(el('path', { d: `M${L} ${Y(v)}H${W - R}`, stroke: v ? RULE : INK, 'stroke-width': 1 }), el('text', { x: L - 9, y: Y(v) + 5, 'text-anchor': 'end', class: 'tick' }, nf(v)));
  for (const k of narrow ? [1, 5, 10, 15, 20] : [1, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20]) svg.append(el('text', { x: X(k), y: H - B + 20, 'text-anchor': 'middle', class: 'tick' }, k));
  svg.append(el('text', { x: (L + W - R) / 2, y: H - 5, 'text-anchor': 'middle', class: 'tick' }, 'Generations back'));
  const cut = Math.log2(TOP); let gap = ''; for (let k = 1; k < cut; k += .1) gap += `${gap ? 'L' : 'M'}${X(k).toFixed(1)} ${Y(2 ** k).toFixed(1)}`;
  svg.prepend(el('path', { d: `${gap}L${X(cut)} ${Y(TOP)}H${X(DEEP)}` + [...MEAN].reverse().map((v, i) => `L${X(DEEP - i).toFixed(1)} ${Y(v).toFixed(1)}`).join('') + 'Z', fill: PALE }));
  let d = ''; for (let k = 1; k < cut; k += .1) d += `${d ? 'L' : 'M'}${X(k).toFixed(1)} ${Y(2 ** k).toFixed(1)}`; d += `L${X(cut)} ${Y(TOP)}`;
  svg.append(el('path', { d, fill: 'none', stroke: INK, 'stroke-width': 2, 'stroke-linejoin': 'round' }));
  svg.append(el('path', { d: MEAN.map((v, i) => `${i ? 'L' : 'M'}${X(i + 1).toFixed(1)} ${Y(v).toFixed(1)}`).join(''), fill: 'none', stroke: '#e13a01', 'stroke-width': 2, 'stroke-linejoin': 'round' }));
  svg.append(el('circle', { cx: X(DEEP), cy: Y(MEAN[DEEP - 1]), r: 4.5, fill: '#e13a01', stroke: GROUND, 'stroke-width': 2 }));
  svg.append(el('text', { x: X(cut) - 12, y: Y(TOP) + 14, 'text-anchor': 'end' }, 'Everyone in your tree'), el('text', { x: X(narrow ? 11.6 : 12), y: Y(1130), style: 'font-weight:700' }, 'Ghosts'));
  const t2 = el('text', { x: X(narrow ? 13 : 14) + 8, y: Y(MEAN[13]) + (narrow ? 52 : 36) }); t2.append(...(narrow ? ['Those who', 'left you DNA'] : ['Those who left you DNA']).map((s, i) => { const n = el('tspan', { x: X(narrow ? 13 : 14) + 8, dy: i ? 18 : 0 }, s); return n; })); svg.append(t2);
  const cross = el('g', { visibility: 'hidden' }); cross.append(el('path', { stroke: INK, 'stroke-width': 1 }), el('circle', { r: 5, fill: '#e13a01', stroke: GROUND, 'stroke-width': 2 }), el('circle', { r: 5, fill: INK, stroke: GROUND, 'stroke-width': 2 })); svg.append(cross);
  const old = box.querySelector('svg'); if (old) old.replaceWith(svg); else box.append(svg);
  plot = { W, H, L, R, T, B, X, Y, cross, svg };
  const metres = (H - T - B) / TOP * 2 ** DEEP / 96 * .0254;
  $('#tall').textContent = `At this scale, the tree’s line would be about ${Math.round(metres / 5) * 5} metres tall by generation 20.`;
}
const tip = document.createElement('div'); tip.className = 'tip'; tip.hidden = true; $('#graph').append(tip);
function graphAt(e) {
  const r = $('#graph').getBoundingClientRect(), { X, Y, W, L, R, T, H, B, cross } = plot, k = Math.max(1, Math.min(DEEP, Math.round(1 + (e.clientX - r.left - L) / (W - L - R) * (DEEP - 1))));
  const [line, a, b] = cross.children; cross.setAttribute('visibility', 'visible'); line.setAttribute('d', `M${X(k)} ${T}V${H - B}`); a.setAttribute('cx', X(k)); a.setAttribute('cy', Y(MEAN[k - 1])); b.setAttribute('cx', X(k)); b.setAttribute('cy', Y(Math.min(1400, 2 ** k))); b.setAttribute('visibility', 2 ** k <= 1400 ? 'inherit' : 'hidden');
  const row = (colour, n, text) => { const p = document.createElement('div'), i = document.createElement('i'), s = document.createElement('b'); i.style.borderColor = colour; s.textContent = nf(n); p.append(i, s, ' ' + text); return p; };
  const head = document.createElement('div'); head.textContent = `${k} generation${k > 1 ? 's' : ''} back`;
  tip.replaceChildren(head, row(GROUND, 2 ** k, 'in the tree'), row('#ff7a45', MEAN[k - 1], 'left DNA, on average')); tip.hidden = false;
  const x = X(k) + 14; tip.style.left = (x + tip.offsetWidth > W ? Math.max(0, X(k) - 14 - tip.offsetWidth) : x) + 'px'; tip.style.top = Y(700) + 'px';
}
function fillTable() {
  const cell = (tag, t) => { const n = document.createElement(tag); n.textContent = t; return n; }, tr = (tag, v) => { const n = document.createElement('tr'); n.append(...v.map(t => cell(tag, t))); return n; };
  const head = document.createElement('thead'), body = document.createElement('tbody'); head.append(tr('th', ['Generation', 'In the tree', 'Left DNA, average', 'Left DNA, this person', 'Born around']));
  for (let k = 1; k <= DEEP; k++) body.append(tr('td', [k, nf(2 ** k), nf(MEAN[k - 1]), nf(me.level(k).size), born(k)]));
  $('#table').replaceChildren(head, body);
}

/* ---------- the three small discs ---------- */
function small(sel, ids, colour) {
  const c = fit($(sel), draw);
  function draw() { if (!c) return; c.clear(); const { x, w, h } = c, R = Math.min(w, h) / 2 - 2; x.fillStyle = PALE; x.beginPath(); x.arc(w / 2, h / 2, R, 0, TAU); x.fill(); rings(x, w / 2, h / 2, R, 10, ids, colour, 1.4); x.fillStyle = INK; x.beginPath(); x.arc(w / 2, h / 2, inner(R, 10) - 1, 0, TAU); x.fill(); }
  draw(); return draw;
}
let xs = 2;
const xline = k => { let list = xs === 2 ? [2, 3] : [3]; for (let i = 1; i < k; i++) list = list.flatMap(p => woman(p) ? [2 * p, 2 * p + 1] : [2 * p + 1]); return list; };
const drawX = small('#x', xline, id => ink(id)); small('#mt', k => [2 ** (k + 1) - 1], () => '#901a46'); small('#y', k => [2 ** k], () => '#1f41c7');
const countX = () => { $('#xcount').textContent = xline(10).length; drawX(); };
document.querySelectorAll('input[name=x]').forEach(i => i.addEventListener('change', () => { xs = +i.value; countX(); })); countX();

/* ---------- doing things ---------- */
function choose(id) { S.pick = id; S.hover = null; tellWho(); follow(); drawDisc(); drawKar(); }
function point(id) { if (id === S.hover) return; S.hover = id; tellWho(); drawDisc(); drawKar(); }
function lost(k) { // somebody whose DNA lasted a while before it went
  const r = Sim.stream(S.seed ^ (Math.random() * 2 ** 31)); let best = 0, score = -1;
  for (let i = 0; i < 80; i++) { const id = 2 ** k + Math.floor(r() * 2 ** k); let n = 0; while (n < k && has(up(id, k - 1 - n))) n++; if (n >= k) continue; const s = n + r(); if (s > score) { score = s; best = id; } }
  return best || 2 ** k + Math.floor(r() * 2 ** k);
}
let anim = 0;
function go(depth, ms = 420) {
  S.depth = Math.max(1, Math.min(DEEP, depth)); cancelAnimationFrame(anim); S.hover = null;
  const from = S.view, to = S.depth, t0 = performance.now(), done = () => { S.view = to; baked = null; if (S.pick && gen(S.pick) > to) choose(up(S.pick, gen(S.pick) - to)); say(); drawDisc(); drawKar(); };
  if (still || !ms) return done();
  const tick = t => { const u = Math.min(1, (t - t0) / ms), e = ms > 1000 ? u * u * (3 - 2 * u) : 1 - (1 - u) ** 3; S.view = from + (to - from) * e; baked = null; say(); drawDisc(); if (u < 1) anim = requestAnimationFrame(tick); else done(); };
  anim = requestAnimationFrame(tick);
}
for (const [sel, d] of [['#less', -1], ['#more', 1]]) { // hold to keep going
  let t = 0; const b = $(sel), stop = () => { clearTimeout(t); t = 0; };
  b.addEventListener('pointerdown', () => { const again = () => { go(S.depth + d, 200); t = setTimeout(again, 220); }; t = setTimeout(again, 480); });
  for (const e of ['pointerup', 'pointerleave', 'pointercancel']) b.addEventListener(e, stop);
  b.addEventListener('click', () => go(S.depth + d));
}
$('#roll').addEventListener('click', () => { S.seed = (Math.random() * 2 ** 31) | 0; reroll(); baked = null; say(); fillTable(); choose(S.pick); });
$('#sib').addEventListener('click', () => { S.sibs = (S.sibs + 1) % 5; baked = null; say(); tellWho(); drawDisc(); });
$('#other').addEventListener('click', () => choose(lost(Math.max(6, S.depth))));
$('#up-f').addEventListener('click', () => walk(2 * S.pick)); $('#up-m').addEventListener('click', () => walk(2 * S.pick + 1)); $('#down').addEventListener('click', () => walk(up(S.pick, 1)));
function walk(id) { if (gen(id) > S.depth) go(gen(id)); choose(id); }
for (const [c, at] of [[disc, discAt], [kar, karAt]]) {
  c.canvas.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') point(at(e)); });
  c.canvas.addEventListener('pointerleave', () => point(null));
  c.canvas.addEventListener('click', e => { const id = at(e); if (id) choose(id); });
}
$('#graph').addEventListener('pointermove', graphAt); $('#graph').addEventListener('pointerdown', graphAt);
$('#graph').addEventListener('pointerleave', () => { tip.hidden = true; plot.cross.setAttribute('visibility', 'hidden'); });
new ResizeObserver(drawGraph).observe($('#graph'));

if (location.hash === '#peek') { S.seed = 41; window.PEEK = { S, Sim, go, choose, point, lost, has, reached, mid, edge, start, gen, up, me: () => me }; }
reroll(); S.pick = lost(10); drawGraph(); fillTable();
if (still || window.PEEK) { S.view = 10; say(); } else { S.view = 1; say(); go(10, 2600); }
tellWho(); follow(); drawKar(); baked = null; drawDisc();
document.fonts.ready.then(() => { drawDisc(); drawKar(); });
