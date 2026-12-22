/* The page: the board as you see it, the light on it, the game, and the experiment. The rules are in tablut.js. */
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const PEEKING = location.hash === '#peek', still = matchMedia('(prefers-reduced-motion: reduce)'), calm = () => PEEKING || still.matches;
const make = (tag, cls, inner = '') => { const e = document.createElement(tag); if (cls) e.className = cls; e.innerHTML = inner; return e; };
const wait = ms => new Promise(r => setTimeout(r, calm() ? 0 : ms));
const luck = () => PEEKING ? 1 : 1 + floor(Math.random() * 2 ** 30);

/* ---- the squares ---- */
const camp = (r, c) => (r === 0 || r === 8) && c > 2 && c < 6 || (c === 0 || c === 8) && r > 2 && r < 6 ? (c === 4 || r === 4 ? 'mid' : 'side') : (r === 1 || r === 7) && c === 4 || (c === 1 || c === 7) && r === 4 ? 'in' : '';
function square(r, c) {
  const k = camp(r, c), fill = cls => `<path class="${cls}" d="M-48 -48H48V48H-48Z"/>`;
  if (k) { const turn = r < 2 ? 180 : r > 6 ? 0 : c < 2 ? 90 : -90, flip = k === 'side' && ((r === 0 && c === 3) || (r === 8 && c === 5) || (c === 0 && r === 5) || (c === 8 && r === 3)) ? -1 : 1; return fill('g-camp') + `<path class="g-leaf" transform="rotate(${turn}) scale(${flip} 1)" d="${TILES[k]}"/>`; }
  if (r === 4 && c === 4) return `<path class="g-star" d="${TILES.star[0]}${TILES.corner}"/><path class="g-star2" d="${TILES.star[1]}"/>`;
  if ((r === 4 && abs(c - 4) < 3) || (c === 4 && abs(r - 4) < 3)) return fill('g-net') + `<svg x="-48" y="-48" width="96" height="96" viewBox="-48 -48 96 96"><path class="g-lines" d="${TILES.net}"/></svg>`;
  return fill('g-plain');
}
const ground = (rows, cols, cls = 'ground') => { let s = `<path class="g-frame" d="M0 0H${cols * 100}V${rows * 100}H0Z"/>`; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) s += `<g transform="translate(${c * 100 + 50} ${r * 100 + 50})">${square(r, c)}</g>`; return `<svg class="${cls}" viewBox="0 0 ${cols * 100} ${rows * 100}" aria-hidden="true">${s}</svg>`; };
const figure = k => `<path class="f1" d="${MEN[k].left}"/><path class="f2" d="${MEN[k].right}"/>`;

/* ---- the light: 21 July 1732 by his calendar, 1 August by ours, at 67 degrees north ---- */
const RAD = PI / 180, LAT = 67.2 * RAD, DEC = 17.9 * RAD, mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const SKY = [[-5, [163, 190, 238], [180, 203, 224]], [-1.5, [221, 195, 246], [222, 208, 224]], [2, [255, 212, 170], [247, 214, 182]], [9, [255, 238, 204], [238, 232, 190]], [17, [255, 255, 255], [223, 233, 207]]];
function sunAt(hour) {
  const H = (hour - 12) * 15 * RAD, up = Math.asin(sin(LAT) * sin(DEC) + cos(LAT) * cos(DEC) * cos(H)) / RAD, az = atan2(sin(H), cos(H) * sin(LAT) - Math.tan(DEC) * cos(LAT)) / RAD;
  let i = 0; while (i < SKY.length - 2 && up > SKY[i + 1][0]) i++; const t = max(0, min(1, (up - SKY[i][0]) / (SKY[i + 1][0] - SKY[i][0]))), rgb = k => `rgb(${mix(SKY[i][k], SKY[i + 1][k], t).map(round)})`;
  const west = max(0, min(1, .5 + sin(az * RAD) * 1.6));
  return { up, turn: az + 360 * round((hour - 12) * 15 / 360 - az / 360), long: up > 18.4 ? 1 / Math.tan(up * RAD) : 3, dim: up > 6 ? .34 : .07 + max(0, min(1, (up + 1) / 7)) * .27, west, tint: rgb(1), air: rgb(2) };
}

