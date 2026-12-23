// The boats: where and when each one was put in, how far it has come, and which paper and name it got. Kept in one small file that only the service can read.
// Nothing else is known about the people who launch them.
import fs from 'node:fs';
import path from 'node:path';
import { randomBytes } from 'node:crypto';

const DAY = 86400e3, STEP = 600e3; // a boat is moved at least every ten minutes
export const LIMIT = 20000, KEEP = 45 * DAY, NEAR = 200; // most boats kept; arrived ones are forgotten after so long; metres by which a remembered course may differ from the true one
const SEAS = ['Atlantique', 'Manche', 'mer du Nord', 'Méditerranée', 'Adriatique'];
/** which sea lies at the end of a river */
export function sea(lat, lon) { if (lon > 11) return SEAS[4]; if (lat < 43.9 && lon > -.2 || lon > 7 && lat < 44.6) return SEAS[3]; if (lat > 50.97 || lon > 3) return SEAS[2]; return lat > (lon < -4 ? 48.45 : 48.5) ? SEAS[1] : SEAS[0]; }

export class Fleet {
  constructor(R, water, file) { this.R = R; this.water = water; this.file = file; this.boats = new Map(); this.doors = new WeakMap(); this.dirty = this.moved = false; this.saved = this.copied = 0; this.count = 0; this.load(); }
  /** puts a boat in: on piece i, s metres below its start. When the sea is full, the boat that arrived first makes way; if none has arrived, there is no room */
  launch({ i, s = 0, paper = 0, name = 0, house = false }, now = Date.now()) {
    if (this.boats.size >= LIMIT) { let old = null; for (const b of this.boats.values()) if (b.done && !(old?.done <= b.done)) old = b; if (!old) return null; this.boats.delete(old.id); }
    const id = randomBytes(9).toString('base64url'), b = { id, n: ++this.count, i, s, i0: i, s0: s, t0: now, t: now, m: 0, paper, name, house, track: [[now, 0]], done: 0 }; this.boats.set(id, b); this.dirty = true; return b;
  }
  /** lets the current carry a boat up to `now` */
  move(b, now = Date.now()) {
    const R = this.R; let left = (now - b.t) / 1000; if (b.done || left <= 0) return b;
    while (left > 0) { const v = this.water.speed(b.i), rest = R.len[b.i] - b.s, need = rest / v; if (need > left) { b.s += v * left; b.m += v * left; left = 0; } else { left -= need; b.m += rest; b.s = 0; if (R.next[b.i] < 0) { b.s = R.len[b.i]; b.done = Math.round(now - left * 1000); this.dirty = true; left = 0; } else b.i = R.next[b.i]; } }
    b.t = now; this.moved = true; this.note(b, b.done || now, Math.round(b.m)); return b;
  }
  /** Writes a point of the course down. The last point moves along as long as one straight line from the corner before it passes within NEAR metres of everything noted since:
   *  the "door" holds the paces that still do. However often someone looks, the error stays below NEAR */
  note(b, t, m) {
    const k = b.track, q = k.at(-1), p = k.at(-2), door = this.doors.get(b), open = a => [(m - NEAR - a[1]) / (t - a[0]), (m + NEAR - a[1]) / (t - a[0])]; if (t <= q[0]) return;
    if (p && door) { const pace = (m - p[1]) / (t - p[0]); if (pace >= door[0] && pace <= door[1]) { const o = open(p); this.doors.set(b, [Math.max(o[0], door[0]), Math.min(o[1], door[1])]); k[k.length - 1] = [t, m]; return; } }
    k.push([t, m]); this.doors.set(b, open(q));
  }
  moveAll(now = Date.now()) { for (const b of this.boats.values()) { this.move(b, now); if (b.done && now - b.done > KEEP) { this.boats.delete(b.id); this.dirty = true; } } }
  get(id, now = Date.now()) { const b = this.boats.get(id); return b && this.move(b, now); }
  get afloat() { let n = 0; for (const b of this.boats.values()) if (!b.done) n++; return n; }

