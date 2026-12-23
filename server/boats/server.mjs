// The web side of the boats: small JSON answers, strict about what it accepts. It stores no names of people, no addresses and no drawings:
// only where and when a boat was put in, and how far it has come. The places people search from and start from travel in the body of a request, so they end up in no log.
import http from 'node:http';
import zlib from 'node:zlib';
import { createHash, randomBytes } from 'node:crypto';
import { near, towns, journey, called } from './journey.mjs';
import { degrees, metres } from './lambert.mjs';
import { sea } from './fleet.mjs';
import { ABROAD, LINK } from './rivers.mjs';

export const PAPERS = 12, NAMES = 96, MAPPED = 4; // choices the page offers; rivers with a mean flow of so many m3/s are on the map of France
const REFUSED = { 400: 'bad-request', 404: 'not-found', 405: 'bad-method', 413: 'too-long', 422: 'outside', 429: 'too-many', 503: 'full' }, LAUNCHES = { home: 40, network: 200, all: 500 }; // in a day, in a day, in an hour
class Refused extends Error { constructor(status, code) { super(code || REFUSED[status]); this.status = status; } }
const whole = (v, max) => { if (!Number.isInteger(v) || v < 0 || v >= max) throw new Refused(400); return v; };

/** who asks: the address, or for IPv6 the /64 that one household gets; and the network around it, a /24 or a /48 */
export function whose(address) {
  const a = String(address).toLowerCase().replace(/^::ffff:(?=\d+\.)/, ''); if (!a.includes(':')) return [a, a.split('.').slice(0, 3).join('.') + '.'];
  const [h, t = ''] = a.split('::'), left = h ? h.split(':') : [], right = t ? t.split(':') : [], all = a.includes('::') ? [...left, ...Array(Math.max(0, 8 - left.length - right.length)).fill('0'), ...right] : left, part = n => all.slice(0, n).map(v => parseInt(v, 16) || 0).join(':') + '/'; return [part(4), part(3)];
}
/** counts what each household and network asks for in a day. An address is only ever held as a salted hash, in memory, and the salt changes every day */
export class Gate {
  constructor(crowd = 200000) { this.crowd = crowd; this.hour = this.made = 0; this.turn(0); } turn(day) { this.day = day; this.salt = randomBytes(16); this.seen = new Map(); }
  pass(who, what, most, now) {
    const day = Math.floor(now / 86400e3); if (day !== this.day) this.turn(day); const k = createHash('sha256').update(this.salt).update(who + '|' + what).digest('base64').slice(0, 16), n = (this.seen.get(k) || 0) + 1; if (n > most) throw new Refused(429);
    if (n === 1 && this.seen.size >= this.crowd) this.seen.delete(this.seen.keys().next().value); this.seen.set(k, n);
  }
  /** everybody together, by the hour */
  all(most, now) { const hour = Math.floor(now / 3600e3); if (hour !== this.hour) { this.hour = hour; this.made = 0; } if (this.made >= most) throw new Refused(503, 'busy'); this.made++; }
}
/** A boat often starts near somebody's home. So a visitor's boat is told to others only after its first three to eight kilometres (its secret address decides how many), and never where, when or how far back it set out */
const SHY = 3000, shy = b => !b.house && !b.done && b.m < SHY + Buffer.from(b.id, 'base64url').readUInt16BE() / 13;

