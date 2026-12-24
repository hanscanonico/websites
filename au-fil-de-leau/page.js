// The theatre: which boat is on stage, where the reader looks, the curtain between two scenes, and the words around it all.
'use strict';
const calm = matchMedia('(prefers-reduced-motion: reduce)'), scene = new Stage($('#scene')), wait = ms => new Promise(r => setTimeout(r, ms));
const App = { pace: 3200, voyage: null, model: null, mode: 'live', at: 0, t: 0, px: 0, py: 0, drop: 0, turn: 0, loading: 0, fine: 2, told: 0, day: 0, tinted: 0 };
const profile = new Profile($('#river'), { seek: m => look(m), live: () => backToLive() });

// ---- the front card with its opening, cut by hand
function card() {
  const box = $('#theatre'), w = box.clientWidth, h = box.clientHeight, small = w < 860, e = small ? 9 : Math.max(20, (w - 1560) / 2), t = small ? 7 : 10, r = rng(7), l = [], put = (x, y) => l.push([+(x + (r() - .5) * 4).toFixed(1), +(y + (r() - .5) * 4).toFixed(1)]), c = small ? 20 : 34, side = (x0, y0, x1, y1) => { const n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / 190)); for (let k = 0; k <= n; k++) put(mix(x0, x1, k / n), mix(y0, y1, k / n)); };
  side(e + c, t, w - e - c, t); put(w - e - c * .3, t + c * .3); side(w - e, t + c, w - e, h - t - c); put(w - e - c * .3, h - t - c * .3); side(w - e - c, h - t, e + c, h - t); put(e + c * .3, h - t - c * .3); side(e, h - t - c, e, t + c); put(e + c * .3, t + c * .3); const hole = 'M' + l.map(p => p.join()).join('L') + 'Z', all = `M-20-20H${w + 20}V${h + 20}H-20Z`;
  const leaf = (x, y, len, a, fat, fill) => { const X = x + Math.sin(a) * len, Y = y - Math.cos(a) * len, nx = Math.cos(a) * fat, ny = Math.sin(a) * fat, mx = x + Math.sin(a * .62) * len * .5, my = y - Math.cos(a * .62) * len * .5; return `<path fill="${fill}" d="M${x.toFixed(1)},${y.toFixed(1)}Q${(mx - nx).toFixed(1)},${(my - ny).toFixed(1)} ${X.toFixed(1)},${Y.toFixed(1)}Q${(mx + nx).toFixed(1)},${(my + ny).toFixed(1)} ${x.toFixed(1)},${y.toFixed(1)}"/>`; }, green = ['#1F5A48', '#2E7D5B', '#17463A', '#5E9C4A'], bush = (x, s, n, k) => { let out = ''; for (let i = 0; i < n; i++) { const u = i / (n - 1), a = s * (-.35 + u * 1.25) + (r() - .5) * .16; out += leaf(x + s * (4 + 13 * i) * k, h - t + 14, (150 - 90 * u + 34 * r()) * k, a, (8 + 5 * r()) * k, green[i % 4]); } return out; }, k = small ? .62 : clamp(h / 560, .7, 1.15);
  $('#plate').innerHTML = `<path fill="rgba(23,48,74,.3)" fill-rule="evenodd" transform="translate(6 9)" d="${all}${hole}"/><g>${bush(e - 6, 1, small ? 5 : 8, k)}${bush(w - e + 6, -1, small ? 4 : 6, k * .9)}</g><path fill="#f5c83b" fill-rule="evenodd" d="${all}${hole}"/><path fill="none" stroke="#fff3c4" stroke-width="1.6" d="${hole}"/>`; $('#plate').setAttribute('viewBox', `0 0 ${w} ${h}`);
}
const curtain = { async down(text) { $('#curtainSay').textContent = text; const c = $('#curtain'); if (c.classList.contains('down')) return; c.classList.add('down'); await wait(calm.matches ? 0 : 560); }, async up() { await wait(calm.matches ? 0 : 160); $('#curtain').classList.remove('down'); } };

