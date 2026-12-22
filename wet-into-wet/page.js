/* The page: one big sheet, a paint box, six small pictures and a chart. The water and the colours are in water.js. */
const $ = (q, el = document) => el.querySelector(q), $$ = (q, el = document) => [...el.querySelectorAll(q)];
const FIXED = location.hash === '#peek', calm = matchMedia('(prefers-reduced-motion: reduce)').matches, PACE = 120; // steps in a second of the paper's time
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), sum = a => a.reduce((x, y) => x + y, 0), full = m => PIGMENTS.map(p => (m || {})[p.id] || 0);
const make = (tag, props = {}, ...inside) => { const el = Object.assign(document.createElement(tag), props); el.append(...inside); return el; };

/* ---- what you hold ---- */
const hold = { tool: 'brush', parts: full({ ultramarine: 1 }), used: true, size: 14, water: .58, lean: [0, 0], dryer: false };
const inBrush = () => { const all = sum(hold.parts), strong = .18 + 1.25 * (1 - hold.water) ** 1.3; return hold.parts.map(p => all ? p / all * strong : 0); }; // more water, paler paint
const colour = () => css(tint(sum(hold.parts) ? hold.parts.map(p => p / sum(hold.parts) * .9) : hold.parts));
const wetness = () => ({ depth: .42 + 1.1 * hold.water, dry: hold.water < .36 ? (.36 - hold.water) * 2 : 0 });

/* ---- a sheet with its own clock ---- */
const stages = []; let ticking = 0, before = 0, late = 16;
function Stage(canvas, { most = 3, onEnd = () => {} } = {}) {
  const st = { canvas, sheet: null, wide: 1, high: 1, k: 1, shown: false, job: null, rate: () => 1, most, cap: most, due: 0, path: [], at: null, down: false, travel: 0, moist: false, since: 0, masked: false, hand: null };
  st.open = (wide, high, scale, look, dpr) => { // look: its size on the page
    st.sheet?.end(); canvas.width = Math.round(look[0] * dpr); canvas.height = Math.round(look[1] * dpr); canvas.style.width = look[0] + 'px'; canvas.style.height = look[1] + 'px';
    st.sheet = Sheet(canvas, { wide, high, scale, seed: 1 }); Object.assign(st, { wide, high, k: wide / look[0], job: null, path: [], down: false, moist: false, masked: false }); st.sheet.draw(); return st;
  };
  st.play = job => { st.job = job; st.moist = true; st.since = 0; wake(); };
  const mine = (a, b) => { // the touch of whatever is in your hand
    const k = st.k, press = b[2] || 1, seg = { x0: a[0], y0: a[1], x1: b[0], y1: b[1], mix: full() };
    if (hold.tool === 'tissue') return { ...seg, mode: 2, size: Math.max(8, hold.size * 1.2) * k, depth: 1 };
    if (hold.tool === 'mask') { st.masked = true; return { ...seg, mode: 3, size: Math.max(1.4, hold.size * .42 * press) * k, depth: 1 }; }
    return { ...seg, mode: 1, size: hold.size * press * k, ...wetness(), mix: inBrush() };
  };
  st.steps = n => {
    const s = st.sheet; let from = st.at, way = null;
    if (st.path.length) { const P = [from || st.path[0], ...st.path], L = P.slice(1).map((p, i) => Math.hypot(p[0] - P[i][0], p[1] - P[i][1])), all = sum(L); way = t => { let d = all * t, i = 0; while (i < L.length - 1 && d > L[i]) d -= L[i++]; const f = L[i] ? Math.min(1, d / L[i]) : 1; return P[i].map((v, j) => v + (P[i + 1][j] - v) * f); }; st.path = []; }
    for (let i = 1; i <= n; i++) {
      if (way || st.down) { const to = way ? way(i / n) : from; s.step(mine(from || to, to)); from = st.at = to; st.since = 0; continue; }
      if (st.drops > 0) { st.drops--; s.step({ mode: 4, x0: st.at[0], y0: st.at[1], x1: st.at[0], y1: st.at[1], size: hold.size * .55 * st.k, depth: .16 + .3 * hold.water, mix: inBrush() }); continue; }
      let next = null; while (st.job) { const { value, done } = st.job.next(); if (done) { st.job = null; st.since = 0; onEnd(st); break; } if (value.settle) s.settle(); else if (value.tilt) s.tilt(...value.tilt); else if ('dryer' in value) s.dryer(value.dryer); else { next = value; break; } }
      if (next?.touch) { st.hand = next.touch.mode < 4 ? next.touch : null; if (next.touch.mode === 3) st.masked = true; } else if (next) st.hand = null;
      if (!st.sheet) return; s.step(next?.touch); st.since++;
    }
    if (st.up && !(st.drops > 0)) { st.up = false; st.at = null; }
  };
  st.frame = dt => {
    if (!st.sheet || !st.shown || !(st.job || st.down || st.path.length || st.moist)) return false;
    if (st.hurry && st.job) { st.steps(slow ? 4 : 40); if (st.job) return true; st.hurry = false; st.sheet.draw(); st.onHurried?.(); return true; }
    st.due += dt / 1000 * PACE * st.rate(); const n = Math.min(Math.floor(st.due), st.most); if (!n) return true; st.due = Math.min(1, st.due - n); // a slow computer gets slower water, not a frozen page
    st.steps(n); if (!st.sheet) return false;
    if (!st.job && !st.down && st.since > 240 && st.since % 90 < n) { const [deep, damp] = st.sheet.wet(); if (deep < .008 && damp < .08) { st.sheet.settle(); st.moist = false; st.onDry?.(); } }
    st.sheet.draw(); return true;
  };
  /* your hand on it */
  const place = e => { const b = canvas.getBoundingClientRect(); st.k = st.wide / b.width; return [(e.clientX - b.left) * st.k, (e.clientY - b.top) * st.k, e.pointerType === 'pen' && e.pressure ? .35 + 1.3 * e.pressure : 1]; };
  st.go = p => { const last = st.path.at(-1) || st.at || p; st.travel += Math.hypot(p[0] - last[0], p[1] - last[1]) / st.k; st.path.push(p); };
  st.begin = p => { if (!st.sheet) return; st.sheet.settle(); st.sheet.keep(); Object.assign(st, { down: true, up: false, at: p, path: [p], travel: 0, moist: true, since: 0, drops: 0 }); hold.used = true; st.onTouch?.(); wake(); };
  st.lift = () => { if (!st.down) return; st.down = false; st.up = true; if (hold.tool === 'brush' && st.travel < 4 && hold.water > .4) st.drops = 6; wake(); }; // a tap lets a drop fall
  canvas.addEventListener('pointerdown', e => { if (e.button || !st.ready) return; e.preventDefault(); canvas.focus({ preventScroll: true }); try { canvas.setPointerCapture(e.pointerId); } catch {} st.finger = e.pointerId; st.begin(place(e)); });
  canvas.addEventListener('pointermove', e => { if (!st.down || e.pointerId !== st.finger) return; const all = e.getCoalescedEvents?.() ?? []; for (const c of all.length ? all : [e]) st.go(place(c)); wake(); });
  for (const end of ['pointerup', 'pointercancel']) canvas.addEventListener(end, e => { if (e.pointerId === st.finger) st.lift(); });
  stages.push(st); return st;
}
function tick(now) {
  ticking = 0; const dt = Math.min(100, now - before || 16); before = now; late += (dt - late) * .08; let busy = false;
  for (const st of stages) busy = st.frame(dt) || busy;
  for (const st of stages) if (late > 30 && st.most > 1) { st.most--; late = 20; } else if (late < 18 && st.most < st.cap && now % 1000 < 17) st.most++;
  brushes(); if (busy && !ticking) ticking = requestAnimationFrame(tick);
}
const wake = () => { if (!ticking && !FIXED) { before = performance.now(); ticking = requestAnimationFrame(tick); } };