/* ---- a piece of the board with men on it ---- */
function cloth(box, rows, cols) {
  box.classList.add('cloth'); box.style.setProperty('--rows', rows); box.style.setProperty('--cols', cols);
  box.innerHTML = ground(rows, cols) + '<div class="marks"></div><div class="shades"></div><div class="men"></div><div class="tint"></div><div class="bubble" hidden></div>';
  const [marks, shades, men, tint, bubble] = ['.marks', '.shades', '.men', '.tint', '.bubble'].map(s => $(s, box)), xy = (e, r, c) => { e.style.setProperty('--x', c); e.style.setProperty('--y', r); return e; };
  const put = (m, r, c) => { m.r = r; m.c = c; xy(m.body, r, c); xy(m.shade, r, c); m.body.style.zIndex = round(r) + 1; return m; };
  return {
    box, put,
    clear() { men.innerHTML = shades.innerHTML = marks.innerHTML = ''; bubble.hidden = true; },
    add(kind, r, c) { const m = { kind, body: make('div', 'man ' + kind, `<svg viewBox="-50 -82 100 100">${figure(kind)}</svg>`), shade: make('div', 'shade', `<svg viewBox="-50 -82 100 100"><path d="${MEN[kind].all}"/></svg>`) }; put(m, r, c); men.append(m.body); shades.append(m.shade); return m; },
    go(m, r, c) { put(m, r, c); m.body.classList.remove('hop'); void m.body.offsetWidth; m.body.classList.add('hop'); },
    fall(m, way, gone = true) { m.body.style.setProperty('--way', way); m.body.classList.add(gone ? 'dead' : 'fell'); m.shade.classList.add('gone'); if (gone) m.timer = setTimeout(() => { m.body.remove(); m.shade.remove(); }, calm() ? 0 : 620); },
    raise(m) { clearTimeout(m.timer); m.body.classList.remove('dead', 'fell', 'hop'); m.shade.classList.remove('gone'); if (!m.body.isConnected) { men.append(m.body); shades.append(m.shade); } },
    mark(list) { marks.innerHTML = ''; for (const [r, c, cls] of list) marks.append(xy(make('div', 'mark-sq ' + cls), r, c)); },
    call(text, m) { bubble.hidden = !text; if (text) { bubble.textContent = text; xy(bubble, m.r, m.c); bubble.classList.toggle('low', m.r < 2); } },
    light(hour) { const s = sunAt(hour); for (const [k, v] of [['--sun', s.turn], ['--long', s.long], ['--dim', s.dim], ['--lit', s.west], ['--lat', 1 - s.west]]) box.style.setProperty(k, v.toFixed(3)); box.style.setProperty('--tint', s.tint); return s; },
  };
}

/* ---- the squiggle, redrawn from the notebook: x, y and how wide the pen was. It is drawn half as thick again, to stand beside printed letters ---- */
const INK = [
  [[116, 404, 15], [126, 368, 24], [160, 334, 26], [206, 307, 28], [262, 292, 32], [318, 298, 38], [362, 322, 45], [380, 352, 47], [364, 384, 42], [332, 407, 34], [300, 430, 18]],
  [[298, 432, 14], [330, 411, 27], [382, 402, 34], [440, 407, 32], [500, 420, 36], [560, 440, 42], [618, 466, 49], [662, 498, 48], [702, 532, 20]],
  [[398, 224, 16], [390, 178, 32], [398, 122, 36], [424, 76, 35], [472, 42, 31], [540, 18, 27], [640, -6, 22], [764, -20, 22], [880, 0, 26], [962, 48, 34], [1002, 98, 38], [1005, 158, 20]],
];
function curve(p, n = 8) { const out = [], at = i => p[max(0, min(p.length - 1, i))]; for (let i = 0; i < p.length - 1; i++) for (let k = 0; k < n; k++) { const t = k / n, [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)]; out.push([0, 1, 2].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3))); } out.push(p.at(-1)); return out; }
function stroke(points) { const p = curve(points), l = [], r = []; p.forEach(([x, y, w], i) => { const a = p[max(0, i - 1)], b = p[min(p.length - 1, i + 1)], h = atan2(b[1] - a[1], b[0] - a[0]); const k = w * .74; l.push([x - sin(h) * k, y + cos(h) * k]); r.push([x + sin(h) * k, y - cos(h) * k]); }); return smooth([...l, ...r.reverse()]); }
$$('.mark').forEach((svg, n) => {
  svg.setAttribute('viewBox', '96 -52 940 640');
  const live = !n && !calm(), line = p => 'M' + curve(p, 4).map(q => pt(...q)).join('L');
  svg.innerHTML = (live ? `<mask id="pen" maskUnits="userSpaceOnUse" x="60" y="-90" width="1010" height="720">${INK.map((p, i) => `<path class="pen p${i}" pathLength="1" d="${line(p)}"/>`).join('')}<circle class="pen p3" cx="770" cy="549" r="36"/></mask>` : '') + `<g${live ? ' mask="url(#pen)"' : ''}>${INK.map(p => `<path d="${stroke(p)}"/>`).join('')}<circle cx="770" cy="549" r="25"/></g>`;
});

