'use strict';
const TEST = location.hash.startsWith('#peek'), STILL = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ROOM = matchMedia('(min-width: 860px) and (min-height: 540px)'); // room for the paper beside the ropes
const tower = new Tower($('scene')), sheet = new Sheet($('sheet')), pick = { touch: 'rounds', me: 4 };
let ring = null, seen = true; // ring: whatever the tower is showing

/* ---- the tower ---- */
function layTower() {
  const c = $('scene'), w = c.clientWidth, h = c.clientHeight, wide = ROOM.matches, n = ring ? ring.n : 6, paper = document.querySelector('.paper'), edge = paper.offsetLeft + paper.offsetWidth;
  tower.lay(w, h, n, wide ? { x0: edge + 36, x1: Math.min(w - 16, edge + 896), top: 10, frame: edge + 14 } : { x0: 6, x1: w - 6, top: document.body.classList.contains('ringing') ? 2 : 48 });
  $('tower').style.setProperty('--room', `${Math.round(tower.y2 + 18)}px`);
}
const standing = i => ({ phi: .05, clapper: clapperAt(0, 1), ring: 0, who: i === pick.me ? 'you' : i === 1 ? 'treble' : '' });
function drawTower() { const t = ring && ring.clock(); tower.draw(i => { if (!ring) return standing(i); const s = ring.pose(i, t); if (ring.o.mute) s.who = standing(i).who; if (STILL) { s.phi = Math.PI; s.clapper = 0; } return s; }); }

/* ---- choosing ---- */
const minutes = s => s < 90 ? `${Math.round(s)} s` : `${Math.floor(s / 60)} min ${String(Math.round(s % 60)).padStart(2, '0')}`;
for (const t of TOUCHES) { const l = el('label'), i = el('input'); i.type = 'radio'; i.name = 'touch'; i.value = t.id; i.checked = t.id === pick.touch; l.append(i, el('span', '', t.name), el('span', '', minutes(lengthOf(t)))); $('touches').append(l); }
for (let b = 1; b <= 6; b++) { const l = el('label'), i = el('input'); i.type = 'radio'; i.name = 'bell'; i.value = b; i.checked = b === pick.me; i.setAttribute('aria-label', `Bell ${b}`); l.append(i, el('span', '', b)); $('bells').append(l); }
const touchOf = id => TOUCHES.find(t => t.id === id);
function choose() {
  const f = new FormData($('ask')), t = touchOf(f.get('touch')), n = rowsOf(t).n; pick.touch = t.id; for (const i of document.getElementsByName('bell')) { i.disabled = +i.value > n; if (i.disabled && i.checked) document.getElementsByName('bell')[n - 1].checked = true; }
  pick.me = +new FormData($('ask')).get('bell'); $('say').textContent = t.say; if (!job) { ring = null; layTower(); drawTower(); }
}
$('ask').addEventListener('change', choose);

