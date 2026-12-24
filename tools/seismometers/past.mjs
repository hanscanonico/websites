// Turns the archived records of an earthquake into a recording the page can play, through the same filters as the live ones.
//   node tools/seismometers/past.mjs <usgs event id> <slug> [minutes=150] [kilometres between stations=125] [most stations=700]
// Writes solid-ground/rec/<slug>.js, a script because pages opened from a disk may not fetch files.
import { named } from './names.mjs';
import fs from 'node:fs';
import { records } from './mseed.mjs';
import { Slow, heightAt, pack, unpack, REACH } from './signal.mjs';
import { box } from './box.mjs';

const [, , id, slug, minutes = 150, km = 125, most = 700] = process.argv, STEP = 4, BEFORE = 180, rad = Math.PI / 180;
const say = (...a) => console.error(...a), iso = t => new Date(t * 1000).toISOString().slice(0, 19);
const quake = await fetch(`https://earthquake.usgs.gov/fdsnws/event/1/query?eventid=${id}&format=geojson`).then(r => r.json());
const { mag, place, time } = quake.properties, [lon, lat, depth] = quake.geometry.coordinates, origin = time / 1000;
const t0 = Math.floor((origin - BEFORE) / STEP) * STEP, steps = Math.ceil((minutes * 60 + BEFORE) / STEP), from = t0 - REACH - 30, to = t0 + steps * STEP + REACH + 30;
say(mag, place, iso(origin), 'depth', depth);

const HOSTS = ['service.earthscope.org', 'geofon.gfz.de', 'ws.resif.fr', 'www.orfeus-eu.org', 'webservices.ingv.it'];
const found = (await Promise.all(HOSTS.map(async host => {
  try {
    const r = await fetch(`https://${host}/fdsnws/station/1/query?cha=LHZ&level=channel&format=text&starttime=${iso(from)}&endtime=${iso(to)}`, { signal: AbortSignal.timeout(100e3) }); if (r.status !== 200) { say(host, r.status); return []; }
    const names = {}; const rs = await fetch(`https://${host}/fdsnws/station/1/query?cha=LHZ&level=station&format=text&starttime=${iso(from)}&endtime=${iso(to)}`, { signal: AbortSignal.timeout(100e3) }); for (const l of (await rs.text()).split('\n')) { const p = l.split('|'); if (p.length > 5) names[p[0] + '.' + p[1]] = p[5]; }
    return (await r.text()).split('\n').map(l => l.split('|')).filter(p => p.length > 15 && p[0][0] !== '#' && /^m\/s$/i.test(p[13]) && +p[11] && !/^(SY|XX|XV)$/.test(p[0]))
      .map(p => ({ host, net: p[0], sta: p[1], loc: p[2] === '--' ? '' : p[2].trim(), cha: p[3], lat: +p[4], lon: +p[5], scale: +p[11] * (+p[9] > 0 ? -1 : 1), name: names[p[0] + '.' + p[1]] || '' }));
  } catch (e) { say(host, e.message); return []; }
}))).flat();
const GOOD = { IU: 0, II: 0, G: 0, IC: 0, GE: 1, CU: 1, GT: 1, PS: 1, TA: 2, US: 2, AU: 2, CN: 2 }, cost = s => (GOOD[s.net] ?? 4) * 10 + HOSTS.indexOf(s.host) + (s.loc === '00' || !s.loc ? 0 : 1);
const dir = s => [Math.cos(s.lat * rad) * Math.cos(s.lon * rad), Math.cos(s.lat * rad) * Math.sin(s.lon * rad), Math.sin(s.lat * rad)], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], home = dir({ lat, lon });
found.sort((a, b) => cost(a) - cost(b)); say(found.length, 'channels at that time');

