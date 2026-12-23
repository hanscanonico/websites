// One spelling for the many ways in which stations write the same song, and the catalogue that knows its year.
import fs from 'node:fs';
/** lower case, no accents, no signs, "&" and "'n'" as "and", P!nk as "pink", Ke$ha as "kesha" */
export const plain = s => s.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/ß/g, 'ss').replace(/ø/g, 'o').replace(/đ/g, 'd').replace(/ł/g, 'l').replace(/æ/g, 'ae').replace(/œ/g, 'oe').replace(/(?<=\p{L})!(?=\p{L})/gu, 'i').replace(/(?<=\p{L})\$|\$(?=\p{L})/gu, 's').replace(/['’‘`´]/g, '').replace(/&/g, ' and ').replace(/[^\p{L}\p{N}]+/gu, ' ').trim().replace(/ n (?=\p{L})/gu, ' and ');
const GUEST = /\s*[\s([](?:feat|ft|featuring|with|con|met|mit)\b\.?\s.*$/i, FIRST_OF = /\s*(?:,|;|\/|\+|&|\bx\b|\bvs\.?\b|\bfeat|\bft\b)\s*/i, AND = /\s*(?:,|;|\/|\+|&|\bx\b|\bvs\.?\b|\band\b|\bund\b|\by\b|\be\b|\bet\b|\ben\b|\bi\b)\s*/i;
/** the names under which an artist can be looked up: as written, without guests, the first one alone, and "Jackson, Michael" the right way round */
export function artists(a) { const b = a.replace(GUEST, ''), turned = a.match(/^([^,]+),\s*([^,&]+)$/), out = [plain(a), plain(b), plain(b.split(FIRST_OF)[0]), plain(b.split(AND)[0])]; if (turned) out.push(plain(`${turned[2]} ${turned[1]}`)); return [...new Set(out.map(v => v.startsWith('the ') ? v.slice(4) : v))].filter(Boolean); }
/** the artist to count for: without guests */
export const lead = a => a.replace(GUEST, '').split(/\s+(?:x|vs\.?|feat\.?|ft\.?)\s+/i)[0].trim() || a;
/** in brackets after a title, these make it another version */
const OTHER = /\b(?:live|remix\w*|re ?mix|mix|dub|karaoke|cover|instrumental|tribute|demo|acoustic|a ?cappella|reprise|medley|mashup|rehearsal|outtake|session\w*|interview|skit)\b/i;
/** the names under which a title can be looked up: as written, then without what stands in brackets or after a dash, last the part after the last dash */
export function names(t) { const a = t.replace(GUEST, ''), bare = a.replace(/\s*[([{][^)\]}]*[)\]}]?/g, ' '), dash = bare.replace(/\s+[-–—]\s+.*$/, ''), num = dash.replace(/^\s*\d{1,3}\s*[-._)]\s*/, ''), last = bare.match(/^.+\s[-–—]\s+(.+)$/)?.[1] || ''; return [...new Set([t, a, bare, dash, num, last, plain(num).replace(/\s+(?:radio edit|remaster\w*|\d{4}|remix|live|edit|original mix)$/, '')].map(plain))].filter(Boolean); }
const NAMED = { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', nbsp: ' ' }, cyrillic = new TextDecoder('windows-1251');
/** what a station meant to write: entities, UTF-8 read as Latin-1, Cyrillic read as Latin-1, underscores for spaces */
export function repair(t) { t = t.replace(/&#(\d{2,6});/g, (_, n) => String.fromCodePoint(Math.min(+n, 0x10ffff))).replace(/&(\w{2,4});/g, (m, n) => NAMED[n] ?? m);
  if (/[\u00c2-\u00f4][\u0080-\u00bf]/.test(t) && !/[^\u0000-\u00ff]/.test(t)) { const u = Buffer.from(t, 'latin1').toString('utf8'); if (!u.includes('\ufffd')) t = u; }
  if (!/[^\u0000-\u00ff]/.test(t)) { const high = (t.match(/[\u00c0-\u00ff]/g) || []).length, low = (t.match(/[a-z]/gi) || []).length; if (high > 5 && high > low * 1.5) t = cyrillic.decode(Buffer.from(t, 'latin1')); }
  return t.replace(/_/g, ' ').replace(/\s+/g, ' ').trim(); }
/** "Artist - Title" in two; stations write all sorts of dashes, some a number in front, some the year or their address behind, some the artist twice */
const ADDRESS = /\s*(?:[-–—|•]+|\()\s*(?:https?:\/\/)?(?:[\w-]+\.)+(?:com|net|org|info|fr|de|fm|it|es|nl|ro|gr|be|ch|at|eu|radio)\)?\/?\s*$/i;
export function split(text) { const all = repair(text), bare = all.replace(ADDRESS, ''), t = (/\s[-–—~|]\s/.test(bare) ? bare : all).replace(/\/\d{4}$/, '').replace(/^\s*\d{1,3}\s*[-.)]\s+(?=.*\s[-–—]\s)/, '').trim(), m = t.match(/^(.+?)\s+[-–—~|]\s+(.+)$/) || t.match(/^(.+?)\s*[-–—]\s+(.+)$/) || t.match(/^(.+?)\s+[-–—]\s*(.+)$/); if (!m) return null; const a = m[1].trim(), b = m[2].trim(), twice = b.slice(a.length).match(/^\s*[-–—]\s*(\S.*)$/); return [a, twice && b.slice(0, a.length).toLowerCase() === a.toLowerCase() ? twice[1] : b]; }
/** capitals only become words with one capital each */
const calm = s => /\p{Lu}/u.test(s) && !/\p{Ll}/u.test(s) && s.length > 4 ? s.toLowerCase().replace(/(?<![\p{L}'’])\p{L}/gu, c => c.toUpperCase()).replace(/(?<!\p{L})[DOL]['’]\p{L}/gu, c => c.toUpperCase()) : s;
/** The year that a station writes beside a title: { artist, title, year } or null. "Artist - Title (1937)" can be read anywhere. Stations with old records have habits of their own, read only where we know them (`always`):
    "1927 [US] - Title - Artist [record]", "ARTIST - SINGER - TITLE - 1943 - (authors)", "Artist - Title (1906, Italian) | their address", and in Chinese no dash at all. */
export function stated(text, always = false) { let t = repair(text), y = 0, m; const is = v => +v >= 1890 && +v <= new Date().getFullYear(), out = (a, b) => { a = a.trim(); b = b.replace(/\s+/g, ' ').replace(/[\s.]+$/, '').trim(); return a && b ? { artist: calm(a), title: calm(b), year: y } : null; };
  if (always) { t = t.replace(/\s*\|\s*[\w-]+(?:\.[\w-]+)+\s*$/, ''); if ((m = t.match(/^(\d{4}) \[[^\]]*\] - (.+?) - (.+?)(?:\s*\[[^\]]*\])*$/)) && is(m[1])) { y = +m[1]; return out(m[3], m[2]); } if ((m = t.match(/^(.+?) - (.+?)\.? - (\d{4})(?: - .*)?$/)) && is(m[3])) { y = +m[3]; return out(m[1], m[2].split(' - ').at(-1)); } }
  const all = [...t.matchAll(/\s*[([（]\s*(\d{4})(?:\s*,[^()[\]（）]*)?\s*[)\]）]/g)].filter(m => is(m[1])); if (!(m = all.at(-1))) return null; y = +m[1]; t = t.slice(0, m.index) + ' ' + t.slice(m.index + m[0].length);
  const p = split(t) || always && /[\u3400-\u9fff]/.test(t) && t.trim().match(/^(\S+)\s+(\S.*)$/)?.slice(1); return p ? out(p[0], p[1]) : null; }
