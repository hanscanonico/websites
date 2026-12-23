// How much water runs today, and how fast: the readings of the public gauges, carried over to every piece of river. And the weather at the airports.
import { agree, ratio, speed } from './rivers.mjs';

const HUBEAU = 'https://hubeau.eaufrance.fr/api/v2/hydrometrie/observations_tr', METAR = 'https://aviationweather.gov/api/data/metar';
const STALE = 24 * 3600e3; // a gauge that has been silent for a day no longer counts

export class Water {
  constructor(R) { this.R = R; this.read = new Map(); this.ratio = new Float32Array(R.gauges.length).fill(NaN); this.flows = new Map(); this.at = 0; this.weather = []; this.ok = g => this.ratio[g] > 0; }
  /** readings: [[site code, cubic metres a second, time in ms]...]; keeps the newest of each. An empty list only lets the old ones go stale */
  take(readings, now = Date.now()) {
    let fresh = 0; for (const [code, q, t] of readings) { const was = this.read.get(code); if (!(q >= 0) || t > now + 600e3 || was && was[1] >= t) continue; this.read.set(code, [q, t]); fresh++; }
    this.R.gauges.forEach((g, i) => { const r = this.read.get(g.code); this.ratio[i] = r && now - r[1] < STALE ? ratio(r[0], g.mean) : NaN; });
    this.flows.clear(); this.at = Math.max(0, ...[...this.read.values()].map(r => r[1])); return fresh;
  }
  /** how many gauges speak today */
  get live() { let n = 0; for (const v of this.ratio) if (v > 0) n++; return n; }
  /** today's flow over the mean flow; 1 where nobody knows */
  share(i) { let v = this.flows.get(i); if (v === undefined) this.flows.set(i, v = agree(this.R.near(i, this.ok), g => this.ratio[g]) || 1); return v; }
  flow(i) { return this.R.mean[i] * this.share(i); }
  speed(i) { return speed(this.R, i, this.flow(i)); }
  /** metres and seconds from a spot down to the sea, at today's speeds */
  way(i, s = 0) { const R = this.R; let m = -s, t = -s / this.speed(i), end = i; for (; i >= 0; i = R.next[i]) { m += R.len[i]; t += R.len[i] / this.speed(i); end = i; } return { m, t, end }; }

  /** the latest flows in m3/s. Nearly every gauge reports on the full hour, so four minutes around each of the last hours tell as much as everything they sent, for a tenth of the work */
  async fetchGauges(now = Date.now(), hours = 4) {
    const out = [], full = Math.floor(now / 3600e3) * 3600e3, iso = t => new Date(t).toISOString().slice(0, 19) + 'Z';
    for (let k = 0; k < hours; k++) { const t = full - k * 3600e3, r = await fetch(`${HUBEAU}?grandeur_hydro=Q&size=20000&sort=desc&fields=code_site,date_obs,resultat_obs&date_debut_obs=${iso(t - 120e3)}&date_fin_obs=${iso(t + 120e3)}`, { signal: AbortSignal.timeout(60000) }); if (!r.ok) throw new Error('Hub\'Eau answers ' + r.status); for (const o of (await r.json()).data) if (o.code_site && o.resultat_obs !== null) out.push([o.code_site, o.resultat_obs / 1000, Date.parse(o.date_obs)]); }
    return out;
  }
  /** airport reports over France and its neighbours */
  async fetchWeather() { const r = await fetch(`${METAR}?bbox=41.2,-5.5,52.3,12.5&format=json`, { signal: AbortSignal.timeout(30000) }); if (!r.ok) throw new Error('weather answers ' + r.status); this.weather = (await r.json()).map(tidy).filter(Boolean); return this.weather.length; }
  /** the nearest report, and how far away it is in kilometres */
  weatherAt(lat, lon, now = Date.now()) { let best, bd = 150; for (const w of this.weather) { if (now - w.t > 3 * 3600e3) continue; const d = Math.hypot((w.lat - lat) * 111.2, (w.lon - lon) * 111.2 * Math.cos(lat * Math.PI / 180)); if (d < bd) { bd = d; best = w; } } return best && { ...best, km: Math.round(bd) }; }
}

/** one report in plain numbers: wind in metres a second, cloud cover from 0 to 1, what falls and how hard, how far one can see in kilometres */
export function tidy(o) {
  if (!Number.isFinite(o?.lat) || !Number.isFinite(o?.lon) || !o.obsTime) return null;
  const raw = String(o.rawOb || ''), wx = String(o.wxString || ''), cover = { SKC: 0, CLR: 0, NSC: 0, NCD: 0, CAVOK: 0, FEW: .2, SCT: .45, BKN: .75, OVC: 1, OVX: 1, VV: 1 }, clouds = Math.max(0, ...(o.clouds || []).map(c => cover[c.cover] ?? 0)), see = /\s(\d{4})(?:NDV)?\s/.exec(raw.split(' TEMPO ')[0].replace(/^.*?KT/, ''))?.[1];
  const heavy = /\+/.test(wx) ? 1 : /-/.test(wx) ? .3 : .6, fall = /SN|SG|GS/.test(wx) ? 'neige' : /RA|DZ|UP/.test(wx) ? 'pluie' : null;
  return { lat: o.lat, lon: o.lon, t: o.obsTime * 1000, name: String(o.name || o.icaoId).split(/[,/]/)[0].replace(/ (Arpt|Intl|Airport)$/i, '').trim(), temp: Number.isFinite(o.temp) ? o.temp : null, wind: Number.isFinite(o.wspd) ? +(o.wspd * .5144).toFixed(1) : null, from: Number.isFinite(o.wdir) ? o.wdir : null, clouds, fall, heavy: fall ? heavy : 0, storm: /TS/.test(wx), see: see === undefined || see === '9999' ? null : +see / 1000 };
}
