// Chooses which seismometers to listen to: every public one that is sending now, thinned out so that neighbours are at least so many kilometres apart.
//   node server/ground/choose.mjs [kilometres] > server/ground/stations.json
// Order matters: recordings refer to stations by their place in the list, so a new list gets a new number.
import { named } from './names.mjs';
import net from 'node:net';

const KM = +(process.argv[2] || 125), LIST = 1, day = new Date().toISOString().slice(0, 10), say = (...a) => console.error(...a);
const HOSTS = { // the servers, best first, with the service that knows where their stations stand and how sensitive they are
  'rtserve.earthscope.org': 'service.earthscope.org', 'geofon.gfz.de': 'geofon.gfz.de', 'rtserve.resif.fr': 'ws.resif.fr',
  'eida.orfeus-eu.org': 'www.orfeus-eu.org', 'link.geonet.org.nz': 'service.geonet.org.nz', 'auspass.edu.au': 'auspass.edu.au',
};
const GOOD = { IU: 0, II: 0, G: 0, IC: 0, GE: 1, CU: 1, GT: 1, PS: 1, AU: 2, CN: 2, US: 2, C1: 3, AK: 3, NZ: 3 };
const now = Date.now(), found = [];
const keep = (host, n, s, loc, cha, end) => { if (/^[BHM]HZ$/.test(cha) && now - end < 240e3) found.push({ host, net: n, sta: s, loc, cha, age: (now - end) / 1000 }); };

/** some servers answer over http … */
const byWeb = async host => { for (const q of ['B_H_Z', 'H_H_Z', '_BHZ', '_HHZ']) for (let go = 1; go < 4; go++) try {
  const r = await fetch(`http://${host}:18000/streams?match=${q}`, { signal: AbortSignal.timeout(40e3) }); if (!r.ok) break;
  for (const l of (await r.text()).split('\n')) { const p = l.trim().split(/\s+/), m = p.length > 2 && (p[0].match(/^FDSN:(\w+)_(\w+)_(\w*)_(\w)_(\w)_(\w)/) || p[0].match(/^(\w+?)_(\w+?)_(\w*)_(\w)(\w)(\w)\//)); if (m) keep(host, m[1], m[2], m[3], m[4] + m[5] + m[6], Date.parse(p[2])); }
  break;
} catch (e) { say(host, q, e.message, 'try', go); } };
/** … the others only on the line itself */
const byLine = host => new Promise(done => {
  const s = net.connect({ host, port: 18000 }); let buf = Buffer.alloc(0), xml = '', asked = false; const end = () => { s.destroy(); done(xml); };
  s.setTimeout(25e3, end); s.on('error', e => { say(host, e.message); end(); }); s.on('connect', () => s.write('HELLO\r\n'));
  s.on('data', d => { buf = Buffer.concat([buf, d]);
    if (!asked) { if (buf.toString('latin1').split('\r\n').length > 2) { buf = Buffer.alloc(0); asked = true; s.write('INFO STREAMS\r\n'); } return; }
    for (; buf.length >= 520; buf = buf.subarray(520)) { const r = buf.subarray(8, 520), n = r.readUInt16BE(30), at = r.readUInt16BE(44); xml += r.toString('latin1', at, at + n); if (buf[7] !== 42) return end(); } });
}).then(text => { for (const st of text.split('<station ').slice(1)) { const a = k => (st.match(new RegExp(`${k}="([^"]*)"`)) || [])[1];
  for (const [, m] of st.matchAll(/<stream ([^>]*)>/g)) { const b = k => (m.match(new RegExp(`${k}="([^"]*)"`)) || [])[1] || ''; if (!b('type') || b('type') === 'D') keep(host, a('network'), a('name'), b('location').trim(), b('seedname'), Date.parse(b('end_time').replace(/\//g, '-').replace(' ', 'T').replace(/(\.\d{1,3})\d*$/, '$1') + 'Z')); } } });
await Promise.all(Object.keys(HOSTS).map(h => (/^rtserve/.test(h) ? byWeb(h) : byLine(h)))); say(found.length, 'channels are sending');

const lines = async (host, q) => { try { const r = await fetch(`https://${HOSTS[host]}/fdsnws/station/1/query?${q}&format=text&endafter=${day}`, { signal: AbortSignal.timeout(90e3) }); return r.ok ? (await r.text()).split('\n').filter(l => l && l[0] !== '#').map(l => l.split('|')) : []; } catch (e) { say(host, e.message); return []; } };
const chan = {}, place = {}, jobs = [];
for (const host of Object.keys(HOSTS)) { const nets = [...new Set(found.filter(s => s.host === host).map(s => s.net))];
  for (let i = 0; i < nets.length; i += 25) { const n = nets.slice(i, i + 25).join(',');
    jobs.push(lines(host, `net=${n}&cha=BHZ,HHZ,MHZ&level=channel`).then(a => { for (const p of a) if (p.length > 15) chan[[p[0], p[1], p[2] === '--' ? '' : p[2].trim(), p[3]].join('.')] = { lat: +p[4], lon: +p[5], up: +p[9] > 0 ? -1 : 1, scale: +p[11], units: p[13], rate: +p[14] }; }));
    jobs.push(lines(host, `net=${n}&level=station`).then(a => { for (const p of a) place[p[0] + '.' + p[1]] = p[5]; })); } }
await Promise.all(jobs);

const live = found.flatMap(s => { const m = chan[[s.net, s.sta, s.loc, s.cha].join('.')]; return m && m.scale > 0 && /^m\/s$/i.test(m.units) ? [{ ...s, ...m }] : []; });
const names = Object.keys(HOSTS), cost = s => (GOOD[s.net] ?? 4) * 10 + (s.cha[0] === 'B' ? 0 : s.rate > 60 ? 6 : 3) + names.indexOf(s.host) / 2 + (s.age > 60 ? 12 : 0) + (s.loc === '00' || !s.loc ? 0 : 1);
const rad = Math.PI / 180, dir = s => [Math.cos(s.lat * rad) * Math.cos(s.lon * rad), Math.cos(s.lat * rad) * Math.sin(s.lon * rad), Math.sin(s.lat * rad)], near = Math.cos(KM / 6371), out = [];
for (const s of live.sort((a, b) => cost(a) - cost(b))) { const p = dir(s); if (out.every(o => o.p[0] * p[0] + o.p[1] * p[1] + o.p[2] * p[2] < near)) out.push({ ...s, p }); }
out.sort((a, b) => a.lon - b.lon);
say(live.length, 'with a known place and sensitivity;', out.length, 'chosen,', Math.round(out.reduce((n, s) => n + s.rate, 0)), 'samples a second');
const n5 = x => Math.round(x * 1e4) / 1e4;
console.log(`{"list":${LIST},"made":"${day}","km":${KM},"stations":[\n${out.map(s => JSON.stringify([[s.net, s.sta, s.loc, s.cha].join('.'), n5(s.lat), n5(s.lon), named(place[s.net + '.' + s.sta], s.lat, s.lon), s.host, s.scale * s.up])).join(',\n')}\n]}`);
process.exit(0);
