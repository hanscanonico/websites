// Starts the service behind "Au fil de l'eau": reads the rivers, asks for the water levels twice an hour and the weather every twenty minutes, and lets the boats drift.
import fs from 'node:fs';
import path from 'node:path';
import { load } from './data.mjs';
import { index } from './journey.mjs';
import { Water } from './water.mjs';
import { Fleet } from './fleet.mjs';
import { serve, house } from './server.mjs';

const DATA = process.env.DATA || path.join(import.meta.dirname, 'state'), PORT = +(process.env.PORT || 8080), say = (...a) => console.log(new Date().toISOString().slice(0, 19), ...a);
fs.mkdirSync(DATA, { recursive: true }); const R = index(load(path.join(import.meta.dirname, 'data/rivers.bin.br'))), water = new Water(R), kept = path.join(DATA, 'readings.json');
try { water.take(JSON.parse(fs.readFileSync(kept))); } catch { /* the first start */ }
const fleet = new Fleet(R, water, path.join(DATA, 'boats.json')); say(R.n, 'pieces of river,', fleet.boats.size, 'boats,', water.live, 'gauges remembered');

if (house(R, fleet)) say('boats of the house were launched');
let hours = water.live ? 4 : 8, busy = false;
async function readings() { if (busy) return; busy = true; try { const l = await water.fetchGauges(Date.now(), hours); fleet.moveAll(); const n = water.take(l); hours = 4; fs.writeFileSync(kept + '.new', JSON.stringify([...water.read].map(([k, [q, t]]) => [k, q, t]))); fs.renameSync(kept + '.new', kept); say(l.length, 'readings,', n, 'new,', water.live, 'gauges speak;', fleet.afloat, 'boats afloat'); if (house(R, fleet)) say('a boat of the house was launched'); } catch (e) { say('no readings:', e.message); fleet.moveAll(); water.take([]); hours = Math.min(24, hours + 1); } finally { busy = false; } }
async function weather() { try { await water.fetchWeather(); } catch (e) { say('no weather:', e.message); } }
readings(); weather(); setInterval(readings, 30 * 60e3); setInterval(weather, 20 * 60e3); fleet.start();
const server = serve({ R, water, fleet }).listen(PORT, () => say('listening on', server.address().port));
for (const signal of ['SIGTERM', 'SIGINT']) process.on(signal, () => { fleet.moveAll(); fleet.save(); server.close(() => process.exit(0)); server.closeIdleConnections(); setTimeout(() => process.exit(0), 3000).unref(); });