export function serve({ R, water, fleet, clock = Date.now, gate = new Gate() }) {
  let crowd = null; const told = new Map(), mapped = []; for (let i = 0; i < R.n; i++) if (R.mean[i] >= MAPPED && !(R.kind[i] & LINK)) mapped.push(i);
  /** a boat for the map: x and y in tens of metres, number, name, paper, launch in minutes, way in hundreds of metres, arrived, river, address. The launch, the way and the address of a visitor's boat are for its owner alone */
  const row = (b, own) => { const [x, y] = R.spot(b.i, b.s); return [Math.round(x / 10), Math.round(y / 10), b.n, b.name, b.paper, own ? Math.round(b.t0 / 60e3) : 0, own ? Math.round(b.m / 100) : 0, b.done ? 1 : 0, called(R, b.i), own ? b.id : 0]; };
  const spot = d => { const lat = +d.lat, lon = +d.lon; if (typeof d.lat !== 'number' || typeof d.lon !== 'number' || !Number.isFinite(lat + lon)) throw new Refused(400); if (lat < 41.2 || lat > 51.2 || lon < -5.3 || lon > 9.7) throw new Refused(422); return [lat, lon]; };
  const boat = b => { const [lat, lon] = degrees(...R.spot(b.i, b.s)); return { id: b.id, n: b.n, paper: b.paper, name: b.name, house: b.house, i0: b.i0, s0: Math.round(b.s0), t0: b.t0, t: b.t, m: Math.round(b.m), done: b.done, track: b.track, river: called(R, b.i), speed: +water.speed(b.i).toFixed(3), flow: +water.flow(b.i).toPrecision(3), lat: +lat.toFixed(5), lon: +lon.toFixed(5), sea: b.done ? sea(lat, lon) : null, weather: water.weatherAt(lat, lon, clock()) || null, now: clock(), readings: water.at }; };

  const routes = {
    'GET /up': () => ({ ok: true, version: R.info.version, gauges: water.live, readings: water.at, weather: water.weather.length, afloat: fleet.afloat, launched: fleet.count }),
    'POST /places': d => { if (typeof d.q !== 'string' || d.q.length > 60) throw new Refused(400); return { places: towns(R, d.q) }; },
    'POST /near': d => { const [lat, lon] = spot(d), n = near(R, water, lat, lon); if (!n.streams.length) throw new Refused(422); return { ...n, readings: water.at }; },
    'POST /journey': d => { const i = whole(d.i, R.n); if (R.kind[i] & (ABROAD | LINK)) throw new Refused(400); const s = Math.min(whole(d.s, 1e6), Math.floor(R.len[i])), k = i + '.' + s, was = told.get(k); if (was?.read === water.at) return was; const j = journey(R, water, i, s); told.delete(k); told.set(k, j); if (told.size > 150) told.delete(told.keys().next().value); return j; },
    'POST /launch': (d, _, [home, network]) => { const i = whole(d.i, R.n), s = whole(d.s, 1e6), paper = whole(d.paper, PAPERS), name = whole(d.name, NAMES); if (R.kind[i] & (ABROAD | LINK) || s > R.len[i] + 1) throw new Refused(400); const now = clock(); gate.pass(home, 'launch', LAUNCHES.home, now); gate.pass(network, 'launch', LAUNCHES.network, now); gate.all(LAUNCHES.all, now); const b = fleet.launch({ i, s: Math.min(s, R.len[i]), paper, name }, now); if (!b) throw new Refused(503); return boat(b); },
    'GET /boat': (_, [id]) => { const b = /^[\w-]{12}$/.test(id || '') && fleet.get(id, clock()); if (!b) throw new Refused(404); return boat(b); },
    'POST /mine': d => { if (!Array.isArray(d.ids) || d.ids.length > 60) throw new Refused(400); const now = clock(); return { now, boats: d.ids.map(id => typeof id === 'string' && fleet.get(id, now)).filter(Boolean).map(b => row(b, true)) }; },
    'GET /fleet': () => { const others = [], ours = [], seas = {}, now = clock(); if (crowd?.count === fleet.count && Math.abs(now - crowd.now) < 10e3) return crowd.told; for (const b of fleet.boats.values()) { fleet.move(b, now); if (b.done) { const w = sea(...degrees(...R.spot(b.i, b.s))); seas[w] = (seas[w] || 0) + 1; if (now - b.done > 3 * 86400e3) continue; } if (!shy(b)) (b.house ? ours : others).push(row(b, b.house)); } crowd = { count: fleet.count, now, told: { now, launched: fleet.count, afloat: fleet.afloat, seas, boats: [...others.slice(-3000), ...ours], readings: water.at } }; return crowd.told; },
    'GET /rivers': () => ({ v: R.info.version, at: water.at, gauges: water.live, share: Buffer.from(mapped.map(i => Math.max(0, Math.min(255, Math.round(128 + 28 * Math.log(water.share(i))))))).toString('base64') }),
  };
  const LIMITS = { 'POST /near': 1500, 'POST /places': 6000, 'POST /journey': 2500, 'POST /mine': 20000, 'GET /boat': 20000 }, KEEP = { 'GET /fleet': 20, 'GET /rivers': 300 }; // a day, for a household or a whole school

  const server = http.createServer((req, res) => {
    const answer = (status, body, keep) => { const text = Buffer.from(JSON.stringify(body)), zip = text.length > 1500 && /\bgzip\b/.test(req.headers['accept-encoding'] || ''), out = zip ? zlib.gzipSync(text, { level: 5 }) : text; res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'content-length': out.length, 'access-control-allow-origin': '*', 'cache-control': keep ? `public, max-age=${keep}` : 'no-store', vary: 'accept-encoding', ...(zip ? { 'content-encoding': 'gzip' } : {}) }); res.end(req.method === 'HEAD' ? undefined : out); };
    const go = body => { try { const [, first, ...rest] = new URL(req.url, 'http://x').pathname.split('/'), what = `${req.method === 'HEAD' ? 'GET' : req.method} /${first}`, f = Object.hasOwn(routes, what) && routes[what]; if (!f) throw new Refused(Object.keys(routes).some(k => k.endsWith(' /' + first)) ? 405 : 404); const who = whose(req.headers['cf-connecting-ip'] || req.socket.remoteAddress || ''); if (LIMITS[what]) gate.pass(who[0], what, LIMITS[what], clock()); answer(200, f(body, rest, who), KEEP[what]); } catch (e) { if (!(e instanceof Refused)) console.error(req.method, String(req.url).slice(0, 80), e); answer(e.status || 500, { error: e instanceof Refused ? e.message : 'broken' }); } };
    if (req.method === 'OPTIONS') { res.writeHead(204, { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'GET, POST', 'access-control-allow-headers': 'content-type', 'access-control-max-age': '86400' }); return res.end(); }
    if (req.method !== 'POST') return go(); let size = 0; const parts = []; req.on('data', d => { size += d.length; if (size <= 2000) parts.push(d); }); req.on('error', () => {});
    req.on('end', () => { if (size > 2000) return answer(413, { error: REFUSED[413] }); let d; try { d = JSON.parse(Buffer.concat(parts)); } catch { /* not JSON */ } if (!d || typeof d !== 'object' || Array.isArray(d)) return answer(400, { error: REFUSED[400] }); go(d); });
  }); server.headersTimeout = 10e3; server.requestTimeout = 15e3; server.mapped = mapped; return server;
}

