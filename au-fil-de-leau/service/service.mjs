// What the page may ask: the streams near a place, a journey down to the sea, where the boats are, how much water there is. It runs in a worker of the page itself, so nothing that is asked here leaves the browser.
import { near, towns, journey, called } from './journey.mjs';
import { degrees } from './lambert.mjs';
import { ABROAD, LINK } from './rivers.mjs';
import { PAPERS, NAMES, sea, base64, sign, progress, read, move, launch, reopen, own, recent } from './boats.mjs';

export const MAPPED = 4; // rivers with a mean flow of so many m3/s are on the map of France
/** status: 400 something is wrong with the question, 404 there is no such boat, 422 there is no river near, 503 there are no readings */
export class Refused extends Error { constructor(status) { super('refused ' + status); this.status = status; } }
const whole = (v, max) => { if (!Number.isInteger(v) || v < 0 || v >= max) throw new Refused(400); return v; };

export function service({ R, water, sky = async () => null }) {
  const told = new Map(), mapped = [], starts = new Map(); for (let i = 0; i < R.n; i++) if (R.mean[i] >= MAPPED && !(R.kind[i] & LINK)) mapped.push(i);
  const spot = d => { const { lat, lon } = d; if (!Number.isFinite(lat) || !Number.isFinite(lon)) throw new Refused(400); if (lat < 41.2 || lat > 51.2 || lon < -5.3 || lon > 9.7) throw new Refused(422); return [lat, lon]; };
  /** a boat for the map: x and y in tens of metres, name, paper, launch, way in metres, arrival, river, id */
  const row = b => { const [x, y] = R.spot(b.i, b.s); return { x, y, name: b.name, paper: b.paper, t0: b.t0, m: Math.round(b.m), done: b.done, river: called(R, b.i), id: b.id }; };
  const log = b => ({ t: b.t, m: Math.round(b.m * 10) / 10, track: b.track, done: b.done });
  /** a boat of the site, carried up to now by the water of today */
  const ours = (n, now) => { if (!starts.has(n)) starts.set(n, own(R, n)); const b = starts.get(n); return move(R, water, { ...b, track: b.track.map(p => [...p]) }, now); };
  /** a visitor's boat, from its address and what its browser remembers */
  const theirs = (code, kept, now) => { const o = read(code), b = o && o.t0 <= now + 60e3 && reopen(R, o, kept); if (!b) return null; b.id = code.slice(0, 20); return move(R, water, b, now); };
  const tell = async (b, now) => { const [lat, lon] = degrees(...R.spot(b.i, b.s)); return { id: b.id, link: b.house ? b.id : b.id + progress(b), paper: b.paper, name: b.name, house: !!b.house, i0: b.i0, s0: Math.round(b.s0), t0: b.t0, m: Math.round(b.m), done: b.done, track: b.track, log: b.house ? null : log(b), river: called(R, b.i), speed: +water.speed(b.i).toFixed(3), flow: +water.flow(b.i).toPrecision(3), lat: +lat.toFixed(5), lon: +lon.toFixed(5), sea: b.done ? sea(lat, lon) : null, weather: b.done ? null : await sky(lat, lon), now, readings: water.at }; };

  return {
    places: d => { if (typeof d.q !== 'string' || d.q.length > 60) throw new Refused(400); return { places: towns(R, d.q) }; },
    near: d => { const [lat, lon] = spot(d), n = near(R, water, lat, lon); if (!n.streams.length) throw new Refused(422); return { ...n, readings: water.at }; },
    journey: d => { const i = whole(d.i, R.n); if (R.kind[i] & (ABROAD | LINK)) throw new Refused(400); const s = Math.min(whole(d.s, 1e6), Math.floor(R.len[i])), k = i + '.' + s, was = told.get(k); if (was?.read === water.at) return was; const j = journey(R, water, i, s); told.delete(k); told.set(k, j); if (told.size > 20) told.delete(told.keys().next().value); return j; },
    launch: (d, now) => { const i = whole(d.i, R.n), s = whole(d.s, 1e6), paper = whole(d.paper, PAPERS), name = whole(d.name, NAMES); if (R.kind[i] & (ABROAD | LINK) || s > R.len[i] + 1) throw new Refused(400); const b = launch(R, { i, s: Math.min(s, R.len[i]), paper, name }, Math.floor(now / 1000) * 1000), [x0, y0] = R.spot(b.i, b.s); b.id = sign({ paper, name, x0, y0, t0: b.t0 }); return tell(b, now); },
    /** id: an address, or 'm' and a number for the site's own; log: what the browser remembers of it */
    boat: (d, now) => { const n = /^m(\d{1,6})$/.exec(d.id)?.[1], b = n ? recent(now).includes(+n) && ours(+n, now) : theirs(d.id, d.log, now); if (!b) throw new Refused(404); return tell(b, now); },
    /** all the boats of one browser */
    mine: (d, now) => { const l = d.boats.map(o => theirs(o.id, o.log, now)).filter(Boolean); return { now, boats: l.map(row), logs: Object.fromEntries(l.map(b => [b.id, log(b)])) }; },
    /** the site's boats: those under way, and those that arrived in the last three days */
    fleet: (_, now) => { const l = recent(now).map(n => ours(n, now)), seas = {}; for (const b of l) if (b.done) { const w = sea(...degrees(...R.spot(b.i, b.s))); seas[w] = (seas[w] || 0) + 1; } return { now, afloat: l.filter(b => !b.done).length, seas, boats: l.filter(b => !b.done || now - b.done < 3 * 864e5).map(row), readings: water.at }; },
    rivers: () => { if (water.live < 100) throw new Refused(503); return { v: R.info.version, at: water.at, gauges: water.live, share: base64(Uint8Array.from(mapped, i => Math.max(0, Math.min(255, Math.round(128 + 28 * Math.log(water.share(i))))))) }; },
  };
}
