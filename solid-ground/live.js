'use strict';
// Where the heights come from: the seismometers themselves, a few minutes after it happens; EarthScope's archive, for anything earlier; or a recording that comes with the page.
window.Ground = (() => {
  const LAG = 450; // how far behind the present the page plays, in seconds: most stations send a parcel only every four or five minutes, and the filter needs to know what comes after
  const OPEN = 1180, RING = 5900, MANY = 140; // seconds asked for when the page opens, and for the strip of paper (the line remembers an hour and forty minutes); stations asked for an earlier earthquake
  const { ARCHIVE, REACH, SEA, Slow, Tape, Line, record, records } = Ear, sec = () => Date.now() / 1000, wait = s => new Promise(done => setTimeout(done, s * 1000)), mid = a => (a.length ? a.sort((x, y) => x - y)[a.length >> 1] : NaN);
  const source = (stations, reel, more) => ({ stations: stations.map(([id, lat, lon, name]) => ({ id, lat, lon, name: name || 'a station without a name' })), reel, mute: new Set(), ...more });
  const rad = Math.PI / 180, dir = (lat, lon) => [Math.cos(lat * rad) * Math.cos(lon * rad), Math.cos(lat * rad) * Math.sin(lon * rad), Math.sin(lat * rad)], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  /** works out the heights that a new stretch of speeds makes possible, and says how far they reach now */
  const rise = (tape, reel, i, a, z) => { let to = 0; for (let k = Math.ceil((a - REACH) / 4); k * 4 <= z + REACH; k++) { const v = tape.height(i, k * 4); if (v === v) { reel.put(i, k, v); to = k * 4; } } return to; };

  // ---- live
  const ALL = STATIONS, N = ALL.length, index = new Map(ALL.map((s, i) => [s[0] + '_' + s[1], i])), EVEN = ALL.flatMap((s, i) => (s[6] ? [i] : [])), tape = new Tape(N), slow = ALL.map(s => (s[1] === 'L' ? null : new Slow()));
  const mine = source(ALL.map(s => [s[0].replaceAll('_', '.') + `.${s[1]}HZ`, s[2], s[3], s[4]]), new Box.Reel(N), { live: true }), wanted = L => `^FDSN:(${L.map(s => s[0] + '_' + s[1]).join('|')})_H_Z/MSEED`;
  const live = { state: 'waiting', skew: 0, first: 0, part: 0, source: null, quakes: [], pulse: null, hold: null, now: () => sec() + live.skew - LAG,
    /** the last moment that four stations out of five have reached; beyond it the pins would drop out one after the other */
    edge: () => { const t = performance.now(); if (t - edge.at > 1000) { const last = mine.reel.to * 4, v = [...upto].filter(x => x > last - 1500).sort((a, b) => a - b); edge.v = v.length ? v[Math.floor(v.length / 5)] : -Infinity; edge.at = t; } return edge.v; } };
  const upto = new Float64Array(N), edge = { at: -1e9, v: -Infinity }; let tell = () => {}, line = null, last = null, clockOk = false, busy = false, news = null;

  function hear(p) { // one parcel: unpack it and put it on the tape
    const i = index.get(p.stream.slice(5, -10)), r = i === undefined ? null : record(p.body); if (!r) return; const o = slow[i] ? slow[i].add(r) : { t0: Math.round(r.start), samples: r.samples }; if (!o) return;
    tape.keep(i, o.t0, o.samples, ALL[i][5]); upto[i] = Math.max(upto[i], rise(tape, mine.reel, i, o.t0, o.t0 + o.samples.length));
  }
  // thousands of parcels come in at once when the page opens: they are worked through in slices, so that nothing gets stuck
  let queue = [], done = 0, idle = []; const work = () => { const end = performance.now() + 9; while (done < queue.length && performance.now() < end) hear(queue[done++]); if (done < queue.length) return setTimeout(work); queue = []; done = 0; for (const f of idle.splice(0)) f(); };
  const take_in = p => { if (queue.push(p) === 1) setTimeout(work); }, drained = () => new Promise(f => { if (queue.length) idle.push(f); else f(); });

  async function dial() { const l = new Line(); await l.open(); await l.ask('ID solid-ground:visitor:0:browser'); return l; }
  /** the last twenty minutes of every station, then everything new; comes back when the line goes quiet or the page has been out of sight for a while */
  async function listen() {
    const l = line = await dial(), asked = sec(), top = await l.latest(), read = sec(), off = top.t < asked - 3 ? top.t - asked : top.t > read + 3 ? top.t - read : 0;
    // the parcels carry the right time, the visitor's clock may be wrong; unless that clock is known to be good, for then it is the line that has stopped
    if (off < -400) await Promise.race([news, wait(8)]); const stuck = clockOk && off < -400; if (!stuck) live.skew = off; const from = last && last.at > top.t - OPEN ? last : await l.find(top.t - OPEN, top); if (!from) throw new Error('nothing there');
    await new Promise((there, no) => { l.onend = () => no(new Error('closed')); l.stream(wanted(ALL), from.id, p => { last = p; take_in(p); if (p.at > top.t - 2) there(); }).catch(no); setTimeout(there, 20000); }); await drained();
    if (mine.reel.to < 0) throw new Error('nothing heard'); live.state = stuck ? 'late' : 'live'; live.source = mine; if (!live.first) live.first = mine.reel.from * 4 + 60; judge(); tell(); if (!before.done) { before.done = true; before().catch(() => { before.done = false; }); }
    await new Promise(end => { l.onend = end; let hidden = 0; const watch = setInterval(() => { hidden = document.hidden ? hidden + 5 : 0; if (l.shut || hidden > 90 || Date.now() - l.heard > 60000) { clearInterval(watch); end(); } }, 5000); }); l.close();
  }
  /** the hour before that, from a hundred stations spread over the globe: for the strip of paper, and for looking back */
  async function before() {
    if (navigator.connection?.saveData) return; const l = await dial(), top = await l.latest(), from = await l.find(top.t - RING, top); if (!from) return l.close();
    await new Promise(end => { l.onend = end; l.stream(wanted(EVEN.map(i => ALL[i])), from.id, p => { if (p.at > top.t - OPEN) end(); else take_in(p); }).catch(end); setTimeout(end, 45000); }); l.close(); await drained(); live.first = from.t + 100; judge(); tell();
  }
  const NEAR = ALL.map(s => dir(s[2], s[3])).map((p, i, P) => P.map((o, j) => [dot(o, p), j]).filter(x => x[1] !== i).sort((a, b) => b[0] - a[0]).slice(0, 9).map(x => x[1]));
  /** once a minute: who is broken, how restless has it been, and which ten minutes are complete */
  function judge() {
    const { reel } = mine, k1 = Math.floor(live.now() / 4), usual = ALL.map((_, i) => { const v = []; for (let k = k1 - 240; k <= k1; k += 2) { const h = Math.abs(reel.at(i, k)); if (h === h) v.push(h); } return v.length > 20 ? mid(v) : NaN; });
    mine.mute = new Set(ALL.flatMap((_, i) => (usual[i] < .001 || usual[i] > Math.max(12 * mid(NEAR[i].map(j => usual[j]).filter(v => v === v)), 4) ? [i] : [])));
    const m0 = Math.ceil(live.first / 60), m1 = Math.floor(live.now() / 60), minute = { t0: m0 * 60, mid: [], top: [] }; for (let m = m0; m < m1; m++) { const v = []; for (const i of EVEN) { if (mine.mute.has(i)) continue; let h = NaN; for (let k = m * 15; k < m * 15 + 15; k++) { const x = Math.abs(reel.at(i, k)); if (x === x && !(h > x)) h = x; } if (h === h) v.push(h); } const ok = v.length >= 30; minute.mid.push(ok ? mid(v) : null); minute.top.push(ok ? v[Math.floor(v.length * .9)] : null); } live.pulse = { minute };
    live.part = Math.floor(live.now() / 600) * 600 - 600; forget();
  }
  /** a page that stays open for hours lets go of what is older than two hours, but not of what is being played (`hold`) */
  const forget = () => { const { pieces } = mine.reel, [a, z] = live.hold || [0, 0], old = live.now() - 7200; for (const p of [...pieces.keys()]) if (p * 600 + 600 < old && !(p * 600 + 600 > a && p * 600 < z)) pieces.delete(p); live.first = Math.max(live.first, old + 600); };
  /** how much the sea shakes each station, in micrometres, during ten minutes */
  async function seaAt(t) { const out = new Float32Array(N); for (let i = 0; i < N; i++) { let s = 0, m = 0; for (let u = t; u < t + 600; u += 2) { const v = tape.height(i, u, SEA); if (v === v) { s += v * v; m++; } } out[i] = m > 100 ? Math.sqrt(s / m) : NaN; if (i % 60 === 59) await wait(0); } return out; }

  /** keeps going for as long as the page is open and in view */
  async function start(changed) {
    if (busy) return; busy = true; tell = changed; news = recent(true).then(tell, () => {}); setInterval(() => { if (live.source && !document.hidden) { judge(); tell(); } }, 60000); setInterval(() => { if (!document.hidden) recent().then(tell, () => {}); }, 180000);
    for (let misses = 0; ;) {
      if (document.hidden) await new Promise(f => document.addEventListener('visibilitychange', f, { once: true }));
      try { await listen(); misses = 0; } catch { line?.close(); if (++misses > 1 || !live.source) { live.state = 'off'; tell(); } await wait(Math.min(60, 3 * 2 ** misses)); }
    }
  }

  // ---- earthquakes, from the US Geological Survey: [id, magnitude, place, seconds since 1970, latitude, longitude, depth in kilometres]
  const FEED = 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_', SEARCH = 'https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson', known = new Map(), tenth = v => Math.round(v * 10) / 10;
  async function usgs(url) {
    const r = await fetch(url, { signal: AbortSignal.timeout(25000) }); if (!r.ok) throw new Error('usgs ' + r.status); const d = await r.json(); if (d.metadata?.generated && Math.abs(d.metadata.generated - Date.now()) < 300000) clockOk = true;
    const got = (d.features || [d]).filter(f => f.properties.type === 'earthquake' && Number.isFinite(f.properties.mag)).map(f => { const p = f.properties, [lon, lat, depth] = f.geometry.coordinates; return [f.id, tenth(p.mag), p.place || 'an unknown place', Math.round(p.time / 1000), lat, lon, tenth(depth || 0)]; }); for (const q of got) known.set(q[0], q); return got;
  }
  /** the list of the last thirty days, or what the last day adds to it */
  async function recent(month) { const got = await usgs(FEED + (month ? 'month' : 'day') + '.geojson'), ids = new Set(got.map(q => q[0])); live.quakes = [...got, ...live.quakes.filter(q => !ids.has(q[0]))].sort((a, b) => b[3] - a[3]); }
  /** an earthquake by its name in the list, looked up if need be */
  const quake = async id => known.get(id) || (await usgs(`${SEARCH}&eventid=${encodeURIComponent(id)}`))[0];
  /** the strongest one between two moments */
  const strongest = async (from, to) => (await usgs(`${SEARCH}&orderby=magnitude&limit=1&minmagnitude=4.5&starttime=${iso(from)}&endtime=${iso(to)}`))[0];

  // ---- the archive: any earthquake since 1996, from stations all over the world, which come in one after the other
  const iso = t => new Date(t * 1000).toISOString().slice(0, 19), NETS = 'IU,II,IC,G,GE,CU,GT,CD,AU,US,CN,MN,PS,C,C1,NZ,AK,GB,WM,TW,MS,MY,IM,DK', recalled = new Map(), names = new Map(ALL.map(s => [s[0].split('_').slice(0, 2).join('_'), s[4]]));
  /** gives back a source as soon as it is known which stations were there; calls some() whenever more of them have arrived, and at the end */
  async function recall(q, some = () => {}) {
    if (recalled.has(q[0])) return recalled.get(q[0]); const from = q[3] - 180, to = Math.min(q[3] + 7800, live.now()), r = await fetch(`${ARCHIVE}station/1/query?format=text&level=channel&channel=LHZ&network=${NETS}&starttime=${iso(from)}&endtime=${iso(to)}`, { signal: AbortSignal.timeout(40000) }); if (!r.ok || r.status === 204) throw new Error('stations ' + r.status);
    const best = new Map(); for (const l of (await r.text()).split('\n')) { const p = l.split('|'); if (l[0] === '#' || p.length < 15 || !/^m\/s$/i.test(p[13]) || !(+p[11] > 1e4)) continue; const k = p[0] + '_' + p[1], loc = p[2].trim(), rank = loc === '00' ? 0 : loc ? 2 : 1; if (!(best.get(k)?.rank <= rank)) best.set(k, { k, net: p[0], sta: p[1], loc, rank, lat: +p[4], lon: +p[5], p: dir(+p[4], +p[5]), nm: 1e9 / +p[11] * (+p[9] > 0 ? -1 : 1) }); }
    // the one nearest to the earthquake first, then always the one that is furthest from all the others
    const L = [...best.values()], home = dir(q[4], q[5]), pick = []; if (L.length < 20) throw new Error('too few stations'); for (const c of L) c.d = -dot(c.p, home); let next = L.reduce((a, b) => (b.d < a.d ? b : a)); for (const c of L) c.d = -1; while (next && pick.length < MANY) { pick.push(next); next.in = true; let b = null; for (const c of L) { if (c.in) continue; c.d = Math.max(c.d, dot(c.p, next.p)); if (!b || c.d < b.d) b = c; } next = b; }
    const n = pick.length, reel = new Box.Reel(n), s = source(pick.map(c => [`${c.net}.${c.sta}.${c.loc}.LHZ`, c.lat, c.lon, names.get(c.k) || OTHERS[c.k] || `station ${c.sta}`]), reel, { quake: q, from, to, asked: n, there: 0, done: false }), box = new Tape(n, Math.ceil(to - from) + 400), at = new Map(pick.map((c, i) => [`${c.net}.${c.sta}.${c.loc}`, i])), jobs = []; for (let i = 0; i < n; i += 7) jobs.push(pick.slice(i, i + 7));
    recalled.set(q[0], s); if (recalled.size > 4) recalled.delete(recalled.keys().next().value);
    const body = j => 'quality=B\n' + j.map(c => `${c.net} ${c.sta} ${c.loc || '--'} LHZ ${iso(from - 100)} ${iso(to + 100)}`).join('\n') + '\n', fetchAll = async () => { for (let j; (j = jobs.shift());) { let b = null; for (let go = 0; go < 2 && !b; go++) try { const r = await fetch(ARCHIVE + 'dataselect/1/query', { method: 'POST', body: body(j), headers: { 'content-type': 'text/plain' }, signal: AbortSignal.timeout(70000) }); b = r.status === 204 ? new Uint8Array(0) : r.ok ? new Uint8Array(await r.arrayBuffer()) : null; } catch { /* once more, then without these seven */ } if (!b) continue;
      const got = new Set(); for (const q of records(b)) { const i = at.get(q.id.split('.').slice(0, 3).join('.')); if (i === undefined || Math.abs(q.rate - 1) > .01) continue; box.keep(i, Math.round(q.start), q.samples, pick[i].nm); got.add(i); } for (const i of got) rise(box, reel, i, from, to); s.there += got.size;
      const quiet = s.stations.map((_, i) => { const v = []; for (let k = Math.ceil(from / 4); k * 4 < q[3]; k++) { const h = Math.abs(reel.at(i, k)); if (h === h) v.push(h); } return v.length > 20 ? mid(v) : NaN; }), usual = mid(quiet.filter(v => v === v)); s.mute = new Set(quiet.flatMap((v, i) => (v < 1e-4 || v > Math.max(12 * usual, 2) ? [i] : []))); some(); } };
    s.whole = Promise.all(Array.from({ length: 5 }, fetchAll)).then(() => { s.done = true; if (!s.there) recalled.delete(q[0]); some(); }); return s;
  }

  // ---- the recordings that come with the page
  const takes = new Map();
  /** one of those in rec/ */
  async function take(slug) {
    if (takes.has(slug)) return takes.get(slug); if (!window.REC?.[slug]) await new Promise((done, no) => { const s = document.createElement('script'); s.src = `rec/${slug}.js`; s.onload = done; s.onerror = () => { s.remove(); no(new Error('not there')); }; document.head.append(s); });
    const r = window.REC[slug], part = await Box.open(Box.plain(r.file)), reel = new Box.Reel(part.head.n); reel.add(part); delete r.file;
    const s = source(r.stations, reel, { slug, quake: r.quake, from: part.head.t0, to: part.head.t0 + (part.head.steps - 1) * part.head.dt }); takes.set(slug, s); return s;
  }
  return { LAG, live, start, seaAt, recall, quake, strongest, take, source, forget };
})();