// ---- one picture after the other
let last = 0, seen = true, dirty = true, busy = 0;
function picture() {
  const { voyage: v, model } = App; if (!v) return; const box = $('#theatre'); scene.size(box.clientWidth, box.clientHeight, Math.min(App.fine, devicePixelRatio || 1)); const now = Service.now(), film = App.mode !== 'live', m = film ? App.at : v.now(now), at = film ? v.time(m, now) : now, t = App.t, tall = scene.w < scene.h * 1.15;
  scene.draw({ route: v.route, m: v.boat.done && !film ? v.route.length + 90 : m, t, at, film, weather: film ? null : v.boat.weather, px: App.px, py: App.py, boat: (x, X, Y, S, _, day) => { const size = Math.min(S * (tall ? .92 : .56), scene.w * (tall ? .46 : .24)), fall = App.drop * App.drop * scene.h * .5; if (App.drop > 0 && App.drop < .35) { x.strokeStyle = 'rgba(255,255,255,.7)'; x.lineWidth = 2; for (const q of [.5, .8]) { x.beginPath(); x.ellipse(X, Y, size * q * (1.4 - App.drop * 2), size * q * .16, 0, 0, 7); x.stroke(); } } model.float(x, X, Y - fall + Math.sin(t * 1.3) * size * .012, size, { yaw: .24 + .34 * Math.sin(t * .19) + .1 * Math.sin(t * .47 + 1), pitch: .27, roll: .045 * Math.sin(t * .9) + .02 * Math.sin(t * 2.1), t }, day, scene.dpr); } });
}
function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; if (App.still) return; requestAnimationFrame(frame); if (!seen || document.hidden || !App.voyage || $('#shop').open) return; const v = App.voyage;
  if (App.mode === 'film') { if (calm.matches) { App.rest = (App.rest || 0) + dt; if (App.rest > 1.4) { App.rest = 0; App.at += FILM; dirty = true; } } else App.at += App.pace * dt; if (App.at >= v.route.length) { App.at = v.route.length; App.mode = 'look'; words(); } }
  if (App.drop > 0) App.drop = Math.max(0, App.drop - dt / 1.1); if (!calm.matches) { App.t += dt; dirty = true; } if (!dirty) return; dirty = false; const a = performance.now(); picture(); busy = busy * .95 + (performance.now() - a) * .05; if (busy > 21 && App.fine > 1) { App.fine = App.fine > 1.5 ? 1.5 : 1; busy = 0; }
  if (App.mode !== 'live' && now - App.told > 180) { App.told = now; profile.move(v.now(), App.at); tell(); }
}

