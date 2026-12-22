'use strict';
const $ = s => document.querySelector(s), still = matchMedia('(prefers-reduced-motion: reduce)'), num = n => n.toLocaleString('en-GB'), root = document.documentElement;
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const PAPER = '#fdfdff', FINE = '#dde1fa', STRONG = '#b4bef3', RED = '#cf2443', MARGIN = '#f3798a', TITLE = 'Cut a nib';
/* a canvas the size it is shown at, in CSS pixels */
function board(c) { const w = c.clientWidth, h = c.clientHeight, k = Math.min(2, devicePixelRatio || 1); if (c.width !== Math.round(w * k) || c.height !== Math.round(h * k)) { c.width = Math.round(w * k); c.height = Math.round(h * k); } const x = c.getContext('2d'); x.setTransform(k, 0, 0, k, 0, 0); return [x, w, h, k]; }

/* ---- the settings ---- */
const PENS = [
  ['Broad nib', { wide: 98, thick: 24, angle: 30, corner: .8, flex: 0, tall: 480, set: 1, bowl: .5, lean: 0, feet: 0, space: 1, shake: 0, school: 0 }],
  ['Round nib', { wide: 74, thick: 74, angle: 0, corner: 0, flex: 0, tall: 490, set: 1, bowl: .5, lean: 0, feet: 0, space: 1, shake: 0, school: 1 }],
  ['Pointed nib', { wide: 15, thick: 15, angle: 0, corner: 0, flex: 42, tall: 450, set: 1, bowl: .5, lean: 0, feet: 46, space: 1, shake: 0, school: 0 }],
  ['Stub nib', { wide: 60, thick: 60, angle: 0, corner: .9, flex: 0, tall: 480, set: 1.04, bowl: .55, lean: 0, feet: 52, space: 1, shake: 0, school: 0 }],
  ['Blackletter', { wide: 128, thick: 18, angle: 42, corner: .95, flex: 0, tall: 560, set: .62, bowl: .06, lean: 0, feet: 0, space: .72, shake: 0, school: 0 }],
  ['Square', { wide: 72, thick: 72, angle: 0, corner: .95, flex: 0, tall: 520, set: 1.06, bowl: .98, lean: 0, feet: 0, space: 1, shake: 0, school: 0 }],
  ['Brush', { wide: 118, thick: 64, angle: 24, corner: .3, flex: 0, tall: 520, set: .94, bowl: .56, lean: 9, feet: 0, space: .8, shake: .55, school: 1 }],
];
const pct = v => Math.round(v * 100) + '%', deg = v => v + '°';
const DIALS = {
  nib: [['wide', 'Width', 10, 160, 1], ['thick', 'Thickness', 10, 160, 1], ['angle', 'Angle', -30, 90, 1, deg], ['corner', 'Corners', 0, 1, .01, v => v < .34 ? 'round' : v < .72 ? 'softened' : 'sharp'], ['flex', 'Pressure', 0, 60, 1, v => v ? v : 'none']],
  hand: [['set', 'Letter width', .6, 1.4, .01, pct], ['tall', 'Small letters', 380, 580, 2], ['bowl', 'Curves', 0, 1, .01, v => v < .2 ? 'pointed' : v < .42 ? 'narrow' : v < .62 ? 'round' : v < .84 ? 'full' : 'square'], ['lean', 'Slant', -6, 18, 1, deg], ['feet', 'Feet', 0, 80, 1, v => v || 'none'], ['space', 'Spacing', .4, 1.6, .01, pct], ['shake', 'Shake', 0, 1, .01, v => v < .04 ? 'steady' : v < .4 ? 'slight' : v < .75 ? 'some' : 'a lot']],
};
const KEYS = [...DIALS.nib, ...DIALS.hand].map(d => d[0]);
let S = { ...PENS[0][1] }, box = new Case(S), words = TITLE, name = 'My hand', chosen = 0;
const readHash = () => { const q = new URLSearchParams(location.hash.slice(1)), p = (q.get('p') || '').split('_').map(Number); if (p.length === KEYS.length + 1 && p.every(Number.isFinite)) { const all = [...DIALS.nib, ...DIALS.hand]; KEYS.forEach((k, i) => { const [, , a, b, s] = all[i]; S[k] = clamp(s < 1 ? p[i] / 100 : p[i], a, b); }); S.thick = Math.min(S.thick, S.wide); S.school = p[KEYS.length] ? 1 : 0; chosen = -1; } if (q.get('n')) name = q.get('n').slice(0, 32); if (q.get('w')) words = q.get('w').slice(0, 60); };
const writeHash = () => { const all = [...DIALS.nib, ...DIALS.hand], p = KEYS.map((k, i) => Math.round(all[i][4] < 1 ? S[k] * 100 : S[k])).concat(S.school ? 1 : 0).join('_'); return '#' + new URLSearchParams({ p, n: name, ...(words !== TITLE && { w: words }) }); };

