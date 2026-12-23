// The service behind Any year now: asks some three thousand radio stations what they play, looks up the year of every song, and tells the page.
import fs from 'node:fs'; import path from 'node:path'; import http from 'node:http'; import zlib from 'node:zlib'; import { createHash } from 'node:crypto'; import { pipeline } from 'node:stream/promises'; import { pathToFileURL } from 'node:url';
import { Catalogue, dated } from './songs.mjs'; import { Asker, inside, alike } from './ask.mjs'; import { Air, DAY, HOUR } from './air.mjs';
const FIELDS = ['id', 'uuid', 'name', 'cc', 'place', 'la', 'lo', 'tz', 'stream', 'open', 'home', 'kind', 'ask', 'mount', 'era'];
export const list = file => fs.readFileSync(file, 'utf8').trim().split('\n').slice(1).map(l => { const v = l.split('\t'); return Object.fromEntries(FIELDS.map((f, k) => [f, f === 'la' || f === 'lo' ? v[k] ? +v[k] : null : v[k] || ''])); });

/** what is in a file, line by line, from a byte on; a line that breaks off is skipped. They come in heaps, because there can be millions. */
async function* lines(file, start = 0) { let rest = ''; const read = l => l.flatMap(s => { try { return [JSON.parse(s)]; } catch { return []; } }); for await (const b of fs.createReadStream(file, { start, encoding: 'utf8', highWaterMark: 1 << 20 })) { const l = (rest + b).split('\n'); rest = l.pop(); yield read(l); } yield read([rest]); }

/** The diary: one line per change, a file per day. After five days a file is packed, after two months it goes. */
export class Diary {
  constructor(dir, stations) { this.dir = dir; this.at = new Map(stations.map((s, i) => [s.id, i])); this.S = stations; this.t = this.sick = 0; fs.mkdirSync(dir, { recursive: true }); }
  files() { return fs.readdirSync(this.dir).filter(f => f.endsWith('.ndjson')).sort(); }
  write(i, t, text, song, len) { this.t = Math.max(this.t, t); if (this.t < this.sick) return; const day = new Date(this.t * 1000).toISOString().slice(0, 10) + '.ndjson';
    if (day !== this.day) { this.file?.end(); const p = path.join(this.dir, day); this.day = day; this.size = fs.existsSync(p) ? fs.statSync(p).size : 0; const f = this.file = fs.createWriteStream(p, { flags: 'a' }).on('error', e => { console.error('diary', e.message); if (this.file === f) { this.file = this.day = null; this.sick = this.t + 60; } }); this.clear(t).catch(e => console.error('diary', e.message)); }
    const id = this.S[i].id, l = Buffer.from(JSON.stringify(song ? [t, id, text, song.artist, song.title, song.year, song.month, len] : text ? [t, id, text] : [t, id]) + '\n'); this.size += l.length; this.file.write(l); }
  /** the place where the next line will be */
  get mark() { if (this.file) return [this.day, this.size]; const f = this.files().at(-1); return f ? [f, fs.statSync(path.join(this.dir, f)).size] : ['', 0]; }
  /** hands over what happened, in order: since the time `from`, and only what comes after a mark */
  async read(from, take, [day, byte] = ['', 0]) { let n = 0; const first = day || new Date(from * 1000).toISOString().slice(0, 10); for (const f of this.files()) if (f >= first) for await (const heap of lines(path.join(this.dir, f), f === day ? byte : 0)) for (const [t, id, text, artist, title, year, month, len] of heap) { const i = this.at.get(id); if (i === undefined || t < from) continue; take(i, t, text || '', year ? { artist, title, year, month, length: len } : null, len); n++; } return n; }
  async clear(t) { for (const f of fs.readdirSync(this.dir)) { const age = t / DAY - Date.parse(f.slice(0, 10)) / DAY / 1000, p = path.join(this.dir, f); if (f.endsWith('.ndjson') && age > 5) { await pipeline(fs.createReadStream(p), zlib.createGzip(), fs.createWriteStream(p + '.new')); fs.renameSync(p + '.new', p + '.gz'); fs.unlinkSync(p); } else if (age > 60) fs.unlinkSync(p); } }
  close() { return new Promise(ok => this.file ? this.file.end(ok) : ok()); }
}