/* ---- ringing ---- */
const CALLS = g => { const e = g.rows.length, m = g.touch.call, at = r => g.t0 + blowAt(r, 0, g.n) * g.beat; return [[g.t0 - 2.7, 'Look to!'], [g.t0 - 1.7, 'Treble’s going.'], [g.t0 - .75, 'She’s gone.'], [g.t0 + g.beat * 2, ''], ...(m ? [[at(LEAD_IN - 2), `${m}!`], [at(LEAD_IN) + g.beat * 2, ''], [at(e - LEAD_OUT - 1), 'That’s all.'], [at(e - LEAD_OUT) + g.beat * 2, '']] : []), [at(e - 1), 'Stand.']]; };
function panel(id) { for (const p of ['ask', 'play', 'end']) $(p).hidden = p !== id; document.body.classList.toggle('ringing', id === 'play'); layTower(); }
function begin(auto) {
  halt(); sound.open(); const t = touchOf(pick.touch); ring = new Ringing(t, { me: pick.me, auto, slow: $('slow').checked, heart: $('heart').checked && !auto, real: $('real').checked && !auto, pace: TEST && window.PEEK_PACE });
  const g = ring, calls = CALLS(g); let said = -1; panel('play'); if (!ROOM.matches) scrollTo(0, 0); else if ($('tower').getBoundingClientRect().top < -40) $('tower').scrollIntoView();
  $('pull').hidden = auto; $('pull-word').textContent = g.o.real ? 'Pull' : 'Strike'; $('hint').textContent = auto ? `${METHODS[t.m]?.title || 'Rounds on six bells'}. Your bell is the blue one.` : g.o.heart ? 'Keep your place without the numbers. Watch the ropes and count.' : g.o.real ? 'Pull as the ring closes on your number. The bell answers a second later.' : 'Strike as the ring closes on your number.';
  (auto ? $('stop') : $('pull')).focus({ preventScroll: true });
  run({ ring: g, draw() { g.tick(); drawTower(); sheet.draw(g); const h = g.clock(); let i = -1; while (i + 1 < calls.length && h >= calls[i + 1][0]) i++; if (i !== said) { said = i; $('call').textContent = i < 0 ? '' : calls[i][1]; } }, over(finished) { $('call').textContent = ''; ring = null; if (finished && !auto) finish(g); else { panel('ask'); drawTower(); } } });
}
function hit(p) { if (!ring || ring.o.mute || !job || job.ring !== ring) return; const r = ring.press(p); if (r === 'early') { $('hint').textContent = 'Not yet. Wait for the ring to close.'; } else if (typeof r === 'number' && !ring.o.heart) $('hint').textContent = Math.abs(r) <= FINE ? 'In place.' : r < 0 ? 'A little early.' : 'A little late.'; $('pull').classList.add('down'); setTimeout(() => $('pull').classList.remove('down'), 120); }
$('ask').addEventListener('submit', e => { e.preventDefault(); begin(false); }); $('listen').addEventListener('click', () => begin(true)); $('stop').addEventListener('click', () => { halt(); $('ask').querySelector('.main').focus({ preventScroll: true }); });
$('pull').addEventListener('pointerdown', e => { e.preventDefault(); $('pull').focus({ preventScroll: true }); hit(e.timeStamp); }); $('scene').addEventListener('pointerdown', e => { if (ring && !ring.o.mute) { e.preventDefault(); hit(e.timeStamp); } });
addEventListener('keydown', e => { if (!ring || ring.o.mute || !job || job.ring !== ring) return; if (e.key === 'Escape') return halt(); if (e.key !== ' ' && e.key !== 'Enter' || document.activeElement === $('stop')) return; e.preventDefault(); if (!e.repeat && !ring.alone) hit(e.timeStamp); });

