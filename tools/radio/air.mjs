// What was on the air at a moment, and what can be counted from a day of it. The service that listened to the stations until 24 December 2026 worked with this; now the diary it kept is read once more.
import { createRequire } from 'node:module';
const { plain, lead } = createRequire(import.meta.url)('../../any-year-now/songs.js');
export const Y0 = 1880, SPAN = 160, QUIET = 120, SAMPLE = 600, HOUR = 3600, DAY = 86400;
const FEAST = /(?<!\p{L})(?:christmas\w*|xmas|x mas|weihnacht\w*|noels?|navid\w*|natale?|natalin\w*|kerst\w*|joulu\w*|jul|jula|julen|julens|julekveld|julaften|juletid\w*|vanoc\w*|vianoc\w*|karacsony\w*|craciun\w*|bozic\w*|swiet\w*|koled\w*|nadal|santa claus|santa baby|santa tell|santa s|jingle\w*|snowman|let it snow|silent night|stille nacht|heilige nacht|holy night|winter wonderland|mistletoe|rudolph|sleigh\w*|drummer boy|deck the halls|holly jolly|stop the cavalry|wonderful time of the year|fairytale of new york|mary s boy child|adeste|tannenbaum|gaudete|dulci jubilo|leise rieselt|ihr kinderlein|chestnuts roasting|this time of year|frosty|рождеств\p{L}*|новогод\p{L}*|рождества|χριστουγ\p{L}*)(?!\p{L})/u;
/** a song for Christmas? told by its words */
export const feast = text => FEAST.test(plain(text));
/** the year below which the share q of the counted songs lies */
export function quantile(h, q) { let n = 0; for (const v of h) n += v; if (!n) return 0; let c = 0; for (let y = 0; y < h.length; y++) { c += h[y]; if (c >= n * q) return Y0 + y; } return 0; }
const total = h => h.reduce((a, b) => a + b, 0), add = (a, b) => { for (let i = 0; i < SPAN; i++) a[i] += b[i]; return a; }, hist = () => new Uint32Array(SPAN), into = (m, k, f) => { let v = m.get(k); if (v === undefined) m.set(k, v = f()); return v; };

/** Stations that are in the list for their old music. They fill the dial, but they say nothing about the radio of their country, or about what is played at night. */
const PICKED = /^(?:laut|icy|dated)$/;
export class Air {
  constructor(stations) { this.S = stations; this.on = stations.map(() => null); this.mute = new Set(); this.days = new Map(); this.artists = new Map(); this.samples = []; this.t = 0; this.deaf = [0, 0]; }
  /** station i goes on with something else since t: a known song, an unknown title, or silence. The news of it can come much later, at `clock`. */
  take(i, t, text, song, length = 0, clock = t) {
    this.sweep(clock); this.leave(i, t); if (!text) return; this.on[i] = { t, text, song, len: length || song?.length || 0 }; if (!song) return;
    const s = this.S[i]; if (!PICKED.test(s.kind)) into(into(this.days, Math.floor(t / DAY), () => new Map()), s.cc, hist)[song.year - Y0]++; this.come(i, t);
  }
  row(i) { const { t, song: s, len } = this.on[i]; return [i, s.year, s.month, s.artist, s.title, t, len]; }
  /** the artist on station i. A station that plays nobody else doesn't count: there everybody is always on. */
  who(i) { const name = lead(this.on[i].song.artist), key = plain(name), short = key.replace(/^the /, ''); return this.mute.has(i) || short.length > 3 && plain(this.S[i].name).includes(short) ? null : [key, name]; }
  /** the silence from a to b, without what we missed ourselves; less than two minutes are none */
  hush(a, b) { const [x, y] = this.deaf, l = (a < y && b > x ? [[a, x], [Math.max(a, y), b]] : [[a, b]]).filter(g => g[1] > g[0]); return l.reduce((s, g) => s + g[1] - g[0], 0) > QUIET ? l : []; }
  /** counts an artist who comes on the air */
  come(i, t) { const w = this.who(i); if (!w) return; const a = into(this.artists, w[0], () => ({ name: w[1], n: 0, from: t, to: 0, gaps: [], per: [] })), k = Math.floor(t / HOUR), p = a.per.at(-1); if (!a.n++ && a.to) { const g = this.hush(a.to, t); if (g.length) { a.gaps.push(...g); a.from = t; } } if (p && p[0] >= k) p[1]++; else a.per.push([k, 1]); this.on[i].artist = a; }
  leave(i, t) { const o = this.on[i]; if (o?.artist) { if (!--o.artist.n) o.artist.to = t; } this.on[i] = null; }
  /** songs that should long be over are taken off, and every ten minutes the artists are counted. When nothing at all was heard for two minutes, it was us who didn't listen. */
  sweep(t) { if (t <= this.t) return; const was = this.t; if (was && t - was > QUIET) this.deaf = [was, t]; if (was) for (let s = Math.max(Math.floor(was / SAMPLE) + 1, Math.floor(t / SAMPLE) - 143) * SAMPLE; s <= t; s += SAMPLE) { this.t = s; this.over(s); this.sample(s); }
    this.t = t; if (Math.floor(t / 10) > Math.floor(was / 10)) { this.over(t); } }
  over(t) { for (let i = 0; i < this.on.length; i++) { const o = this.on[i]; if (o && o.t + (o.len || 300) + 90 < t) this.leave(i, t); } }
  sample(t) { const m = new Map(); for (const [k, a] of this.artists) if (a.n) m.set(k, a.n); this.samples.push({ t, m }); if (this.samples.length > 144) this.samples.shift(); }
  now(t) { this.sweep(t); const songs = []; let on = 0; this.on.forEach((o, i) => { if (!o || this.mute.has(i)) return; on++; if (o.song) { const r = this.row(i); r[5] -= t; songs.push(r); } }); return { t, on, songs }; }
  /** what the day before t shows: how old the songs of each country are, and which artists were hardly ever off the air */
  story(t) {
    const from = t - DAY, box = h => [total(h), quantile(h, .25), quantile(h, .5), quantile(h, .75)], cc = new Map(), per = new Map(); for (const d of this.days.values()) for (const [c, h] of d) add(into(cc, c, hist), h); for (const s of this.S) if (!PICKED.test(s.kind)) per.set(s.cc, (per.get(s.cc) || 0) + 1);
    const never = [...this.artists].filter(([, a]) => a.n || a.to > from).map(([k, a]) => [k, a, a.per.reduce((s, [h, n]) => h * HOUR >= from ? s + n : s, 0)]).sort((a, b) => b[2] - a[2]).slice(0, 60).map(([k, a, plays]) => { const gaps = a.gaps.filter(g => g[1] > from).map(g => [Math.max(from, g[0]), g[1]]); if (!a.n) for (const g of this.hush(a.to, t)) if (g[1] > from) gaps.push([Math.max(from, g[0]), g[1]]); return { name: a.name, plays, gone: gaps.reduce((s, g) => s + g[1] - g[0], 0), gaps: gaps.map(g => [g[0] - t, g[1] - g[0]]), n: this.samples.map(s => s.m.get(k) || 0) }; }).sort((a, b) => a.gone - b.gone || b.plays - a.plays).slice(0, 12);
    return { cc: [...cc].filter(([c, h]) => per.get(c) >= 5 && total(h) >= 150).map(([c, h]) => [c, per.get(c), ...box(h)]).sort((a, b) => a[4] - b[4]), never }; }
}