/* ---- the sheet: words written as large as they will go, on lines that fit the letters ---- */
const sheet = $('#sheet'), pen = $('#pen'); let place = null, run = 0;
const advance = (box, s) => { let x = 0, last = ''; const at = []; for (const ch of s) { if (last) x += box.gap(last, ch); at.push([ch, x]); x += box.get(ch).adv; last = ch; } return { at, w: x }; };
const known = s => [...s].filter(c => box.has(c)).join('');
function fit(box, text, W, H, most) { // the largest size at which the words fit, broken into lines when they must be
  const list = text.split(' ').filter(Boolean), pitch = 4 * box.hand.X; let k = most, lines;
  for (; ; k *= .95) { lines = []; let s = ''; for (const w of list) { const t = s ? s + ' ' + w : w; if (s && advance(box, t).w * k > W) { lines.push(s); s = w; } else s = t; } lines.push(s); if (k < .03 || (lines.every(l => advance(box, l).w * k <= W) && ((lines.length - 1) * pitch + ASC - DESC + 40) * k <= H)) break; }
  return { k, lines: lines.map((l, i) => ({ y: i * pitch * k, ...advance(box, l) })) };
}
function layOut() {
  const [x, w, h] = board(sheet), wide = innerWidth > 760, m = parseFloat(getComputedStyle(root).getPropertyValue('--m')), r = sheet.getBoundingClientRect(), top = wide ? $('.intro').getBoundingClientRect().bottom - r.top + 6 : 8, low = wide ? $('.say').getBoundingClientRect().top - r.top - 4 : h - 8, gut = wide ? 34 : 14;
  const text = known(words).trim() || TITLE, f = fit(box, text, w - m - gut * 2, low - top, .8), block = (f.lines.length - 1) * 4 * box.hand.X * f.k + (ASC - DESC + 40) * f.k, y0 = Math.round(top + (low - top - block) / 2 + (ASC + 40) * f.k), strokes = [];
  for (const l of f.lines) for (const [ch, u] of l.at) for (const s of box.strokes(ch)) strokes.push({ s, x: m + gut + (u + (s.dx || 0)) * f.k, y: y0 + l.y - (s.dy || 0) * f.k });
  return { x, w, h, m, k: f.k, y0, strokes };
}
function rule(x, w, h, m, step, y0) { // Séyès ruling: a strong line every fourth
  x.globalCompositeOperation = 'source-over'; x.fillStyle = PAPER; x.fillRect(0, 0, w, h); const s = Math.max(step, 5);
  for (let i = Math.ceil(-y0 / s); y0 + i * s < h; i++) { const big = i % 4 === 0; x.fillStyle = big ? STRONG : FINE; x.fillRect(0, Math.round(y0 + i * s), w, big ? 2 : 1); }
  x.fillStyle = STRONG; for (let v = m; v < w; v += 4 * s) x.fillRect(Math.round(v), 0, 1.5, h); for (let v = m - 4 * s; v > 0; v -= 4 * s) x.fillRect(Math.round(v), 0, 1.5, h); x.fillStyle = MARGIN; x.fillRect(m, 0, 2, h);
}
const mark = s => s.mark ||= ink(s.way, s.nib);
function dab(x, o, X, Y, k, colour) { x.beginPath(); lay(x, o, X, Y, k); if (colour) { x.globalCompositeOperation = 'multiply'; x.fillStyle = colour; x.fill(); x.globalCompositeOperation = 'source-over'; } else wet(x); }
function wet(x) { x.fillStyle = 'rgba(70, 42, 148, .86)'; x.fill(); x.globalCompositeOperation = 'multiply'; x.fillStyle = 'rgba(67, 40, 143, .4)'; x.fill(); x.globalCompositeOperation = 'source-over'; } // ink darkens a little where two strokes cross
function draw() { place = layOut(); const { x, w, h, m, k, y0, strokes } = place; rule(x, w, h, m, box.hand.X * k, y0); for (const q of strokes) dab(x, mark(q.s), q.x, q.y, k); blot(); }
/* the blotter keeps a faint mirror image of the last thing written */
function blot() { const [x, w, h] = board($('#print')); x.clearRect(0, 0, w, h); const text = known(words).trim() || TITLE, f = fit(box, text, w * .9, h * 1.1, .62); x.globalAlpha = .045; for (const l of f.lines) for (const [ch, u] of l.at) for (const s of box.strokes(ch)) dab(x, mark(s), w * .04 + (u + (s.dx || 0)) * f.k, h * .72 + l.y - (s.dy || 0) * f.k, f.k, '#43278f'); x.globalAlpha = 1; }