// ---- the words under the stage
const RHUMB = ['du nord', 'du nord-est', 'de l’est', 'du sud-est', 'du sud', 'du sud-ouest', 'de l’ouest', 'du nord-ouest'];
function weatherSay(w, dark) { if (!w) return ''; const sky = w.storm ? 'orage' : w.fall === 'neige' ? 'neige' : w.fall ? (w.heavy > .7 ? 'forte pluie' : w.heavy < .4 ? 'petite pluie' : 'pluie') : w.see !== null && w.see < 1 ? 'brouillard' : w.see !== null && w.see < 5 ? 'brume' : w.clouds > .85 ? 'ciel couvert' : w.clouds > .45 ? 'des nuages' : w.clouds > .15 ? 'quelques nuages' : dark ? 'ciel étoilé' : 'ciel bleu'; return Up(`${w.temp == null ? '' : `${num(w.temp)} °C, `}${sky}${w.wind > 4 && w.from != null ? `, vent ${RHUMB[Math.round(w.from / 45) % 8]}` : ''}`); }
function tell() {
  const { voyage: v } = App; if (!v) return; const now = Service.now(), film = App.mode !== 'live', here = v.now(now), m = film ? App.at : here, at = film ? v.time(m, now) : now, R = v.route, left = R.length - m, on = v.lake(m), river = on || water(R.river(Math.min(m, R.length - 1))), place = v.place(m);
  $('#tag').hidden = false; $('#tagTime').textContent = fr(film ? `${Up(dayPlain(at))}, ${hour(at, true)}` : `${hour(at)}`); $('#tagSky').textContent = film ? ((v.ahead || m > here + 100) && !v.boat.done ? 'si l’eau garde son allure' : 'c’est déjà passé') : fr(weatherSay(v.boat.weather, v.sun(m, now) < -2.5)); $('#tagSky').hidden = !$('#tagSky').textContent;
  $('#state').textContent = fr(film ? (left < 60 ? `${Up(dayName(at))}, voici ${shore(R.sea)}, après ${num(R.length / 1000)} km et ${lasting((v.arrival - v.boat.t0) / 1000)}.` : `${Up(river)}, ${place}. ${num(m / 1000)} km depuis le départ, encore ${num(Math.ceil(left / 1000))} km jusqu'à ${shore(R.sea)}.`) : v.boat.done ? `Arrivé dans ${shore(R.sea)} le ${dayPlain(v.boat.done)} à ${hour(v.boat.done)}, après ${num(R.length / 1000)} km et ${lasting((v.boat.done - v.boat.t0) / 1000)}.` : `${m < 300 ? `Il vient de toucher l'eau. ` : ''}Il ${on ? 'traverse' : 'descend'} ${river} à ${num(v.boat.speed * 3.6, 1)} km/h, ${place}.${m < 300 ? '' : ` ${num(m / 1000, m < 1e4 ? 1 : 0)} km depuis son départ le ${dayPlain(v.boat.t0)}.`} La mer est ${m < 300 ? '' : 'encore '}à ${num(Math.ceil(left / 1000))} km : il y sera vers le ${dayPlain(v.arrival)}.`);
  $('#river').setAttribute('aria-valuetext', fr(`${Up(river)}, ${place}, ${dayPlain(at)} vers ${hour(at, true)}`));
}
function words() { const { voyage: v, mode } = App; $('#live').hidden = mode === 'live' || !!v?.ghost; $('#play').textContent = mode === 'film' ? 'Pause' : mode === 'look' && App.at < v.route.length ? 'Reprendre le voyage' : 'Voir tout le voyage'; $('#share').hidden = !v?.boat.id; tell(); profile.move(v.now(), mode === 'live' ? null : App.at); }
function say(text) { const t = $('#toast'); t.textContent = fr(text); clearTimeout(say.t); say.t = setTimeout(() => t.textContent = '', 3000 + 65 * text.length); } // the place for it is always there, so that screen readers notice the words

// ---- looking elsewhere along the river
function look(m) { if (!App.voyage || App.loading) return; if (App.mode === 'live') App.turn++; App.at = m; App.mode = 'look'; dirty = true; words(); }
async function backToLive() { const v = App.voyage; if (!v || App.loading || App.mode === 'live' || v.ghost) return; const turn = ++App.turn; await curtain.down('Retour à maintenant'); if (turn !== App.turn) return; App.mode = 'live'; scene.head = undefined; dirty = true; words(); picture(); curtain.up(); }
async function play(from) { const v = App.voyage; if (!v || App.loading) return; const r = $('#theatre').getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight) scrollTo({ top: scrollY + r.top - 8, behavior: calm.matches ? 'auto' : 'smooth' }); if (App.mode === 'film') { App.mode = 'look'; words(); return; } if (App.mode === 'look' && from === undefined && App.at < v.route.length) { App.mode = 'film'; words(); return; } const turn = ++App.turn; App.pace = clamp(v.route.length / 160, 3200, 6000); await curtain.down(fr(calm.matches ? `Une image tous les ${num(FILM / 1000, 1)} km` : `Une seconde vaut ${num(App.pace / 1000, 1)} km`)); await wait(calm.matches ? 0 : 700); if (turn !== App.turn) return; App.at = from ?? 0; App.mode = 'film'; scene.head = undefined; words(); picture(); curtain.up(); }

