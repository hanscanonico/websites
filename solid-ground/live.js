'use strict';
// Where the heights come from: the recorder, a few minutes after it happens; its archive; or a recording that comes with the page.
window.Ground = (() => {
  const BASE = (location.hostname === 'sites.vantage-ledger.com' ? '' : 'https://sites.vantage-ledger.com') + '/ground/';
  const LAG = 172; // how far behind the present the page plays, in seconds: the filter needs to know what comes after, and some lines are slow
  const wait = ms => new Promise(done => setTimeout(done, ms));
  async function grab(path, as = 'arrayBuffer') { const r = await fetch(BASE + path, { signal: AbortSignal.timeout(25000) }); if (!r.ok) throw Object.assign(new Error(path + ' ' + r.status), { status: r.status }); return r[as](); }
  const stamp = t => { const s = new Date(t * 1000).toISOString(); return s.slice(0, 10) + '/' + s.slice(11, 13) + s.slice(14, 16); };
  const source = (stations, reel, more) => ({ stations: stations.map(([id, lat, lon, name]) => ({ id, lat, lon, name: name || 'a station without a name' })), reel, mute: new Set(), ...more });

  const live = { state: 'waiting', skew: 0, block: 0, first: 0, sending: 0, source: null, quakes: [], pulse: null, hold: null, now: () => Date.now() / 1000 + live.skew - LAG,
    /** the last moment there is anything to show for */ edge: () => live.source.reel.to * 4 };
  const loaded = new Map(); // parts of the archive: asked for, there, or missing
  let tell = () => {}, busy = false;

  /** what the recorder has got, and what time it really is: the visitor's clock may be wrong */
  async function look() {
    const asked = Date.now() / 1000, r = await fetch(BASE + 'now.json', { signal: AbortSignal.timeout(25000), cache: 'no-store' }); if (!r.ok) throw new Error('now.json ' + r.status); const n = await r.json(), read = Date.now() / 1000, there = Date.parse(r.headers.get('date')) / 1000 + .5;
    // the server's time belongs between the asking and the reading, however long that took; only what sticks out is the clock's fault
    live.skew = there ? (there < asked - 2 ? there - asked : there > read + 2 ? there - read : 0) : Math.abs(n.now - read) > 40 ? n.now + 12 - read : 0;
    if (live.source?.list === n.list) { live.source.mute = new Set(n.mute); live.first = n.first; live.sending = n.sending; live.part = n.part; live.quakesAt = n.quakes; } return n;
  }
  async function sync() {
    const n = await look(); if (live.source?.list !== n.list) { const s = await grab(`stations-${n.list}.json`, 'json'); live.source = source(s.stations, new Box.Reel(s.stations.length), { live: true, list: n.list, mute: new Set(n.mute) }); loaded.clear(); live.first = n.first; live.sending = n.sending; live.part = n.part; live.quakesAt = n.quakes; }
    live.source.reel.add(await Box.open(await grab('tail.bin?' + n.block))); live.block = n.block; live.state = Date.now() / 1000 + live.skew - (n.block + 1) * 20 > 900 ? 'late' : 'live';
  }
  const lists = async () => { const [q, p] = await Promise.all([grab('quakes.json', 'json'), grab('pulse.json', 'json')]); live.quakes = q.quakes; live.pulse = p; };
  /** a page that stays open for days lets go of old ten minutes (half a megabyte each), but not of the last ones, nor of those being played (`hold`) */
  const forget = () => { const { pieces, to } = live.source.reel, [a, z] = live.hold || [0, 0]; for (const p of [...pieces.keys()].sort((a, b) => a - b)) { if (pieces.size <= 40) return; if (p * 600 + 600 > a && p * 600 < z || p > to / 150 - 4) continue; pieces.delete(p); loaded.delete(p * 600); } };
  /** keeps going for as long as the page is open and in view */
  async function start(changed) {
    if (busy) return; busy = true; tell = changed;
    try { await Promise.all([sync(), lists()]); } catch (e) { live.state = 'off'; } tell();
    let misses = 0, turn = 0;
    for (;;) {
      if (document.hidden) { await new Promise(done => document.addEventListener('visibilitychange', done, { once: true })); if (live.now() > (live.block + 1) * 20 + 60) misses = 9; }
      if (live.state === 'off' || misses > 5) { try { await sync(); await lists(); misses = 0; tell(); } catch { live.state = 'off'; tell(); await wait(30000); } continue; }
      const next = live.block + 1, due = (next * 20 + 156) - (Date.now() / 1000 + live.skew); if (due > 0) await wait(Math.min(due, 25) * 1000 + Math.random() * 800); if (document.hidden) continue;
      try { live.source.reel.add(await Box.open(await grab(`live/${next}.bin`))); live.block = next; misses = 0; forget(); if (live.state !== 'live') { live.state = 'live'; } if (++turn % 6 === 0) Promise.all([look().then(n => { if (n.list !== live.source.list) misses = 9; }), lists()]).then(tell, () => {}); tell(); } catch { misses++; await wait(5000); }
    }
  }
  /** loads the ten-minute parts that cover a stretch of time; says how many of them exist */
  async function archive(from, to, some = () => {}) {
    const parts = []; for (let t = Math.floor(Math.max(from, live.first) / 600) * 600; t < Math.min(to, live.part + 1); t += 600) parts.push(t); let there = 0; // what came after the last part is in the newest eighteen minutes, which the page has anyway
    const next = async () => { for (let t; (t = parts.shift()) !== undefined;) { if (loaded.get(t)) { there++; continue; } try { const p = await Box.open(await grab(`parts/${stamp(t)}.bin`)); live.source.reel.add(p); loaded.set(t, { sea: p.more, mute: p.head.mute }); there++; some(); } catch { /* not recorded, or not yet written */ } } };
    await Promise.all([next(), next(), next()]); return there;
  }
  const seaAt = async t => { await archive(t, t + 1); return loaded.get(Math.floor(t / 600) * 600)?.sea || null; };

  const takes = new Map();
  /** one of the recordings in rec/ */
  async function take(slug) {
    if (takes.has(slug)) return takes.get(slug); if (!window.REC?.[slug]) await new Promise((done, no) => { const s = document.createElement('script'); s.src = `rec/${slug}.js`; s.onload = done; s.onerror = () => { s.remove(); no(new Error('not there')); }; document.head.append(s); });
    const r = window.REC[slug], part = await Box.open(Box.plain(r.file)), reel = new Box.Reel(part.head.n); reel.add(part); delete r.file;
    const s = source(r.stations, reel, { slug, quake: r.quake, from: part.head.t0, to: part.head.t0 + (part.head.steps - 1) * part.head.dt }); takes.set(slug, s); return s;
  }
  return { LAG, live, start, archive, seaAt, take, source, forget };
})();