/* ---- the brush you see: one follows your mouse, one paints by itself ---- */
const BRUSH_ART = `<svg viewBox="0 0 170 250" aria-hidden="true"><g transform="translate(20 246) rotate(27)"><g class="round" fill="none" stroke="#27304a" stroke-width="1.6" stroke-linejoin="round" vector-effect="non-scaling-stroke"><path class="tip" d="M0 0C-6-9-10-19-7-34H7C10-19 6-9 0 0Z"/><path fill="#fbfbfa" d="M-7-34H7L5.4-66H-5.4ZM-6.8-41H6.8M-6.6-45H6.6"/><path d="M-5.4-66C-7-90-4.4-116-2.6-190 -2-204 2-204 2.6-190 4.4-116 7-90 5.4-66"/></g><path class="tissue" fill="#fff" stroke="#27304a" stroke-width="1.6" stroke-linejoin="round" d="M-24-2C-34-14-26-26-31-38-20-38-20-52-8-49 0-60 12-46 22-50 22-38 34-34 27-22 34-10 22-6 14 0 4-6-10 8-24-2ZM-12-12C-6-22-12-30-4-38M4-10C8-20 4-30 12-38"/></g></svg>`;
function Hand(home) { const el = make('div', { className: 'hand' }); el.innerHTML = BRUSH_ART; home.append(el); const h = { el, x: 0, y: 0, to(x, y, size, tool, c, on = true, smooth = 1) { h.x += (x - h.x) * smooth; h.y += (y - h.y) * smooth; const k = tool === 'tissue' ? clamp(size / 17, .55, 2.4) : clamp(.34 + size / 17, .4, 2.1) * (tool === 'mask' ? .7 : 1); el.style.transform = `translate(${h.x.toFixed(1)}px, ${h.y.toFixed(1)}px) scale(${k.toFixed(2)})`; el.style.setProperty('--c', c); el.classList.toggle('on', on); el.classList.toggle('is-tissue', tool === 'tissue'); } }; return h; }
const GUM = '#d5dfc5', tip = () => hold.tool === 'mask' ? GUM : colour();
let follow = null; // where your mouse is: { stage, hand, x, y }
function brushes() {
  if (follow) follow.hand.to(follow.x, follow.y, hold.size, hold.tool, tip());
  if (!playing || !ghost) return; const t = studio.hand, k = studio.wide / playing.frame.clientWidth; if (t) ghost.to(t.x1 / k, t.y1 / k, t.size / k, ['', '', 'tissue', 'mask'][t.mode] || 'brush', t.mode === 3 ? GUM : css(tint(t.mix.map(v => v * 1.3))), true, .45); else ghost.el.classList.remove('on');
}
function shadow(st, hand) { // your own brush, on a computer with a mouse
  const see = e => { if (e.pointerType !== 'mouse' || !st.ready) return; const b = st.canvas.getBoundingClientRect(); follow = { stage: st, hand, x: e.clientX - b.left, y: e.clientY - b.top }; st.canvas.style.cursor = 'none'; brushes(); };
  st.canvas.addEventListener('pointermove', see); st.canvas.addEventListener('pointerenter', see); st.canvas.addEventListener('pointerleave', () => { if (follow?.stage === st) { hand.el.classList.remove('on'); follow = null; } });
}