// ---- a boat comes on stage
const picture_ = src => new Promise(done => { if (!src) return done(null); const i = new Image(); i.onload = () => done(i); i.onerror = () => done(null); i.src = src; });
/** the stage is taken: until the next boat is on it, the buttons below wait */
const begin = () => App.loading = ++App.turn;
async function enter(boat, journey, { ghost, launched, name, ahead } = {}) {
  const turn = App.turn, mine = boat.id && Mine.get(boat.id), v = new Voyage(boat, journey), art = await picture_(mine?.art); if (turn !== App.turn) return; App.voyage = v; v.ghost = ghost; v.ahead = ahead; App.model = new PaperBoat(boat.paper, art); App.mode = ghost ? 'look' : 'live'; App.at = 0; scene.head = undefined; scene.kept.clear(); App.fine = 2; App.drop = launched ? 1 : 0;
  $('#name').textContent = name || BOATS[boat.name]; $('#play').disabled = false; profile.set(v, boat.paper); dirty = true; picture(); words(); since(v, mine); Logbook.set(v, App.model); App.day = dayOf(Service.now()); App.loading = 0; await curtain.up(); return true;
}
/** what happened to one's own boat since the last visit */
function since(v, mine) {
  const el = $('#since'); el.hidden = true; if (!mine) return; const now = Service.now(), here = v.now(now), [t, m] = mine.seen || [v.boat.t0, 0], gone = here - m; if (now - t > 45 * 60e3 && gone > 200) { const l = v.route.sort().filter(e => e.m > m && e.m <= here), best = l.filter(e => !e.town && e.w > 1).sort((a, b) => b.w - a.w)[0], towns = l.filter(e => e.town && e.d < 1500).sort((a, b) => b.people - a.people).slice(0, 2).sort((a, b) => a.m - b.m).map(e => e.name), b = make('button', { type: 'button', className: 'plain small', textContent: 'Revoir ce chemin' }); b.onclick = () => play(m); el.replaceChildren(make('span', { textContent: fr(`Depuis votre dernière visite, ${dayOf(t) === dayOf(now) ? 'à' : `le ${dayPlain(t)} à`} ${hour(t)}, il a fait ${num(gone / 1000, gone < 1e4 ? 1 : 0)} km${towns.length ? `, par ${towns.join(' et ')}` : ''}${best ? `, ${best.span ? 'sous' : 'devant'} ${the(best.name)}` : ''}.`) }), ' ', b); el.hidden = false; } Mine.put({ ...mine, seen: [now, here] });
}
async function board(id, more = {}) {
  const turn = begin(); await curtain.down(more.launched ? 'À l’eau\u202f!' : App.voyage ? 'Un autre bateau' : 'Un bateau arrive…');
  try { const b = await Service.boat(id, more.log), j = await Service.journey(b.i0, b.s0); if (turn !== App.turn) return; App.id = b.id; const hash = '#b=' + b.link; if (location.hash !== hash) history[more.quiet ? 'replaceState' : 'pushState'](null, '', more.house ? location.pathname + location.search : hash); App.where = location.href; App.absent = false; return await enter(b, j, more); } catch (e) {
    if (e.status === undefined) console.error(e); if (turn !== App.turn) return; if (e.status === 404) { const lost = id.length === 12 && Mine.get(id); say(lost ? `Votre bateau, ${BOATS[lost.name]}, est perdu de vue : le service qui le suivait s'est arrêté le 24 décembre 2026. Pliez-en un autre, votre navigateur le gardera.` : 'Aucun bateau à cette adresse.'); Mine.drop(id); return first(true); }
    if (!App.voyage || App.absent) return absent(e); App.loading = 0; if (App.where) history.replaceState(null, '', App.where); say(`${MISSING} Réessayez dans un instant.`); curtain.up(); // the boat on stage stays there
  }
}
/** a voyage worked out earlier, for when the rivers cannot be loaded. It is moved by whole days to end up in the present */
const example = () => window.EXAMPLE || new Promise((ok, no) => document.head.append(make('script', { src: 'example.js', onload: ok, onerror: no })));
async function absent(e) {
  begin(); if (e && !Atlas.boats.length) $('#count').textContent = fr('La liste des bateaux manque pour l\'instant.'); await example(); const { boat, journey, peek } = window.EXAMPLE, on = Math.floor((Service.now() - boat.now) / 864e5) * 864e5; App.id = null; App.absent = true; await enter({ ...boat, id: null, weather: null, t0: boat.t0 + on, now: boat.now + on, track: boat.track.map(([t, m]) => [t + on, m]) }, journey, { ghost: true }); App.at = peek; dirty = true; words(); say(`${MISSING} Voici un voyage calculé avec l'eau du ${dayFull(boat.now)}.`); return true;
}
/** the boats on the map: the site's, and one's own */
async function crew() { const [d, own] = await Promise.all([Service.fleet(), Mine.all().length ? Service.mine().catch(() => null) : null]); Atlas.fleet(d, own?.boats); return d; }
async function tint() { try { Atlas.colours(await Service.rivers()); App.tinted = Service.now(); } catch { Atlas.colours(null); } }
/** the boat in the address bar, if there is one */
const address = () => /^#b=(m\d{1,6}|[\w-]{12}|[\w-]{20}|[\w-]{28})$/.exec(location.hash)?.[1];
/** the first boat on stage: the one in the address, one's own, or one of the site's */
async function first(plain) {
  const id = !plain && address(); if (id) return board(id, { quiet: true }); const own = Mine.all()[0]; if (own && !plain) return board(own.id, { quiet: true });
  let d; try { d = await crew(); } catch (e) { return absent(e); } const house = d.boats.filter(b => !b.done); if (!house.length) return absent(); const pick = house.filter(b => b.m > 1e4), l = pick.length ? pick : house; return board(l[Math.floor(d.now / 36e5) % l.length].id, { quiet: true, house: true });
}
/** every minute, and when the reader comes back to the page: where the boat is by now, what the gauges say, and the logbook when the day or the water has changed */
async function news() {
  if (document.hidden || App.loading || App.asking) return; App.asking = true; try {
    if (App.absent) { await Service.fleet(); App.absent = false; tint(); return first(); } // the rivers have arrived after all
    const v = App.voyage; let n = v, renew = App.day !== dayOf(Service.now()); if (v?.boat.id) { const b = await Service.boat(v.boat.id, v.boat.log); if (v !== App.voyage) return; renew ||= !!b.done !== !!v.boat.done; if (b.readings !== v.route.read) { const j = await Service.journey(b.i0, b.s0); if (v !== App.voyage) return; n = new Voyage(b, j); renew = true; } else v.sync(b); }
    if (v && renew) { App.voyage = n; App.day = dayOf(Service.now()); profile.voyage = n; profile.route = n.route; profile.draw(); Logbook.set(n, App.model, true); } if (v) words(); await crew(); if (Service.now() - App.tinted > 30 * 60e3) await tint();
  } catch { /* next minute, then */ } finally { App.asking = false; }
}

