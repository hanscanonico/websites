// Listens to seismometers all over the world and writes down how high the ground stands under each of them, every four seconds.
// It only writes files; the web server hands them out. In OUT:
//   now.json                      what is the newest, checked by open pages every few seconds
//   stations-<list>.json          where the stations stand
//   tail.bin                      the last eighteen minutes, for a page that opens
//   live/<block>.bin              twenty seconds each, for the last twenty minutes
//   parts/<yyyy-mm-dd>/<hhmm>.bin ten minutes each, kept, with the sea's share at the end
//   pulse.json                    the restlessness of the whole planet, minute by minute
//   quakes.json                   earthquakes, from the USGS
// In OWN: the one-second speeds, an hour a file, and what is needed to go on after a restart.
import fs from 'node:fs';
import path from 'node:path';
import { line } from './seedlink.mjs';
import { Slow, SLOW, SEA, REACH, pack, unpack } from './signal.mjs';
import { box, unbox } from './box.mjs';

const OUT = process.env.OUT || 'data/out', OWN = process.env.OWN || 'data/own';
const { list, stations } = JSON.parse(fs.readFileSync(new URL('./stations.json', import.meta.url)));
const n = stations.length, index = new Map(stations.map((s, i) => [s[0], i]));
const STEP = 4, LATE = 135, BLOCK = 5, PART = 150, PARTLATE = LATE + 150, HOLD = 7200, DAYS = 14; // seconds, seconds, steps, steps, seconds, seconds, days
const sec = () => Date.now() / 1000, log = (...a) => console.log(new Date().toISOString().slice(0, 19), ...a);
const put = (name, data, root = OUT) => { const f = path.join(root, name); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f + '.new', data); fs.renameSync(f + '.new', f); };
const get = (name, other, root = OUT) => { try { return JSON.parse(fs.readFileSync(path.join(root, name))); } catch { return other; } };
const stamp = t => { const s = new Date(t * 1000).toISOString(); return s.slice(0, 10) + '/' + s.slice(11, 13) + s.slice(14, 16); };

// ---- one value a second and station, for the last two hours
const speed = new Float32Array(n * HOLD).fill(NaN), newest = new Float64Array(n), slow = stations.map(s => new Slow(s[5]));
const keep = (i, t, v) => {
  if (t <= newest[i] - HOLD || t > sec() + 60) return;
  if (t > newest[i]) { for (let u = Math.max(newest[i] + 1, t - HOLD + 1); u < t; u++) speed[i * HOLD + u % HOLD] = NaN; newest[i] = t; }
  speed[i * HOLD + t % HOLD] = v;
};
const win = new Float64Array(2 * REACH + 1);
/** the height at a second; a gap of up to twelve seconds is bridged with a straight line */
const height = (i, t, kernel) => {
  if (newest[i] < t + REACH || newest[i] - HOLD >= t - REACH) return NaN;
  const row = i * HOLD; let sum = 0, last = -1;
  for (let k = 0; k < win.length; k++) {
    const v = win[k] = speed[row + (t - REACH + k) % HOLD];
    if (v === v) { if (last >= 0 && k - last > 1) { if (k - last > 13) return NaN; for (let j = last + 1; j < k; j++) win[j] = win[last] + (v - win[last]) * (j - last) / (k - last); } else if (last < 0 && k > 3) return NaN; last = k; }
  }
  if (last < win.length - 4) return NaN;
  for (let k = 0; k < win.length; k++) if (win[k] === win[k]) sum -= kernel[k] * win[k];
  return sum;
};

// ---- after a restart: take up the thread
const tail = path.join(OWN, 'tail.bin'); let step = Math.floor((sec() - LATE) / STEP), since = 0, numbers = new Map(); // numbers: of the last packet from each station
try {
  const b = fs.readFileSync(tail), len = b.readUInt32LE(0), h = JSON.parse(b.toString('utf8', 4, 4 + len));
  if (h.list === list && h.n === n && sec() - h.at < 5400) { newest.set(h.newest); speed.set(new Float32Array(b.buffer.slice(b.byteOffset + 4 + len, b.byteOffset + 4 + len + speed.byteLength))); step = Math.floor((h.step + 1) / 5) * 5 - 1; since = h.at; numbers = new Map(h.numbers); log('went away', Math.round(sec() - h.at), 'seconds ago'); }
} catch { /* a first start */ }
const leave = () => {
  const h = Buffer.from(JSON.stringify({ list, n, at: Math.floor(sec()), step, newest: [...newest], numbers: [...numbers] }));
  const head = Buffer.alloc(4 + Math.ceil(h.length / 4) * 4, 32); head.writeUInt32LE(head.length - 4, 0); h.copy(head, 4);
  put('tail.bin', Buffer.concat([head, Buffer.from(speed.buffer)]), OWN);
};
for (const s of ['SIGTERM', 'SIGINT']) process.on(s, () => { leave(); process.exit(0); });

