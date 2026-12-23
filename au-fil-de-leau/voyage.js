// A boat on its way: where it is, when it was somewhere, when it will be somewhere else. And its logbook, one page a day.
'use strict';
class Voyage {
  constructor(boat, journey) { this.route = new Route(journey); this.sync(boat); }
  sync(boat) { this.boat = boat; this.route.end_ = boat.done; }
  /** metres from the start at this moment */
  now(t = Service.now()) { const { boat, route } = this; return boat.done ? route.length : clamp(boat.m + boat.speed * Math.max(0, t - boat.now) / 1000, 0, route.length); }
  /** when the boat was at m, or will be there if the water keeps its pace */
  time(m, t = Service.now()) { const { boat, route } = this, here = this.now(t), l = boat.track; if (m > here && !boat.done) return t + (route.seconds(m) - route.seconds(here)) * 1000; const k = l.findIndex(p => p[1] >= m); if (!k) return l[0][0]; const [a, b] = k < 0 ? [l.at(-1), [boat.done || t, here]] : [l[k - 1], l[k]]; return b[1] > a[1] ? a[0] + (b[0] - a[0]) * clamp((m - a[1]) / (b[1] - a[1]), 0, 1) : b[0]; }
  /** and the other way round */
  metres(at, t = Service.now()) { const { boat, route } = this, l = boat.track; if (at > t && !boat.done) return route.metres(route.seconds(this.now(t)) + (at - t) / 1000); const k = l.findIndex(p => p[0] >= at); if (k < 0) return this.now(Math.min(at, t)); if (!k) return 0; const [a, b] = [l[k - 1], l[k]]; return a[1] + (b[1] - a[1]) * (at - a[0]) / (b[0] - a[0] || 1); }
  get arrival() { return this.boat.done || this.time(this.route.length); }
  /** the towns before and after a spot */
  around(m) { const l = this.route.sort().filter(t => t.town && (t.d < 1500 || t.people > 20000)); let a = null, b = null; for (const t of l) if (t.m <= m) a = t; else { b = t; break; } return [a, b]; }
  /** in words: à Nevers, entre Gien et Sully */
  place(m) { const { start } = this.route; if (start && m < Math.max(1200, townReach(start[1]) * .7)) return start[2] < Math.max(900, townReach(start[1])) ? to(start[0]) : 'près ' + of(start[0]); const [a, b] = this.around(m), at = [a, b].filter(Boolean).find(t => Math.abs(t.m - m) < Math.max(900, t.reach * .7)); if (at) return (at.d < 900 || at.people > 20000 ? '' : 'près ') + (at.d < 900 || at.people > 20000 ? to(at.name) : of(at.name)); return a && b ? `entre ${a.name} et ${b.name}` : b ? `en amont ${of(b.name)}` : a ? `en aval ${of(a.name)}` : ''; }

  /** how high the Sun stands above that place, in degrees */
  sun(m, at) { const [lat, lon] = degrees(...this.route.at(m)), s = sunAt(julian(at)); return altaz(s.ra, s.de, julian(at), lat, lon)[1]; }

  /** the lake the boat is on, if it is large enough to hold it up */
  lake(m) { const l = this.route.lake(m); return l && l[4] > .3 ? pond(l[2], l[3]) : ''; }

