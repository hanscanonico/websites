// Readable names for stations. The archives keep codes, networks and notes where the place should be; where there is nothing else, the nearest town helps out.
//   node server/ground/names.mjs     goes over the list of stations and the recordings once more
import fs from 'node:fs';

const rad = Math.PI / 180, land = new Intl.DisplayNames('en', { type: 'region' });
let towns = null; const all = () => towns ??= fs.readFileSync(new URL('../../solid-ground/places.js', import.meta.url), 'utf8').match(/`([^`]*)`/)[1].split('\n').map(l => { const [name, , cc, lat, lon] = l.split('|'); return [name, cc, lat / 100, lon / 100]; });
const near = (lat, lon) => { let best = [Infinity]; for (const [name, cc, a, b] of all()) { const d = 6371 * Math.acos(Math.min(1, Math.sin(lat * rad) * Math.sin(a * rad) + Math.cos(lat * rad) * Math.cos(a * rad) * Math.cos((lon - b) * rad))); if (d < best[0]) best = [d, name, cc]; } return best; };

export function named(raw, lat, lon) {
  let s = (raw || '').replace(/^"+|"+$/g, '').replace(/^OBSN:\s*\[\w+\]\s*/, '').replace(/^[A-Z][\w-]*(\/[\w-]+)*\s+Station\s+(GRSN\/\w+\s+)?/, '').replace(/^Station\s+/, '')
    .replace(/\s*\((SNECCA|[^()]{25,})\)?\s*$/, '').replace(/,\s*GEOFON Netwo.*$/, '').replace(/\s+(Hard Rock |Hard |Soft )?JUMP\b/, '').replace(/\s*,?\s*GSWA( network)?$/, '').replace(/\s*-\s*NN reactivation$/, '').replace(/\s+w84(gm)?$/, '').replace(/\s+(posthole seismic|temp|seismic) station$/i, '')
    .replace(/,(?=\S)/g, ', ').replace(/\s+,/g, ',').replace(/--/g, ', ').replace(/\s+/g, ' ').replace(/\bTurkey$/, 'Türkiye').trim();
  const floor = /WHOI OBS|OBS ID/.test(raw || ''); if (floor || !s || /^[A-Z0-9_-]{1,8}$/.test(s) || /^(temp|station|unknown|test|KIM\d+.*)$/i.test(s) || /_/.test(s)) { const [d, town, cc] = near(lat, lon); s = `${floor ? 'the sea floor' : 'a site'} ${d < 1 ? 1 : d < 100 ? Math.round(d) : Math.round(d / 10) * 10} km from ${town}, ${land.of(cc)}`; }
  if (/^[^a-z]{5,}$/.test(s)) s = s.toLowerCase().replace(/(^|[\s,('-])([a-zà-ÿ])/g, (m, a, b) => a + b.toUpperCase());
  return s;
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  const over = (file, from, to) => { // rewrites the names between two marks of a file and leaves the rest as it is
    const t = fs.readFileSync(file, 'utf8'), a = t.indexOf(from) + from.length, z = t.indexOf(to, a), rows = JSON.parse('[' + t.slice(a, z) + ']'); let n = 0;
    for (const s of rows) { const m = named(s[3], s[1], s[2]); if (m !== s[3]) { s[3] = m; n++; } }
    if (n) fs.writeFileSync(file, t.slice(0, a) + '\n' + rows.map(s => JSON.stringify(s)).join(',\n') + '\n' + t.slice(z)); console.log(file.pathname.split('/').pop(), n, 'names changed');
  };
  over(new URL('./stations.json', import.meta.url), '"stations":[', ']}');
  const rec = new URL('../../solid-ground/rec/', import.meta.url); for (const f of fs.readdirSync(rec)) over(new URL(f, rec), '"stations": [', '],\n"file"');
}