/* ---- the big sheet ---- */
const hero = $('.hero'), paper = $('#big'), big = Stage($('#sheet'), { most: 3 }); let studio = null, fine = 1, slow = false, begun = false, playing = null, ghost = null;
const INKS = [{ ultramarine: .72 }, { ultramarine: .5, rose: .22 }, { rose: .62 }, { rose: .4, orange: .24 }, { orange: .56 }, { yellow: .9, orange: .14 }, { yellow: .7, green: .13 }, { green: .56 }, { cerulean: .62, green: .12 }, { ultramarine: .6, cerulean: .25 }];
const DABS = [[0, { rose: .8 }, 1.5], [2, { yellow: 1.2 }, 1.2], [4, { rose: .7 }, 1.4], [6, { cerulean: .8 }, 1.2], [8, { ultramarine: .9 }, 1.1], [9, { rose: .7 }, 1.2], [1, { cerulean: .8 }, 1], [7, { yellow: 1.2 }, 1.5], [5, { rose: .45, orange: .4 }, 1.1], [3, { yellow: 1.1 }, 1], [0, { cerulean: .8 }, 1.3]], BLOOMS = [0, 6, 8, 2, 7, 4, 9]; // which letter, what falls on it
function lettering() { // where the browser has put the title, so that the paint lands on it
  const h = $('#title'), box = big.canvas.getBoundingClientRect(), look = getComputedStyle(h), k = Math.min(2, devicePixelRatio || 1), c = make('canvas', { width: Math.round(big.wide * k), height: Math.round(big.high * k) }), x = c.getContext('2d', { willReadFrequently: true }), size = parseFloat(look.fontSize), out = [];
  x.fillRect(0, 0, c.width, c.height); x.scale(k, k); x.fillStyle = '#fff'; x.font = `${look.fontWeight} ${size}px ${look.fontFamily}`;
  for (const span of $$('span', h)) { const node = span.firstChild, range = document.createRange(), at = i => { range.setStart(node, i); range.setEnd(node, i + 1); const r = range.getBoundingClientRect(); return { x: r.left - box.left, y: r.top - box.top, w: r.width, h: r.height }; }, first = at(0), up = x.measureText('W').fontBoundingBoxAscent; x.fillText(node.data, first.x, first.y + up); for (let i = 0; i < node.length; i++) { const r = at(i); out.push({ ch: node.data[i], x: r.x, w: r.w, base: r.y + up, size }); } }
  const ink = x.getImageData(0, 0, c.width, c.height), solid = (px, py) => ink.data[4 * (Math.round(py * k) * c.width + Math.round(px * k))] > 200;
  for (const l of out) l.spot = n => { let best = null; for (let i = 0; i < 160; i++) { const px = l.x + l.w * ((i * .618 + n * .37) % 1), py = l.base - size * .52 * ((i * .414 + n * .29) % 1), r = size * .035; if (solid(px, py) && solid(px - r, py) && solid(px + r, py) && solid(px, py - r) && solid(px, py + r)) { best = [px, py]; break; } } return best || [l.x + l.w / 2, l.base - size * .2]; };
  big.sheet.letters(c); return out;
}
function* title(letters, quick) {
  const drop = ([x, y], size, depth, mix) => ({ touch: { mode: 4, x0: x, y0: y, x1: x, y1: y, size, depth, mix: full(mix) } }), rest = n => Array(n).fill({ still: true }), s = letters[0].size;
  const n = quick && slow ? 6 : 12;
  for (const [i, l] of letters.entries()) for (let j = 1; j <= n; j++) yield { touch: { mode: 5, x0: l.x - s * .045, y0: l.base - s * .86, x1: l.x + (l.w + s * .045) * j / n, y1: l.base + s * .3, size: 1, depth: 1.15, dry: 0, mix: full(INKS[i]) } };
  yield* rest(quick ? 10 : 50);
  for (const [i, [l, mix, r]] of DABS.entries()) { const spot = letters[l].spot(i); for (let j = 0; j < 5; j++) yield drop(spot, s * .062 * r, .34, mix); yield* rest(quick ? (slow ? 1 : 8) : 44); }
  if (quick && slow) return;
  yield* rest(quick ? 420 : 700);
  for (const [i, l] of BLOOMS.entries()) { const spot = letters[l].spot(i + 7); for (let j = 0; j < 5; j++) yield drop(spot, s * .05, .8, {}); yield* rest(quick ? 60 : 420); }
}
function bigSize() { const b = paper.getBoundingClientRect(); return [Math.round(b.width), Math.round(b.height)]; }
function openBig() {
  const [w, h] = bigSize(), dpr = slow ? .5 : Math.min(2, devicePixelRatio || 1, Math.sqrt(5e6 / (w * h))), scale = clamp(Math.sqrt((slow ? 9 : 4.6) / (fine * w * h / 1e6)), slow ? .3 : .5, 1);
  big.open(w, h, scale, [w, h], dpr); big.ready = true;
}
const shown = () => paper.classList.add('painted'); // until the paint is there, the title stays in ink
function paintTitle(quick) {
  const letters = lettering(); big.play(title(letters, quick)); big.hurry = quick && !FIXED; if (!quick || FIXED) shown();
  if (FIXED) { while (big.job) big.steps(1); big.sheet.draw(); }
}
big.onHurried = shown;
big.onTouch = () => { if (!begun) { begun = true; hero.classList.add('begun'); } $('#back').disabled = false; if (hold.tool === 'mask') $('#rub').hidden = false; };
big.onDry = () => { if (hold.dryer) dryer(false); if (!begun) $('.intro span').textContent = 'The title has dried. Paint over it, and see what shows through.'; };
addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && !e.shiftKey && e.key === 'z') { const b = trying ? $('button', trying.keys) : $('#back'); if (!b.disabled) { e.preventDefault(); b.click(); } } });

