'use strict';
const $ = id => document.getElementById(id), el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
const NS = 'http://www.w3.org/2000/svg', svg = (tag, at = {}, text) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); if (text !== undefined) e.textContent = text; return e; };
const fitted = c => { const k = Math.min(2, window.devicePixelRatio || 1), w = c.clientWidth, h = c.clientHeight; c.width = w * k; c.height = h * k; const x = c.getContext('2d'); x.setTransform(k, 0, 0, k, 0, 0); return { x, w, h, k }; };

/* ---- one thing sounds at a time: the tower, the braid or a printed method ---- */
let job = null; // { ring, draw, over }
function halt(finished = false) { if (!job) return; const j = job; job = null; if (!finished) sound.hush(); j.over(finished); }
function run(j) { halt(); job = j; const frame = () => { if (job !== j) return; j.draw(); if (j.ring.done) halt(true); else requestAnimationFrame(frame); }; requestAnimationFrame(frame); }
setInterval(() => { if (job && !job.ring.o.mute) job.ring.tick(); }, 30); // a timer as well as the frames, so the sound goes on when the tab is hidden
const spot = g => { // which blow is being heard now
  const beats = (g.clock() - g.t0) / g.beat; if (beats < -.3) return null; let r = 0; while (r + 1 < g.rows.length && beats >= blowAt(r + 1, 0, g.n) - .3) r++; return { r, p: clamp(Math.floor(beats - blowAt(r, 0, g.n) + .3), 0, g.n - 1) };
};

/* ---- one swing, in equal steps of time ---- */
function drawTurn() {
  const { x, w, h, k } = fitted($('turn')), n = w > 900 ? 10 : w > 560 ? 7 : 5, R = Math.min((w - 20) / n * .43, 58), pad = R + 8, X = u => pad + u * (w - 2 * pad), y = R + 20, base = Math.min(h - 62, y + R + 46), hold = .17;
  x.fillStyle = WALL; for (const [a, b] of [[0, hold], [1 - hold, 1]]) x.fillRect(a ? X(a) : 0, 0, a ? w - X(a) : X(b), base);
  for (let i = 0; i < n; i++) { const u = i / (n - 1); drawBell(x, X(u), y, R, k, phiAt(u), { who: 'you', clapper: clapperAt(u, 1) }); }
  x.strokeStyle = x.fillStyle = INK; x.lineWidth = 2; x.beginPath(); x.moveTo(0, base); x.lineTo(w, base); x.stroke(); x.font = '500 15px Besley, serif'; x.textBaseline = 'alphabetic'; x.textAlign = 'center';
  for (const s of [0, .5, 1, 1.5]) { const u = s / SWING; x.beginPath(); x.moveTo(X(u), base); x.lineTo(X(u), base + 7); x.stroke(); x.fillText(s === 0 ? '0 s' : `${s} s`, X(u), base + 24); }
  x.fillStyle = x.strokeStyle = RED; x.lineWidth = 3; x.beginPath(); x.moveTo(X(STRIKE), y + R * .9); x.lineTo(X(STRIKE), base + 32); x.stroke(); x.font = '700 16px Besley, serif'; x.fillText('It strikes', X(STRIKE), base + 50);
  x.fillStyle = INK; x.textAlign = 'left'; x.font = '500 15px Besley, serif'; const small = w < 560; x.fillText(small ? 'Holding' : 'Here the ringer can hold it', small ? 6 : 10, base - 10); x.textAlign = 'right'; x.fillText(small ? 'Holding' : 'or let it go', small ? w - 6 : w - 10, base - 10);
}

