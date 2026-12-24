// Gathers the results of the other steps into the one file the page reads, then reads it back and compares.   node pack.mjs   ->  au-fil-de-leau/service/rivers.bin.gz
import fs from 'node:fs';
import path from 'node:path';
import v8 from 'node:v8';
import zlib from 'node:zlib';
import { createHash } from 'node:crypto';
import { SOURCES, WORK, say, plain, thin, lakes as ponds } from './read.mjs';
import { pack, load, FILE } from './format.mjs';
const bin = f => v8.deserialize(fs.readFileSync(path.join(WORK, f))), { R, list, names } = bin('pieces.bin'), { P } = bin('network.bin'), json = f => JSON.parse(fs.readFileSync(f)), places = json(path.join(WORK, 'places.json')), banks = bin('banks.bin'), TOLERANCE = 30;
const table = () => { const m = new Map(), l = []; return { l, of: s => { let k = m.get(s); if (k === undefined) { m.set(s, k = l.length); l.push(s); } return k; } }; }, water = table(), place = table(), lakes = table(); water.of('');
const name = Int32Array.from(R.own, o => water.of(o < 0 ? '' : plain(names[o] || '').replace(/’/g, "'").trim())), lake = Int32Array.from(R.lake, j => j < 0 ? -1 : lakes.of(JSON.stringify([plain(R.lakes[j].name || ''), R.lakes[j].kind.replace('PE - ', ''), R.lakes[j].area])));
const shape = i => { const l = P[list[i]].line; return thin(l, TOLERANCE * 10).flatMap(k => [l[k] / 10, l[k + 1] / 10]); };
const gauges = json(path.join(WORK, 'gauges.json')).filter(g => g.mean > 0).map(g => [g.code, g.name.replace(/ \[[^\]]*\]/g, ''), g.at, Math.round(g.x), Math.round(g.y), +g.mean.toPrecision(4), g.wild ? 1 : 0]);
const communes = json(path.join(SOURCES, 'places/communes.json')).filter(c => (c.mairie || c.centre).coordinates[1] > 41).map(c => [c.nom, c.codeDepartement, +(c.mairie || c.centre).coordinates[1].toFixed(4), +(c.mairie || c.centre).coordinates[0].toFixed(4), c.population || 0]).sort((a, b) => b[4] - a[4]);
const shores = []; for (const o of ponds()) o.parts.forEach((l, k) => { if (o.sizes[k] >= 5e4) shores.push(thin(l, 25).flatMap(j => [l[j], l[j + 1]])); }); // the outlines of the lakes, and of their islands turning the other way
const { raw, parts } = pack({ ...R, name, lake, land: Uint8Array.from(places.land), banks }, shape, { version: createHash('sha256').update(R.next).update(R.x).update(R.y).digest('hex').slice(0, 10), water: water.l, lakes: lakes.l.map(s => JSON.parse(s)), kinds: places.kinds, lands: places.lands, gauges, communes, places: places.list.map(p => [...p.slice(0, 6), place.of(p[6]), p[7]]), placeNames: place.l, shores });
say(raw.length, 'bytes:', parts.map(([k, n]) => `${k} ${(n / 1000).toFixed(0)}`).join(', ')); const out = zlib.gzipSync(raw, { level: 9, memLevel: 9 }); fs.writeFileSync(FILE, out); say((out.length / 1e6).toFixed(2), 'MB packed');
const t = Date.now(), Q = load(); say('read back in', Date.now() - t, 'ms'); const worst = {}, off = (k, a, b) => worst[k] = Math.max(worst[k] || 0, Math.abs(a - b)); let wrong = 0, long = [0, 0];
for (let i = 0; i < R.n; i++) { if (Q.next[i] !== R.next[i] || Q.first[i] !== R.first[i] || Q.name[i] !== name[i] || Q.lake[i] !== lake[i] || Q.kind[i] !== R.kind[i]) wrong++; off('x', Q.x[i], R.x[i]); off('y', Q.y[i], R.y[i]); off('area %', 100 * Q.area[i] / Math.max(R.area[i], .01), 100); off('flow %', 100 * Q.mean[i] / Math.max(R.mean[i], 1e-5), 100); if (R.len[i] > 200) off('length % (over 200 m)', 100 * Q.len[i] / R.len[i], 100); off('slope %', 100 * Q.slope[i] / R.slope[i], 100); off('height', Q.alt[i], R.alt[i]); long[0] += R.len[i]; long[1] += Q.len[i]; } say(wrong, 'pieces differ; greatest differences:', Object.entries(worst).map(([k, v]) => `${k} ${v.toFixed(1)}`).join(', '), '; length', Math.round(long[0] / 1000), Math.round(long[1] / 1000), 'km'); if (wrong) process.exitCode = 1;