/* ---- leaves behind the words ---- */
{ const [a, b] = $$('.leaves'); a.setAttribute('viewBox', '0 0 760 560'); a.innerHTML = `<path d="${scroll(-60, 600, -1.15, 330, 1, 8, .055)}${scroll(330, 620, -1.9, 210, -1, 6, .055)}"/>`; b.setAttribute('viewBox', '0 0 560 420'); b.innerHTML = `<path d="${scroll(600, 470, -2.1, 270, -1, 8, .055)}"/>`; }
for (const s of $$('svg[data-man]')) { s.setAttribute('viewBox', '-32 -116 64 118'); s.classList.add(s.dataset.man, 'figure'); s.innerHTML = figure(s.dataset.man); }

/* ---- the question ---- */
const scene = cloth($('#scene').appendChild(make('div')), 6, 6), stage = {}; let telling = 0;
for (const [k, r, c] of [['M', 0, 3], ['M', 0, 4], ['M', 0, 5], ['M', 1, 4], ['M', 2, 1], ['M', 4, 0], ['M', 5, 0], ['M', 4, 1], ['S', 3, 4], ['S', 4, 3], ['S', 5, 4], ['S', 4, 5]]) scene.add(k, r, c);
stage.king = scene.add('K', 2, 2); stage.foe = scene.add('M', 2, calm() ? 3 : 5); scene.light(16.6); if (!calm()) setTimeout(() => scene.go(stage.foe, 2, 3), 700);
const VERDICT = {
  also: '<b>That’s how it’s read today.</b> The king falls like any other man. But the first English translation, in 1811, had it the other way round, and English books followed it until 2010. <a href="#play">Now play it both ways.</a>',
  except: '<b>So did the first English translation,</b> in 1811, and English books followed it until 2010: the king stands there unharmed, then walks to the edge and wins. Linnaeus had written the opposite. <a href="#play">Now play it both ways.</a>',
};
async function answer(word) {
  const mine = ++telling; for (const b of $$('.answers button')) b.setAttribute('aria-pressed', b.dataset.read === word); $('.gloss').textContent = word; $('.verdict').innerHTML = VERDICT[word]; read(word);
  const top = scene.box.getBoundingClientRect().top; if (top < 0) scrollBy({ top: top - 44, behavior: calm() ? 'auto' : 'smooth' }); // on a phone the board may have gone off the top
  scene.raise(stage.king); scene.put(stage.foe, 2, 3); if (stage.king.r !== 2) { scene.go(stage.king, 2, 2); await wait(420); } if (mine !== telling) return;
  if (word === 'also') { scene.fall(stage.king, 1, false); $('#scene').setAttribute('aria-label', 'The tall yellow king has fallen over between the two forked red men'); }
  else { await wait(260); if (mine !== telling) return; scene.go(stage.king, 0, 2); $('#scene').setAttribute('aria-label', 'The tall yellow king has walked past the two forked red men and stands on the edge of the board'); }
}
for (const b of $$('.answers button')) b.onclick = () => answer(b.dataset.read);