  // ---- the logbook
  days(t = Service.now()) {
    const { boat, route } = this, end = this.arrival, out = []; for (let d = dayOf(boat.t0); d <= dayOf(end); d++) { const from = Math.max(boat.t0, midnight(d)), to = Math.min(end, midnight(d + 1)); out.push({ d, from, to, m0: this.metres(from, t), m1: this.metres(to, t), first: !out.length, last: d === dayOf(end), today: d === dayOf(t), past: d < dayOf(t) }); } return out;
  }
  page(day, t = Service.now()) {
    const { route, boat } = this, { m0, m1 } = day, say = [], shots = [], at = m => this.time(m, t), about = m => 'Vers ' + hour(at(m), true), within = l => l.filter(e => (Array.isArray(e) ? e[0] : e.m) > m0 && (Array.isArray(e) ? e[0] : e.m) <= m1), lit = m => this.sun(m, at(m)) > -4 ? 1 : .45, shot = (m, v) => shots.push([m, v * lit(m)]);
    if (day.first) { say.push([m0, `Mis à l’eau à ${hour(boat.t0)}, sur ${water(route.river(0))}, ${this.place(0)}.`, 9]); shot(m0 + 30, 7); }
    route.rivers.forEach(([m, n], k) => { if (k && m > m0 && m <= m1 && !this.lake(m)) { say.push([m, `${about(m)}, ${water(route.rivers[k - 1][1])} se jette dans ${water(n)}.`, 8]); shot(m - 160, 8); } });
    for (const [m, n, , flow, left, bigger] of within(route.joins)) if (!bigger && flow > .22 * route.soft(route.flow, m) && flow > .4 && n) say.push([m, `${about(m)}, ${water(n)} arrive par la ${left ? 'gauche' : 'droite'} et apporte ${num(flow, flow < 10 ? 1 : 0)} m³ d’eau par seconde.`, 3]);
    for (const [a, b, n, kind, km2] of route.lakes) if (a > m0 && a <= m1 && km2 > .3) { say.push([a, `${about(a)}, entrée dans ${pond(n, kind)} : l’eau y dort, la traversée prend ${lasting(route.seconds(b) - route.seconds(a))}.`, 5]); shot(Math.min(b, a + 500), 5); }
    const l = within(route.sort()), sights = l.filter(e => !e.town && (e.w > 3 || KnownSpan[e.id] || e.kind === 'centrale' || e.kind === 'cascade')).sort((a, b) => b.w - a.w).slice(0, 2), towns = l.filter(e => e.town && (e.d < 900 || e.people > 20000) && e.people > 700 && e.m > Math.max(1500, e.reach * .7)).sort((a, b) => b.people / (1 + b.d / 800) - a.people / (1 + a.d / 800)).slice(0, 2).sort((a, b) => a.m - b.m);
    for (const s of sights) { say.push([s.m, `${about(s.m)}, passage ${s.kind === 'barrage' ? 'par-dessus' : s.span ? 'sous' : 'devant'} ${the(s.name)}.`, 6]); shot(s.m - 95, 9 + Math.log(s.w)); }
    if (towns.length) { say.push([towns[0].m, towns.length > 1 ? `${towns[0].name} ${about(towns[0].m).toLowerCase()}, puis ${towns[1].name} ${about(towns[1].m).toLowerCase()}.` : `${towns[0].name} ${about(towns[0].m).toLowerCase()}.`, 7]); for (const v of towns) shot(v.m - 100, 3 + Math.log10(v.people + 1)); }
    if (day.last) { say.push([route.length, `${boat.done ? 'Arrivé' : 'Arrivée'} dans ${shore(this.route.sea)} ${boat.done ? 'à ' + hour(boat.done) : 'vers ' + hour(this.arrival, true)}, après ${lasting((this.arrival - boat.t0) / 1000)} et ${num(route.length / 1000)} km.`, 10]); shot(route.length - 40, 20); }
    if (!say.length && this.lake(m0) && this.lake(m0) === this.lake(m1)) say.push([m0, `Toute la journée sur ${this.lake(m0)}.`, 0]); if (!say.length) say.push([m0, `Ni ville ni pont connu : ${num(Math.max(1, (m1 - m0) / 1000))} km de campagne.`, 0]); if (!shots.length) { const noon = this.metres(midnight(day.d) + 13 * 36e5, t); shot(clamp(noon, m0, m1), 1); }
    const [m] = shots.sort((a, b) => b[1] - a[1])[0]; return { lines: say.sort((a, b) => b[2] - a[2]).slice(0, 3).sort((a, b) => a[0] - b[0]).map(s => fr(s[1])), km: (m1 - m0) / 1000, picture: { m, at: at(clamp(m, 0, route.length)) } };
  }
}