/** The catalogue's answer beside the station's own word. A year written by the station counts if it lies well before the catalogue's, which often knows only a later edition; if the catalogue doesn't know the song;
    and always with stations that play old records and tell the year of each (kind `dated`). A later one is that of a reissue. For a station of one artist or one age (`era`, "1935-1944"), any other year must be wrong, and none is better. */
export function dated(look, text, { kind = '', era = '' } = {}) { const s = year(look, text, kind === 'dated'), [a, b] = era ? era.split('-').map(Number) : [0, 9999]; return s && s.year >= a && s.year <= b ? s : null; }
function year(look, text, always) { const s = stated(text, always); if (!s) return always ? null : look(text); const f = look(`${s.artist} - ${s.title}`) || (always ? null : look(text)); if (always) return { artist: f?.artist ?? s.artist, title: f?.title ?? s.title, year: s.year, month: f?.year === s.year ? f.month : 0, length: f?.length ?? 0 }; if (!f) return s.year < 2020 ? { ...s, month: 0, length: 0 } : null; return s.year < f.year - 2 ? { ...f, year: s.year, month: 0 } : f; }
/** what the catalogue files a title under: as written, and without a subtitle in brackets, unless that makes it another version */
export function filed(t) { const out = [plain(t)], end = t.match(/^(.*?\S)\s*[([]([^()[\]]*)[)\]]\s*$/), start = t.match(/^\s*[([][^()[\]]*[)\]]\s*(\S.*)$/); if (end && !OTHER.test(end[2])) out.push(plain(end[1])); if (start) out.push(plain(start[1])); return [...new Set(out)].filter(Boolean); }
/** of two songs in one, "Mary's Boy Child / Oh My Lord", the first */
export const half = t => plain(t.match(/^(.*?\S)\s+\/\s+\S/)?.[1] || '');
/** Some stations lose what comes after an apostrophe: "Fats Waller - When Somebody Thinks You". This is what is left then, with a mark that no spelling has. */
export const stump = t => { const s = plain(t.split(/['’‘`´]/)[0]); return s && s + '’'; };
/** a hash of artist and title in two halves, blind to spaces, so that ACDC is AC/DC; of the second half, the 11 low bits are left free for the date */
export function hash(a, t) { let p = 0xdeadbeef, q = 0x41c6ce57; const s = a + '|' + t; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); if (c === 32) continue; p = Math.imul(p ^ c, 2654435761); q = Math.imul(q ^ c, 1597334677); } p = Math.imul(p ^ p >>> 16, 2246822507) ^ Math.imul(q ^ q >>> 13, 3266489909); q = Math.imul(q ^ q >>> 16, 2246822507) ^ Math.imul(p ^ p >>> 13, 3266489909); return [q >>> 0, (p & ~2047) >>> 0]; }
export const FIRST = 1880, LAST = 2036, stamp = (y, m) => (Math.max(FIRST, Math.min(LAST, y)) - FIRST) * 13 + (m || 0), unstamp = s => ({ year: FIRST + Math.floor(s / 13), month: s % 13 });

/** The first year of a song out of the dates of all its releases, in order: the earliest. But a wrong date is easily typed, and one must not decide. It shows in the way that one release, or a few, stand alone before a whole crowd:
    "Hello" by Adele came out on some thirty records in 2015, and on one in 2005. A crowd is five records in a year, or three that are eight together with the next year's. What stands before it is a mistake if it is two years older or more, at most four records, and eight times fewer than the crowd;
    or if it is one record from the year before that doesn't even know its month, against twenty. Old songs are often known from one record of their time and then from every CD since 1986: more than five years after such a record, only a crowd that soon thins out again was a hit. */
export function first(dates) { const n = dates.length, year = i => FIRST + Math.floor(dates[i] / 13), upto = (i, y) => { while (i < n && year(i) <= y) i++; return i; }, y0 = n ? year(0) : 0;
  for (let i = 0, j; i < n; i = j) { const y = year(i), gap = y - y0; j = upto(i, y); const here = j - i, end = upto(j, y + 1), near = end - i, after = upto(end, y + 3) - end;
    if (gap > 1 ? (here > 4 || here > 2 && near > 7) && near >= 8 * i && i <= (n < 20 ? 1 : n < 150 ? 2 : 4) && (gap < 6 || y0 > 1989 || after * 2 <= near) : gap && i === 1 && here > 19 && dates[0] % 13 === 0) return dates[i]; if (here > 4) break; }
  return dates[0]; }

/** Between which years an artist can have brought out something new. A singer who died in 1937 has no new song in 1970: that is a record of old ones, and it doesn't say how old. The same goes for the composers in whose name classical records are filed.
    Only for those who died by 1980: what later ones left behind was often really new, like "Buffalo Soldier". Bands come together again, so for them the rule is wider. `kind` is MusicBrainz's: 1 a person, 2 a group, 5 an orchestra, 6 a choir.
    The beginning is only good against dates that are badly wrong, because some one-man bands are "born" in the year they were founded. */
export function life(kind, begin, end) { const person = kind === 1, group = kind === 2 || kind === 5 || kind === 6; return [person && begin > 0 ? Math.max(FIRST, begin - 10) : FIRST, person && end && end <= 1980 ? Math.max(0, end + 5) : group && end && end <= 1965 ? end + 10 : LAST]; }

/** The catalogue on disk. songs.idx: per song the two halves of the hash, sorted, with the date in the low bits; songs.off: per song where its name starts (5 bytes) and how many seconds it lasts (2); songs.txt: "Artist<tab>Title" lines. */
export function Catalogue(dir) {
  const [idx, off, txt] = ['idx', 'off', 'txt'].map(x => fs.openSync(`${dir}/songs.${x}`, 'r')), N = fs.fstatSync(idx).size / 8, SPAN = Math.min(N, 4096), buf = Buffer.alloc(SPAN * 8), known = new Map();
  /** the hashes are spread evenly, so the place can be guessed; then a look to both sides */
  function find([hi, lo]) { let at = Math.floor(hi / 2 ** 32 * N) - (SPAN >> 1); for (let i = 0; i < 40; i++) { at = Math.max(0, Math.min(N - SPAN, at)); fs.readSync(idx, buf, 0, SPAN * 8, at * 8); const cmp = k => { const h = buf.readUInt32LE(k * 8); return h !== hi ? h - hi : ((buf.readUInt32LE(k * 8 + 4) & ~2047) >>> 0) - lo; }; if (cmp(0) > 0) { if (!at) return null; at -= SPAN - 1; continue; } if (cmp(SPAN - 1) < 0) { if (at + SPAN >= N) return null; at += SPAN - 1; continue; } let a = 0, b = SPAN - 1; while (a <= b) { const m = a + b >> 1, c = cmp(m); if (!c) return { i: at + m, ...unstamp(buf.readUInt32LE(m * 8 + 4) & 2047) }; if (c < 0) a = m + 1; else b = m - 1; } return null; } return null; }
  const name = i => { const o = Buffer.alloc(7); fs.readSync(off, o, 0, 7, i * 7); const t = Buffer.alloc(700), n = fs.readSync(txt, t, 0, 700, o.readUIntLE(0, 5)), e = t.indexOf(10); return [...t.toString('utf8', 0, e < 0 ? n : e).split('\t'), o.readUInt16LE(5)]; };
  const look = (as, ts) => { for (const t of ts) for (const a of as) { const f = find(hash(a, t)); if (f) return f; } return null; };
  const search = text => { const p = split(text); if (!p) return null; const f = look(artists(p[0]), names(p[1])) || look(artists(p[1]), names(p[0])) || again(p[1]) || begun(p[0], p[1]); if (!f) return null; const [artist, title, length] = name(f.i).map(v => typeof v === 'string' ? v.replace(/\u2010/g, '-') : v); /* the encyclopedia's hyphen is missing in most typefaces */ return { artist, title, year: f.year, month: f.month, length }; };
  /** A title that breaks off at its apostrophe, or has a mistake after it. What the station did write after it must agree for five letters, or to the end: "Rockin' Aroung" is "Rockin' Around", but "Don't Kill It" isn't "Don't Ask". */
  const begun = (a, t) => { const s = stump(t), f = look(artists(a), [s]); if (!f) return null; const [x, y] = [t, name(f.i)[1]].map(v => plain(v).replace(/ /g, '')); let k = 0; while (k < x.length && x[k] === y[k]) k++; return k >= Math.min(x.length, y.length, s.replace(/ /g, '').length + 4) ? f : null; };
  /** "Some station - Artist - Title" */
  const again = t => { const q = split(t); return q && look(artists(q[0]), names(q[1])); };
  /** { artist, title, year, month, length } or null; the last twenty thousand answers are remembered */
  function song(text) { let s = known.get(text); if (s === undefined) s = search(text); else known.delete(text); known.set(text, s); if (known.size > 2e4) known.delete(known.keys().next().value); return s; }
  return { song, find, N };
}
