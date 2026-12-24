// Fetches the rivers and the readings of the gauges, then answers the page.
import { load } from './network.mjs';
import { index } from './journey.mjs';
import { Water } from './water.mjs';
import { service } from './service.mjs';
import { sky } from './sky.mjs';

const say = m => postMessage(m), wait = ms => new Promise(f => setTimeout(f, ms)); let ready = null, water, asked = 0, busy = null, bases = {};
/** 7 MB, and the page hears how much of it has arrived */
async function rivers() {
  const r = await fetch(new URL('rivers.bin.gz', import.meta.url)); if (!r.ok) throw new Error('rivers ' + r.status); const all = +r.headers.get('content-length') || 7.31e6, parts = [], from = r.body.getReader(); let n = 0, last = 0;
  for (;;) { const { done, value } = await from.read(); if (done) break; parts.push(value); n += value.length; if (n - last > 2e5) { last = n; say({ loading: Math.min(1, n / all) }); } } say({ loading: 1 });
  const blob = new Blob(parts), head = new Uint8Array(await blob.slice(0, 2).arrayBuffer()), packed = head[0] === 31 && head[1] === 139; // some servers unpack it on the way
  return new Uint8Array(await new Response(packed ? blob.stream().pipeThrough(new DecompressionStream('gzip')) : blob).arrayBuffer());
}
// the last readings stay in the browser for a while, so that a second visit starts at once and Hub'Eau is asked no more than every half hour
const shelf = { async get() { try { return await (await (await caches.open('au-fil-de-leau')).match('lectures'))?.json(); } catch { return null; } }, async put(l) { try { await (await caches.open('au-fil-de-leau')).put('lectures', new Response(JSON.stringify(l))); } catch { /* it does without */ } } };
/** `first` is called as soon as one of the four hours has arrived: most gauges are in each of them */
async function readings(first) { asked = Date.now(); try { await water.fetchGauges(Date.now(), 4, bases.hubeau, l => { water.take(l); if (water.live > 500) first(); }); say({ fresh: true }); shelf.put({ at: asked, read: [...water.read].map(([k, [q, t]]) => [k, q, t]) }); } catch { water.take([]); asked = Date.now() - 25 * 60e3; /* again in five minutes */ } }
const renew = () => new Promise(first => { if (Date.now() - asked < 30 * 60e3) return first(); busy ??= readings(first).finally(() => { busy = null; first(); }); });
async function begin() {
  const [b, old] = await Promise.all([rivers(), shelf.get()]), R = index(load(b)); water = new Water(R); if (old && Date.now() - old.at < 6 * 36e5) { water.take(old.read); asked = old.at; } await Promise.race([renew(), wait(old ? 2500 : 12000)]);
  return service({ R, water, sky: (lat, lon) => sky(lat, lon, bases.meteo) });
}
onmessage = async ({ data: { k, what, data, now, begin: b } }) => {
  if (b) { bases = b; ready ??= begin(); ready.catch(e => say({ broken: String(e) })); return; }
  try { const s = await ready; renew(); say({ k, d: await s[what](data || {}, now) }); } catch (e) { if (!e.status) console.error(what, e); say({ k, status: e.status || 0 }); }
};
