// What is on the air. The service behind this page asks some three thousand stations what they are playing; here is its answer, kept up to date every twenty seconds.
const Air = (() => {
  const BASE = window.RADIO || (location.hostname === 'sites.vantage-ledger.com' ? '/radio' : 'https://sites.vantage-ledger.com/radio');
  // A British court decided in 2021 (TuneIn v Warner and Sony) that a site may not lead people in the United Kingdom to stations without a licence there. So from there the dial holds British stations only.
  // Two things tell: the time zone of the device, and the country the request comes from. The service hands that back and keeps nothing.
  let british = /^Europe\/(London|Belfast)$/.test(Intl.DateTimeFormat().resolvedOptions().timeZone || ''), where = null;
  let S = [], v = '', skew = -1e9, block = 0, lost = 0, timer = 0, alive = false, failed = false, total = 0, last = {}; const on = new Map(), ears = new Set();
  /** seconds since 1970, by the clock of the service */
  const now = () => Date.now() / 1000 + (skew > -1e8 ? skew : 0), clock = t => { skew = Math.max(skew, t - Date.now() / 1000); };
  const get = async (what, ms = 12000) => { const stop = new AbortController(), t = setTimeout(() => stop.abort(), ms); try { const r = await fetch(`${BASE}/${what}.json`, { signal: stop.signal }); if (!r.ok) throw Object.assign(new Error(what + ' ' + r.status), { status: r.status }); return await r.json(); } finally { clearTimeout(t); } };
  const song = ([i, y, m, a, t, s, d]) => ({ i, y, m, a, t, s, d }), mine = i => S[i] && (!british || S[i].cc === 'GB'), tell = changed => { for (const f of ears) f(changed); };
  async function whole() { where ||= get('here', 5000).then(h => { british ||= h.gb; }, () => { where = null; }); const [j] = await Promise.all([get('now'), where]); if (j.v !== v) { const l = await get('stations', 30000); v = l.v; S = l.s.map(([id, name, cc, place, tz, stream, open]) => ({ id, name, cc, place, tz, stream, open: !!open })); if (l.v !== j.v) return whole(); } clock(j.t); on.clear(); for (const r of j.songs) if (mine(r[0])) { const o = song(r); o.s += j.t; on.set(o.i, o); } total = british ? 0 : j.on; last = {}; for (const y in j.last) { const [t, i, a, title] = j.last[y]; if (mine(i)) last[y] = { s: t, i, a, t: title, y: +y }; } block = j.b; lost = 0; alive = true; failed = false; tell(null); }
  /** the changes of one block of twenty seconds after the other. When the clock of this device has been moved, the blocks are asked for at the wrong time, and everything starts again. */
  async function follow() { clearTimeout(timer); try { const due = Math.floor((now() - 3) / 20) - 1, moved = alive && (lost > 2 || due < block - 1); if (moved) skew = -1e9; if (!alive || moved || due - block > 60) await whole(); else for (let n = 0; block < due && n < 60; n++) { const j = await get('since/' + (block + 1)), changed = new Set(); block++; lost = 0; for (const r of j.c) { const old = on.get(r[0]); if (old) { last[old.y] = old; on.delete(r[0]); } if (r.length > 1 && mine(r[0])) on.set(r[0], song(r)); changed.add(r[0]); } tell(changed); } if (!alive) { alive = true; failed = false; tell(null); } wait(Math.max(1.5, (block + 2) * 20 + 3.5 - now())); } catch (e) { if (e.status === 404 && alive && lost++ < 3) return wait(5); if (alive || !failed) { alive = false; failed = true; tell(null); } wait(20); } }
  const wait = s => { timer = setTimeout(follow, s * 1000); };
  return { now, get, start: follow, on, listen: f => ears.add(f), station: i => S[i], get stations() { return S; }, get alive() { return alive; }, get failed() { return failed; }, get total() { return total; }, get last() { return last; }, get british() { return british; },
    /** how long a song will go on, in seconds; without a length it is taken for three and a half minutes */
    left: o => o.s + (o.d || 210) - now(),
    of: y => [...on.values()].filter(o => o.y === y),
    /** asks one station now, out of turn: what is it playing? */
    async ask(i) { const j = await get('on/' + S[i].id, 7000); clock(j.t); const o = j.song ? { i, y: j.song[0], m: j.song[1], a: j.song[2], t: j.song[3], s: j.song[4], d: j.song[5] } : null; if (o) on.set(i, o); else if (on.has(i)) on.delete(i); return { ...j, song: o }; } };
})();