const fetched = new Map(); // host → id → records
async function load(list) {
  for (const host of HOSTS) {
    const mine = list.filter(s => s.host === host);
    const lots = []; for (let i = 0; i < mine.length; i += 60) lots.push(mine.slice(i, i + 60));
    for (let i = 0; i < lots.length; i += 3) await Promise.all(lots.slice(i, i + 3).map(async lot => {
      const body = lot.map(s => `${s.net} ${s.sta} ${s.loc || '--'} ${s.cha} ${iso(from)} ${iso(to)}`).join('\n') + '\n';
      try { const r = await fetch(`https://${host}/fdsnws/dataselect/1/query`, { method: 'POST', body, headers: { 'Content-Type': 'text/plain' }, signal: AbortSignal.timeout(110e3) }); if (r.status !== 200) return say(host, 'data', r.status);
        for (const rec of records(Buffer.from(await r.arrayBuffer()))) { const k = host + ' ' + rec.id; if (!fetched.has(k)) fetched.set(k, []); fetched.get(k).push(rec); } } catch (e) { say(host, e.message); }
    }));
  }
}
const mid = a => { const b = [...a].filter(Number.isFinite).sort((x, y) => x - y); return b.length ? b[b.length >> 1] : NaN; };
function follow(s) { // one station's heights, or nothing if too much is missing
  const recs = fetched.get(`${s.host} ${[s.net, s.sta, s.loc, s.cha].join('.')}`); if (!recs) return null;
  const one = new Map(), slow = new Slow(s.scale); for (const r of recs.sort((a, b) => a.start - b.start)) if (r.rate === 1) for (let i = 0; i < r.samples.length; i++) one.set(Math.round(r.start / 1000 + i), r.samples[i] * 1e9 / s.scale); else slow.add(r, (t, v) => one.set(t, v));
  let last = NaN; for (let t = Math.floor(from); t <= to; t++) if (one.has(t)) { if (t - last > 1 && t - last < 4) for (let u = last + 1; u < t; u++) one.set(u, one.get(last) + (one.get(t) - one.get(last)) * (u - last) / (t - last)); last = t; }
  const h = new Float64Array(steps); let holes = 0; for (let k = 0; k < steps; k++) { h[k] = heightAt(t => one.has(t) ? one.get(t) : NaN, t0 + k * STEP); if (h[k] !== h[k]) holes++; }
  if (holes > steps * .2) return null;
  const d = Math.acos(Math.max(-1, Math.min(1, dot(dir(s), home)))) / rad, first = Math.floor((BEFORE + Math.min(60 + d * 9, 700)) / STEP); // well before the first waves have arrived
  return { ...s, h, d, noise: mid(h.subarray(0, Math.max(30, Math.min(first, BEFORE / STEP + 20))).map(Math.abs)), top: h.reduce((m, v) => (Math.abs(v) > m ? Math.abs(v) : m), 0) };
}

const kept = [], tried = new Set();
for (let round = 0; round < 3; round++) { // what turns out to be missing or broken leaves room for a neighbour
  const near = Math.cos(km / 6371), take = []; for (const s of found) { const p = dir(s), key = s.net + '.' + s.sta; if (tried.has(key) || kept.length + take.length >= most) continue; if ([...kept, ...take].every(o => dot(o.p ??= dir(o), p) < near)) { take.push(s); tried.add(key); } }
  if (!take.length) break; say('round', round + 1, 'asking for', take.length); await load(take);
  const got = take.map(follow).filter(Boolean); kept.push(...got);
  // compare each with the stations at a similar distance: amplitudes there differ by a factor of a few, not of a dozen
  for (let i = kept.length - 1; i >= 0; i--) { const s = kept[i], peers = kept.filter(o => o !== s && Math.abs(o.d - s.d) < 6), m = mid(peers.map(o => o.top)), q = mid(kept.map(o => o.noise)); if (peers.length > 4 && (s.top > 9 * m || s.top < m / 9) || s.noise > Math.max(25 * q, 3000) || s.noise > s.top / 4 || s.top === 0) kept.splice(i, 1); }
  say('kept', kept.length);
}
kept.sort((a, b) => a.d - b.d); const n = kept.length, rows = new Int16Array(n * steps); kept.forEach((s, i) => s.h.forEach((v, k) => { rows[i * steps + k] = pack(v); }));
const file = box({ t0, dt: STEP, steps, n }, rows), r4 = x => Math.round(x * 1e4) / 1e4;
fs.mkdirSync(new URL('../../solid-ground/rec/', import.meta.url), { recursive: true });
fs.writeFileSync(new URL(`../../solid-ground/rec/${slug}.js`, import.meta.url), `(window.REC ??= {})[${JSON.stringify(slug)}] = {\n"quake": ${JSON.stringify([id, Math.round(mag * 10) / 10, place, Math.round(origin * 10) / 10, r4(lat), r4(lon), Math.round(depth * 10) / 10])},\n"stations": [\n${kept.map(s => JSON.stringify([[s.net, s.sta, s.loc, s.cha].join('.'), r4(s.lat), r4(s.lon), named(s.name, s.lat, s.lon)])).join(',\n')}\n],\n"file": "${file.toString('base64')}"\n};\n`);
say(n, 'stations,', steps, 'steps,', Math.round(file.length / 1024), 'KB packed; highest', kept.map(s => s.top).sort((a, b) => b - a).slice(0, 3).map(v => (v / 1e6).toFixed(2) + ' mm').join(', '), '; middle station', (mid(kept.map(s => s.top)) / 1000).toFixed(1), 'um; noise', (mid(kept.map(s => s.noise)) / 1000).toFixed(3), 'um');