// ---- the lines
let odd = 0; const hosts = [...new Set(stations.map(s => s[4]))];
const lines = hosts.map(host => line({ host, log, last: numbers, heard: since * 1000, stations: stations.filter(s => s[4] === host).map(s => { const [net, sta, loc, cha] = s[0].split('.'); return { net, sta, loc, cha, id: s[0] }; }),
  onRecord(r) { const i = index.get(r.id); if (i === undefined) { odd++; return; } slow[i].add(r, (t, v) => keep(i, t, v)); } }));

// ---- frames, blocks, parts
const TAIL = 270, FRAMES = 2 * PART, tall = new Int16Array(n * FRAMES).fill(-32768), began = sec();
const rows = (from, steps) => { const a = new Int16Array(n * steps); for (let i = 0; i < n; i++) for (let k = 0; k < steps; k++) a[i * steps + k] = tall[i * FRAMES + (from + k) % FRAMES]; return a; };
const pulse = get('pulse.json', { minute: { t0: 0, mid: [], top: [] }, ten: { t0: 0, mid: [], top: [], sea: [] } }), KEPT = 2880;
const add = (o, t, dt, max, values) => { // appends one reading to a row of readings `dt` seconds apart, with holes where nothing was heard
  if (!o.mid.length || t < o.t0) { o.t0 = t; for (const k of Object.keys(values)) o[k] = []; }
  const at = (t - o.t0) / dt; for (const k of Object.keys(values)) { while (o[k].length < at) o[k].push(null); o[k][at] = values[k]; }
  const over = o.mid.length - max; if (over > 0) { for (const k of Object.keys(values)) o[k].splice(0, over); o.t0 += over * dt; }
};
const near = stations.map((s, i) => { const r = Math.PI / 180, d = o => Math.sin(s[1] * r) * Math.sin(o[1] * r) + Math.cos(s[1] * r) * Math.cos(o[1] * r) * Math.cos((s[2] - o[2]) * r); return stations.map((o, j) => [d(o), j]).filter(x => x[1] !== i).sort((a, b) => b[0] - a[0]).slice(0, 9).map(x => x[1]); });
const mid = a => { const b = a.filter(Number.isFinite).sort((x, y) => x - y); return b.length ? b[b.length >> 1] : NaN; }, um = v => Math.round(v / 10) / 100; // nanometres to micrometres with two decimals
const usual = new Float64Array(n).fill(NaN); let mute = get('now.json', {}).mute || [], sending = 0;

function minute(k) { // k: the last step of a minute
  const top = []; for (let i = 0; i < n; i++) { let m = NaN; for (let j = k - 14; j <= k; j++) { const v = Math.abs(unpack(tall[i * FRAMES + j % FRAMES])); if (v === v && !(m > v)) m = v; } if (m === m && !mute.includes(i)) top.push(m); }
  top.sort((a, b) => a - b); if (top.length > n / 10) add(pulse.minute, (k - 14) * STEP, 60, KEPT, { mid: um(top[top.length >> 1]), top: um(top[Math.floor(top.length * .9)]) });
}
function part(p) { // written a little later than the frames were, so that late arrivals are in it
  const from = p * PART, t0 = from * STEP, a = new Int16Array(n * PART), sea = new Int16Array(n), level = new Float64Array(n), seas = [];
  for (let i = 0; i < n; i++) {
    const seen = []; for (let k = 0; k < PART; k++) { const v = height(i, t0 + k * STEP, SLOW); a[i * PART + k] = pack(v); if (v === v) seen.push(Math.abs(v)); }
    level[i] = seen.length > PART / 3 ? mid(seen) : NaN; if (level[i] === level[i]) usual[i] = usual[i] === usual[i] ? usual[i] * .9 + level[i] * .1 : level[i];
    let s = 0, m = 0; for (let t = t0; t < t0 + PART * STEP; t += 2) { const v = height(i, t, SEA); if (v === v) { s += v * v; m++; } } const r = m > 100 ? Math.sqrt(s / m) : NaN; sea[i] = pack(r); seas.push(r);
  }
  // an instrument that has long been far louder than all its neighbours, or that never moves at all, has something wrong with it
  mute = stations.flatMap((_, i) => { const m = mid(near[i].map(j => usual[j])); return usual[i] < 1 || usual[i] > Math.max(12 * m, 4000) ? [i] : []; });
  const ok = [...level].filter((v, i) => v === v && !mute.includes(i)).sort((x, y) => x - y);
  if (ok.length > n / 10) add(pulse.ten, t0, 600, 1e6, { mid: um(mid(ok)), top: um(ok[Math.floor(ok.length * .9)]), sea: um(mid(seas.filter((_, i) => !mute.includes(i)))) });
  put(`parts/${stamp(t0)}.bin`, box({ list, t0, dt: STEP, steps: PART, n, mute }, a, sea)); put('pulse.json', JSON.stringify(pulse));
  if ((t0 + 600) % 3600 === 0) hour(t0 + 600 - 3600);
}
function hour(t0) { // the one-second speeds, for ourselves
  const a = new Int16Array(n * 3600); for (let i = 0; i < n; i++) for (let k = 0; k < 3600; k++) { const t = t0 + k; a[i * 3600 + k] = pack(t <= newest[i] && t > newest[i] - HOLD ? speed[i * HOLD + t % HOLD] : NaN, 20, 256); }
  put(`speed/${stamp(t0)}.bin`, box({ list, t0, dt: 1, steps: 3600, n, fine: 256 }, a), OWN);
  const old = new Date((t0 - DAYS * 86400) * 1000).toISOString().slice(0, 10), big = quakes.filter(q => q[1] >= 5.5);
  for (const d of fs.readdirSync(path.join(OWN, 'speed'))) if (d < old) for (const f of fs.readdirSync(path.join(OWN, 'speed', d))) { const t = Date.parse(`${d}T${f.slice(0, 2)}:00:00Z`) / 1000; if (!big.some(q => q[3] < t + 3600 && q[3] + 10800 > t)) fs.unlinkSync(path.join(OWN, 'speed', d, f)); }
}