  load() {
    let d; for (const file of [this.file, this.file + '.old']) { try { d = JSON.parse(fs.readFileSync(file)); break; } catch (e) { if (e.code === 'ENOENT') continue; console.error('fleet:', path.basename(file), 'could not be read:', e.message); try { fs.renameSync(file, file + '.broken'); } catch { /* it stays where it is */ } } }
    if (!d) return; this.count = d.count || 0; const same = d.rivers === this.R.info.version;
    for (const { x, y, x0, y0, river, river0, ...b } of d.boats || []) if (same || this.settle(b, { x, y, x0, y0, river, river0 })) this.boats.set(b.id, b); else console.error('fleet: no river left near boat', b.n);
  }
  /** the rivers were put together anew: a boat goes on from the nearest spot of its river, and its course is stretched to the new length of the way it came */
  settle(b, { x, y, x0, y0, river, river0 }) {
    const R = this.R, near = R.find(x, y, river), here = near && (!river || R.info.water[R.name[near.i]] === river) ? near : R.beyond(x, y) || near; if (!here) return false; const named = (l, n) => n ? [...l.filter(a => R.info.water[R.name[a.i]] === n), ...l] : l;
    if (b.done) { while (R.next[here.i] >= 0) here.i = R.next[here.i]; here.s = R.len[here.i]; }
    for (const start of named(R.around(x0, y0, 5000), river0).slice(0, 40)) { let m = -start.s, i = start.i; while (i >= 0 && i !== here.i) { m += R.len[i]; i = R.next[i]; } m += here.s; if (i < 0 || m < 0) continue; const k = b.m > 0 ? m / b.m : 1; Object.assign(b, { i, s: here.s, i0: start.i, s0: start.s, m, track: b.track.map(([t, v]) => [t, Math.round(v * k)]) }); return true; }
    Object.assign(b, { i: here.i, s: here.s, i0: here.i, s0: here.s, m: 0, track: [[b.t, 0]] }); return true; // no way leads from one to the other any more: it starts afresh from here
  }
  /** writes everything down, safe against a power cut: first a new file, then the change of names. A disk that is full must not stop the boats */
  save(now = Date.now()) {
    if (!this.dirty && !this.moved) return true; const R = this.R, river = i => R.info.water[R.name[i]], short = v => Math.round(v * 100) / 100, temp = this.file + '.new';
    try {
      const boats = [...this.boats.values()].map(b => { const [x, y] = R.spot(b.i, b.s).map(Math.round), [x0, y0] = R.spot(b.i0, b.s0).map(Math.round); return { ...b, s: short(b.s), s0: short(b.s0), m: short(b.m), x, y, x0, y0, river: river(b.i), river0: river(b.i0) }; }), text = JSON.stringify({ rivers: R.info.version, count: this.count, boats });
      fs.mkdirSync(path.dirname(this.file), { recursive: true }); if (now - this.copied > DAY && fs.existsSync(this.file)) { fs.copyFileSync(this.file, this.file + '.old'); this.copied = now; }
      const f = fs.openSync(temp, 'w', 0o600); try { fs.writeFileSync(f, text); fs.fsyncSync(f); } finally { fs.closeSync(f); } fs.renameSync(temp, this.file); this.dirty = this.moved = false; this.saved = now; return true;
    } catch (e) { console.error('fleet: could not be saved:', e.message); return false; }
  }
  /** launches and arrivals are saved within a minute (with thousands of boats: a few), the drifting twice an hour, for that can be worked out again */
  start() { const soon = () => { const since = Date.now() - this.saved; if (since > 30 * 60e3 || this.dirty && since > Math.max(50e3, this.boats.size * 15)) this.save(); }; this.timers = [setInterval(() => this.moveAll(), STEP), setInterval(soon, 60e3)]; for (const t of this.timers) t.unref?.(); }
}