/** on the first day the site puts nine boats in, at towns along the great rivers; after that one every morning, in the first town or village below a source */
export const FIRST = [[47.587, 1.338, 'la Loire', 0], [48.842, 2.376, 'la Seine', 1], [45.772, 4.812, 'la Saône', 2], [43.595, 1.44, 'la Garonne', 7], [44.105, 3.078, 'le Tarn', 10], [48.578, 7.74, "l'Ill", 6], [45.194, 5.722, "l'Isère", 9], [44.449, 1.432, 'le Lot', 11], [46.99, 3.155, 'la Loire', 4]];
export const HOUSE = [[44.835, 4.029, 'la Loire'], [47.631, 4.687, 'la Seine'], [44.904, 6.66, 'la Durance'], [44.514, 3.646, 'le Lot'], [48.1, 6.053, 'la Saône'], [45.447, 6.998, "l'Isère"], [42.867, 0.746, 'la Garonne'], [44.584, 3.902, "l'Allier"], [47.877, 6.76, 'la Moselle'], [46.109, 2.549, 'le Cher'], [45.59, 2.765, 'la Dordogne'], [47.907, 5.304, 'la Marne'], [44.359, 3.757, 'le Tarn'], [49.766, 2.998, 'la Somme'], [43.011, 0.187, "l'Adour"], [47.178, 3.791, "l'Yonne"], [45.83, 0.676, 'la Charente'], [42.804, 2.233, "l'Aude"], [48.131, 5.563, 'la Meuse'], [45.685, 1.9, 'la Vienne'], [44.666, 4.109, "l'Ardèche"], [46.71, 6.194, 'le Doubs'], [48.129, -1.201, 'la Vilaine'], [44.184, 6.63, 'le Verdon'], [49.945, 4.049, "l'Oise"], [48.681, 0.092, "l'Orne"], [45.818, 2.164, 'la Creuse'], [44.082, 3.632, "l'Hérault"], [47.527, 7.341, "l'Ill"], [48.505, 1.055, "l'Eure"], [46.752, 5.997, "l'Ain"], [44.356, 2.943, "l'Aveyron"], [48.493, -0.261, 'la Mayenne'], [44.602, 5.464, 'la Drôme'], [46.77, -0.641, 'la Sèvre Nantaise'], [42.35, 9.05, 'le Golo'], [48.978, 5.018, "l'Aisne"], [42.871, -0.556, "Gave d'Aspe"], [46.555, 2.017, "l'Indre"], [44.191, 6.747, 'le Var']];
/** launches what is due: the first nine if the house has no boat yet, or the one of the day, from eight in the morning in Paris */
export function house(R, fleet, now = Date.now()) {
  const day = t => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris', dateStyle: 'short' }).format(t), hour = +new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', hour: '2-digit', hourCycle: 'h23' }).format(now), mine = [...fleet.boats.values()].filter(b => b.house); let made = 0;
  const go = (k, [lat, lon, river, paper = k % PAPERS]) => { const b = R.find(...metres(lat, lon), river); if (b && R.info.water[R.name[b.i]] === river && fleet.launch({ i: b.i, s: b.s, paper, name: k % NAMES, house: true }, now)) made++; }, today = Math.floor(now / 86400e3);
  if (!mine.length) FIRST.forEach((at, k) => go(k, at)); else if (hour >= 8 && !mine.some(b => day(b.t0) === day(now))) go(today, HOUSE[today % HOUSE.length]); return made;
}
