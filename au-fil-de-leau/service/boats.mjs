// The boats. A boat is kept by the browser it was folded in, and by its own address: nobody else knows of it.
// An address has 28 signs. The first twenty never change and say which sheet and which name, where and when the boat was put in; the last eight say how far it had come when the address was written.
import { metres } from './lambert.mjs';

const DAY = 864e5, HOUR = 36e5, NEW_YEAR = Date.UTC(2026, 0, 1);
export const PAPERS = 12, NAMES = 96, NEAR = 200; // sheets and names the page offers; metres by which a remembered course may differ from the true one
const SEAS = ['Atlantique', 'Manche', 'mer du Nord', 'Méditerranée', 'Adriatique'];
/** which sea lies at the end of a river */
export function sea(lat, lon) { if (lon > 11) return SEAS[4]; if (lat < 43.9 && lon > -.2 || lon > 7 && lat < 44.6) return SEAS[3]; if (lat > 50.97 || lon > 3) return SEAS[2]; return lat > (lon < -4 ? 48.45 : 48.5) ? SEAS[1] : SEAS[0]; }

// ---- addresses
export const base64 = b => { let s = ''; for (let k = 0; k < b.length; k += 8192) s += String.fromCharCode(...b.slice(k, k + 8192)); return btoa(s); };
const text = b => base64(b).replaceAll('+', '-').replaceAll('/', '_'), bytes = s => Uint8Array.from(atob(s.replaceAll('-', '+').replaceAll('_', '/')), c => c.charCodeAt(0));
const split = (v, n) => Array.from({ length: n }, (_, k) => Math.floor(v / 256 ** (n - 1 - k)) % 256), join = l => l.reduce((v, b) => v * 256 + b, 0), check = l => { let h = 2166136261; for (const b of l) h = Math.imul(h ^ b, 16777619) >>> 0; return h % 2 ** 24; };
/** the twenty signs that stay the same; x and y in metres on the flat map, t0 in ms */
export function sign({ paper, name, x0, y0, t0 }) { const l = [16 + paper, name, ...split(Math.round(x0), 3), ...split(Math.round(y0) - 6e6, 3), ...split(Math.round((t0 - NEW_YEAR) / 1000), 4)]; return text([...l, ...split(check(l), 3)]); }
/** the eight that follow: minutes and metres since the start */
export const progress = ({ t0, t, m }) => text([...split(Math.min(2 ** 24 - 1, Math.floor((t - t0) / 60e3)), 3), ...split(Math.min(2 ** 24 - 1, Math.round(m)), 3)]);
/** what an address says, or null if it is not one */
export function read(code) {
  if (typeof code !== 'string' || !/^([\w-]{20}|[\w-]{28})$/.test(code)) return null; const b = [...bytes(code.slice(0, 20))]; if (b[0] >> 4 !== 1 || (b[0] & 15) >= PAPERS || b[1] >= NAMES || join(b.slice(12)) !== check(b.slice(0, 12))) return null;
  const o = { paper: b[0] & 15, name: b[1], x0: join(b.slice(2, 5)), y0: join(b.slice(5, 8)) + 6e6, t0: join(b.slice(8, 12)) * 1000 + NEW_YEAR }, p = code.length > 20 ? [...bytes(code.slice(20))] : null; return { ...o, t: o.t0 + (p ? join(p.slice(0, 3)) * 60e3 : 0), m: p ? join(p.slice(3)) : 0 };
}

// ---- drifting
const doors = new WeakMap();
/** Writes a point of the course down. The last point moves along as long as one straight line from the corner before it passes within NEAR metres of everything noted since:
 *  the "door" holds the paces that still do. However often someone looks, the error stays below NEAR */
function note(b, t, m) {
  const k = b.track, q = k.at(-1), p = k.at(-2), door = doors.get(b), open = a => [(m - NEAR - a[1]) / (t - a[0]), (m + NEAR - a[1]) / (t - a[0])]; if (t <= q[0]) return;
  if (p && door) { const pace = (m - p[1]) / (t - p[0]); if (pace >= door[0] && pace <= door[1]) { const o = open(p); doors.set(b, [Math.max(o[0], door[0]), Math.min(o[1], door[1])]); k[k.length - 1] = [t, m]; return; } }
  k.push([t, m]); doors.set(b, open(q));
}
/** lets the current of today carry a boat up to `now`, an hour at a time */
export function move(R, water, b, now) {
  while (!b.done && b.t < now) {
    const until = Math.min(now, b.t + HOUR); let left = (until - b.t) / 1000;
    while (left > 0) { const v = water.speed(b.i), rest = R.len[b.i] - b.s, need = rest / v; if (need > left) { b.s += v * left; b.m += v * left; left = 0; } else { left -= need; b.m += rest; b.s = 0; if (R.next[b.i] < 0) { b.s = R.len[b.i]; b.done = Math.round(until - left * 1000); left = 0; } else b.i = R.next[b.i]; } }
    b.t = until; note(b, b.done || until, Math.round(b.m));
  } return b;
}
/** a boat put in on piece i, s metres below its start */
export const launch = (R, { i, s = 0, paper = 0, name = 0 }, t0) => ({ i, s, i0: i, s0: s, t0, t: t0, m: 0, paper, name, track: [[t0, 0]], done: 0 });
/** a boat as its browser or its address remembers it, back on its river. log: { t, m, track, done } */
export function reopen(R, o, log) {
  const at = R.around(o.x0, o.y0, 600)[0]; if (!at) return null; const b = launch(R, { i: at.i, s: at.s, paper: o.paper, name: o.name }, o.t0), sound = log && log.t >= o.t0 && log.m >= 0 && Array.isArray(log.track) && log.track.length && log.track.every(p => p[0] >= o.t0 && p[1] >= 0), was = sound ? log : { t: o.t, m: o.m, done: 0, track: o.t > o.t0 ? [[o.t0, 0], [o.t, o.m]] : [[o.t0, 0]] };
  let left = at.s + was.m; while (left > R.len[b.i] && R.next[b.i] >= 0) { left -= R.len[b.i]; b.i = R.next[b.i]; } b.s = Math.min(left, R.len[b.i]); b.t = was.t; b.m = was.m; b.done = was.done || 0; b.track = was.track.map(p => [p[0], p[1]]); return b;
}