/* ---- a mind: the same program in a worker, or here if the browser won't start one ---- */
function Player(G, L, say) {
  let halt = false;
  return { stop() { halt = true; }, async take(q) {
    if (q.kind === 'think') { G.rules({ also: q.also, weights: L[q.also ? 'also' : 'except'] }); G.start(); for (const m of q.moves) G.play(...m); say({ id: q.id, ...G.think(q) }); return; }
    halt = false; G.rules({ also: q.also, weights: L[q.also ? 'also' : 'except'] }); // a run of games against itself
    for (let g = 0; g < q.games && !halt; g++) {
      G.start(); let end = '', n = 0; const seed = Math.imul(q.seed + g, 0x9E3779B1) >>> 1;
      for (; n < 400 && !end; n++) { const side = G.side, { move } = G.think({ depth: side ? q.ds : q.dm, fuzz: 60, seed }); if (!move) { end = side ? 'taken' : 'out'; break; } end = G.play(...move).end; if (end === 'shut') end = 'taken'; if (end === 'stuck') end = G.side ? 'taken' : 'out'; if (q.gently && n % 4 === 3) await new Promise(r => setTimeout(r)); }
      say({ id: q.id, end: end || 'neither', done: g === q.games - 1 }); if (q.gently) await new Promise(r => setTimeout(r));
    }
  } };
}
function mind() {
  const calls = new Map, open = new Map; let ids = 0, worker = null, here = null; const heard = m => { if (m.done !== false) open.delete(m.id); calls.get(m.id)?.(m); };
  try { worker = new Worker(URL.createObjectURL(new Blob([`${Tablut}\n${Player}\nconst P = Player(Tablut(), ${JSON.stringify(LEARNED)}, m => postMessage(m)); onmessage = e => P.take(e.data);`], { type: 'text/javascript' }))); worker.onmessage = e => heard(e.data); worker.onerror = () => { worker = null; for (const q of open.values()) send(q); }; } catch { worker = null; }
  const send = q => { open.set(q.id, q); if (worker) worker.postMessage(q); else { here ??= Player(Tablut(), LEARNED, heard); setTimeout(() => here.take({ ...q, gently: true }), 30); } };
  return { ask: q => new Promise(done => { const id = ++ids; calls.set(id, m => { calls.delete(id); done(m); }); send({ ...q, id }); }), run(q, each) { const id = ++ids; calls.set(id, each); send({ ...q, id }); }, end() { worker?.terminate(); here?.stop(); calls.clear(); } };
}

/* ---- the game ---- */
const G = Tablut(), view = cloth($('#board'), 9, 9), foe = mind();
const game = { also: true, you: 1, ahead: 2, past: [], end: '', seed: luck(), held: null, can: [], moving: false }; let men = new Map, ticket = 0;
const squares = view.box.appendChild(make('div', 'squares')); squares.setAttribute('role', 'group'); squares.setAttribute('aria-label', 'The board, nine squares by nine. Move about with the arrow keys and press Enter to pick up a man and to put him down.');
const sq = Array.from({ length: 81 }, (_, i) => { const b = make('button', 'sq'); b.type = 'button'; b.dataset.i = i; b.tabIndex = i === 40 ? 0 : -1; squares.append(b); return b; }), at = (r, c) => men.get(r * 9 + c), mine = m => m && (m.kind === 'M' ? 0 : 1) === game.you;
const SAID = { K: 'the king', S: 'one of the king’s men', M: 'a Muscovite' }, NUM = ['no', 'one', 'two', 'three', 'four'];
const free = () => !game.end && !game.moving && G.side === game.you;

function refresh() {
  const open = free();
  sq.forEach((b, i) => { const r = floor(i / 9), c = i % 9, m = at(r, c), can = game.can.some(p => p[0] === r && p[1] === c); b.classList.toggle('mine', open && !!mine(m)); b.classList.toggle('can', can); b.setAttribute('aria-label', `Row ${r + 1}, column ${c + 1}${m ? ', ' + SAID[m.kind] : r === 4 && c === 4 ? ', the empty castle' : ''}${game.held && game.held === m ? ', picked up' : can ? ', you can move here' : ''}`); });
  squares.classList.toggle('held', !!game.held?.body.classList.contains('drag')); $('#back').disabled = game.past.length < 1 + game.you; $('#hint').disabled = !open;
}
function hold(m) { game.held?.body.classList.remove('up'); game.held = m || null; game.can = m ? G.from(m.r, m.c) : []; m?.body.classList.add('up'); refresh(); }
const last = () => { const m = game.past.at(-1)?.move; return m ? [[m[0], m[1], 'was'], [m[2], m[3], 'was']] : []; };

