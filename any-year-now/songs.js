// What stations write, and the year of the song they mean. One spelling for the many ways of writing it, and a table of some 330,000 songs with the year each of them first came out.
// The table holds no names, only a number for each song (years.js, made by tools/radio/make.mjs), so what a station writes is what the page shows.
const Songs = (() => {
  /** lower case, no accents, no signs, "&" and "'n'" as "and", P!nk as "pink", Ke$ha as "kesha" */
  const plain = s => s.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/ß/g, 'ss').replace(/ø/g, 'o').replace(/đ/g, 'd').replace(/ł/g, 'l').replace(/æ/g, 'ae').replace(/œ/g, 'oe').replace(/(?<=\p{L})!(?=\p{L})/gu, 'i').replace(/(?<=\p{L})\$|\$(?=\p{L})/gu, 's').replace(/['’‘`´]/g, '').replace(/&/g, ' and ').replace(/[^\p{L}\p{N}]+/gu, ' ').trim().replace(/ n (?=\p{L})/gu, ' and ');
  const GUEST = /\s*[\s([](?:feat|ft|featuring|with|con|met|mit)\b\.?\s.*$/i, FIRST_OF = /\s*(?:,|;|\/|\+|&|\bx\b|\bvs\.?\b|\bfeat|\bft\b)\s*/i, AND = /\s*(?:,|;|\/|\+|&|\bx\b|\bvs\.?\b|\band\b|\bund\b|\by\b|\be\b|\bet\b|\ben\b|\bi\b)\s*/i;
  /** the names under which an artist can be looked up: as written, without guests, the first one alone, and "Jackson, Michael" the right way round */
  function artists(a) { const b = a.replace(GUEST, ''), turned = a.match(/^([^,]+),\s*([^,&]+)$/), out = [plain(a), plain(b), plain(b.split(FIRST_OF)[0]), plain(b.split(AND)[0])]; if (turned) out.push(plain(`${turned[2]} ${turned[1]}`)); return [...new Set(out.map(v => v.startsWith('the ') ? v.slice(4) : v))].filter(Boolean); }
  /** the artist to count for: without guests */
  const lead = a => a.replace(GUEST, '').split(/\s+(?:x|vs\.?|feat\.?|ft\.?)\s+/i)[0].trim() || a;
  /** in brackets after a title, these make it another version */
  const OTHER = /\b(?:live|remix\w*|re ?mix|mix|dub|karaoke|cover|instrumental|tribute|demo|acoustic|a ?cappella|reprise|medley|mashup|rehearsal|outtake|session\w*|interview|skit)\b/i;
  /** the names under which a title can be looked up: as written, then without what stands in brackets or after a dash, last the part after the last dash */
  function names(t) { const a = t.replace(GUEST, ''), bare = a.replace(/\s*[([{][^)\]}]*[)\]}]?/g, ' '), dash = bare.replace(/\s+[-–—]\s+.*$/, ''), num = dash.replace(/^\s*\d{1,3}\s*[-._)]\s*/, ''), last = bare.match(/^.+\s[-–—]\s+(.+)$/)?.[1] || ''; return [...new Set([t, a, bare, dash, num, last, plain(num).replace(/\s+(?:radio edit|remaster\w*|\d{4}|remix|live|edit|original mix)$/, '')].map(plain))].filter(Boolean); }
  const NAMED = { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', nbsp: ' ' }, cyrillic = new TextDecoder('windows-1251'), utf8 = new TextDecoder(), latin = t => Uint8Array.from(t, c => c.charCodeAt(0));
  /** what a station meant to write: entities, UTF-8 read as Latin-1, Cyrillic read as Latin-1, underscores for spaces */
  function repair(t) { t = t.replace(/&#(\d{2,6});/g, (_, n) => String.fromCodePoint(Math.min(+n, 0x10ffff))).replace(/&(\w{2,4});/g, (m, n) => NAMED[n] ?? m);
    if (/[\u00c2-\u00f4][\u0080-\u00bf]/.test(t) && !/[^\u0000-\u00ff]/.test(t)) { const u = utf8.decode(latin(t)); if (!u.includes('\ufffd')) t = u; }
    if (!/[^\u0000-\u00ff]/.test(t)) { const high = (t.match(/[\u00c0-\u00ff]/g) || []).length, low = (t.match(/[a-z]/gi) || []).length; if (high > 5 && high > low * 1.5) t = cyrillic.decode(latin(t)); }
    return t.replace(/_/g, ' ').replace(/\s+/g, ' ').trim(); }
  /** "Artist - Title" in two; stations write all sorts of dashes, some a number in front, some the year or their address behind, some the artist twice */
  const ADDRESS = /\s*(?:[-–—|•]+|\()\s*(?:https?:\/\/)?(?:[\w-]+\.)+(?:com|net|org|info|fr|de|fm|it|es|nl|ro|gr|be|ch|at|eu|radio)\)?\/?\s*$/i;
  function split(text) { const all = repair(text), bare = all.replace(ADDRESS, ''), t = (/\s[-–—~|]\s/.test(bare) ? bare : all).replace(/\/\d{4}$/, '').replace(/^\s*\d{1,3}\s*[-.)]\s+(?=.*\s[-–—]\s)/, '').trim(), m = t.match(/^(.+?)\s+[-–—~|]\s+(.+)$/) || t.match(/^(.+?)\s*[-–—]\s+(.+)$/) || t.match(/^(.+?)\s+[-–—]\s*(.+)$/); if (!m) return null; const a = m[1].trim(), b = m[2].trim(), twice = b.slice(a.length).match(/^\s*[-–—]\s*(\S.*)$/); return [a, twice && b.slice(0, a.length).toLowerCase() === a.toLowerCase() ? twice[1] : b]; }
  /** capitals only become words with one capital each */
  const small = w => /^[BCDFGHJKLMNPQRSTVWXZ]{2,4}$|^\p{L}{1,3}(?:\/\p{L}{1,3})+$/u.test(w) /* ZZ, DJ, AC/DC */ ? w : w.toLowerCase().replace(/(?<![\p{L}'’])\p{L}/gu, c => c.toUpperCase()).replace(/(?<!\p{L})[DOL]['’]\p{L}/gu, c => c.toUpperCase());
  const calm = s => s.split(/(\([^)]*\)|\[[^\]]*\])/).map(p => /\p{Lu}/u.test(p) && !/\p{Ll}/u.test(p) && p.trim().length > 4 ? p.replace(/[\p{L}'’]+(?:\/[\p{L}'’]+)*/gu, small) : p).join('');
  /** The year that a station writes beside a title: { artist, title, year } or null. "Artist - Title (1937)" can be read anywhere. Stations with old records have habits of their own, read only where we know them (`always`):
      "1927 [US] - Title - Artist [record]", "ARTIST - SINGER - TITLE - 1943 - (authors)", "Artist - Title (1906, Italian) | their address", and in Chinese no dash at all. */
  function stated(text, always = false) { let t = repair(text), y = 0, m; const is = v => +v >= 1890 && +v <= new Date().getFullYear(), out = (a, b) => { a = a.trim(); b = b.replace(/\s+/g, ' ').replace(/[\s.]+$/, '').trim(); return a && b ? { artist: calm(a), title: calm(b), year: y } : null; };
    if (always) { t = t.replace(/\s*\|\s*[\w-]+(?:\.[\w-]+)+\s*$/, ''); if ((m = t.match(/^(\d{4}) \[[^\]]*\] - (.+?) - (.+?)(?:\s*\[[^\]]*\])*$/)) && is(m[1])) { y = +m[1]; return out(m[3], m[2]); } if ((m = t.match(/^(.+?) - (.+?)\.? - (\d{4})(?: - .*)?$/)) && is(m[3])) { y = +m[3]; return out(m[1], m[2].split(' - ').at(-1)); } }
    const all = [...t.matchAll(/\s*[([（]\s*(\d{4})(?:\s*,[^()[\]（）]*)?\s*[)\]）]/g)].filter(m => is(m[1])); if (!(m = all.at(-1))) return null; y = +m[1]; t = t.slice(0, m.index) + ' ' + t.slice(m.index + m[0].length);
    const p = split(t) || always && /[\u3400-\u9fff]/.test(t) && t.trim().match(/^(\S+)\s+(\S.*)$/)?.slice(1); return p ? out(p[0], p[1]) : null; }
  /** what the catalogue files a title under: as written, and without a subtitle in brackets, unless that makes it another version */
  function filed(t) { const out = [plain(t)], end = t.match(/^(.*?\S)\s*[([]([^()[\]]*)[)\]]\s*$/), start = t.match(/^\s*[([][^()[\]]*[)\]]\s*(\S.*)$/); if (end && !OTHER.test(end[2])) out.push(plain(end[1])); if (start) out.push(plain(start[1])); return [...new Set(out)].filter(Boolean); }
  /** Some stations lose what comes after an apostrophe: "Fats Waller - When Somebody Thinks You". This is what is left then, with a mark that no spelling has. */
  const stump = t => { const s = plain(t.split(/['’‘`´]/)[0]); return s && s + '’'; };
  /** a hash of artist and title in two halves, blind to spaces, so that ACDC is AC/DC; of the second half, the 11 low bits are left free for the date */
  function hash(a, t) { let p = 0xdeadbeef, q = 0x41c6ce57; const s = a + '|' + t; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); if (c === 32) continue; p = Math.imul(p ^ c, 2654435761); q = Math.imul(q ^ c, 1597334677); } p = Math.imul(p ^ p >>> 16, 2246822507) ^ Math.imul(q ^ q >>> 13, 3266489909); q = Math.imul(q ^ q >>> 16, 2246822507) ^ Math.imul(p ^ p >>> 13, 3266489909); return [q >>> 0, (p & ~2047) >>> 0]; }

  /* ---- the table: 36 bits of the hash of each song, and its year. The first twenty say in which of a million boxes it lies, the other sixteen which one it is there ---- */
  const Y0 = 1880, unbase = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)); let from = null, low, years;
  const place = ([hi, lo]) => [hi >>> 12, (hi & 4095) << 4 | lo >>> 28];
  function open(t) { const n = unbase(t.boxes); low = new Uint16Array(unbase(t.songs).buffer); years = unbase(t.years); from = new Uint32Array(n.length * 2 + 1); for (let i = 0; i < n.length; i++) { from[2 * i + 1] = from[2 * i] + (n[i] & 15); from[2 * i + 2] = from[2 * i + 1] + (n[i] >> 4); } }
  function find(a, t) { const [box, rest] = place(hash(a, t)); for (let i = from[box]; i < from[box + 1]; i++) if (low[i] === rest) return Y0 + years[i]; return 0; }
  const look = (as, ts) => { for (const t of ts) for (const a of as) { const y = find(a, t); if (y) return y; } return 0; };
  /** which of the two is the artist is seen by which way round the song is known */
  function search(text) {
    const p = split(text); if (!p) return null; let [a, t] = p, y = look(artists(a), names(t)); if (!y && (y = look(artists(t), names(a)))) [a, t] = [t, a];
    if (!y) { const q = split(t); if (q && (y = look(artists(q[0]), names(q[1])))) [a, t] = q; } /* "Some station - Artist - Title" */ y ||= look(artists(a), [stump(t)]); return y ? { artist: calm(a), title: calm(t), year: y } : null;
  }
  /** The song behind the words of a station: { artist, title, year } or null. A year written by the station counts if it lies well before the one in the table, which often knows only a later edition; if the table doesn't know the song;
      and always with stations that play old records and tell the year of each (kind `dated`). A later one is that of a reissue. For a station of one artist or one age (`era`, "1935-1944"), any other year must be wrong, and none is better. */
  function read(text, { kind = '', era = '' } = {}) { const s = judge(text, kind === 'dated'), [a, b] = era ? era.split('-').map(Number) : [0, 9999]; return s && s.year >= a && s.year <= b ? s : null; }
  function judge(text, always) { const s = stated(text, always); if (!s) return always ? null : search(text); if (always) return s; const f = search(`${s.artist} - ${s.title}`) || search(text); if (!f) return s.year < 2020 ? s : null; return s.year < f.year - 2 ? { ...f, year: s.year } : f; }

  /* ---- the status pages of the stations ---- */
  /** the servers of small stations write all sorts of things and call them JSON */
  function parse(b) { const s = utf8.decode(b), t = s.includes('\ufffd') ? western.decode(b) : s; try { return JSON.parse(t); } catch { return JSON.parse(t.replace(/[\u0000-\u001f]+/g, ' ').replace(/:\s*-\s*,/g, ':null,').replace(/\\(?!["\\/bfnrtu])/g, '\\\\')); } }
  const western = new TextDecoder('windows-1252'), tidy = v => typeof v === 'string' || typeof v === 'number' ? String(v).replace(/\s+/g, ' ').trim().slice(0, 200) : '', both = (a, t) => a && t && !t.toLowerCase().includes(a.toLowerCase()) ? `${a} - ${t}` : t || a, when = s => Date.parse(String(s).replace(/^(\S+) (\S+) ([+-]\d\d)(\d\d)$/, '$1T$2$3:$4')) / 1000 || 0;
  /** what is on: [title, began?, length?], or null if the page doesn't speak of this stream. `mount` tells which of several streams on an Icecast server is meant */
  function heard(kind, j, mount = '') {
    if (kind === 'icecast') { for (const s of [].concat(j.icestats?.source || [])) { let p; try { p = new URL(s.listenurl).pathname; } catch { continue; } if (p === mount) return [both(tidy(s.artist), tidy(s.title ?? s.yp_currently_playing))]; } return null; }
    if (kind === 'shoutcast') return [tidy(j.songtitle)];
    if (kind === 'laut') { const a = when(j.started_at), b = when(j.ends_at); return [j.type === 'song' && tidy(j.artist?.name) && tidy(j.title) ? `${tidy(j.artist.name)} - ${tidy(j.title)}` : '', a, b > a ? Math.round(b - a) : Math.round(j.length || 0)]; }
    if (kind === 'radioco') return [j.status === 'online' ? tidy(j.current_track?.title) : '', when(j.current_track?.start_time), 0];
    const n = j.now_playing, a = tidy(n?.song?.artist), t = tidy(n?.song?.title); return [a && t ? `${a} - ${t}` : tidy(n?.song?.text), n?.played_at || 0, Math.round(n?.duration || 0)];
  }
  /** the title that travels inside a stream, once it has come by; null before that */
  function inside(b) { const s = western.decode(b).match(/StreamTitle='(.*?)';/s); if (!s) return null; const l = Uint8Array.from(unwestern(s[1])), u = utf8.decode(l); return tidy(u.includes('\ufffd') ? s[1] : u); }
  const back = new Map([...Array(256).keys()].map(i => [western.decode(Uint8Array.of(i)), i])), unwestern = t => [...t].map(c => back.get(c) ?? 63);
  return { parse, heard, inside, plain, artists, names, lead, repair, split, stated, filed, stump, hash, place, calm, open, find, search, read, Y0 };
})();
if (typeof module === 'object') module.exports = Songs; // the tools and the tests read it with Node