// ---- the notes at the end
$('#notes').innerHTML = NOTES;

// ---- beginning
for (const s of ['pointermove', 'pointerleave']) $('#theatre').addEventListener(s, e => { if (e.pointerType !== 'mouse' || calm.matches) return; const r = $('#theatre').getBoundingClientRect(); App.tx = s === 'pointerleave' ? 0 : ((e.clientX - r.left) / r.width - .5) * -2; App.ty = s === 'pointerleave' ? 0 : ((e.clientY - r.top) / r.height - .5) * -1; });
setInterval(() => { if (App.tx === undefined) return; App.px += (App.tx - App.px) * .12; App.py += (App.ty - App.py) * .12; }, 33);
new ResizeObserver(() => { card(); dirty = true; if (calm.matches) picture(); }).observe($('#theatre')); new IntersectionObserver(l => { seen = l.at(-1).isIntersecting; }, { rootMargin: '80px' }).observe($('#theatre'));
$('#play').onclick = () => play(); $('#live').onclick = () => backToLive(); $('#fold').onclick = () => Workshop.open(); $('#share').onclick = async () => { const link = `https://sites.vantage-ledger.com/au-fil-de-leau/#b=${App.voyage.boat.link}`; try { await navigator.clipboard.writeText(link); say('Lien copié. Il montre où est ce bateau, et d\'où il est parti.'); } catch { prompt('Le lien du bateau', link); } };
for (const a of $$('a[href="#carte"], a[href="#journal"]')) a.addEventListener('click', e => { e.preventDefault(); const to = $(a.getAttribute('href')); to.tabIndex = -1; to.focus({ preventScroll: true }); to.scrollIntoView(); }); // the address keeps the boat
addEventListener('hashchange', () => { if (location.hash && !location.hash.startsWith('#b=')) return; const id = address(); if (id ? id.slice(0, 20) !== App.voyage?.boat.id : App.id) first(!id); }); addEventListener('pagehide', () => { const v = App.voyage, m = v?.boat.id && Mine.get(v.boat.id); if (m) Mine.put({ ...m, seen: [Service.now(), v.now()] }); });
Workshop.start({ launched: async d => { scrollTo({ top: 0, behavior: 'instant' }); crew().catch(() => {}); if (await board(d.id, { launched: true, log: d.log })) $('#name').focus({ preventScroll: true }); } }); Logbook.start(); document.addEventListener('visibilitychange', () => news());
Atlas.start({ watch: id => { $('#theatre').scrollIntoView({ block: 'center' }); board(id); }, chosen: ({ stream, near, town, film }) => { if (!film) return Workshop.open({ stream, near, town }); const now = Service.now(); $('#theatre').scrollIntoView({ block: 'center' }); const name = fr(`${Up(of(water(stream.name)))} à la mer`); (async () => { const turn = begin(); await curtain.down(town ? fr(`${Up(of(town))} à la mer`) : name); if (turn !== App.turn || !await enter({ id: null, i0: stream.i, s0: stream.s, t0: now, now, m: 0, speed: film.speed[0], track: [[now, 0]], done: 0, paper: Workshop.paper || 0, name: 0, weather: null }, film, { ghost: true, ahead: true, name })) return; App.pace = clamp(film.length / 160, 3200, 6000); App.mode = 'film'; words(); })(); } });