/* ---- the paint box ---- */
const pans = PIGMENTS.map((p, i) => { const b = make('button', { type: 'button', className: 'pan', title: p.name }, make('b')); b.setAttribute('aria-label', p.name); const shade = k => css(tint(full({ [p.id]: k * CHART.much[i] }))); b.style.background = `radial-gradient(circle at 38% 32%, ${shade(.75)}, ${shade(1.15)} 62%, ${shade(1.7)})`; b.onclick = () => { if (hold.used) hold.parts.fill(0); hold.used = false; if (hold.parts[i] < 9) hold.parts[i]++; if (hold.tool !== 'brush') pick('brush'); box(); }; $('#pans').append(b); return b; });
const inText = name => /^(Hansa|Indian|French)/.test(name) ? name : name[0].toLowerCase() + name.slice(1);
const list = parts => { // what is in the brush, in words
  const some = PIGMENTS.map((p, i) => [p.name, parts[i]]).filter(p => p[1]); if (some.length < 2) return some.length ? some[0][0] : 'Clean water';
  const t = some.map(([n, k]) => `${k} ${k > 1 ? 'parts' : 'part'} ${inText(n)}`); return t.slice(0, -1).join(', ') + ' and ' + t.at(-1);
};
function box() {
  pans.forEach((b, i) => { b.firstChild.textContent = hold.parts[i] ? hold.parts[i] : ''; b.setAttribute('aria-label', PIGMENTS[i].name + (hold.parts[i] ? `, ${hold.parts[i]} in the brush` : '')); });
  const c = colour(), pale = css(tint(hold.parts.map(p => sum(hold.parts) ? p / sum(hold.parts) * .28 : 0))), dark = css(tint(hold.parts.map(p => sum(hold.parts) ? p / sum(hold.parts) * 1.6 : 0)));
  $('#well').innerHTML = `<defs><radialGradient id="g" cx=".42" cy=".4"><stop offset="0" stop-color="${pale}"/><stop offset=".62" stop-color="${c}"/><stop offset=".9" stop-color="${c}"/><stop offset="1" stop-color="${dark}"/></radialGradient></defs><path fill="${sum(hold.parts) ? 'url(#g)' : 'none'}" stroke="#27304a" stroke-width="${sum(hold.parts) ? 0 : 3}" stroke-dasharray="7 7" d="M21 12C38 0 74 2 94 9 116 17 121 38 108 54 95 70 60 73 37 70 12 67 0 52 4 35 6 25 12 18 21 12Z"/>`;
  const kinds = hold.parts.filter(Boolean).length; hold.mixed ||= kinds > 1; $('#inside').textContent = list(hold.parts) + (kinds === 1 && !hold.used && !hold.mixed ? '. Add another to mix them.' : ''); $('#size').value = hold.size; $('#water').value = Math.round(hold.water * 100); $('#water').setAttribute('aria-valuetext', hold.water < .2 ? 'nearly dry' : hold.water < .45 ? 'little' : hold.water < .75 ? 'plenty' : 'dripping'); $('#size').setAttribute('aria-valuetext', `${hold.size * 2} pixels wide`); brushes();
}
const pick = tool => { hold.tool = tool; $(`#tools [value=${tool}]`).checked = true; brushes(); };
$('#tools').onchange = e => pick(e.target.value); $('#size').oninput = e => { hold.size = +e.target.value; box(); }; $('#water').oninput = e => { hold.water = e.target.value / 100; box(); }; $('#rinse').onclick = () => { hold.parts.fill(0); hold.used = false; if (hold.tool !== 'brush') pick('brush'); box(); };
const stage = () => trying ? studio : big;
function lean(x, y) {
  const far = Math.hypot(x, y); if (far > 1) { x /= far; y /= far; } if (far < .08) x = y = 0; hold.lean = [x, y]; stage()?.sheet?.tilt(x * .55, y * .55); wake();
  const b = $('#lean').style; b.setProperty('--rx', -y * 42 + 'deg'); b.setProperty('--ry', x * 42 + 'deg'); b.setProperty('--dx', x * 26 + 'px'); b.setProperty('--dy', y * 16 + 'px');
  const side = Math.abs(x) > Math.abs(y) * .5 ? (x > 0 ? 'right' : 'left') : '', way = Math.abs(y) > Math.abs(x) * .5 ? (y > 0 ? 'towards you' : 'away from you') : ''; $('#leaning').textContent = !x && !y ? 'The board is flat' : 'Leaning ' + [way, side && (way ? 'and ' : 'to the ') + side].filter(Boolean).join(' ');
}
{ const b = $('#lean'); let from = null; b.onpointerdown = e => { from = [e.clientX, e.clientY, ...hold.lean, 0]; b.setPointerCapture(e.pointerId); }; b.onpointermove = e => { if (!from) return; const dx = e.clientX - from[0], dy = e.clientY - from[1]; from[4] = Math.max(from[4], Math.hypot(dx, dy)); if (from[4] > 4) lean(from[2] + dx / 46, from[3] + dy / 40); }; b.onpointerup = b.onpointercancel = () => { if (from?.[4] > 4) b.dataset.dragged = 1; from = null; };
  b.onclick = () => { if (b.dataset.dragged) { delete b.dataset.dragged; return; } lean(0, 0); }; b.onkeydown = e => { const d = { ArrowLeft: [-.25, 0], ArrowRight: [.25, 0], ArrowUp: [0, -.25], ArrowDown: [0, .25] }[e.key]; if (d) { e.preventDefault(); lean(hold.lean[0] + d[0], hold.lean[1] + d[1]); } }; }