/* ---- afterwards ---- */
let last = null;
function finish(g) {
  const v = last = verdict(g), i = TOUCHES.indexOf(g.touch), next = v.share >= .8 && TOUCHES[i + 1]; panel('end');
  $('end-title').textContent = v.share === 1 ? 'Every blow in its place' : `${v.fine + v.fair} of ${v.n} blows in place`;
  const bits = []; if (v.wild) bits.push(`${v.wild} out of place`); if (v.missed) bits.push(`${v.missed} missed`); const ms = Math.round(Math.abs(v.mean) * 1000);
  $('end-text').textContent = `${bits.length ? bits.join(', ').replace(/^./, c => c.toUpperCase()) + '. ' : ''}${v.missed === v.n ? 'Press space, or tap, each time the ring closes on your number.' : ms < 15 ? 'On average you were right on the beat.' : `On average you struck ${ms} thousandths of a second ${v.mean > 0 ? 'late' : 'early'}.`}`;
  $('again').textContent = next ? `Try ${next.name}` : 'Ring it again'; $('again').onclick = () => { if (next) { document.querySelector(`input[value=${next.id}]`).checked = true; choose(); } begin(false); }; $('same').hidden = !next;
  drawMarks(g); $('end-title').focus({ preventScroll: true }); if (!ROOM.matches) document.querySelector('.paper').scrollIntoView({ block: 'nearest' }); drawTower();
}
$('same').addEventListener('click', () => begin(false)); $('choose').addEventListener('click', () => { panel('ask'); choose(); });
function drawMarks(g) { // each blow in turn: above the line early, below it late
  const { x, w, h } = fitted($('marks')), L = 66, top = 6, bot = h - 20, mid = (top + bot) / 2, S = .3, y = s => mid + clamp(s / S, -1, 1) * (bot - top) / 2, n = g.blows.length, X = i => L + (i + .5) * (w - L - 4) / n;
  x.fillStyle = '#dcebf0'; x.fillRect(L, y(-FAIR), w - L, y(FAIR) - y(-FAIR)); x.strokeStyle = INK; x.lineWidth = 1.5; x.beginPath(); x.moveTo(L, mid); x.lineTo(w, mid); x.stroke(); x.fillStyle = INK; x.font = '500 14px Besley, serif'; x.textBaseline = 'middle'; x.fillText('early', 0, top + 9); x.fillText('in place', 0, mid); x.fillText('late', 0, bot - 9); x.textBaseline = 'alphabetic'; x.fillText('first blow', L, h - 3); x.textAlign = 'right'; x.fillText('last', w, h - 3);
  const d = Math.min(4.5, (w - L) / n * .42 + .8); g.blows.forEach((b, i) => { if (b.off === null) { x.strokeStyle = RED; x.lineWidth = 2; for (const s of [1, -1]) { x.beginPath(); x.moveTo(X(i) - 3.5, bot - 6 - 3.5 * s); x.lineTo(X(i) + 3.5, bot - 6 + 3.5 * s); x.stroke(); } return; } x.fillStyle = BLUE; x.beginPath(); x.arc(X(i), y(b.off), d, 0, TAU); x.fill(); });
  $('marks').setAttribute('aria-label', `Your ${n} blows in order. ${last.fine + last.fair} fall in the band that counts as in place, within ${FAIR * 1000} thousandths of a second.${last.missed ? ' Red crosses are blows you missed.' : ''}`);
}

/* ---- opening ---- */
function wake() { // once, on arrival: the band rings a few silent rows of rounds, then stands
  if (STILL || TEST || job) return; ring = new Ringing(TOUCHES[0], { mute: 1, wait: 1.9, rows: Array.from({ length: 6 }, () => rounds(6)), n: 6 }); const g = ring;
  run({ ring: g, draw() { g.tick(); if (seen) drawTower(); }, over() { if (ring === g) ring = null; drawTower(); } });
}
document.fonts.load('700 20px Besley').catch(() => {}).then(() => {
  choose(); drawTurn(); buildPuzzle(); buildLine(); showExtent(4); $('more').addEventListener('click', () => addBells(1)); $('fewer').addEventListener('click', () => addBells(-1)); sound.tune(6); wake();
  new IntersectionObserver(l => { seen = l[0].isIntersecting; }).observe($('tower'));
  let wait, wide = innerWidth, tall = $('scene').clientHeight; new ResizeObserver(() => { clearTimeout(wait); wait = setTimeout(() => { if (innerWidth === wide && $('scene').clientHeight === tall) return; tall = $('scene').clientHeight; layTower(); drawTower(); if (innerWidth !== wide) { wide = innerWidth; drawTurn(); drawBlocks(); if (!job) drawLeads(); } }, 120); }).observe($('tower'));
  document.documentElement.dataset.ready = '1';
});
if (TEST) window.PEEK = { get ring() { return ring; }, get job() { return job; }, get last() { return last; }, puzzle, pressSwap, extent, showExtent, lineOf, sound, span, factorial };