/* ---- the puzzle: every order of four bells ---- */
const FOUR = [null, RED, INK, BLUE, '#c58711'], SWAPS = [['34', 'First two'], ['14', 'Middle two'], ['12', 'Last two'], ['-', 'Both pairs']], puzzle = { rows: [rounds(4)], given: false };
const key = r => r.join(''), whole = () => puzzle.rows.length === 25;
function drawBraid(at) {
  const px = p => 40 + p * 58, py = r => 24 + r * 25, rows = puzzle.rows, s = svg('svg', { viewBox: `0 0 254 ${py(24) + 24}`, role: 'img', 'aria-label': `Rows so far: ${rows.map(key).join(', ')}` });
  for (let r = rows.length; r < 25; r++) for (let p = 0; p < 4; p++) s.append(svg('circle', { cx: px(p), cy: py(r), r: 1.6, fill: INK, opacity: .3 }));
  for (let b = 1; b <= 4; b++) s.append(svg('polyline', { points: rows.map((r, i) => `${px(r.indexOf(b))},${py(i)}`).join(' '), fill: 'none', stroke: FOUR[b], 'stroke-width': 6, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }));
  rows.forEach((r, i) => r.forEach((b, p) => { const on = at && at.r === i && at.p === p; s.append(svg('circle', { cx: px(p), cy: py(i), r: on ? 12.5 : 9, fill: on ? WALL : '#fff', stroke: FOUR[b], 'stroke-width': 2 }), svg('text', { x: px(p), y: py(i) + 4.6, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: FOUR[b] === INK || on ? INK : FOUR[b] }, b)); }));
  $('braid').replaceChildren(s);
}
function nextRow(c) { const row = change(puzzle.rows.at(-1), c), home = key(row) === '1234'; return whole() || (home ? puzzle.rows.length !== 24 : puzzle.rows.some(r => key(r) === key(row))) ? null : row; }
function showPuzzle() {
  const n = Math.min(24, puzzle.rows.length), open = SWAPS.map(([c]) => !!nextRow(c)); drawBraid(); [...$('swaps').children].forEach((b, i) => { b.disabled = !open[i]; });
  $('count').textContent = whole() ? (puzzle.given ? 'The 1668 answer: one pair at a time.' : 'All 24, and home again. Ringers would call that true.')
    : open.some(Boolean) ? (n === 24 ? 'All 24. One more swap brings you home.' : `${n} of 24 orders rung.`)
    : n === 24 ? 'All 24, but there is no way home from here. Take some back.' : `${n} of 24, and every way on repeats a row. Take some back.`;
  $('undo').disabled = $('clear').disabled = $('hear').disabled = puzzle.rows.length < 2; $('hear').textContent = 'Listen';
}
function pressSwap(c) { const row = nextRow(c); if (!row) return; halt(); puzzle.given = false; puzzle.rows.push(row); sound.open(); const t = sound.now() + .02; row.forEach((b, p) => sound.strike(b, 4, t + p * .17, .4)); showPuzzle(); }
function setPuzzle(rows, given = false) { halt(); puzzle.rows = rows; puzzle.given = given; showPuzzle(); }
function hearPuzzle() {
  if (job) return halt(); sound.open(); const rows = puzzle.rows.slice(); let last = ''; const ring = new Ringing(null, { rows, n: 4, wait: .3 });
  run({ ring, draw() { const at = spot(ring), id = at ? at.r + '/' + at.p : ''; if (id !== last) { last = id; drawBraid(at); } }, over: showPuzzle }); $('hear').textContent = 'Stop';
}
function buildPuzzle() {
  for (const [c, name] of SWAPS) {
    const b = el('button'), s = svg('svg', { viewBox: '0 0 64 38', 'aria-hidden': 'true' }), a = rounds(4), to = change(a, c); b.type = 'button';
    for (const q of a) { const p = q - 1, t = to.indexOf(q); s.append(svg('path', { d: `M${8 + p * 16} 4L${8 + t * 16} 34`, stroke: p === t ? 'rgba(27,37,64,.35)' : INK, 'stroke-width': p === t ? 3 : 5, 'stroke-linecap': 'round', fill: 'none' })); }
    b.append(s, el('span', '', name)); b.addEventListener('click', () => pressSwap(c)); $('swaps').append(b);
  }
  $('undo').addEventListener('click', () => setPuzzle(puzzle.rows.slice(0, -1))); $('clear').addEventListener('click', () => setPuzzle([rounds(4)])); $('answer').addEventListener('click', () => setPuzzle([rounds(4), ...PLAIN_1668], true)); $('hear').addEventListener('click', hearPuzzle); showPuzzle();
}