function dryer(on) { hold.dryer = on; $('#dryer').setAttribute('aria-pressed', on); stage()?.sheet?.dryer(on); if (on) { stage().moist = true; stage().since = 0; } wake(); }
$('#dryer').onclick = () => dryer(!hold.dryer);
{ const b = $('#phone'), name = b.textContent; let zero = null, on = false, given = 0;
  const turn = e => { if (e.beta == null) return; clearTimeout(given); zero ??= [e.beta, e.gamma]; const a = (screen.orientation?.angle || 0) * Math.PI / 180, dy = (e.beta - zero[0]) / 28, dx = (e.gamma - zero[1]) / 28; lean(dx * Math.cos(a) + dy * Math.sin(a), dy * Math.cos(a) - dx * Math.sin(a)); };
  const set = v => { on = v; zero = null; clearTimeout(given); b.setAttribute('aria-pressed', v); (v ? addEventListener : removeEventListener)('deviceorientation', turn); };
  const no = () => { set(false); b.textContent = 'Motion is switched off'; setTimeout(() => { b.textContent = name; }, 4000); }; // refused, or a phone that doesn't tell
  if ('DeviceOrientationEvent' in window && matchMedia('(pointer: coarse)').matches) b.hidden = false;
  b.onclick = async () => { if (on) { set(false); lean(0, 0); return; } try { if (await DeviceOrientationEvent.requestPermission?.() === 'denied') return no(); } catch { return no(); } set(true); given = setTimeout(no, 1500); }; }