/* ---- the pen itself ---- */
let zoom = 1;
function dress() { // the tip is as wide as the line it draws
  zoom = clamp(place.k / .27, .5, 1.25); const t = clamp(box.hand.nib.reach(-Math.sin(tilt()), Math.cos(tilt())) * place.k / zoom, 1.6, 30), s = Math.max(17, t + 3), body = `M0 ${-t}C26 ${-t - 1} 44 ${-s} 78 ${-s}L128 ${-s}V${s}L78 ${s}C44 ${s} 26 ${t + 1} 0 ${t}Z`;
  pen.innerHTML = `<defs><linearGradient id="steel" x2="0" y2="1"><stop offset="0" stop-color="#6d7690"/><stop offset=".34" stop-color="#d5dae6"/><stop offset=".62" stop-color="#9aa3b8"/><stop offset="1" stop-color="#5f6883"/></linearGradient><linearGradient id="wood" x2="0" y2="1"><stop offset="0" stop-color="#b91c3a"/><stop offset=".3" stop-color="#f0657c"/><stop offset=".55" stop-color="#d92b4c"/><stop offset="1" stop-color="#981630"/></linearGradient></defs>
    <path d="M10 14L128 34L720 44V24L150 6Z" fill="#43278f" opacity=".13"/><path d="M122 -14C300 -15 420 -12 730 -7Q738 0 730 7C420 12 300 15 122 14Z" fill="url(#wood)"/><path d="${body}" fill="url(#steel)"/><path d="M0 0H70" stroke="#3d3560" stroke-width="1.3"/><circle cx="74" cy="0" r="4.2" fill="#3d3560"/><path d="M0 ${-t}C10 ${-t - .4} 20 ${-t - 2} 28 ${-t - 3}V${t + 3}C20 ${t + 2} 10 ${t + .4} 0 ${t}Z" fill="#43278f"/><rect x="112" y="-18" width="42" height="36" rx="4" fill="url(#steel)"/><path d="M120 -18V18M146 -18V18" stroke="#5f6883"/>`;
}
const tilt = () => rad(clamp(90 - S.angle, 28, 78)); // the holder stands square to the edge of the nib, as it does in the hand
function put(x, y, lift = 0) { const a = sheet.getBoundingClientRect(), b = $('#desk').getBoundingClientRect(); pen.style.transform = `translate(${(x + a.left - b.left - 20 + lift * 10).toFixed(1)}px, ${(y + a.top - b.top - 60 - lift * 14).toFixed(1)}px) rotate(${(tilt() * 180 / Math.PI).toFixed(1)}deg) scale(${zoom.toFixed(3)})`; }
function stop() { run++; pen.style.visibility = 'hidden'; }
function plan() { // when each stroke starts and ends
  const { strokes, k } = place, long = strokes.map(q => Math.max(12, q.s.way.long().reduce((a, b) => a + b, 0) * k)), all = long.reduce((a, b) => a + b, 0), speed = all / clamp(all / 1050, 2.4, 7); let t = .45; const end = q => { const c = q.s.way.s.at(-1); return [q.x + c.at(-2) * k, q.y - c.at(-1) * k]; }, start = q => [q.x + q.s.way.s[0][0] * k, q.y - q.s.way.s[0][1] * k];
  return strokes.map((q, i) => { const from = i ? end(strokes[i - 1]) : [start(q)[0] + 260, start(q)[1] + 200], to = start(q), lift = i ? .035 + Math.hypot(to[0] - from[0], to[1] - from[1]) / speed / 3.2 : .4, t0 = t + (i ? lift : 0), t1 = t0 + long[i] / speed; t = t1; return { q, from, to, up: t0 - lift, t0, t1, end: end(q) }; });
}
function write(freeze) {
  stop(); draw(); if (still.matches && freeze === undefined) return; const me = run, { w, h, m, k, y0 } = place, job = plan(), last = job.at(-1), x = place.x, dry = document.createElement('canvas'); dry.width = sheet.width; dry.height = sheet.height; const p = dry.getContext('2d'); p.setTransform(x.getTransform()); rule(p, w, h, m, box.hand.X * k, y0); dress(); let i = 0, t0 = null; pen.style.visibility = 'visible';
  const show = t => {
    while (i < job.length && t >= job[i].t1) { dab(p, mark(job[i].q.s), job[i].q.x, job[i].q.y, k); i++; } x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(dry, 0, 0); x.setTransform(p.getTransform());
    const j = job[i]; if (!j) { const f = clamp((t - last.t1) / .55, 0, 1), e = f * f; put(last.end[0] + e * 520, last.end[1] + e * 420, Math.min(1, f * 4)); if (f === 1) stop(); return f < 1; }
    if (t < j.t0) { const f = clamp((t - j.up) / (j.t0 - j.up), 0, 1), e = f * f * (3 - 2 * f); put(mix(j.from[0], j.to[0], e), mix(j.from[1], j.to[1], e), Math.sin(f * Math.PI)); return true; }
    const part = j.q.s.way.upto((t - j.t0) / (j.t1 - j.t0)); if (part.s.length) { dab(x, ink(part, j.q.s.nib), j.q.x, j.q.y, k); const c = part.s.at(-1); put(j.q.x + c.at(-2) * k, j.q.y - c.at(-1) * k); } return true;
  };
  if (freeze !== undefined) return show(last.t1 * freeze); const step = now => { if (me !== run) return; t0 ??= now; if (show((now - t0) / 1000)) requestAnimationFrame(step); }; requestAnimationFrame(step);
}