// ---- the site's own boats: nine on the first day, at towns along the great rivers, and after that one every morning at eight, in the first town or village below a source.
// Nobody has to keep them: their number says where and when they started, and their way is worked out with the water of today.
export const FIRST_DAY = Date.UTC(2026, 11, 23) / DAY, SHOWN = 60;
export const FIRST = [[47.587, 1.338, 'la Loire', 0], [48.842, 2.376, 'la Seine', 1], [45.772, 4.812, 'la Saône', 2], [43.595, 1.44, 'la Garonne', 7], [44.105, 3.078, 'le Tarn', 10], [48.578, 7.74, "l'Ill", 6], [45.194, 5.722, "l'Isère", 9], [44.449, 1.432, 'le Lot', 11], [46.99, 3.155, 'la Loire', 4]];
export const HOUSE = [[44.835, 4.029, 'la Loire'], [47.631, 4.687, 'la Seine'], [44.904, 6.66, 'la Durance'], [44.514, 3.646, 'le Lot'], [48.1, 6.053, 'la Saône'], [45.447, 6.998, "l'Isère"], [42.867, 0.746, 'la Garonne'], [44.584, 3.902, "l'Allier"], [47.877, 6.76, 'la Moselle'], [46.109, 2.549, 'le Cher'], [45.59, 2.765, 'la Dordogne'], [47.907, 5.304, 'la Marne'], [44.359, 3.757, 'le Tarn'], [49.766, 2.998, 'la Somme'], [43.011, 0.187, "l'Adour"], [47.178, 3.791, "l'Yonne"], [45.83, 0.676, 'la Charente'], [42.804, 2.233, "l'Aude"], [48.131, 5.563, 'la Meuse'], [45.685, 1.9, 'la Vienne'], [44.666, 4.109, "l'Ardèche"], [46.71, 6.194, 'le Doubs'], [48.129, -1.201, 'la Vilaine'], [44.184, 6.63, 'le Verdon'], [49.945, 4.049, "l'Oise"], [48.681, 0.092, "l'Orne"], [45.818, 2.164, 'la Creuse'], [44.082, 3.632, "l'Hérault"], [47.527, 7.341, "l'Ill"], [48.505, 1.055, "l'Eure"], [46.752, 5.997, "l'Ain"], [44.356, 2.943, "l'Aveyron"], [48.493, -0.261, 'la Mayenne'], [44.602, 5.464, 'la Drôme'], [46.77, -0.641, 'la Sèvre Nantaise'], [42.35, 9.05, 'le Golo'], [48.978, 5.018, "l'Aisne"], [42.871, -0.556, "Gave d'Aspe"], [46.555, 2.017, "l'Indre"], [44.191, 6.747, 'le Var']];
const parisHour = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', hour: '2-digit', hourCycle: 'h23' });
/** eight in the morning in Paris, on a day counted from 1970 */
export const morning = d => { const t = d * DAY + 7 * HOUR; return +parisHour.format(t) === 8 ? t : t - HOUR; };
/** boat number n of the site: where it starts, and when */
export function own(R, n) {
  const first = n < FIRST.length, [lat, lon, river, paper = n % PAPERS] = first ? FIRST[n] : HOUSE[(n - FIRST.length) % HOUSE.length], at = R.find(...metres(lat, lon), river);
  return { ...launch(R, { i: at.i, s: at.s, paper, name: n % NAMES }, morning(FIRST_DAY + (first ? 0 : n - FIRST.length + 1))), id: 'm' + n, house: true };
}
/** the numbers of those that started within the last sixty days */
export function recent(now) { const l = []; for (let n = 0; ; n++) { const t = morning(FIRST_DAY + (n < FIRST.length ? 0 : n - FIRST.length + 1)); if (t > now) return l; if (now - t < SHOWN * DAY) l.push(n); } }