let nextPart = Math.floor((step + 1) / PART), blockDone = 0;
const tick = () => {
  if (sec() < began + (since ? 45 : 20)) return; // let what was missed come in first
  for (let done = 0; (step + 1) * STEP + LATE <= sec() && done < 60; done++) {
    step++; const t = step * STEP; sending = 0; for (let i = 0; i < n; i++) { const v = height(i, t, SLOW); tall[i * FRAMES + step % FRAMES] = pack(v); if (v === v) sending++; }
    if (step % 15 === 14) minute(step);
    if (step % BLOCK === BLOCK - 1) {
      const b = (step - BLOCK + 1) / BLOCK; put(`live/${b}.bin`, box({ list, t0: b * BLOCK * STEP, dt: STEP, steps: BLOCK, n }, rows(step - BLOCK + 1, BLOCK))); blockDone = b;
      put('tail.bin', box({ list, t0: (step - TAIL + 1) * STEP, dt: STEP, steps: TAIL, n, mute }, rows(step - TAIL + 1, TAIL)));
      const f = path.join(OUT, 'live', b - 70 + '.bin'); if (fs.existsSync(f)) fs.unlinkSync(f);
      if (b % 3 === 2) put('pulse.json', JSON.stringify(pulse));
      state();
    }
  }
  while ((nextPart + 1) * PART * STEP + PARTLATE <= sec()) { if (nextPart * PART * STEP >= Math.floor(sec()) - HOLD + 900) part(nextPart); nextPart++; state(); }
};
const first = get('now.json', {}).first || nextPart * PART * STEP;
const state = () => put('now.json', JSON.stringify({ now: Math.round(sec()), list, block: blockDone, part: (nextPart - 1) * PART * STEP, first, stations: n, sending, mute, quakes: heard, lines: lines.map(l => [l.state.host, l.state.open ? 1 : 0, l.state.wanted]) }));
put(`stations-${list}.json`, JSON.stringify({ list, stations: stations.map(s => s.slice(0, 4)) }));

// ---- earthquakes: every strong one, and the last week's moderate ones
let quakes = get('quakes.json', { quakes: [] }).quakes, heard = 0;
const FEED = 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_';
async function ask(span, seconds) {
  try {
    const r = await fetch(FEED + span + '.geojson', { signal: AbortSignal.timeout(30e3) }); if (!r.ok) return; const d = await r.json(), from = sec() - seconds;
    const got = d.features.filter(f => f.properties.type === 'earthquake' && Number.isFinite(f.properties.mag)).map(f => { const p = f.properties, [lon, lat, depth] = f.geometry.coordinates; return [f.id, Math.round(p.mag * 10) / 10, p.place || 'Unknown place', Math.round(p.time / 1000), lat, lon, Math.round(depth * 10) / 10]; });
    const next = [...got, ...quakes.filter(q => q[3] < from && !got.some(g => g[0] === q[0]) && (q[1] >= 5.5 || q[3] > sec() - 8 * 86400))].sort((a, b) => b[3] - a[3]);
    if (JSON.stringify(next) !== JSON.stringify(quakes)) { quakes = next; put('quakes.json', JSON.stringify({ from: 'USGS', quakes })); } heard = Math.round(sec());
  } catch (e) { log('usgs', e.message); }
}
ask('month', 30 * 86400); setInterval(() => ask('day', 86000), 60e3);
setInterval(tick, 1000);
setInterval(() => log('frame', stamp(step * STEP), 'with', sending, 'of', n, 'stations;', lines.map(l => `${l.state.host.split('.')[1]} ${l.state.open ? '' : 'CLOSED '}${Math.round(l.state.bytes / 1e6)} MB bad ${l.state.bad} refused ${l.state.refused}`).join(', '), '; unknown', odd, '; memory', Math.round(process.memoryUsage().rss / 1e6), 'MB'), 300e3);