/* ---- the tip of the pen, to drag ---- */
const tip = $('#tip'), press = nib => { const p = []; for (let i = 0; i < 72; i++) { const a = i / 72 * TAU; p.push(nib.edge(Math.cos(a), Math.sin(a))); } return p; };
const tipScale = w => w / 200;
function drawTip() {
  const [x, w] = board(tip), c = w / 2, z = tipScale(w), a = rad(S.angle), nib = box.hand.nib, foot = press(nib), shape = (dx = 0) => { x.beginPath(); foot.forEach(([u, v], i) => x[i ? 'lineTo' : 'moveTo'](c + (u + dx) * z, c - v * z)); x.closePath(); };
  x.clearRect(0, 0, w, w); x.fillStyle = PAPER; x.beginPath(); x.arc(c, c, c, 0, TAU); x.fill(); x.save(); x.clip(); x.fillStyle = FINE; for (let i = -6; i < 7; i++) x.fillRect(0, Math.round(c + i * w / 13), w, 1); x.fillStyle = STRONG; x.fillRect(0, Math.round(c), w, 1.5);
  x.strokeStyle = MARGIN; x.lineWidth = 1.5; x.beginPath(); x.moveTo(c - Math.cos(a) * w, c + Math.sin(a) * w); x.lineTo(c + Math.cos(a) * w, c - Math.sin(a) * w); x.stroke(); if (S.angle) { x.beginPath(); x.arc(c, c, w * .43, 0, -a, a > 0); x.stroke(); }
  if (S.flex) { x.fillStyle = 'rgba(67,40,143,.24)'; x.beginPath(); const hull = foot.map(([u, v]) => [u + Math.sign(u || 1) * S.flex, v]).sort((p, q) => Math.atan2(p[1], p[0]) - Math.atan2(q[1], q[0])); hull.forEach(([u, v], i) => x[i ? 'lineTo' : 'moveTo'](c + u * z, c - v * z)); x.fill(); }
  shape(); x.fillStyle = 'rgba(67,40,143,.92)'; x.fill(); x.restore();
  for (const [u, v] of grips(w)) { x.beginPath(); x.arc(u, v, 7, 0, TAU); x.fillStyle = RED; x.fill(); x.lineWidth = 2; x.strokeStyle = PAPER; x.stroke(); }
}
function grips(w) { const c = w / 2, z = tipScale(w), a = rad(S.angle), e = S.wide / 2 * z + 12, t = Math.min(S.thick, S.wide) / 2 * z + 12; return [[c + Math.cos(a) * e, c - Math.sin(a) * e], [c - Math.sin(a) * t, c - Math.cos(a) * t]]; }
tip.addEventListener('pointerdown', ev => {
  const w = tip.clientWidth, at = e => { const r = tip.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }, [px, py] = at(ev), g = grips(w), side = Math.hypot(px - g[1][0], py - g[1][1]) < Math.hypot(px - g[0][0], py - g[0][1]) && Math.hypot(px - g[1][0], py - g[1][1]) < 30; ev.preventDefault(); tip.setPointerCapture(ev.pointerId);
  const move = e => { const [x, y] = at(e), u = x - w / 2, v = w / 2 - y, z = tipScale(w); if (side) { const a = rad(S.angle), t = Math.abs(-Math.sin(a) * u + Math.cos(a) * v); change('thick', Math.round((t - 12) * 2 / z)); return; } const d = Math.hypot(u, v); if (d < 8) return; let a = Math.round(Math.atan2(v, u) * 180 / Math.PI); while (a > 90) a -= 180; while (a < -90) a += 180; if (a < -30) a = a < -60 ? 90 : -30; S.angle = a; change('wide', Math.round((d - 12) * 2 / z)); };
  const up = () => { tip.removeEventListener('pointermove', move); tip.removeEventListener('pointerup', up); tip.removeEventListener('pointercancel', up); }; tip.addEventListener('pointermove', move); tip.addEventListener('pointerup', up); tip.addEventListener('pointercancel', up);
});