/* ---- methods as ringers print them ---- */
const NOTES = { bob4: 'All 24 orders of four bells.', bob5: '40 rows. Conductors call “Bob!” to ring more of the 120.', grandsire5: 'Devised around 1650, and in print by 1668.', stedman5: 'Named after Fabian Stedman, who published the first book on ringing.', bob6: 'All 720 rows were first rung in London in November 1733.', kent6: 'The treble dodges its way out and back.', cambridge6: 'All 720 rows were first rung in London in January 1734.', grandsire7: 'John Holt’s way through all 5,040 rows dates from 1751.', bob8: 'The method of the eighteen-hour ringing at Loughborough.', cambridge8: '224 rows before the bells come home.' };
const lineOf = { id: 'bob6', bell: 5, marks: [] };
function drawLeads() {
  const m = METHODS[lineOf.id], { rows, lead } = course(m), all = [rounds(m.n), ...rows], box = $('leads'), W = box.clientWidth, small = W < 600, gap = small ? 20 : 40, per = clamp(Math.floor((W + gap) / (m.n * 15 + 8 + gap)), 1, rows.length / lead), cw = Math.min(small ? 17 : 24, ((W - 2 - (per - 1) * gap) / per - 8) / m.n), rh = cw * 1.03; box.style.gap = `1.4rem ${gap}px`; box.style.fontSize = `${cw * .8}px`; lineOf.bell = Math.min(lineOf.bell, m.n); box.replaceChildren(); lineOf.marks = [];
  for (let s = 0; s < rows.length; s += lead) {
    const part = all.slice(s, s + lead + 1), w = m.n * cw + 8, h = part.length * rh + 6, g = svg('svg', { width: w, height: h, viewBox: `0 0 ${w} ${h}` }), X = p => 4 + (p + .5) * cw, Y = r => 3 + (r + .5) * rh;
    const mark = svg('circle', { r: cw * .56, fill: WALL, visibility: 'hidden' }); g.append(mark); const line = (b, c, t) => svg('polyline', { points: part.map((r, i) => `${X(r.indexOf(b))},${Y(i)}`).join(' '), fill: 'none', stroke: c, 'stroke-width': t, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' });
    if (lineOf.bell !== 1) g.append(line(1, RED, 1.6)); g.append(line(lineOf.bell, BLUE, 4));
    part.forEach((r, i) => r.forEach((b, p) => { if (b !== lineOf.bell && (b !== 1)) g.append(svg('text', { x: X(p), y: Y(i) + cw * .28, 'data-b': b }, b)); }));
    g.dataset.w = cw; g.addEventListener('click', e => { const q = g.getBoundingClientRect(), p = clamp(Math.floor((e.clientX - q.left - 4) / cw), 0, m.n - 1), r = clamp(Math.floor((e.clientY - q.top - 3) / rh), 0, part.length - 1); follow(part[r][p]); });
    lineOf.marks.push({ s, mark, X, Y }); box.append(g);
  }
  $('line-note').textContent = NOTES[lineOf.id]; $('hear-line').textContent = 'Listen';
}
function follow(b) { const g = job && job.kind === 'line' ? job : null; lineOf.bell = b; drawLeads(); if (g) $('hear-line').textContent = 'Stop'; }
function hearLine() {
  if (job && job.kind === 'line') return halt(); const m = METHODS[lineOf.id], { rows, lead } = course(m), all = [rounds(m.n), ...rows], n = m.n + m.n % 2; sound.open();
  const ring = new Ringing(null, { rows: n > m.n ? all.map(r => [...r, n]) : all, n, wait: .4 });
  run({ kind: 'line', ring, draw() { const at = spot(ring); for (const q of lineOf.marks) q.mark.setAttribute('visibility', 'hidden'); if (!at || at.p >= m.n) return; const q = lineOf.marks[at.r && at.r % lead === 0 ? at.r / lead - 1 : Math.floor(at.r / lead)], r = at.r - q.s; q.mark.setAttribute('visibility', 'visible'); q.mark.setAttribute('cx', q.X(at.p)); q.mark.setAttribute('cy', q.Y(r)); },
    over() { for (const q of lineOf.marks) q.mark.setAttribute('visibility', 'hidden'); $('hear-line').textContent = 'Listen'; } }); $('hear-line').textContent = 'Stop';
}
function buildLine() {
  for (const [id, m] of Object.entries(METHODS)) if (NOTES[id]) { const o = el('option', '', m.title); o.value = id; $('method').append(o); } $('method').value = lineOf.id;
  $('method').addEventListener('change', () => { halt(); lineOf.id = $('method').value; drawLeads(); }); $('hear-line').addEventListener('click', hearLine); drawLeads();
}

/* ---- add a bell: n bells make n pictures of what n - 1 bells made ---- */
const NAMES = ['', '', '', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'], factorial = n => n < 2 ? 1 : n * factorial(n - 1);
const span = s => s < 60 ? `${Math.round(s)} seconds` : s < 3600 ? `${Math.floor(s / 60)} minutes ${Math.round(s % 60) ? `${Math.round(s % 60)} seconds` : ''}`.trim() : s < 86400 * 2 ? `${Math.round(s / 3600)} hours` : s < 86400 * 120 ? `${Math.round(s / 86400)} days` : `${(s / 86400 / 365.25).toFixed(1)} years`;
const SAY = { 3: 'Try them: 1 2 3, 2 1 3, 2 3 1, 3 2 1, 3 1 2, 1 3 2.', 4: 'The puzzle above, rung straight through.', 5: 'A church with five bells can ring everything they have in the time it takes to drink a cup of tea.', 6: 'Six and eight are the commonest numbers of bells in an English tower.', 7: 'Rung without a break, that is a peal. The first true one is thought to have been in Norwich, on 2 May 1715.', 8: 'In July 1963 eight ringers at Loughborough rang them all without a break, on light bells, in 17 hours 58 minutes.', 9: 'From here on, nobody has rung them all.', 10: 'Start on New Year’s Day and you would finish at the end of March.', 11: 'Two years and eight months, day and night.', get 12() { const d = new Date(Date.now() - factorial(12) / PACE * 6e4); return `St Paul’s Cathedral in London has twelve. If its ringers had started in ${d.toLocaleString('en-GB', { month: 'long', year: 'numeric' })}, they would be finishing now.`; } };
const pictures = new Map();
function picture(n, side) { // drawn from the picture for one bell fewer, n times over
  const id = n + '/' + side; if (pictures.has(id)) return pictures.get(id); const c = sheetOf(side, side), x = c.getContext('2d'); if (n === 1) { x.fillStyle = '#fff'; x.fillRect(0, 0, side, side); }
  else { const q = picture(n - 1, side), down = n % 2 === 0, gap = side * (n < 4 ? .035 : n < 6 ? .024 : n < 8 ? .012 : .006), step = (side + gap) / n; x.imageSmoothingQuality = 'high'; for (let i = 0; i < n; i++) x.drawImage(q, down ? 0 : i * step, down ? i * step : 0, down ? side : step - gap, down ? step - gap : side); }
  pictures.set(id, c); return c;
}
const extent = { n: 4, from: 4, t: 1 };
const addBells = d => showExtent(extent.n + d);
function drawBlocks() {
  const c = $('blocks'), k = Math.min(2, window.devicePixelRatio || 1), side = Math.round(c.clientWidth * k); if (!side) return; if (c.width !== side) c.width = c.height = side; const x = c.getContext('2d'), n = extent.n, up = extent.n > extent.from, t = extent.from === n ? 1 : up ? ease(extent.t) : 1, down = n % 2 === 0, gap = side * (n < 4 ? .035 : n < 6 ? .024 : n < 8 ? .012 : .006), step = (side + gap) / n;
  x.clearRect(0, 0, side, side); const w = mix(side, down ? side : step - gap, t), h = mix(side, down ? step - gap : side, t); // the old picture shrinks into the first place of the new one
  if (t < 1) { const zx = w / (down ? side : step - gap), zy = h / (down ? step - gap : side); x.save(); x.scale(zx, zy); x.drawImage(picture(n, side), 0, 0); x.restore(); } else x.drawImage(picture(n, side), 0, 0);
  x.save(); x.globalCompositeOperation = 'source-atop'; x.fillStyle = WALL; x.fillRect(0, 0, w + .5, h + .5); x.restore();
}
function showExtent(n) {
  extent.from = extent.n; extent.n = clamp(n, 3, 12); const f = factorial(extent.n); $('all-title').textContent = `${NAMES[extent.n]} bells can ring in ${f.toLocaleString('en-GB')} orders`; $('all-time').textContent = `Ringing them all takes ${span(f / PACE * 60)}.`; $('all-note').textContent = SAY[extent.n];
  $('more').disabled = extent.n > 11; $('fewer').disabled = extent.n < 4; $('blocks').setAttribute('aria-label', `${f.toLocaleString('en-GB')} small blocks, one for each order. ${extent.n > 3 ? `One part in ${extent.n} is yellow.` : ''}`);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, t0 = performance.now(), go = () => { extent.t = still ? 1 : Math.min(1, (performance.now() - t0) / 1100); drawBlocks(); if (extent.t < 1) requestAnimationFrame(go); }; go();
}