/** Answers the page. `it.air` is missing for the first seconds, until everything is remembered. */
export function serve({ stations, it, asker, clock = Date.now }) {
  const secs = () => Math.round(clock() / 1000), at = new Map(stations.map((s, i) => [s.id, i])), kept = new Map(), v = createHash('md5').update(JSON.stringify(stations)).digest('hex').slice(0, 8), told = JSON.stringify({ v, s: stations.map(s => [s.id, s.name, s.cc, s.place, s.tz, s.stream, s.open ? 1 : 0]) }); let turns = 0, second = 0;
  // the big answers are made once and given to all who ask within the next seconds
  const keep = (k, seconds, make) => { const o = kept.get(k), t = clock(); if (o && t - o.at < seconds * 1000) return o; const text = Buffer.from(typeof make === 'string' ? make : JSON.stringify(make())), n = { at: t, text, zip: zlib.gzipSync(text, { level: 6 }), seconds }; kept.set(k, n); if (kept.size > 120) kept.delete(kept.keys().next().value); return n; };
  const one = i => { const { air } = it, o = air.on[i], s = stations[i]; return { t: secs(), id: s.id, i, home: s.home, uuid: s.uuid, quiet: air.mute.has(i), text: o?.text || '', song: o?.song ? air.row(i).slice(1) : null }; };
  const routes = {
    up: ({ air }) => ({ text: { ok: true, v, stations: stations.length, on: air.on.filter(Boolean).length, known: air.on.filter(o => o?.song).length, mute: air.mute.size, asked: asker?.asked, failed: asker?.failed, changes: asker?.changes }, seconds: 0 }),
    now: ({ air }) => keep('now', 10, () => ({ v, ...air.now(secs()) })),
    since: ({ air }, [b]) => { const n = +b, t = secs(); if (!/^\d{1,10}$/.test(b || '')) return null; return air.since(n, t) && keep('b' + n, 1200, () => air.since(n, t)); },
    stations: () => keep('stations', 3600, told),
    story: ({ air }) => keep('story', 240, () => air.story(secs())),
    songs: ({ air }) => keep('songs', 900, () => air.known(secs())),
    // the country a visitor comes from, as Cloudflare tells it with every request; it is not written down
    here: (_, __, req) => ({ text: { gb: req.headers['cf-ipcountry'] === 'GB' }, seconds: 0 }),
    on: async (_, [id]) => { const i = at.get(id); if (i === undefined) return null; const t = Math.floor(clock() / 1000); if (t !== second) { second = t; turns = 0; } if (asker && turns++ < 12) await Promise.race([asker.hear(i), new Promise(r => setTimeout(r, 6000).unref())]); return { text: one(i), seconds: 6 }; },
  };
  return http.createServer(async (req, res) => {
    const say = (status, o = { text: { error: 'not there' }, seconds: 0 }) => { const text = Buffer.isBuffer(o.text) ? o.text : Buffer.from(JSON.stringify(o.text)), zip = /\bgzip\b/.test(req.headers['accept-encoding'] || '') && o.zip, out = zip || text; res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'content-length': out.length, 'access-control-allow-origin': '*', 'cache-control': o.seconds ? `public, max-age=${o.seconds}` : 'no-store', vary: 'accept-encoding', ...(zip ? { 'content-encoding': 'gzip' } : {}) }); res.end(req.method === 'HEAD' ? undefined : out); };
    if (req.method !== 'GET' && req.method !== 'HEAD') return say(405); if (!it.air) return say(503);
    try { const [, first, ...rest] = decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/\.json$/, '').split('/'), o = Object.hasOwn(routes, first) ? await routes[first](it, rest, req) : null; o ? say(200, o) : say(404); } catch (e) { if (!(e instanceof URIError)) console.error(String(req.url).slice(0, 80), e); say(e instanceof URIError ? 404 : 500); }
  });
}

/** Station after station, about once a day each: does its stream still carry the title of its status page? Two times no, and it is left out until the answer is yes again. */
export async function check({ stations, air, state, clock = Date.now, listen = inside }) {
  const t = clock() / 1000, due = state.again.findIndex(a => a[1] < t); let i = -1; if (due >= 0) [[i]] = state.again.splice(due, 1); else for (let k = 0; k < 60 && i < 0; k++) { state.at = (state.at + 1) % stations.length; const o = air.on[state.at]; if (!/laut|icy|dated/.test(stations[state.at].kind) && o && t - o.t > 25) i = state.at; } if (i < 0) return;
  const heard = await listen(stations[i].stream), o = air.on[i], id = stations[i].id; if (!o) return; if (heard !== null && alike(heard, o.text)) { delete state.wrong[id]; air.silence(i, false, Math.round(clock() / 1000)); return; }
  state.wrong[id] = Math.min(9, (state.wrong[id] || 0) + 1); if (state.wrong[id] >= (heard ? 2 : 3)) air.silence(i, true, Math.round(clock() / 1000)); else state.again.push([i, t + 700]);
}

