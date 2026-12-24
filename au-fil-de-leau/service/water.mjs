// How much water runs today, and how fast: the readings of the public gauges, carried over to every piece of river.
import { agree, ratio, speed } from './rivers.mjs';

const HUBEAU = 'https://hubeau.eaufrance.fr/api/v2/hydrometrie/observations_tr';
const STALE = 24 * 3600e3; // a gauge that has been silent for a day no longer counts

export class Water {
  constructor(R) { this.R = R; this.read = new Map(); this.ratio = new Float32Array(R.gauges.length).fill(NaN); this.flows = new Map(); this.at = 0; this.ok = g => this.ratio[g] > 0; }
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

  /** the latest flows in m3/s. Nearly every gauge reports on the full hour, so four minutes around each of the last hours tell as much as everything they sent, for a tenth of the work. `heard` gets each of them as it arrives */
  async fetchGauges(now = Date.now(), hours = 4, base = HUBEAU, heard = () => {}) {
    const full = Math.floor(now / 3600e3) * 3600e3, iso = t => new Date(t).toISOString().slice(0, 19) + 'Z';
    const one = async t => { const r = await fetch(`${base}?grandeur_hydro=Q&size=20000&sort=desc&fields=code_site,date_obs,resultat_obs&date_debut_obs=${iso(t - 120e3)}&date_fin_obs=${iso(t + 120e3)}`, { signal: AbortSignal.timeout(60000) }); if (!r.ok) throw new Error('Hub\'Eau answers ' + r.status); return (await r.json()).data.filter(o => o.code_site && o.resultat_obs !== null).map(o => [o.code_site, o.resultat_obs / 1000, Date.parse(o.date_obs)]); };
    const got = (await Promise.allSettled(Array.from({ length: hours }, (_, k) => one(full - k * 3600e3).then(l => { heard(l); return l; })))).filter(g => g.status === 'fulfilled'); if (!got.length) throw new Error('no readings'); return got.flatMap(g => g.value);
  }
}