$('#back').onclick = () => { if (big.sheet?.back()) { big.sheet.draw(); big.moist = true; big.since = 0; wake(); } $('#back').disabled = true; };
$('#fresh').onclick = () => { if (!big.sheet) return; big.job = whole = null; big.sheet.keep(); big.sheet.clean(); big.sheet.draw(); big.moist = big.masked = false; $('#back').disabled = false; $('#rub').hidden = true; begun = true; hero.classList.add('begun'); };
const unmask = st => { if (!st.sheet) return; st.sheet.settle(); st.sheet.step({ mode: 6, x0: 0, y0: 0, x1: 0, y1: 0, size: 1, depth: 0, mix: full() }); st.masked = false; st.sheet.draw(); };
$('#rub').onclick = () => { unmask(big); $('#rub').hidden = true; };
$('#save').onclick = () => { if (!big.sheet) return; big.sheet.draw(0); big.canvas.toBlob(blob => { const a = make('a', { href: URL.createObjectURL(blob), download: 'wet-into-wet.png' }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }); };
function arrows(st, hand) { // painting with the keyboard
  const c = st.canvas; let at = null, down = false; c.tabIndex = 0;
  c.addEventListener('keydown', e => {
    const far = (e.shiftKey ? 3 : 14) * st.k, d = { ArrowLeft: [-far, 0], ArrowRight: [far, 0], ArrowUp: [0, -far], ArrowDown: [0, far] }[e.key]; if (!st.ready || !d && e.key !== ' ') return; e.preventDefault(); at ??= [st.wide / 2, st.high * .72];
    if (d) { at = [clamp(at[0] + d[0], 0, st.wide), clamp(at[1] + d[1], 0, st.high)]; if (down) { st.go([...at, 1]); wake(); } } else { down = !down; if (down) st.begin([...at, 1]); else st.lift(); }
    hand.to(at[0] / st.k, at[1] / st.k, hold.size, hold.tool, tip());
  });
  c.addEventListener('blur', () => { if (down) { down = false; st.lift(); } if (!follow) hand.el.classList.remove('on'); });
}
const mouse = Hand(paper); shadow(big, mouse); arrows(big, mouse);

/* ---- six small pictures, and one canvas that goes from one to the next ---- */
const W = 560, H = 381, frames = PICTURES.map(p => {
  const still = make('canvas', { className: 'done' }), tapes = Array.from({ length: 4 }, () => make('i', { className: 'tape' })), frame = make('div', { className: 'frame' }, ...tapes, still), keys = make('div', { className: 'keys' });
  $('#pictures').append(make('article', { className: 'picture', id: p.id }, frame, make('h3', { textContent: p.name }), make('p', { textContent: p.todo }), make('p', { textContent: p.why }), keys));
  return { p, frame, still, keys, seen: 0, painted: false };
});
let trying = null;
const button = (text, act, dot) => { const b = make('button', { type: 'button' }); if (dot) { const i = make('i'); i.style.setProperty('--c', dot); b.append(i); } b.append(text); b.onclick = act; return b; };
function keys(f) {
  const held = f.keys.contains(document.activeElement);
  const own = f.p.paint, first = css(tint(full(Object.fromEntries(Object.entries(own).map(([k, v]) => [k, v / sum(Object.values(own)) * .9])))));
  f.keys.replaceChildren(...(trying === f ? [button('Take back', () => { if (studio.sheet.back()) { studio.sheet.draw(); studio.moist = true; wake(); } }), button('New sheet', () => { studio.sheet.keep(); studio.sheet.clean(); studio.sheet.draw(); studio.moist = studio.masked = false; keys(f); }), ...(studio.masked ? [button('Rub off the mask', () => { unmask(studio); keys(f); })] : []), button('Done', () => leave())] : [button('Paint it yourself', () => attempt(f), first), button(f.watched ? 'Watch it again' : 'Watch', () => watch(f))]));
  if (held) setTimeout(() => $('button', f.keys).focus({ preventScroll: true })); // the pressed button is gone
  (trying === f && matchMedia('(max-height: 520px) and (min-width: 561px)').matches ? $('.box') : $('#' + f.p.id)).append(f.keys); // on a phone held sideways they'd be out of sight
}
function snapshot(f) { if (!studio.sheet) return; studio.sheet.draw(0); f.still.width = studio.canvas.width; f.still.height = studio.canvas.height; f.still.getContext('2d').drawImage(studio.canvas, 0, 0); }
function seat(f) { // put the one working canvas on this frame, with a clean sheet
  const b = f.frame.getBoundingClientRect(), look = [b.width, b.height]; studio.ready = false; f.frame.append(studio.canvas); studio.open(W, H, slow ? .4 : 1, look, slow ? .6 : Math.min(2, devicePixelRatio || 1)); studio.canvas.style.width = studio.canvas.style.height = ''; studio.shown = f.seen > .05; f.frame.classList.remove('off');
}
function stop() { // whoever has the canvas gives it back
  if (charting) { charting = studio.moist = false; studio.job = null; studio.canvas.remove(); return; }
  const f = trying || playing; if (!f) return;
  if (f === trying) { snapshot(f); document.body.classList.remove('trying'); if (hold.dryer) dryer(false); big.sheet?.tilt(hold.lean[0] * .55, hold.lean[1] * .55); } else { ghost.el.remove(); ghost = null; }
  f.painted = f === trying; playing = trying = studio.job = null; studio.ready = studio.moist = false; studio.canvas.classList.remove('live'); studio.canvas.remove(); keys(f);
}
function watch(f) {
  if (!studio) return; stop(); playing = f; f.watched = true; f.still.width = 1; $('img', f.frame)?.remove(); seat(f); ghost = Hand(f.frame); keys(f);
  studio.rate = () => (studio.hand ? 2.6 : 6.5); studio.onDone = () => { snapshot(f); f.painted = true; playing = null; ghost.el.remove(); ghost = null; studio.moist = false; studio.canvas.remove(); f.frame.classList.add('off'); keys(f); setTimeout(next, 900); };
  studio.play(work(f.p.steps(), W / 100));
}
function attempt(f) {
  if (!studio) return; if (hold.dryer) dryer(false); if (trying !== f) stop(); f.still.width = 1; $('img', f.frame)?.remove(); trying = f; seat(f); studio.ready = true; studio.canvas.classList.add('live'); studio.rate = () => 1; studio.onDone = null; hero.style.setProperty('--box', $('.box').offsetHeight + 'px'); document.body.classList.add('trying');
  const own = f.p.paint; hold.parts = full(own); hold.used = true; hold.water = f.p.water; hold.size = Math.round(f.p.size * f.frame.clientWidth / 100); pick(f.p.tool || 'brush'); box(); lean(...(f.p.lean || [0, 0])); keys(f);
  const b = f.frame.getBoundingClientRect(), low = innerHeight - $('.box').offsetHeight; if (b.top < 24 || b.bottom > low - 20) scrollBy({ top: b.top - Math.max(24, (low - b.height) / 2), behavior: calm ? 'auto' : 'smooth' });
}
function newStudio() {
  const st = Stage(make('canvas'), { most: slow ? 2 : 9, onEnd: () => st.onDone?.() }), own = Hand(make('div')); st.canvas.setAttribute('aria-label', 'A small sheet you can paint on, with a mouse, a finger, or the arrow keys and the space bar.');
  st.onDry = () => { if (trying && hold.dryer) dryer(false); }; st.onTouch = () => { if (trying && hold.tool === 'mask' && !st.masked) { st.masked = true; keys(trying); } };
  for (const on of ['pointerenter', 'focus']) st.canvas.addEventListener(on, () => st.canvas.parentNode?.append(own.el)); shadow(st, own); arrows(st, own);
  st.canvas.addEventListener('webglcontextlost', () => { st.sheet = null; if (studio !== st) return; stop(); stages.splice(stages.indexOf(st), 1); studio = newStudio(); }); return st;
}
function leave() { stop(); setTimeout(next, 600); }
function next() { if (calm || slow || FIXED || !studio || trying || charting) return; if (playing) { if (playing.seen > .15) return; stop(); } const f = frames.find(f => !f.painted && f.seen > .6); if (f) watch(f); else if (!charted && chartSeen > .35) paintChart(); }

/* ---- every colour over every other ---- */
const grid = $('.grid'), sheetOf = $('#chart'), ring = grid.appendChild(make('i', { className: 'ring', hidden: true })); let charted = false, charting = false, chartSeen = 0, pair = null;
function paintChart() {
  if (!studio) return; stop(); charting = true; grid.prepend(studio.canvas); const b = grid.getBoundingClientRect(); studio.open(620, 620, 1, [b.width, b.height], Math.min(2, devicePixelRatio || 1)); studio.canvas.style.width = studio.canvas.style.height = ''; studio.shown = true; studio.rate = () => (studio.hand ? 3.2 : 7);
  studio.onDone = () => { studio.sheet.draw(0); sheetOf.width = studio.canvas.width; sheetOf.height = studio.canvas.height; sheetOf.getContext('2d').drawImage(studio.canvas, 0, 0); studio.canvas.remove(); charting = studio.moist = false; charted = true; setTimeout(next, 300); };
  studio.play(work(chart(), 6.2));
}
function cross(row, col) {
  pair = [row, col]; const one = i => PIGMENTS.map((_, j) => j === i ? CHART.much[i] * .9 : 0), below = inText(PIGMENTS[row].name), at = i => CHART.from + i * CHART.step + '%';
  $('#which').textContent = row === col ? `Two layers of ${below}` : `${PIGMENTS[col].name} over ${below}`; $('.pair').hidden = ring.hidden = false; if ($('#load')) $('#load').hidden = false; ring.style.left = at(col); ring.style.top = at(row);
  $('#layered').style.background = css(tint(one(col), tint(one(row)))); $('#stirred').style.background = css(tint(one(row).map((v, j) => v + one(col)[j])));
}
grid.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') point(e); }); grid.addEventListener('pointerdown', e => point(e));
function point(e) { const b = grid.getBoundingClientRect(), n = v => clamp(Math.round((v * 100 - CHART.from) / CHART.step), 0, 7), c = n((e.clientX - b.left) / b.width), r = n((e.clientY - b.top) / b.height); if (!pair || pair[0] !== r || pair[1] !== c) cross(r, c); }
sheetOf.tabIndex = 0; sheetOf.onkeydown = e => { const d = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }[e.key]; if (!d) return; e.preventDefault(); const [r, c] = pair || [0, 0]; cross(clamp(r + d[0], 0, 7), clamp(c + d[1], 0, 7)); };
for (const b of $$('[data-cross]')) b.onclick = () => cross(...b.dataset.cross.split(',').map(Number));
$('#load').onclick = () => { hold.parts.fill(0); hold.parts[pair[0]]++; hold.parts[pair[1]]++; hold.used = true; pick('brush'); box(); scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); };