/** The whole service: remembers, asks, answers, and writes down once an hour what it must not forget. After a restart it goes on from there with the diary; without that, it reads the diary of three days. */
export async function run({ data, stations, songs, port = 8080, clock = Date.now, fetch, listen }) {
  const t0 = Date.now(), now = () => Math.round(clock() / 1000), at = f => path.join(data, f), load = (f, none) => { try { return JSON.parse(fs.readFileSync(at(f))); } catch { return none; } }, it = { air: null }, diary = new Diary(at('diary'), stations), kept = load('wrong.json', {}), state = { at: Math.floor(Math.random() * stations.length), again: [], wrong: kept.wrong || {} }, out = new Set(kept.out);
  const fresh = () => { const a = new Air(stations); stations.forEach((s, i) => { if (out.has(s.id)) a.mute.add(i); }); return a; };
  const asker = new Asker(stations, (i, t, text, length) => { const { air } = it, song = text ? dated(songs.song, text, stations[i]) : null, o = air.on[i]; if (o && o.text === text && Math.abs(o.t - t) < 1200) return o.len; const len = length || song?.length || 0; air.take(i, t, text, song, len, now()); diary.write(i, t, text, song, len); return len; }, { clock, fetch, listen });
  const server = serve({ stations, it, asker, clock }).listen(port);
  let air = fresh(), mark = null, whole = false; try { for await (const heap of lines(at('state.ndjson'))) for (const v of heap) if (v[0] === 'mark') mark = v.slice(1); else whole = air.unpack(v); } catch (e) { if (e.code !== 'ENOENT') console.error('state', e.message); }
  const from = now() - 3 * DAY; if (!whole || !mark) { air = fresh(); mark = undefined; for (const [k, all, f, y] of load('hours.json', [])) if (k * HOUR < from - HOUR) air.hours.set(k, { all, feast: f, years: Uint32Array.from(y) }); }
  const n = await diary.read(mark ? 0 : from, (i, t, text, song, len) => air.take(i, t, text, song, len), mark); if (air.hours.size) air.first = Math.min(air.first || Infinity, Math.min(...air.hours.keys()) * HOUR); air.sweep(now()); it.air = air; asker.start();
  console.log(stations.length, 'stations,', songs.N.toLocaleString('en'), 'songs,', mark ? 'the state of the last hour' : 'no state', 'and', n, 'lines of the diary in', ((Date.now() - t0) / 1000).toFixed(1), 's');
  const put = (f, some) => { const d = fs.openSync(at(f + '.new'), 'w'); try { let l = []; for (const v of some) if (l.push(JSON.stringify(v)) > 4000) { fs.writeSync(d, l.join('\n') + '\n'); l = []; } fs.writeSync(d, l.join('\n') + '\n'); } finally { fs.closeSync(d); } fs.renameSync(at(f + '.new'), at(f)); }, safe = f => () => { try { f(); } catch (e) { console.error('not saved', e.message); } };
  const small = safe(() => { put('hours.json', [[...air.hours].map(([k, h]) => [k, h.all, h.feast, [...h.years]])]); put('wrong.json', [{ wrong: state.wrong, out: [...air.mute].map(i => stations[i].id) }]); }), all = safe(() => { small(); put('state.ndjson', (function* () { yield ['mark', ...diary.mark]; yield* air.pack(); })()); });
  const timers = [setInterval(() => air.sweep(now()), 5000), setInterval(() => check({ stations, air, state, clock, listen }).catch(e => console.error('check', e)), 27e3), setInterval(small, 6e5), setInterval(all, 36e5), setInterval(() => { console.log(new Date().toISOString().slice(0, 16), 'asked', asker.asked, 'failed', asker.failed, 'changes', asker.changes, 'on', air.on.filter(Boolean).length, 'known', air.on.filter(o => o?.song).length, 'left out', air.mute.size, 'memory', Math.round(process.memoryUsage().rss / 1e6)); asker.asked = asker.failed = asker.changes = 0; }, 3e5)];
  return { server, asker, air, async stop() { asker.stop(); timers.forEach(clearInterval); server.close(); server.closeAllConnections(); all(); await diary.close(); } };
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const data = process.env.DATA || '/data', songs = (() => { try { return Catalogue(process.env.CATALOGUE || path.join(data, 'catalogue')); } catch (e) { console.error('No catalogue of songs, so no song has a year. server/radio/renew makes one.', e.message); return { song: () => null, N: 0 }; } })();
  const going = run({ data, songs, stations: list(process.env.STATIONS || path.join(import.meta.dirname, 'stations.tsv')), port: +process.env.PORT || 8080 }); for (const s of ['SIGTERM', 'SIGINT']) process.on(s, async () => { await (await going).stop(); process.exit(0); });
}
