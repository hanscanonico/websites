'use strict';
// The first screen: the globe and its pins, the title that stands on eleven of them, the strip of paper and the controls.
window.Stage = (() => {
  const $ = id => document.getElementById(id), calm = matchMedia('(prefers-reduced-motion: reduce)'), narrow = matchMedia('(max-width: 860px), (max-width: 960px) and (max-height: 500px)');
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, rad = Math.PI / 180;
  const canvas = $('globe'), sky = $('sky'), paper = $('paper'), live = Ground.live;
  let globe = Globe(canvas); if (!globe) { globe = Flat(canvas); document.documentElement.dataset.flat = '1'; }

  // ---- what is on
  const S = { source: null, kind: 'live', t: 0, speed: 1, playing: true, pick: -1, you: null, quake: null, still: null, steer: true, touched: 0 };
  let pins = [], letters = [], last = performance.now(), entered = false;
  const dir = globe.dir, apart = (a, b) => Math.acos(clamp(a[0] * b[0] + a[1] * b[1] + a[2] * b[2], -1, 1)) / rad;
  /** how many steps a pin goes up or down: each step is ten times the movement */
  const steps = um => Math.sign(um) * Math.log10(1 + Math.abs(um) / .01);
  const UNIT = .0145, BASE = .076, strength = um => clamp(Math.log10(1 + um / .3) / 3, 0, 1);
  const say = um => { const a = Math.abs(um); return a < .095 ? a.toFixed(2) + ' µm' : a < .95 ? a.toFixed(1) + ' µm' : a < 95 ? (a < 9.5 ? a.toFixed(1) : Math.round(a)) + ' µm' : a < 950 ? (a / 1000).toFixed(2) + ' mm' : a < 9500 ? (a / 1000).toFixed(1) + ' mm' : (a / 10000).toFixed(1) + ' cm'; };
  const spell = um => say(um).replace('µm', 'micrometres').replace('mm', 'millimetres').replace('cm', 'centimetres');
  // things as big as a movement, in micrometres; the nearest one is named
  const LIKE = [[.0003, 'the size of an atom'], [.025, 'a hundred atoms side by side'], [.1, 'the size of a flu virus'], [.5, 'the skin of a soap bubble'], [2, 'the length of a bacterium'], [7.5, 'the size of a red blood cell'], [18, 'a thread of fine wool'], [70, 'the width of a hair'], [110, 'a sheet of paper'], [210, 'two sheets of paper'], [400, 'a fingernail’s thickness'], [760, 'the thickness of a bank card'], [1700, 'the thickness of a small coin'], [3400, 'two coins on top of each other'], [7000, 'the thickness of a pencil'], [16000, 'the width of a finger'], [35000, 'the width of two fingers'], [80000, 'the width of a hand']];
  const like = um => LIKE.reduce((a, b) => Math.abs(Math.log(b[0] / um)) < Math.abs(Math.log(a[0] / um)) ? b : a)[1];

  function use(source, { t, speed = 1, quake = null, playing = true } = {}) {
    S.source = source; S.quake = quake || source.quake || null; S.t = t; S.speed = speed; S.playing = playing; S.kind = source.live && !quake && t === undefined ? 'live' : 'take';
    if (pins.source !== source) { pins = source.stations.map((s, i) => ({ i, p: dir(s.lat, s.lon), h: BASE, low: BASE, high: BASE, blur: 0, shade: 0, size: 2.6, faint: 1, picked: false, um: NaN, swing: NaN, seen: 0 })); pins.source = source; S.pick = -1; stand(); }
    S.home = S.quake ? dir(S.quake[4], S.quake[5]) : null; S.touched = 0; S.steer = true; document.getElementById('stage').classList.toggle('taking', S.kind === 'take'); $('nowSay').hidden = S.kind === 'take'; $('takeSay').hidden = S.kind !== 'take';
    if (S.kind === 'take') { choose(); panel(); if (S.quake) aim(S.quake[4], S.quake[5], true); } strip(true);
  }
  /** the pin whose record runs along the strip: nearest to you if we know where you are, else one that is far away and quiet */
  function choose() {
    if (S.pick >= 0 && S.chosen) return; const want = S.you ? S.you.p : null; let best = -1, least = Infinity;
    for (const s of pins) { if (S.source.mute.has(s.i)) continue; const h = S.source.reel.height(s.i, S.quake ? S.quake[3] + 1800 : S.t); if (h !== h) continue; const d = want ? apart(s.p, want) : S.home ? Math.abs(apart(s.p, S.home) - 82) + (/^(II|IU|G|GE)\./.test(S.source.stations[s.i].id) ? 0 : 6) : 1; if (d < least) { least = d; best = s.i; } }
    pickPin(best, false);
  }
  function pickPin(i, by = true) { if (S.pick >= 0 && pins[S.pick]) pins[S.pick].picked = false; S.pick = i; if (i < 0) S.chosen = false; S.chosen = by && i >= 0; if (pins[i]) pins[i].picked = true; strip(true); listeners.forEach(f => f('pick')); }

  // ---- the title: every letter stands on a seismometer of its own
  const WORDS = ['Solid', 'ground'], STAND = ['II.BFO', 'IU.KDAK', 'II.KDAK', 'IU.HNR', 'IU.SNZO', 'II.ERM', 'G.SSB', 'IU.ANMO', 'II.PFO', 'IU.CTAO', 'G.CAN', 'IU.CASY', 'II.BORG', 'IU.KONO', 'II.SUR', 'IU.LSZ', 'II.ALE', 'G.PPTF', 'IU.POHA', 'II.AAK', 'IU.TIXI', 'G.INU', 'IU.PAB', 'IU.HRV', 'II.NNA', 'G.KIP', 'IU.QSPA', 'II.TAU', 'IU.MAJO', 'II.ESK', 'IU.PET', 'IU.COLA'];
  for (const w of WORDS) { const word = document.createElement('span'); word.className = 'word'; word.ariaHidden = 'true'; for (const c of w) { const s = document.createElement('span'); s.textContent = c; word.append(s); letters.push({ el: s, i: -1, y: 0, sharp: 0, was: '' }); } $('title').append(word); }
  function stand() { const by = new Map(); S.source.stations.forEach((s, i) => { const k = s.id.split('.').slice(0, 2).join('.'); if (!by.has(k)) by.set(k, i); }); const free = STAND.filter(k => by.has(k)).map(k => by.get(k)); for (let i = 0; free.length < letters.length && i < pins.length; i += 7) if (!free.includes(i)) free.push(i); letters.forEach((l, k) => { l.i = free[k] ?? -1; }); }
  function setTitle(dt) { const soon = 1 - Math.exp(-dt * 40); for (const l of letters) { const s = pins[l.i]; let y = 0, sharp = 0; if (s && s.um === s.um) { y = calm.matches ? 0 : (s.h * (1 - s.blur) + s.blur * BASE - BASE) / UNIT * .047; sharp = Math.round(100 * smooth(.12, .85, s.shade)); } l.y += (y - l.y) * soon; const now = `translateY(${(-l.y).toFixed(3)}em)`; if (now !== l.was) l.el.style.transform = l.was = now; if (Math.abs(sharp - l.sharp) > 4) { l.sharp = sharp; l.el.style.fontVariationSettings = `'SHRP' ${sharp}`; } } }

  // ---- layout and camera
  let quality = 1, slow = 0; // a computer that can't keep up gets a coarser globe
  const view = { lat: 24, lon: 12, zoom: 1, toLat: 24, toLon: 12, toZoom: 1 };
  function size() {
    const w = sky.clientWidth, h = sky.clientHeight; globe.resize(w, h, Math.min(devicePixelRatio || 1, 2) * quality); const small = narrow.matches, low = small ? 0 : $('paper').parentNode.offsetHeight;
    globe.fit = small ? Math.min(w * .43, h * .44) : Math.min((h - low) * .445, w * .33); globe.x = small ? w / 2 : Math.max(w * .63, w - globe.fit * 1.32 - 60); globe.y = small ? h * .5 : (h - low) * .505;
    if (globe.flat) { const words = $('nowSay').parentNode.getBoundingClientRect(); globe.left = small ? w * .02 : words.right + 36; globe.right = small ? w * .98 : w - words.left; globe.y = small ? h * .5 : Math.max(globe.y, (globe.right - globe.left) / 4 + 60); } drawKey(); strip(true);
  }
  const turn = lon => ((lon + 540) % 360 + 360) % 360 - 180;
  function aim(lat, lon, soon) { view.toLat = clamp(lat, -75, 75); view.toLon = lon; if (soon && calm.matches) { view.lat = view.toLat; view.lon = view.toLon; } }
  function camera(dt) {
    const idle = performance.now() - S.touched > 9000 || !S.touched;
    if (S.steer && idle && !calm.matches) {
      if (S.kind !== 'take') view.toLon = turn(view.toLon - dt * 1.1); // a slow turn, so that every side comes by
      else if (S.quake && S.playing) { // follow the slow waves out to where you are, or to the picked pin
        const min = (S.t - S.quake[3]) / 60, goal = S.you ? S.you.p : pins[S.pick] ? pins[S.pick].p : null, a = S.home; if (goal) { const d = apart(a, goal), go = clamp(Travel.surfaceAt(Math.max(0, (min - 4) * 60), 3.6) * .8 / d, 0, 1) * smooth(2, 12, min), o = d * rad, k = Math.sin(o) || 1, f1 = Math.sin((1 - go) * o) / k, f2 = Math.sin(go * o) / k, p = [0, 1, 2].map(j => a[j] * f1 + goal[j] * f2); aim(Math.asin(clamp(p[2] / Math.hypot(...p), -1, 1)) / rad * .8, Math.atan2(p[1], p[0]) / rad); } }
    }
    const e = 1 - Math.exp(-dt * 3.2); view.lat += (view.toLat - view.lat) * e; view.lon = turn(view.lon + turn(view.toLon - view.lon) * e); view.zoom += (view.toZoom - view.zoom) * (1 - Math.exp(-dt * 7));
    globe.lat = view.lat; globe.lon = view.lon; globe.radius = globe.fit * view.zoom;
  }
  const zoom = f => { view.toZoom = clamp(view.toZoom * f, .8, 7); S.touched = performance.now(); };

  // ---- one frame
  function clockOn(dt) {
    if (S.kind === 'live') {
      const goal = Math.min(live.now(), live.edge()); // when nothing new comes, the pins hold still where they are
      if (!entered && live.edge() > 0) { entered = true; S.t = calm.matches ? goal : Math.max(live.source.reel.from * 4 + 90, goal - 720); }
      if (goal - S.t > 1200) S.t = goal - 900; const behind = goal - S.t; S.rush = behind > (S.rush ? 3 : 120); S.speed = behind > 2 ? clamp(behind / (S.rush ? 2.3 : 5), 1, 80) : 1; S.t = Math.min(goal, S.t + dt * S.speed);
    }
    else if (S.playing) { S.t += dt * S.speed; const end = S.source.live ? Math.min(S.until || Infinity, live.now(), live.edge()) : S.source.to; if (S.t >= end) { S.t = end; S.playing = false; panel(); } }
  }
  function movePins(dt) {
    const soon = 1 - Math.exp(-dt * 7);
    const { reel, mute } = S.source, blur = calm.matches ? 1 : smooth(75, 190, S.speed), grow = Math.pow(view.zoom, -.45), wide = Math.pow(view.zoom, .32) * clamp(globe.fit / 330, .72, 1.15);
    for (const s of pins) {
      const um = reel.height(s.i, S.t), swing = reel.swing(s.i, S.t), ok = um === um; s.um = um; s.swing = swing; s.faint += ((ok && !mute.has(s.i) ? 0 : 1) - s.faint) * soon;
      const e = ok ? swing : 0, k = UNIT * grow, b = BASE * grow, x = strength(e); s.shade = x; s.blur = blur; s.h = Math.max(.004, b + (ok ? steps(um) : 0) * k); s.low = Math.max(.004, b - steps(e) * k); s.high = b + steps(e) * k; s.size = (2.500 + 1.900 * x + (s.picked ? 2.2 : 0)) * wide;
    }
  }
  function rings() { if (!S.quake) return null; const t = S.t - S.quake[3]; if (t < 0) return { p: S.home, first: -1, second: -1, front: -1, back: -1 }; const dep = S.quake[6]; return { p: S.home, first: Travel.firstAt(dep, t), second: Travel.secondAt(dep, t), front: Travel.surfaceAt(t), back: Travel.surfaceAt(t, Travel.SLOW) }; }
  const names = Object.fromEntries([...document.querySelectorAll('.ringname')].map(e => [e.dataset.ring, { el: e, a: -1 }]));
  function onRing(e, r, a) { const n = Math.hypot(e[0], e[1]) || 1e-6, ea = [-e[1] / n, e[0] / n, 0], no = [-e[2] * e[0] / n, -e[2] * e[1] / n, n], c = Math.cos(r * rad), s = Math.sin(r * rad); return [0, 1, 2].map(k => e[k] * c + (no[k] * Math.cos(a) + ea[k] * Math.sin(a)) * s); }
  function put(el, q, ok) { const v = ok ? 'visible' : 'hidden'; if (el.style.visibility !== v) el.style.visibility = v; if (ok) el.style.transform = `translate(${q.x.toFixed(1)}px,${q.y.toFixed(1)}px)`; }
  function marks(r) {
    if (S.home && r) { const q = globe.place(S.home); put($('star'), q, q.front); } else put($('star'), null, false);
    if (S.you) { const q = globe.place(S.you.p); put($('youmark'), q, q.front); } else put($('youmark'), null, false);
    for (const k of ['first', 'second', 'front']) { const o = names[k]; let v = r ? r[k] : -1; if (k === 'front' && v > 180) v = 360 - v; let ok = v > 5 && v < 174, q = null; if (ok) { let best = -1e9, at = o.a; for (let j = 0; j < 36; j++) { const a = j * 10 * rad, p = globe.place(onRing(r.p, v, a)); if (!p.front || p.z < .3) continue; const w = (k === 'second' ? 1 : -1) * (p.y - globe.y) * -.8 + (p.x - globe.x) * .5 + (Math.abs(a - o.a) < .01 ? 60 : 0); if (w > best) { best = w; at = a; q = p; } } o.a = at; ok = !!q; } put(o.el, q && { x: globe.flat ? Math.min(q.x + 8, globe.right - 104) : q.x + 8, y: q.y - 13 }, ok); }
  }
  let sayAt = 0, stripAt = 0;
  function frame(now) {
    requestAnimationFrame(frame); const took = now - last, dt = Math.min(.1, took / 1000); last = now; slow = took > 42 && took < 600 ? slow + 1 : Math.max(0, slow - 2); if (slow > 36 && quality > .45) { quality *= .7; slow = 0; size(); } if (document.hidden || !S.source || window.PEEK?.hold) return;
    clockOn(dt); if (inView) { camera(dt); movePins(dt); const r = rings(); globe.draw(pins, r); marks(r); setTitle(dt); } if (now - sayAt > 250) { sayAt = now; talk(); } if (inView && now - stripAt > (S.kind === 'live' ? 1000 : 33)) { stripAt = now; strip(false); } listeners.forEach(f => f('frame'));
  }
  let inView = true; new IntersectionObserver(e => { inView = e.at(-1).isIntersecting; }).observe($('stage'));

  // ---- words
  const LOCAL = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' }), DAY = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }), HM = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' });
  const text = (el, s) => { if (el.textContent !== s) el.textContent = s; }, since = s => { const m = Math.floor(Math.abs(s) / 60), h = Math.floor(m / 60), x = Math.floor(Math.abs(s) % 60); return m ? (h ? `${h} h ` : '') + `${m % 60} min ${String(x).padStart(2, '0')} s` : `${x} second${x === 1 ? '' : 's'}`; }, big = s => s.charAt(0).toUpperCase() + s.slice(1);
  const where = q => { const m = q[2].match(/^(\d+) km ([NESW]+) of (.+)$/); if (!m) return q[2].replace(/^(North|South|East|West|Off|Near)(?=[a-z]* (of|the) )/, w => w.toLowerCase()); const W = { N: 'north', S: 'south', E: 'east', W: 'west', NE: 'north-east', NW: 'north-west', SE: 'south-east', SW: 'south-west' }; return `${m[1]} km ${W[m[2]] || W[m[2].slice(-2)] || m[2]} of ${m[3]}`; };
  function talk() {
    if (S.busy || S.kind === 'rest') return;
    if (S.kind === 'live') {
      const el = $('state'); if (live.state === 'waiting') return; if (live.state === 'off') return text(el, 'The seismometers can’t be reached right now, so the pins stand still. The ten big earthquakes below play all the same.');
      if (live.state === 'late') return text(el, 'Nothing new is coming from the seismometers at the moment. This is the last thing they sent.');
      const all = pins.filter(s => s.swing === s.swing && !S.source.mute.has(s.i)).map(s => s.swing).sort((a, b) => a - b), mid = all[all.length >> 1]; if (!all.length) return text(el, 'No instrument was sending at this moment.'); if (S.rush) return text(el, `${all.length} instruments are sending. First the last twelve minutes, quickly.`); if (live.now() - live.edge() > 30) return text(el, 'Nothing new has come for a moment, so the pins hold still.');
      const q = live.quakes.find(q => q[1] >= 5.5 && live.now() - q[3] > 0 && live.now() - q[3] < 7200); S.near = q || null;
      text(el, `${all.length} instruments are sending. ` + (q ? `The waves of a magnitude ${q[1].toFixed(1)}, ${where(q)}, are still on their way round the planet.` : mid < .5 ? `It is quiet: half of the pins move by less than ${say(mid)}, ${like(mid)}.` : `Half of the pins move by more than ${say(mid)}, ${like(mid)}. Something is shaking the planet.`));
      if (q && S.you) { const a = arrivals(q, S.you.p), t = live.now() + Ground.LAG - q[3], next = [['first waves', a.first], ['second waves', a.second], ['slow waves', a.front]].find(w => w[1] > t); el.append(next ? ` The ${next[0]} pass under ${S.you.name} in ${since(next[1] - t)}.` : ` They have passed under ${S.you.name}.`); }
      if (q && !S.quake) { S.quake = q; S.home = dir(q[4], q[5]); } else if (!q && S.quake) { S.quake = null; S.home = null; }
      return;
    }
    const q = S.quake; if (!q) { text($('clock'), `${DAY.format(S.t * 1000)}, ${HM.format(S.t * 1000)} UTC`); return; }
    const t = S.t - q[3], c = $('clock'), a = t < 0 ? `${since(t)} before` : `${since(t)} after`; if (c.dataset.a !== a) { c.dataset.a = a; c.textContent = a; const s = document.createElement('small'); s.textContent = `${LOCAL.format(S.t * 1000)} on your clock`; c.append(s); }
    const first90 = Travel.first(q[6], 90), front = Travel.surfaceAt(t), top = S.pick >= 0 ? pins[S.pick] : null; let w;
    if (t < 0) w = 'The ground is as quiet as it ever gets.';
    else if (t < 150) w = q[6] > 300 ? `Rock slips ${Math.round(q[6])} kilometres down, far inside the Earth.` : 'Rock slips, and the first waves set off through the Earth and along its surface.';
    else if (t < first90 * .9) w = 'The first waves take the short way, straight through the Earth, at up to 13 kilometres a second. The second ones follow at about half that speed.';
    else if (front < 95) w = q[6] > 300 ? 'So deep an earthquake makes few slow waves. Almost all you see here came through the inside of the Earth.' : 'Now the slow waves roll out along the surface, 3 to 4 kilometres a second. They lift the ground the most.';
    else if (front < 178) w = 'The slow waves are more than half-way round. Behind them the ground keeps swinging.';
    else if (front < 235) w = 'On the far side of the Earth the waves have met, from all directions at once. They go straight through one another and on.';
    else w = 'The slow waves are on their way back to where they came from.';
    caption(w, top && top.um === top.um && top.swing > .4 ? ` The pin you are following moves by ${say(top.swing)}, ${like(top.swing)}.` : '');
  }
  /** the first part is read out when it changes; the second changes all the time and is not */
  const caption = (now, more = '') => { text($('phase'), now); text($('moves'), more); };
  function panel() { const q = S.quake; if (q) { text($('qmag'), `Magnitude ${q[1].toFixed(1)}`); text($('qplace'), `${S.source.title || where(q)}, ${DAY.format(q[3] * 1000)}, ${HM.format(q[3] * 1000)}\u00a0UTC`); } else { text($('qmag'), 'Earlier'); text($('qplace'), 'From the last hour and a half'); $('clock').textContent = ''; delete $('clock').dataset.a; caption(''); } $('play').classList.toggle('stopped', !S.playing); $('play').ariaLabel = S.playing ? 'Pause' : 'Play'; for (const r of document.getElementsByName('speed')) r.checked = +r.value === S.speed; }

  // ---- the strip of paper along the bottom: the planet's restlessness, or the record of one pin
  const pen = paper.getContext('2d'); let back = null, span = [0, 1], backKey = '';
  const ink = '#14203a', sheetSize = () => { const r = Math.min(devicePixelRatio || 1, 2), w = paper.clientWidth, h = paper.clientHeight; if (paper.width !== Math.round(w * r)) paper.width = Math.round(w * r); if (paper.height !== Math.round(h * r)) paper.height = Math.round(h * r); return { r, w, h }; };
  const star = (c, x, y, r) => { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, l = i % 2 ? r * .45 : r; c.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); } c.closePath(); };
  /** draws one station's record between two moments into a box; returns the largest swing */
  function trace(c, source, i, from, to, x, y, w, h, o = {}) {
    const { reel } = source, a = Math.ceil(from / 4), z = Math.floor(to / 4); let top = 0; for (let k = a; k <= z; k++) { const v = Math.abs(reel.at(i, k)); if (v > top) top = v; } const m = o.max || top || 1, n = z - a, per = n / w; c.beginPath(); let open = false;
    if (per > 3) for (let px = 0; px < w; px++) { let lo = Infinity, hi = -Infinity; for (let k = a + Math.floor(px * per); k <= a + Math.floor((px + 1) * per); k++) { const v = reel.at(i, k); if (v < lo) lo = v; if (v > hi) hi = v; } if (hi < lo) { open = false; continue; } const y1 = y + h / 2 - hi / m * h / 2, y2 = y + h / 2 - lo / m * h / 2; if (!open) c.moveTo(x + px, y1); else c.lineTo(x + px, y1); c.lineTo(x + px + .5, y2 + .3); open = true; }
    else for (let k = a; k <= z; k++) { const v = reel.at(i, k); if (v !== v) { open = false; continue; } const px = x + (k * 4 - from) / (to - from) * w, py = y + h / 2 - v / m * h / 2; if (open) c.lineTo(px, py); else c.moveTo(px, py); open = true; }
    c.strokeStyle = o.ink || ink; c.lineWidth = o.width || 1.2; c.lineJoin = 'round'; c.stroke(); return top;
  }
  const far = km => `${(km >= 1000 ? Math.round(km / 10) * 10 : Math.round(km)).toLocaleString('en-GB')} km`;
  /** when each kind of wave comes to a place, in seconds after the earthquake */
  const arrivals = (q, p) => { const d = apart(dir(q[4], q[5]), p); return { deg: d, km: d * Travel.KM, first: Travel.first(q[6], d), second: Travel.second(q[6], d), front: Travel.surface(d), back: Travel.surface(d, Travel.SLOW) }; };
  function strip(fresh) {
    if (!S.source || S.kind === 'rest') return; const { r, w, h } = sheetSize(), gut = Math.max(18, Math.min(56, innerWidth * .04)), x0 = gut, x1 = w - gut, W = x1 - x0; let key; const own = S.kind === 'live' && S.chosen && S.pick >= 0;
    if (own) { const now = live.now(); span = [Math.max(S.source.reel.from * 4 + 4, now - 3600), now]; key = ['own', w, h, S.pick, Math.floor(now / 4)].join(); }
    else if (S.kind === 'live') { const now = live.now(); span = [now - 5400, now]; key = 'live' + w + h + Math.floor(now / 60) + (live.pulse?.minute.mid.length || 0) + live.quakes.length + live.state; }
    else { span = S.source.live ? S.window || [S.t - 1800, S.t + 1800] : [S.source.from, S.source.to]; key = ['take', w, h, S.pick, S.source.slug, span[0], S.source.reel.pieces.size, S.you?.name].join(); }
    const head = $('stripName').parentNode, roof = () => head.offsetTop + head.offsetHeight + 9;
    if (fresh || key !== backKey || !back) {
      backKey = key; back ||= document.createElement('canvas'); back.width = paper.width; back.height = paper.height; const c = back.getContext('2d'); c.setTransform(r, 0, 0, r, 0, 0); c.clearRect(0, 0, w, h); c.font = '500 14px Geologica, sans-serif'; c.fillStyle = ink; c.textBaseline = 'alphabetic';
      const X = t => x0 + (t - span[0]) / (span[1] - span[0]) * W, foot = h - 26;
      if (S.kind === 'live' && !own) text($('stripName'), 'How restless the whole planet has been, over the last hour and a half'); else if (S.pick >= 0) { const s = S.source.stations[S.pick], a = S.quake && !own ? arrivals(S.quake, pins[S.pick].p) : null; let top = 0; for (let k = Math.ceil(span[0] / 4); k <= span[1] / 4; k++) { const v = Math.abs(S.source.reel.at(S.pick, k)); if (v > top) top = v; } text($('stripName'), `${big(s.name)}${a ? `, ${far(a.km)} away` : ''}. Largest swing ${say(top)}${own ? ` in the last ${Math.round((span[1] - span[0]) / 60)} minutes` : ''}.`); }
      const top = roof();
      const hour = (own ? [120, 300, 600] : S.kind === 'live' ? [600, 900, 1800] : [600, 1800, 3600]).find(n => n / (span[1] - span[0]) * W > 74) || 7200; c.globalAlpha = .8; c.font = '400 13px Geologica, sans-serif'; c.textAlign = 'center';
      if (S.quake && S.kind === 'take') { for (let t = 0; t < span[1] - S.quake[3]; t += hour) { const x = X(S.quake[3] + t); c.fillRect(x, foot, 1, 5); if (t) c.fillText(t % 3600 ? (t >= 3600 ? Math.floor(t / 3600) + ' h ' + t % 3600 / 60 : t / 60 + ' min') : t / 3600 + ' h', x, h - 7); else { star(c, x, h - 12, 7); c.fillStyle = '#ffe619'; c.fill(); c.strokeStyle = ink; c.lineWidth = 1.4; c.stroke(); c.fillStyle = ink; } } }
      else { const z = -new Date(span[1] * 1000).getTimezoneOffset() * 60; for (let t = Math.ceil((span[0] + z) / hour) * hour - z; t < span[1]; t += hour) { const x = X(t); if (x < x0 + 20 || x > x1 - (S.kind === 'live' ? 52 : 26)) continue; c.fillRect(x, foot, 1, 5); c.fillText(new Date(t * 1000).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }), x, h - 7); } if (S.kind === 'live') { c.textAlign = 'right'; c.fillText('now', x1, h - 7); } }
      c.globalAlpha = 1; c.textAlign = 'left';
      if (S.kind === 'live' && !own) {
        const p = live.pulse?.minute, H = foot - top - 16; if (p?.mid.length) { const y = v => foot - clamp((Math.log10(Math.max(v, .01)) + 1.7) / 3.7, 0, 1) * H, area = (a, style) => { c.beginPath(); let on = false, px = 0; a.forEach((v, i) => { const x = X(p.t0 + i * 60 + 30); if (v == null || x < x0) { if (on) { c.lineTo(px, foot); on = false; } return; } if (!on) c.moveTo(x, foot); c.lineTo(x, y(v)); px = x; on = true; }); if (on) c.lineTo(px, foot); c.fillStyle = style; c.fill(); }; area(p.top, '#b9c4d2'); area(p.mid, ink); }
        c.fillStyle = ink;
        for (const q of live.quakes) { if (q[1] < 5 || q[3] < span[0] || q[3] > span[1]) continue; const x = X(q[3]), s = 4 + (q[1] - 5) * 3.5; star(c, x, top + 2, s + 1); c.fillStyle = '#ffe619'; c.fill(); c.strokeStyle = ink; c.lineWidth = 1.3; c.stroke(); c.fillStyle = ink; if (q[1] >= 5.5) c.fillText(q[1].toFixed(1), x + s + 4, top + 7); }
      } else if (S.pick >= 0) {
        const a = S.quake && !own ? arrivals(S.quake, pins[S.pick].p) : null; if (a) {
          const X0 = X(S.quake[3] + a.front), X1 = Math.min(x1, X(S.quake[3] + a.back)); c.fillStyle = '#fff3a0'; if (X1 > X0) c.fillRect(X0, top, X1 - X0, foot - top); c.fillStyle = ink; c.font = '500 13px Geologica, sans-serif';
          const at = [['first', 'first'], ['second', 'second'], ['front', 'slow']].map(([k, label]) => [X(S.quake[3] + a[k]), label]); at.forEach(([x, label], i) => { if (x > x1 - 20) return; c.fillRect(x, top, 1.5, foot - top); if (x + 9 + c.measureText(label).width < (at[i + 1]?.[0] ?? x1)) c.fillText(label, x + 5, foot - 4); });
        }
        trace(c, S.source, S.pick, span[0], span[1], x0, top + 2, W, foot - top - 6, { width: 1.1 });
      }
    }
    pen.setTransform(1, 0, 0, 1, 0, 0); pen.clearRect(0, 0, paper.width, paper.height); pen.drawImage(back, 0, 0); pen.setTransform(r, 0, 0, r, 0, 0); const x = x0 + clamp((S.t - span[0]) / (span[1] - span[0]), 0, 1) * W; pen.fillStyle = ink; const y = roof() - 2; pen.fillRect(x - 1, y, 2, h - 26 - y); pen.beginPath(); pen.arc(x, y, 5, 0, 7); pen.fillStyle = '#ffe619'; pen.fill(); pen.strokeStyle = ink; pen.lineWidth = 2; pen.stroke();
    const v = Math.round(clamp((S.t - span[0]) / (span[1] - span[0]), 0, 1) * 100); if (paper.ariaValueNow !== String(v)) { paper.ariaValueNow = v; paper.ariaValueText = S.kind === 'live' ? 'now' : S.quake ? since(S.t - S.quake[3]) + (S.t < S.quake[3] ? ' before' : ' after') + ' the earthquake' : new Date(S.t * 1000).toLocaleTimeString('en-GB'); }
  }
  const momentAt = x => { const gut = Math.max(18, Math.min(56, innerWidth * .04)), w = paper.clientWidth - 2 * gut; return span[0] + clamp((x - gut) / w, 0, 1) * (span[1] - span[0]); };
  let dragPaper = false; const go = t => { if (S.kind !== 'take') return; S.t = clamp(t, span[0], span[1]); talk(); strip(false); };
  paper.addEventListener('pointerdown', e => { if (S.kind === 'live') return; dragPaper = true; paper.setPointerCapture(e.pointerId); go(momentAt(e.offsetX)); });
  paper.addEventListener('pointermove', e => { if (dragPaper) go(momentAt(e.offsetX)); }); paper.addEventListener('pointerup', () => { dragPaper = false; }); paper.addEventListener('pointercancel', () => { dragPaper = false; });
  paper.addEventListener('click', e => { if (S.kind !== 'live' || S.rush || S.chosen) return; const t = momentAt(e.offsetX), hit = live.quakes.find(q => q[1] >= 5 && Math.abs(q[3] - t) < (span[1] - span[0]) * .008); if (hit) shake(hit); else if (live.now() - t > 120 && t > live.first) replay(t); });
  paper.addEventListener('keydown', e => { const d = { ArrowLeft: -30, ArrowRight: 30, PageUp: 600, PageDown: -600 }[e.key]; if (!d) return; e.preventDefault(); if (S.kind === 'live') { const t = Math.max(live.first + 60, live.now() + d * 10); if (d < 0 && live.now() - t > 120) replay(t); } else go(S.t + d); }); // from the present there is only a way back

  // ---- going somewhere in time
  let calls = 0;
  function replay(t, quake = null, minutes = 40) {
    calls++; S.busy = false; S.window = quake ? [quake[3] - 180, quake[3] + minutes * 60] : [t - 600, t + minutes * 60 - 600]; S.until = S.window[1]; live.hold = S.window; use(live.source, { t, speed: 60, quake }); S.kind = 'take'; S.chosen = false; choose(); strip(true); if (quake) listeners.forEach(f => f('take'));
  }
  /** any earthquake: from the last hour and a half as the stations sent it, otherwise out of the archive */
  const shake = q => { history.replaceState(null, '', '#' + q[0]); return live.source && live.first && q[3] > live.first + 60 ? replay(q[3] - 60, q, 130) : earlier(q); };
  /** out of the archive the stations come in one after the other; when most are there, it plays */
  async function earlier(q) {
    const mine = ++calls, here = () => mine === calls, words = S.kind === 'take' && S.source ? $('phase') : $('state'); let s = null, on = false; S.busy = true; if (words.id === 'phase') caption(''); text(words, 'Asking the archive who was recording at that time.');
    const came = () => { if (!s || !here()) return; backKey = ''; if (on) { if (s.done) listeners.forEach(f => f('take')); return; } if (!s.done && s.there < s.asked * .55) return caption(`${s.there} of ${s.asked} stations have sent their recordings.`); if (!s.there) return caption('The archive has sent nothing. Try again in a few minutes.'); on = true; S.busy = false; S.playing = true; panel(); S.chosen = false; choose(); strip(true); listeners.forEach(f => f('take')); };
    try { s = await Ground.recall(q, came); } catch { if (here()) { text(words, 'The archive doesn’t answer at the moment. Try again in a few minutes.'); setTimeout(() => { if (here()) S.busy = false; }, 6000); } return null; }
    if (!here()) return s; use(s, { t: q[3] - 45, speed: 60, quake: q, playing: false }); text($('stripName'), 'The recordings are on their way.'); panel(); came(); return s;
  }
  async function play(slug, title) {
    const mine = ++calls, words = S.kind === 'take' && S.source ? $('phase') : $('state'); if (words.id === 'phase') caption(''); if (!window.REC?.[slug]) { S.busy = true; text(words, 'Fetching the recording.'); } let s;
    try { s = await Ground.take(slug); } catch { S.busy = false; text(words, 'The recording didn’t arrive. Check the connection and try again.'); S.busy = true; setTimeout(() => { S.busy = false; }, 6000); return null; } S.busy = false; if (mine !== calls) return s; s.title = title; S.chosen = false; history.replaceState(null, '', '#' + slug); use(s, { t: s.quake[3] - 45, speed: 60 }); listeners.forEach(f => f('take')); return s; }
  function home() { calls++; S.busy = false; if (!live.source) { S.source = null; off(); return; } history.replaceState(null, '', location.pathname + location.search); entered = true; live.hold = null; S.quake = null; S.home = null; use(live.source); S.kind = 'live'; S.t = Math.min(live.now(), live.edge()); $('stage').classList.remove('taking'); $('nowSay').hidden = false; $('takeSay').hidden = true; strip(true); talk(); }

  /** when the seismometers can't be reached: the globe with the pins of the latest recording, at rest */
  async function off() {
    text($('state'), 'The seismometers can’t be reached right now, so the pins stand still. The ten big earthquakes below play all the same.'); text($('stripName'), 'The strip of paper stays empty until they answer.'); if (S.source) return;
    const s = await Ground.take(LIBRARY[0].slug).catch(() => null); if (!s || S.source) return; use(s, { t: s.quake[3] - 100, playing: false }); S.kind = 'rest'; S.quake = S.home = null; $('stage').classList.remove('taking'); $('nowSay').hidden = false; $('takeSay').hidden = true; if (S.pick >= 0) pins[S.pick].picked = false; S.pick = -1;
  }
  /** one fixed moment, for the gallery's picture */
  async function peek() { const s = await play('tohoku-2011', 'Tōhoku, Japan'); S.t = s.quake[3] + 1250; S.playing = false; S.steer = false; panel(); Object.assign(view, { lat: 40, lon: 128, toLat: 40, toLon: 128 }); await new Promise(done => { const wait = () => (document.documentElement.dataset.skin || globe.flat ? setTimeout(done, 400) : setTimeout(wait, 60)); wait(); }); }

  // ---- hands on the globe
  const tip = $('tip'); let grab = null, moved = 0, touches = new Map(), pinch = 0;
  function nearest(x, y, reach = 15) { let best = -1, least = reach; for (const s of pins) { if (s.faint > .6) continue; const q = globe.place(s.p, s.h * (1 - s.blur) + s.high * s.blur); if (!q.front) continue; const d = Math.hypot(q.x - x, q.y - y) - s.size; if (d < least) { least = d; best = s.i; } } return best; }
  function show(i, x, y) { if (i < 0) { tip.hidden = true; canvas.style.cursor = ''; return; } const s = S.source.stations[i], p = pins[i]; canvas.style.cursor = 'pointer'; tip.replaceChildren(Object.assign(document.createElement('b'), { textContent: big(s.name) }), p.swing === p.swing ? `moves by ${say(p.swing)}, ${like(p.swing)}` : 'no signal at the moment'); tip.hidden = false; const w = tip.offsetWidth, h = tip.offsetHeight; tip.style.transform = `translate(${clamp(x + 16, 8, sky.clientWidth - w - 8)}px,${clamp(y - h - 14, 8, sky.clientHeight - h - 8)}px)`; }
  canvas.addEventListener('pointerdown', e => { touches.set(e.pointerId, [e.offsetX, e.offsetY]); if (touches.size === 1) { grab = [e.offsetX, e.offsetY, view.lat, view.lon]; moved = 0; } else { grab = null; const [a, b] = [...touches.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); } try { canvas.setPointerCapture(e.pointerId); } catch { /* a finger that is gone already */ } });
  canvas.addEventListener('pointermove', e => {
    if (touches.has(e.pointerId)) touches.set(e.pointerId, [e.offsetX, e.offsetY]);
    if (touches.size === 2) { const [a, b] = [...touches.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) zoom(d / pinch); pinch = d; moved = 99; return; }
    if (grab) { const dx = e.offsetX - grab[0], dy = e.offsetY - grab[1]; moved = Math.max(moved, Math.hypot(dx, dy)); if (moved > 4 && !globe.flat) { const k = 57.3 / globe.radius; view.toLon = turn(grab[3] - dx * k / Math.max(.35, Math.cos(view.lat * rad))); view.toLat = clamp(grab[2] + (e.pointerType === 'touch' ? 0 : dy * k), -85, 85); view.lat = view.toLat; view.lon = view.toLon; S.touched = performance.now(); S.steer = false; tip.hidden = true; } return; }
    if (e.pointerType === 'mouse') show(nearest(e.offsetX, e.offsetY), e.offsetX, e.offsetY);
  });
  const let_go = e => { touches.delete(e.pointerId); pinch = 0; if (grab && moved <= 6 && e.type === 'pointerup') { const i = nearest(e.offsetX, e.offsetY, e.pointerType === 'mouse' ? 15 : 26); show(i, e.offsetX, e.offsetY); if (i >= 0) { S.touched = performance.now(); pickPin(i); } else if (S.kind === 'live') pickPin(-1); } if (grab) S.touched = performance.now(); grab = null; };
  canvas.addEventListener('pointerup', let_go); canvas.addEventListener('pointercancel', let_go); canvas.addEventListener('pointerleave', () => { if (!grab) tip.hidden = true; });
  canvas.addEventListener('wheel', e => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); zoom(Math.exp(-e.deltaY * .01)); }, { passive: false });
  canvas.addEventListener('dblclick', () => zoom(1.7));
  canvas.addEventListener('keydown', e => { const k = 12 / view.zoom, d = { ArrowLeft: [0, -k], ArrowRight: [0, k], ArrowUp: [k, 0], ArrowDown: [-k, 0] }[e.key]; if (d) { e.preventDefault(); S.touched = performance.now(); S.steer = false; view.toLat = clamp(view.toLat + d[0], -85, 85); view.toLon = turn(view.toLon + d[1]); } else if (e.key === '+' || e.key === '=') zoom(1.35); else if (e.key === '-') zoom(1 / 1.35); else if (e.key === 'Escape' && S.kind === 'live') { tip.hidden = true; pickPin(-1); } else if (e.key === 'Enter') { const i = nearest(globe.x, globe.y, 120); if (i >= 0) { show(i, globe.x, globe.y); pickPin(i); } } });
  $('zin').onclick = () => zoom(1.5); $('zout').onclick = () => zoom(1 / 1.5); $('back').onclick = home;
  $('play').onclick = () => { if (!S.playing && S.t >= span[1] - 5) S.t = S.quake ? S.quake[3] - 45 : span[0]; S.playing = !S.playing; panel(); };
  for (const r of document.getElementsByName('speed')) r.onchange = () => { S.speed = +r.value; };

  // ---- the key: pins as high as they would stand on the globe right now
  function drawKey() { const el = $('key'), k = globe.fit * UNIT, b = globe.fit * BASE, V = [.1, 1, 10, 100, 1000], T = ['0.1 µm', '1 µm', '10 µm', '0.1 mm', '1 mm']; el.setAttribute('viewBox', '0 0 330 78'); el.innerHTML = `<path d="M0 56H330" stroke="#14203a" stroke-width="1.5"/>` + V.map((v, i) => { const x = 26 + i * 69, y = 56 - b - steps(v) * k, s = Math.round(255 - strength(v) * 235); return `<path d="M${x} 56V${y}" stroke="#14203a" stroke-width="1.2"/><circle cx="${x}" cy="${y}" r="${2.800 + 2 * strength(v)}" fill="rgb(${s},${s},${Math.min(255, s + 18)})" stroke="#14203a" stroke-width="1.3"/><text x="${x}" y="73" text-anchor="middle" font-size="14" fill="#14203a">${T[i]}</text>`; }).join(''); }

  const listeners = [];
  size(); addEventListener('resize', size); new ResizeObserver(size).observe(sky); document.fonts?.ready.then(() => strip(true));
  const map = document.createElement('script'); map.src = 'skin.js'; map.onload = () => { const img = new Image(); img.onload = () => { globe.wear(img); document.documentElement.dataset.skin = '1'; }; img.src = window.SKIN; }; document.head.append(map); // a script, because a picture from a disk may not go into WebGL
  requestAnimationFrame(frame);
  return { S, view, globe, use, play, shake, replay, home, trace, arrivals, apart, dir, say, spell, like, where, steps, strength, since, pickPin, size, strip, far, big, off, peek, on: f => listeners.push(f), get pins() { return pins; }, UNIT, BASE, smooth, clamp, star, setYou(y) { S.you = y; if (S.kind === 'take' && !S.chosen) { S.pick = -1; choose(); } strip(true); } };
})();