/* What time is it? Linnaeus's list of names for the hours, and plain words for the rest. */
const HOURS = [[-.2, .6, 'It is midnight', 'kaskia'], [.6, 1.8, 'It is the rest of the night, before dawn', 'pojela kaskia'], [1.8, 2.5, 'It is dawn', 'theleeteilyja'], [2.5, 3, 'The sun is rising', 'peivimorotak'], [4.6, 6, 'It is two or three hours after sunrise', 'areiteet'], [7.8, 9.1, 'It is the hour of milking the reindeer', 'arrapeivi'], [11.8, 12.4, 'It is noon', 'kaskapeivi'], [16.9, 18.1, 'It is five or six in the afternoon', 'eketis peivi'], [21.1, 21.6, 'The sun is setting', 'peiveliti'], [21.6, 23.8, 'It is night', 'iä']];
const COUNT = ['twelve', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven'], PAST = ['', 'ten past ', 'twenty past ', 'half past ', 'twenty to ', 'ten to '];
function tell(ply) {
  const tens = 84 + ply, hour = tens / 6 % 24, named = HOURS.find(([a, b]) => (hour >= a && hour < b) || (a < 0 && hour >= 24 + a)), t = tens % 6, h = floor(hour) + (t > 3 ? 1 : 0), part = hour < 12 ? 'in the morning' : hour < 18 ? 'in the afternoon' : 'in the evening';
  $('#hour').innerHTML = (named ? `${named[2]}, <i>${named[3]}</i>` : `It is ${PAST[t]}${COUNT[h % 12]} ${part}`) + (ply ? '.' : ', and every move takes ten minutes.');
  const s = view.light(tens / 6); $('.game').style.setProperty('--air', s.air);
}

const say = text => { $('#now').textContent = text; };
function news(took = 0) { // what to tell the player when it is their turn, or while the computer thinks
  const you = game.you, n = game.past.length, roads = G.lines();
  if (G.side !== you) return say(!n ? 'You have the king and his eight men. The sixteen Muscovites start.' : (took ? `You took ${took > 1 ? NUM[took] + ' men' : you ? 'a Muscovite' : 'one of the king’s men'}. ` : '') + (you ? 'The Muscovites are thinking.' : 'The king’s side is thinking.'));
  const hit = took ? `They took ${NUM[took]} of your men. ` : '';
  if (you) return say(hit + (roads ? 'Your move, and the king has a clear road to the edge.' : n < 2 ? 'Your move. Get the king to any edge.' : 'Your move.'));
  say(!n ? 'You have the sixteen Muscovites, and you start. Don’t let the king reach an edge.' : hit + (roads > 1 ? 'Tuichu: he has two clear roads to the edge.' : roads ? 'Raichi: the king has a clear road to the edge. Step into it now.' : 'Your move.'));
}
function verdict(end, side) {
  const { king: [r, c] } = G, d = abs(r - 4) + abs(c - 4), won = (end === 'out') === !!game.you, other = game.also ? 'Now try it with the king excepted.' : 'Now try it with the king taken like anyone else.';
  if (end === 'stuck') return `${side ? 'The king’s side has' : 'The Muscovites have'} no move left, so ${side ? 'the Muscovites win' : 'the king wins'}. ${other}`;
  const how = end === 'out' ? (game.you ? 'Your king is out.' : 'The king got out.') : end === 'shut' ? 'The king and all his men are shut in.' : `${game.you ? 'Your king' : 'The king'} is ${!d ? 'surrounded in his castle' : d === 1 ? 'caught beside his castle' : game.also ? 'caught between two men' : 'surrounded'}.`;
  return `${how} ${won ? 'You win.' : 'You lose.'} ${other}`;
}

function act(move, alone) { // alone: don't let the computer answer (only the test does this)
  const [r0, c0, r1, c1] = move, m = at(r0, c0), { gone, end } = G.play(...move), step = { move, m, gone: [] }; hold(null); men.delete(r0 * 9 + c0); men.set(r1 * 9 + c1, m); view.go(m, r1, c1);
  for (const [r, c] of gone) { const x = at(r, c); men.delete(r * 9 + c); step.gone.push(x); const way = c < c1 ? -1 : c > c1 ? 1 : (r + c) % 2 ? 1 : -1; setTimeout(() => { if (game.past.includes(step)) view.fall(x, way); }, calm() ? 0 : 210); }
  game.past.push(step); game.end = end; tell(game.past.length); const king = [...men.values()].find(x => x.kind === 'K');
  if (end === 'taken') setTimeout(() => { if (game.end === 'taken') view.fall(king, c1 < king.c ? 1 : -1, false); }, calm() ? 0 : 210);
  view.mark(last()); view.call(!end && G.side === 0 && G.lines() ? (G.lines() > 1 ? 'Tuichu!' : 'Raichi!') : '', king); if (end) say(verdict(end, G.side)); else news(gone.length); refresh(); if (!end && !alone && G.side !== game.you) computer();
}
async function computer() {
  const mine = ++ticket, began = performance.now(); game.moving = true; refresh();
  const { move } = await foe.ask({ kind: 'think', also: game.also, moves: game.past.map(p => p.move), depth: game.ahead, ms: 5000, fuzz: 60, seed: game.seed }); if (mine !== ticket) return;
  const left = 520 - (performance.now() - began); if (left > 0) await wait(left); if (mine !== ticket) return; game.moving = false; const [r0, c0, r1, c1] = move; $('#spoken').textContent = `${SAID[at(r0, c0).kind]} went from row ${r0 + 1}, column ${c0 + 1} to row ${r1 + 1}, column ${c1 + 1}.`; act(move);
}
function begin() {
  ticket++; Object.assign(game, { past: [], end: '', held: null, can: [], moving: false, seed: luck() }); rule(); G.start(); view.clear(); men = new Map;
  G.OPEN.forEach((x, i) => { if (x) men.set(i, view.add(' MSK'[x], floor(i / 9), i % 9)); }); tell(0); news(); refresh(); if (G.side !== game.you) computer();
}
function back() { // to your own last move
  ticket++; game.moving = false; hold(null);
  do { const s = game.past.pop(), [r0, c0, r1, c1] = s.move; men.delete(r1 * 9 + c1); men.set(r0 * 9 + c0, s.m); view.raise(s.m); view.put(s.m, r0, c0); for (const x of s.gone) { view.raise(x); men.set(x.r * 9 + x.c, x); } } while (game.past.length && game.past.length % 2 !== game.you);
  for (const x of men.values()) view.raise(x); game.end = ''; rule(); G.start(); for (const s of game.past) G.play(...s.move); tell(game.past.length); view.mark(last()); const king = [...men.values()].find(x => x.kind === 'K'); view.call('', king); news(); refresh(); if (G.side !== game.you) computer();
}
const rule = () => G.rules({ also: game.also, weights: LEARNED[game.also ? 'also' : 'except'] });
function read(word) { // the reading can change in the middle of a game: from the next move on, that is the rule
  const was = game.also; game.also = word === 'also'; $(`#reading input[value=${word}]`).checked = true; $('#open').textContent = game.also ? 'In the open, two are enough.' : 'In the open it takes four as well.'; if (was === game.also) return; rule();
  if (game.moving) computer(); else if (!game.end && game.past.length > 1) say(game.also ? 'From now on the king can be taken between two men, like anyone else. ' + (free() ? 'Your move.' : '') : 'From now on it takes four men to take the king. ' + (free() ? 'Your move.' : ''));
}
$('#again').onclick = begin; $('#back').onclick = back;
$('#hint').onclick = async () => { const mine = ++ticket, { move } = await foe.ask({ kind: 'think', also: game.also, moves: game.past.map(p => p.move), depth: 3, ms: 3000, seed: 1 }); if (mine !== ticket || !free()) return; const [r0, c0, r1, c1] = move; view.mark([...last(), [r0, c0, 'tip'], [r1, c1, 'tip']]); say(`Try ${SAID[at(r0, c0).kind]} from row ${r0 + 1}, column ${c0 + 1} to row ${r1 + 1}, column ${c1 + 1}.`); };
$('#reading').onchange = e => { read(e.target.value); if (game.end) begin(); }; $('#ahead').onchange = e => { game.ahead = +e.target.value; if (game.moving) computer(); };
$('#you').onchange = e => { game.you = +e.target.value; hold(null); if (!game.past.length || game.end) return begin(); ticket++; game.moving = false; news(); refresh(); if (G.side !== game.you) computer(); };

/* Pick a man up and put him down: click and click, drag, or the arrow keys and Enter. */
let drag = null, quiet = 0;
const point = e => { const b = squares.getBoundingClientRect(); return [(e.clientY - b.top) / b.height * 9, (e.clientX - b.left) / b.width * 9]; }, legal = (r, c) => game.can.some(p => p[0] === r && p[1] === c);
squares.addEventListener('pointerdown', e => { if (e.button || !free()) return; const [y, x] = point(e), m = at(floor(y), floor(x)); if (!mine(m)) return; drag = { m, y, x, id: e.pointerId, was: game.held === m, on: false }; if (!drag.was) hold(m); });
addEventListener('pointermove', e => { if (!drag || e.pointerId !== drag.id) return; const [y, x] = point(e), { m } = drag; if (!drag.on && hypot(y - drag.y, x - drag.x) < .16) return; if (!drag.on) { drag.on = true; drag.r = m.r; drag.c = m.c; m.body.classList.add('drag'); refresh(); } const r = max(0, min(8, drag.r + y - drag.y)), c = max(0, min(8, drag.c + x - drag.x)); m.body.style.setProperty('--x', c); m.body.style.setProperty('--y', r); m.shade.style.setProperty('--x', c); m.shade.style.setProperty('--y', r); const o = [round(r), round(c)]; sq.forEach((b, i) => b.classList.toggle('over', legal(...o) && i === o[0] * 9 + o[1])); });
const drop = e => { if (!drag || e.pointerId !== drag.id) return; const d = drag; drag = null; for (const b of sq) b.classList.remove('over'); d.m.body.classList.remove('drag');
  if (!d.on) { if (d.was) hold(null); return; } const [y, x] = point(e), r = round(max(0, min(8, d.r + y - d.y))), c = round(max(0, min(8, d.c + x - d.x))); view.put(d.m, d.r, d.c); quiet = performance.now(); if (e.type === 'pointerup' && legal(r, c)) act([d.r, d.c, r, c]); else refresh(); };
addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
squares.addEventListener('click', e => { const b = e.target.closest('.sq'); if (!b || performance.now() - quiet < 60 || !free()) return; const r = floor(b.dataset.i / 9), c = b.dataset.i % 9, m = at(r, c); if (game.held && legal(r, c)) return act([game.held.r, game.held.c, r, c]); if (mine(m)) { if (!e.detail) hold(game.held === m ? null : m); } else hold(null); });
squares.addEventListener('keydown', e => { const step = { ArrowUp: -9, ArrowDown: 9, ArrowLeft: -1, ArrowRight: 1 }[e.key], i = +e.target.dataset.i; if (e.key === 'Escape') return hold(null); if (!step || (step === -1 && i % 9 === 0) || (step === 1 && i % 9 === 8) || !sq[i + step]) return; e.preventDefault(); sq[i].tabIndex = -1; sq[i + step].tabIndex = 0; sq[i + step].focus(); });

/* ---- a thousand games ---- */
const field = Object.fromEntries($$('.fields canvas').map(c => [c.dataset.reading, { c, x: c.getContext('2d'), says: $(`.count[data-reading=${c.dataset.reading}]`), now: null, games: [] }])), KINDS = ['out', 'neither', 'taken'];
const TINT = { K: ['#ffc64f', '#cf6d06'], M: ['#ee4a5f', '#a01733'] };
function sprite(kind, h) { const c = document.createElement('canvas'), w = ceil(h * .62); c.width = w; c.height = ceil(h); const x = c.getContext('2d'); if (kind === 'neither') { x.fillStyle = '#8fb7a0'; x.beginPath(); x.arc(w / 2, h * .74, h * .13, 0, 7); x.fill(); return c; } const k = kind === 'out' ? 'K' : 'M', s = h / (k === 'K' ? 117 : 97); x.translate(w / 2, h * .985); x.scale(s * (k === 'K' ? 1.2 : 1), s); for (const [f, i] of [['left', 0], ['right', 1]]) { x.fillStyle = TINT[k][i]; x.fill(new Path2D(MEN[k][f])); } return c; }
function draw(f, counts, list) { // counts: how many of each out of a thousand; list: games in the order they were played
  const c = f.c, w = c.clientWidth, d = min(2, devicePixelRatio || 1), W = round(w * d), H = round(w * 31 / 40 * d); if (!w) return; if (c.width !== W || c.height !== H) { c.width = W; c.height = H; } const x = f.x, cols = list ? 13 : 40, rows = list ? 8 : 25, m = W * .022, cw = (W - 2 * m) / cols, ch = (H - 2 * m) / rows;
  if (f.size !== ch) { f.size = ch; f.art = Object.fromEntries(KINDS.map(k => [k, sprite(k, ch * .9)])); } x.clearRect(0, 0, W, H); const n = list ? list.length : 1000; let k = 0, edge = counts?.[0];
  for (let i = 0; i < n; i++) { if (!list) while (i >= edge && k < 2) edge += counts[++k]; const a = f.art[list ? list[i] : KINDS[k]]; x.drawImage(a, round(m + (i % cols + .5) * cw - a.width / 2), round(m + floor(i / cols) * ch + ch * .05)); }
}
const times = n => n === 1 ? 'once' : n === 2 ? 'twice' : `${n.toLocaleString('en')} times`;
const account = ([out, neither, taken], n) => (out === n ? `The king got out every time.` : taken === n ? 'The king was taken every time.' : `The king got out ${out ? times(out) : 'not once'} and was taken ${taken ? times(taken) : 'not once'}.`) + (neither ? ` ${neither === 1 ? 'One game' : neither + ' games'} came to no end.` : '');
const dial = name => +$(`input[name=${name}]:checked`).value; let sweep = 0;
function show(quick) {
  const id = ++sweep, dm = dial('dm'), ds = dial('ds'), t0 = performance.now(), want = {}; for (const k in field) { const f = field[k]; want[k] = GAMES[k][dm - 1][ds - 1]; f.games = null; f.from = f.now || want[k]; f.says.textContent = account(want[k], 1000); f.c.setAttribute('aria-label', `A thousand games. ${f.says.textContent}`); }
  const step = t => { if (id !== sweep) return; const p = quick || calm() ? 1 : min(1, (t - t0) / 520), e = 1 - (1 - p) ** 3; for (const k in field) { const f = field[k], a = round(f.from[0] + (want[k][0] - f.from[0]) * e), b = round(f.from[1] + (want[k][1] - f.from[1]) * e); f.now = [a, b, 1000 - a - b]; draw(f, f.now); } if (p < 1) requestAnimationFrame(step); }; step(performance.now());
}
let running = null; const HELP = $('#live-says').textContent;
function halt(text) { running?.forEach(m => m.end()); running = null; $('#live').textContent = 'Play 100 new games here'; $('#live-says').textContent = text || HELP; }
$('#live').onclick = () => {
  if (running) { halt('Stopped. Move a dial to see the thousand games again.'); return; } sweep++; const n = PEEKING ? 6 : 100, dm = dial('dm'), ds = dial('ds'); let open = 2; running = [mind(), mind()]; $('#live').textContent = 'Stop'; $('#live-says').textContent = 'Your own machine is playing them now, both readings at once.';
  Object.keys(field).forEach((k, i) => { const f = field[k]; f.now = null; f.games = []; f.says.textContent = 'Playing the first game.'; draw(f, null, f.games); running[i].run({ kind: 'games', also: k === 'also', dm, ds, games: n, seed: luck() + i * 7919 }, m => { f.games.push(m.end); draw(f, null, f.games); const c = KINDS.map(w => f.games.filter(g => g === w).length); f.says.textContent = `${f.games.length} played. ${account(c, f.games.length)}`; f.c.setAttribute('aria-label', f.says.textContent); if (m.done && !--open) halt('Finished: new games, played just now by your own machine. Move a dial to see the thousand again.'); }); });
};
for (const s of ['#ds', '#dm']) $(s).onchange = () => { halt(); show(); };
new ResizeObserver(() => { for (const k in field) { const f = field[k]; if (f.games) draw(f, null, f.games); else if (f.now) draw(f, f.now); } }).observe($('.fields'));
const per = ([out, neither, taken]) => { const p = out / (out + neither + taken) * 100; return p > 99 && p < 100 ? '&gt;99' : round(p); };
$('#gaps').innerHTML = GAPS.map(([text, ...n]) => `<tr><th scope="row">${text}</th>${n.map(x => `<td>${per(x)}</td>`).join('')}</tr>`).join('');
$('#all').innerHTML = [0, 1, 2, 3].map(m => [0, 1, 2, 3].map(s => `<tr><td>${s + 1}</td><td>${m + 1}</td><td>${GAMES.also[m][s][0]}</td><td>${GAMES.also[m][s][2]}</td><td>${GAMES.except[m][s][0]}</td><td>${GAMES.except[m][s][2]}</td></tr>`).join('')).join('');

/* ---- paper ---- */
const cut = [...'MMMMMMMMMMMMMMMMSSSSSSSSK'].map((k, i) => `<g class="${k} figure" transform="translate(${i % 13 * 100 + 50} ${floor(i / 13) * 132 + 116})"><path class="back" d="M-48 -114H48V14H-48Z"/><g transform="scale(.9)">${figure(k)}</g></g>`).join('');
$('.sheets').innerHTML = `<div class="sheet">${ground(9, 9, 'print-board')}<svg class="cut" viewBox="0 0 1300 264">${cut}</svg></div><div class="sheet"><h2>Tablut</h2><p>The sixteen Muscovites, the forks, stand on the leafy squares. The king’s eight men, the spikes, stand on the crossed ones, and the king in the castle in the middle.</p>${$('.laws').outerHTML}</div>`;
$('.paper').innerHTML = ground(9, 9); $('#print').onclick = () => print();

begin(); show(true);
if (PEEKING) window.PEEK = { G, game, field, sunAt, men: () => men, set(you, moves) { game.you = you; $(`#you input[value="${you}"]`).checked = true; begin(); ticket++; game.moving = false; for (const m of moves) act(m, true); } };
document.fonts.ready.then(() => { show(true); document.documentElement.dataset.ready = '1'; });