/* ---- the sliders and the pens to start from ---- */
const dials = {};
for (const side in DIALS) for (const [key, label, min, max, step, say = v => v] of DIALS[side]) { const input = el('input', { type: 'range', min, max, step, id: 'd-' + key }), out = el('output'); out.htmlFor = input.id; dials[key] = { input, show: () => { const v = +S[key].toFixed(2); input.value = v; out.value = say(v); input.setAttribute('aria-valuetext', say(v)); input.style.setProperty('--at', (v - min) / (max - min) * 100 + '%'); }, min, max }; input.addEventListener('input', () => change(key, +input.value)); const lab = el('label', { textContent: label }); lab.htmlFor = input.id; $('#' + side).append(el('div', { className: 'dial' }, lab, out, input)); }
const school = el('input', { type: 'checkbox' }); school.addEventListener('change', () => { S.school = school.checked ? 1 : 0; touched(); }); $('#hand').append(el('label', { className: 'tick' }, school, 'Schoolbook a'));
function change(key, v) { S[key] = clamp(v, dials[key].min, dials[key].max); if (key === 'wide' || key === 'thick') S.thick = Math.min(S.thick, S.wide); touched(); }
let due = 0; function touched(which = -1) { chosen = which; stop(); if (!due) due = requestAnimationFrame(() => { due = 0; fresh(); }); }
function fresh() { box = new Case({ ...S }); for (const k in dials) dials[k].show(); school.checked = !!S.school; hands.forEach((b, i) => b.setAttribute('aria-pressed', i === chosen)); draw(); drawTip(); drawO(3); later(); }
const hands = PENS.map(([label, o], i) => { const c = el('canvas'), b = el('button', { type: 'button' }, c, el('span', { textContent: label })); b.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-label', label); b.addEventListener('click', () => { S = { ...o }; chosen = i; fresh(); write(); }); $('#hands').append(b); b.pic = () => { const [x, w, h] = board(c), q = new Case(o), k = w * 1.4 / 1000, n = q.get('a').adv * k; x.clearRect(0, 0, w, h); for (const s of q.strokes('a')) dab(x, mark(s), (w - n) / 2, h * .5 + q.hand.X * k / 2, k); }; return b; });
$('#hands').append(el('button', { type: 'button', className: 'plain', textContent: 'Surprise me', onclick: () => { // somewhere between two of the pens, so that it is always one you could write with
  const i = Math.floor(Math.random() * PENS.length), j = (i + 1 + Math.floor(Math.random() * (PENS.length - 1))) % PENS.length, a = PENS[i][1], b = PENS[j][1], t = [.2 + Math.random() * .6, Math.random()]; for (const s in DIALS) for (const [k, , , , step] of DIALS[s]) { const v = mix(a[k], b[k], t[s === 'nib' ? 0 : 1]); S[k] = step < 1 ? +v.toFixed(2) : Math.round(v); } S.thick = Math.min(S.thick, S.wide); S.school = Math.random() < .5 ? 1 : 0; chosen = -1; fresh(); write(); } }));
$('#say').addEventListener('input', () => { words = $('#say').value.trim() ? $('#say').value : TITLE; stop(); sheet.setAttribute('aria-label', words + ', written large in the hand you are making'); draw(); });
$('#say-form').addEventListener('submit', ev => { ev.preventDefault(); write(); if (innerWidth <= 760) sheet.scrollIntoView({ block: 'nearest' }); });

/* ---- the four o’s, touch by touch ---- */
const FOUR = [PENS[1][1], { ...PENS[0][1], wide: 120, corner: .92, thick: 16 }, { ...PENS[2][1], flex: 46, feet: 0 }], fours = [...document.querySelectorAll('#four canvas')];
function drawO(i) {
  const [x, w, h] = board(fours[i]), q = i < 3 ? new Case(FOUR[i]) : box, nib = q.hand.nib, k = w / (i === 3 && q.hand.X > 520 ? 760 : 690), a = q.get('o'), X0 = (w - a.adv * k) / 2, Y0 = h * .5 + q.hand.X * k / 2; x.clearRect(0, 0, w, h); const foot = press(nib);
  for (const s of a.strokes) { dab(x, mark(s), X0, Y0, k, 'rgba(67,40,143,.13)'); const L = s.way.long().reduce((m, n) => m + n, 0), n = Math.round(L / 24); for (let j = 0; j <= n; j++) { const p = s.way.upto(Math.max(.002, j / n)).s.at(-1), e = p.length, head = Math.atan2(p[e - 1] - p[e - 3], p[e - 2] - p[e - 4]), wide = nib.swell(head); x.beginPath(); foot.forEach(([u, v], g) => x[g ? 'lineTo' : 'moveTo'](X0 + (p[e - 2] + u + Math.sign(u) * wide) * k, Y0 - (p[e - 1] + v) * k)); x.closePath(); x.fillStyle = 'rgba(67,40,143,.13)'; x.fill(); x.strokeStyle = 'rgba(67,40,143,.6)'; x.lineWidth = 1; x.stroke(); } }
}

/* ---- the pad: each stroke is a list of outlines, filled together so that they don't darken where they join ---- */
const pad = $('#pad'); let strokes = [];
function drawPad() { const [x, w, h] = board(pad); rule(x, w, h, -100, 32, 32 * Math.floor(h / 64) + 32); for (const list of strokes) { x.beginPath(); for (const o of list) lay(x, o); wet(x); } }
function smooth(pts) { const w = new Way(), n = pts.length; w.m(...pts[0]); if (n === 1) return w.l(pts[0][0] + .5, pts[0][1]); for (let i = 0; i < n - 1; i++) { const a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], d = pts[Math.min(n - 1, i + 2)]; w.c(b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6, c[0], c[1]); } return w; }
pad.addEventListener('pointerdown', ev => {
  ev.preventDefault(); pad.setPointerCapture(ev.pointerId); const at = e => { const r = pad.getBoundingClientRect(); return [e.clientX - r.left, r.top - e.clientY]; }, z = .24, nib = new Nib({ ...S, wide: S.wide * z, thick: S.thick * z, flex: S.flex * z }), list = [[]]; let pts = [at(ev)]; strokes.push(list);
  const show = () => { list[list.length - 1] = ink(smooth(pts), nib); drawPad(); }, move = e => { const all = e.getCoalescedEvents ? e.getCoalescedEvents() : []; for (const c of all.length ? all : [e]) { const p = at(c), l = pts.at(-1); if (Math.hypot(p[0] - l[0], p[1] - l[1]) > 5) pts.push(p); } show(); if (pts.length > 40) { pts = pts.slice(-2); list.push([]); } };
  const up = () => { pad.removeEventListener('pointermove', move); pad.removeEventListener('pointerup', up); pad.removeEventListener('pointercancel', up); }; pad.addEventListener('pointermove', move); pad.addEventListener('pointerup', up); pad.addEventListener('pointercancel', up); show();
});
$('#wipe').addEventListener('click', () => { strokes = []; drawPad(); });

/* ---- the font: made in the gaps between two frames, then handed to the page ---- */
let job = 0, made = null, faces = [], turn = 0, wait = 0;
const later = (ms = 140) => { clearTimeout(wait); job++; wait = setTimeout(make, ms); }, breathe = () => new Promise(r => setTimeout(r));
async function make() {
  const me = ++job, mine = box, steps = casting(mine); let t = performance.now(); while (!steps.next().done) if (performance.now() - t > 9) { await breathe(); if (me !== job) return; t = performance.now(); }
  await breathe(); if (me !== job) return; const font = forge(mine, name), face = new FontFace('Mine' + ++turn, font.file.buffer); await face.load(); if (me !== job) return; document.fonts.add(face); root.style.setProperty('--mine', `'Mine${turn}'`); made = font; faces.push(face); if (faces.length > 2) document.fonts.delete(faces.shift());
  $('#weigh').textContent = `${font.count} characters, ${num(font.file.length)} bytes`; grow(); drawSlate(); drawBytes(); root.dataset.ready = '1'; root.dataset.turn = turn;
}
$('#name').addEventListener('input', () => { name = $('#name').value; later(400); });
$('#label').addEventListener('submit', async ev => { ev.preventDefault(); if (!made || made.name !== (name.trim().slice(0, 40) || 'Untitled')) await make(); const f = forge(box, name), a = el('a', { href: URL.createObjectURL(new Blob([f.file], { type: 'font/ttf' })), download: f.ps + '.ttf' }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); });
$('#link').addEventListener('click', async () => { const url = location.href.split('#')[0] + writeHash(); let ok = false; try { await navigator.clipboard.writeText(url); ok = true; } catch { history.replaceState(null, '', writeHash()); } const b = $('#link'), was = 'Copy a link to this pen'; b.textContent = ok ? 'Link copied' : 'The link is in the address bar'; setTimeout(() => b.textContent = was, 2200); });

/* ---- real sentences ---- */
const TONGUES = { English: 'The quick brown fox jumps over the lazy dog.', Français: 'Voix ambiguë d’un cœur qui, au zéphyr, préfère les jattes de kiwis.', Español: 'El pingüino añoraba su café. ¿Quién lo diría?', Deutsch: 'Zwölf Boxkämpfer jagen Viktor quer über den großen Sylter Deich.', Italiano: 'Perché il caffè è già freddo? Così non lo bevo più.', Português: 'À noite, vovô vê o ímã cair no pé do pinguim.', Polski: 'Pchnąć w tę łódź jeża lub ośm skrzyń fig.', Čeština: 'Příliš žluťoučký kůň úpěl ďábelské ódy.', Svenska: 'Flygande bäckasiner söka hwila på mjuka tuvor.', Íslenska: 'Kæmi ný öxi hér, ykist þjófum nú bæði víl og ádrepa.', Türkçe: 'Pijamalı hasta yağız şoföre çabucak güvendi.', Magyar: 'Árvíztűrő tükörfúrógép', Figures: '0123456789 & £48.50, €17, $6 (+25%)' };
const big = $('#big'), grow = () => { big.style.height = 'auto'; big.style.height = big.scrollHeight + 'px'; }; // whole lines, so the ruling still fits below
for (const t in TONGUES) $('#tongues').append(el('button', { type: 'button', textContent: t, onclick: () => { big.value = TONGUES[t]; pick(t); grow(); } })); const pick = t => { for (const b of $('#tongues').children) b.setAttribute('aria-pressed', b.textContent === t); };
big.addEventListener('input', () => { pick(''); grow(); });

/* ---- every character ---- */
const upper = c => c !== c.toLowerCase(), TABLES = { 'Small letters': Object.keys(LETTERS).filter(c => !upper(c)), 'Capitals': Object.keys(LETTERS).filter(upper), 'Figures': Object.keys(FIGURES), 'Signs': Object.keys(SIGNS), 'With accents': Object.keys(ACCENTED).sort((a, b) => a.localeCompare(b, 'en')) };
let shown = 'g', show = 0; for (const t in TABLES) $('#tables').append(el('section', {}, el('h3', { textContent: t }), el('div', { onclick: ev => { const b = ev.target.closest('button'); if (b) look(b.textContent); } }, ...TABLES[t].map(c => el('button', { type: 'button', textContent: c })))));
function look(c) { shown = c; for (const b of document.querySelectorAll('#tables button')) b.setAttribute('aria-pressed', b.textContent === c); const me = ++show, t0 = performance.now(), n = box.strokes(c).length, T = Math.min(2600, 500 + n * 420); if (still.matches) return drawSlate(); const step = now => { if (me !== show) return; const f = Math.min(1, (now - t0) / T); drawSlate(f); if (f < 1) requestAnimationFrame(step); }; step(t0); }
function drawSlate(f = 1) {
  const c = $('#slate'), [x, w, h] = board(c), list = box.strokes(shown), q = box.get(shown), k = Math.min(h / 1330, w / Math.max(q.adv, 620)), X = (w - q.adv * k) / 2, Y = h * .5 + 270 * k, n = list.length; x.save(); x.beginPath(); x.roundRect(0, 0, w, h, 10); x.clip(); rule(x, w, h, -100, box.hand.X * k, Y); const L = list.map(s => Math.max(60, s.way.long().reduce((a, b) => a + b, 0))), all = L.reduce((a, b) => a + b, 0); let left = f * all;
  list.forEach((s, i) => { if (left <= 0) return; const part = left >= L[i] ? s.way : s.way.upto(left / L[i]); left -= L[i]; if (!part.s.length) return; const o = part === s.way ? mark(s) : ink(part, s.nib), u = X + (s.dx || 0) * k, v = Y - (s.dy || 0) * k; dab(x, o, u, v, k, 'rgba(67,40,143,.62)');
    if (!s.dot) { x.strokeStyle = '#fff'; x.lineWidth = 1.6; x.beginPath(); for (const c of part.s) { x.moveTo(u + c[0] * k, v - c[1] * k); c.length < 5 ? x.lineTo(u + c[2] * k, v - c[3] * k) : x.bezierCurveTo(u + c[2] * k, v - c[3] * k, u + c[4] * k, v - c[5] * k, u + c[6] * k, v - c[7] * k); } x.stroke(); } });
  if (f === 1) { const at = [], R = w < 220 ? 8 : 11; list.forEach((s, i) => { let a = X + ((s.dx || 0) + s.way.s[0][0]) * k, b = Y - ((s.dy || 0) + s.way.s[0][1]) * k; while (at.some(p => Math.hypot(p[0] - a, p[1] - b) < R * 2 + 1)) a += R; at.push([a, b]); x.fillStyle = RED; x.beginPath(); x.arc(a, b, R, 0, TAU); x.fill(); x.fillStyle = '#fff'; x.font = `700 ${R + 3}px Andika`; x.textAlign = 'center'; x.fillText(i + 1, a, b + R * .45); }); }
  x.restore(); const base = ACCENTED[shown]; c.setAttribute('aria-label', `${shown}, drawn large with its strokes numbered in order`); $('#slate-text').textContent = `${n === 1 ? 'One stroke' : n + ' strokes'}, numbered where each begins.${base ? ` In the file, ${shown} is stored as ${base[0]} plus a separate accent.` : ''}`;
}

/* ---- every byte ---- */
const PLACES = ['How wide each character is, and where in the file its outline starts', '#c77d0a'], USES = { glyf: ['The outlines', '#6a4bc9'], GPOS: ['Kerning: how much closer some pairs of letters stand', '#d6335a'], cmap: ['Which outline goes with which character', '#0f9bb0'], hmtx: PLACES, loca: PLACES }, REST = ['The font’s name, its heights and other settings', '#6f7a94'];
let map = null, near = false, stale = false; new IntersectionObserver(([e]) => { near = e.isIntersecting; if (near && stale) drawBytes(); }, { rootMargin: '400px' }).observe($('.file')); // the squares are only painted when they can be seen
function drawBytes() {
  const c = $('#bytes'); if (!made || !c.clientWidth) return; const cell = c.clientWidth < 600 ? 2 : 3, cols = Math.floor(c.clientWidth / cell), rows = Math.ceil(made.file.length / cols); c.style.height = rows * cell + 'px'; c.style.marginBottom = (32 - rows * cell % 32) % 32 + 'px'; const of = new Array(made.file.length).fill(REST), sum = new Map([USES.glyf, USES.GPOS, USES.cmap, PLACES, REST].map(u => [u, 0]));
  for (const m of made.map) { const u = USES[m.tag] || REST; of.fill(u, m.at, m.at + m.size); } for (const u of of) sum.set(u, sum.get(u) + 1); stale = !near;
  if (near) { const [x] = board(c); x.clearRect(0, 0, c.clientWidth, rows * cell); made.file.forEach((b, i) => { const u = of[i]; x.globalAlpha = .24 + .76 * b / 255; x.fillStyle = u[1]; x.fillRect(i % cols * cell, Math.floor(i / cols) * cell, cell - .5, cell - .5); }); x.globalAlpha = 1; } map = { cell, cols, of };
  $('#file-text').textContent = `Your font is one file of ${num(made.file.length)} bytes, and here they all are, in order. Darker squares hold bigger numbers. Most of the file is the outlines: for every character, the points of its strokes and how to join them.`;
  $('#key').replaceChildren(...[...sum].map(([u, n]) => { const i = el('i'); i.style.background = u[1]; return el('li', {}, i, el('span', { textContent: `${u[0]}: ${num(n)} bytes` })); }));
}
$('#bytes').addEventListener('pointermove', ev => { if (!map) return; const r = $('#bytes').getBoundingClientRect(), i = Math.floor((ev.clientY - r.top) / map.cell) * map.cols + Math.floor((ev.clientX - r.left) / map.cell), b = made.file[i]; if (b === undefined) return; const u = map.of[i]; let what = u[0].split(':')[0].toLowerCase(); if (u === USES.glyf) { const at = i - made.map.find(m => m.tag === 'glyf').at; let j = made.starts.findIndex(s => s > at) - 1; if (j < 0) j = made.starts.length - 1; while (j && made.starts[j] === made.starts[j - 1]) j--; const q = made.order[j]; what = q === '.notdef' ? 'the box shown for a missing character' : q.length > 1 ? `the outline of an accent` : `the outline of ${q}`; } $('#tell').textContent = `Byte ${num(i + 1)} is ${b}. It belongs to ${what.startsWith('the') ? what : `“${what}”`}.`; });

/* ---- begin ---- */
readHash(); $('#name').value = name; if (words !== TITLE) $('#say').value = words; big.value = TONGUES.English; pick('English'); fresh(); for (const b of hands) b.pic(); for (let i = 0; i < 3; i++) drawO(i); drawPad(); look(shown);
let size = innerWidth; addEventListener('resize', () => { if (innerWidth === size && innerWidth < 760) return; size = innerWidth; stop(); draw(); drawTip(); for (const b of hands) b.pic(); for (let i = 0; i < 4; i++) drawO(i); drawPad(); drawSlate(); drawBytes(); grow(); });
addEventListener('hashchange', () => location.reload());
const peek = location.hash === '#peek'; if (peek) { window.PEEK = { get S() { return S; }, get made() { return made; }, get place() { return place; }, write, fresh, PENS }; } document.fonts.load('17px Andika').finally(() => { draw(); if (!peek) setTimeout(write, 350); });