/* ---- begin ---- */
const showStill = f => { const i = make('img', { src: `pictures/${f.p.id}.webp`, alt: `${f.p.name}, painted by this page`, loading: 'lazy' }); f.frame.insertBefore(i, f.still.nextSibling); f.painted = true; f.frame.classList.add('off'); keys(f); };
async function start() {
  try { await Promise.race([document.fonts.load('900 100px "Sansita Swashed"', 'Wetino'), new Promise(r => setTimeout(r, 3000))]); } catch {}
  try { fine = speed(big.canvas); } catch (e) { fine = Infinity; console.warn(e.message); }
  box();
  if (fine === Infinity) { document.documentElement.className = ''; hero.classList.add('none'); $('.lead span').textContent = ''; $('.sorry').hidden = false; $('.intro').hidden = $('.corner').hidden = true; $('.box').hidden = true; frames.forEach(f => { showStill(f); f.keys.hidden = true; }); $('#load').remove(); finish(); return; }
  slow = fine > 70; openBig(); big.shown = true; paintTitle(FIXED || calm);
  studio = newStudio();
  frames.forEach(f => (slow || calm || FIXED) ? showStill(f) : keys(f)); if (slow || calm) $('.lead span').textContent = 'Watch each one being painted, then take a clean sheet and try it.'; if (!(slow || calm || FIXED)) $('img', grid).remove(); else charted = true;
  const eyes = new IntersectionObserver(all => { for (const e of all) { if (e.target === paper) { big.shown = e.isIntersecting; if (e.isIntersecting) wake(); } else if (e.target === grid) chartSeen = e.intersectionRatio; else { const f = frames.find(f => f.frame === e.target); f.seen = e.intersectionRatio; if (trying === f && f.seen < .02) leave(); } } if (trying || playing) { studio.shown = (trying || playing).seen > .05; wake(); } if (charting) { studio.shown = chartSeen > .05; wake(); } next(); }, { threshold: [0, .05, .15, .35, .6, .8, 1] });
  [paper, grid, ...frames.map(f => f.frame)].forEach(el => eyes.observe(el)); finish(); wake();
}
/* a smaller window, or a phone turned round, hides part of the painting; the rest is kept here for when there is room again */
let whole = null, wait = 0; const FINE = Math.min(2, devicePixelRatio || 1);
function keepWhole() {
  big.sheet.flat(); const w = Math.max(big.wide * FINE, whole?.width || 0), h = Math.max(big.high * FINE, whole?.height || 0), c = make('canvas', { width: Math.round(w), height: Math.round(h) }), x = c.getContext('2d');
  x.fillStyle = css(PAPER); x.fillRect(0, 0, c.width, c.height); if (whole) x.drawImage(whole, 0, 0); x.drawImage(big.canvas, 0, 0, big.wide * FINE, big.high * FINE); whole = c;
}
function layWhole() {
  const { width, height } = big.canvas, page = make('canvas', { width, height }), x = page.getContext('2d'); x.fillStyle = css(PAPER); x.fillRect(0, 0, width, height);
  x.scale(width / big.wide / FINE, height / big.high / FINE); x.drawImage(whole, 0, 0); big.sheet.lay(page); big.sheet.draw();
}
addEventListener('resize', () => { clearTimeout(wait); wait = setTimeout(() => {
  if (!big.sheet) return; const [w, h] = bigSize(); if (w === big.wide && h === big.high) return;
  if (!begun) { openBig(); paintTitle(true); wake(); return; }
  keepWhole(); openBig(); layWhole(); $('#back').disabled = true; shown(); wake();
}, 250); });
big.canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); big.sheet = null; big.job = null; }); big.canvas.addEventListener('webglcontextrestored', () => { PROGRAMS.delete(big.canvas.getContext('webgl2')); openBig(); if (!begun) paintTitle(true); wake(); });
document.addEventListener('visibilitychange', () => { before = performance.now(); });
const finish = () => { document.documentElement.dataset.ready = '1'; };
window.PEEK = { big, hold, frames, get studio() { return studio; }, get fine() { return fine; }, get slow() { return slow; }, run(n, st = big) { st.steps(n); st.sheet.draw(); }, attempt, watch, leave, cross, lean, dryer, get trying() { return trying; }, get playing() { return playing; } };
start().catch(e => { document.documentElement.className = ''; throw e; });