async function peek() { await example(); Service.late = window.EXAMPLE.boat.now - Date.now(); await absent(); $('#toast').textContent = ''; App.still = true; App.t = 11; App.at = window.EXAMPLE.peek; App.mode = 'look'; await document.fonts.ready; $('#curtain').style.transition = 'none'; words(); profile.draw(); scene.size(scene.w, scene.h, 1); picture(); }
(async () => {
  Service.fresh = () => { if (document.documentElement.dataset.peek) return; tint(); news(); }; Service.loading = p => { if (!App.voyage) $('#curtainSay').textContent = p < 1 ? `Les rivières de France arrivent… ${num(Math.round(p * 100))}\u00a0%` : 'On lit le niveau des rivières…'; }; await Promise.race([document.fonts.load('900 20px "Londrina Solid"').then(() => document.fonts.load('700 20px Overlock')), wait(2500)]); card(); requestAnimationFrame(frame);
  if (location.hash === '#peek') { document.documentElement.dataset.peek = '1'; await peek(); window.PEEK = true; } else { await first(); tint(); if (!App.absent && !Atlas.boats.length) crew().catch(() => {}); setInterval(news, 60e3); setInterval(() => { if (App.mode === 'live' && App.voyage && !document.hidden) { tell(); profile.move(App.voyage.now()); } }, 5000); }
  document.documentElement.dataset.ready = '1';
})();