/** the concertina: one panel a day, each with a picture of the most remarkable place of that day */
const Logbook = {
  set(voyage, paper, again) {
    const box = $('#pages'), t = Service.now(), days = voyage.days(t), left = box.scrollLeft, old = new Map(again ? [...box.children].map(li => [li.day, li]) : []); this.voyage = voyage; this.paper = paper; this.seen?.disconnect(); box.replaceChildren(); this.printer ??= new Stage(document.createElement('canvas')); this.jobs = [];
    this.seen = new IntersectionObserver(l => { for (const e of l) if (e.isIntersecting) { this.seen.unobserve(e.target); this.jobs.push(e.target); this.work(); } }, { root: null, rootMargin: '200px 600px' });
    days.forEach(day => { const p = voyage.page(day, t), was = old.get(day.d), kept = was?.firstElementChild.dataset.done && Math.abs(was.shot.m - p.picture.m) < 400 && Math.abs(was.shot.at - p.picture.at) < 45 * 60e3, c = kept ? was.firstElementChild : make('canvas', { width: 640, height: 400 }), when = day.today ? 'Aujourd’hui' : day.d === dayOf(t) - 1 ? 'Hier' : day.d === dayOf(t) + 1 ? 'Demain' : Up(dayName(midnight(day.d) + 12 * 36e5)); c.setAttribute('aria-hidden', 'true'); const li = make('li', { className: day.today ? 'today' : day.past ? 'past' : 'ahead' }, c, make('h3', { textContent: when }), make('p', { className: 'km', textContent: fr(`${num(p.km, p.km < 10 ? 1 : 0)} km${day.past ? '' : day.today && !voyage.boat.done ? ' d’ici ce soir, minuit compris' : ' prévus'}`) }), ...p.lines.map(s => make('p', { textContent: s }))); if (day.today) li.querySelector('.km').textContent = fr(`${num(p.km, p.km < 10 ? 1 : 0)} km de minuit à minuit`); if (day.first && !day.last) li.querySelector('.km').textContent = fr(`${num(p.km, p.km < 10 ? 1 : 0)} km jusqu’à minuit`); if (day.last) li.querySelector('.km').textContent = fr(`${num(p.km, p.km < 10 ? 1 : 0)} km`); li.shot = kept ? was.shot : p.picture; li.day = day.d; box.append(li); if (!kept) this.seen.observe(li); });
    const now = box.querySelector('.today') || box.lastElementChild; box.scrollLeft = again ? left : now ? now.offsetLeft - box.firstElementChild.offsetLeft : 0; this.ends();
  },
  /** prints one picture at a time, when the browser has nothing better to do */
  work() { if (this.busy || !this.jobs.length) return; this.busy = true; (window.requestIdleCallback || setTimeout)(() => { const li = this.jobs.shift(), s = this.printer, { voyage } = this; if (li?.isConnected) { const c = li.querySelector('canvas'); s.size(640, 400, 1); s.head = undefined; s.draw({ route: voyage.route, m: li.shot.m, t: 7 + li.shot.m % 11, at: li.shot.at, film: false, weather: { clouds: .3 }, boat: (x, X, Y, S, t, day) => this.paper.float(x, X, Y, Math.min(S * .62, 150), { yaw: .3, pitch: .26, roll: .04 }, day, 1) }); c.getContext('2d').drawImage(s.c, 0, 0); c.dataset.done = '1'; } this.busy = false; this.work(); }, { timeout: 500 }); },
  ends() { const b = $('#pages'); $('#before').disabled = b.scrollLeft < 8; $('#after').disabled = b.scrollLeft > b.scrollWidth - b.clientWidth - 8; },
  start() { const b = $('#pages'), step = s => { const li = b.firstElementChild; if (li) b.scrollBy({ left: s * li.offsetWidth * Math.max(1, Math.floor(b.clientWidth / li.offsetWidth) - 1), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }; $('#before').onclick = () => step(-1); $('#after').onclick = () => step(1); b.addEventListener('scroll', () => { cancelAnimationFrame(this.f); this.f = requestAnimationFrame(() => this.ends()); }, { passive: true }); },
};
