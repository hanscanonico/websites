// The table of years.js: for every song 36 bits of the hash of its artist and title, and the year. songs.js in any-year-now reads it.
import { createRequire } from 'node:module'; export const Songs = createRequire(import.meta.url)('../../any-year-now/songs.js'); const { hash, place, artists, filed, Y0 } = Songs;
/** the number of a song: which of a million boxes, and which one it is there */
export const key = (artist, title) => { const [box, rest] = place(hash(artist, title)); return box * 65536 + rest; };
/** all the numbers under which a song is filed */
export const keys = (artist, title) => artists(artist).slice(0, 1).flatMap(a => filed(title).map(t => key(a, t)));
/** a Map from numbers to years as the three texts that Songs.open reads */
export function pack(table) {
  const boxes = new Uint8Array(1 << 19), l = [...table].sort((a, b) => a[0] - b[0]), low = new Uint16Array(l.length), years = new Uint8Array(l.length), text = b => Buffer.from(b.buffer, b.byteOffset, b.byteLength).toString('base64');
  l.forEach(([k, y], i) => { const b = Math.floor(k / 65536), h = b & 1 ? 4 : 0; if ((boxes[b >> 1] >> h & 15) === 15) throw new Error('a box is full'); boxes[b >> 1] += 1 << h; low[i] = k % 65536; years[i] = y - Y0; }); return { boxes: text(boxes), songs: text(low), years: text(years) };
}
