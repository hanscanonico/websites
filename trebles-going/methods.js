'use strict';
/* Methods, in the place notation of the Central Council's library: "-" swaps every pair, digits name the places that stay put.
   A comma ends a block that is rung forwards, then backwards. */
const METHODS = {
  hunt6: { title: 'Plain hunt on six', n: 6, pn: '-16', short: 'Plain hunt' },
  bob4: { title: 'Plain Bob Minimus', n: 4, pn: '-14-14,12', short: 'Plain Bob' },
  bob5: { title: 'Plain Bob Doubles', n: 5, pn: '5.1.5.1.5,125', short: 'Plain Bob' },
  grandsire5: { title: 'Grandsire Doubles', n: 5, pn: '3,1.5.1.5.1', short: 'Grandsire' },
  stedman5: { title: 'Stedman Doubles', n: 5, pn: '3.1.5.3.1.3,1', short: 'Stedman' },
  bob6: { title: 'Plain Bob Minor', n: 6, pn: '-16-16-16,12', short: 'Plain Bob' },
  kent6: { title: 'Kent Treble Bob Minor', n: 6, pn: '34-34.16-12-16-12-16,16', short: 'Kent' },
  cambridge6: { title: 'Cambridge Surprise Minor', n: 6, pn: '-36-14-12-36-14-56,12', short: 'Cambridge' },
  grandsire7: { title: 'Grandsire Triples', n: 7, pn: '3,1.7.1.7.1.7.1', short: 'Grandsire' },
  bob8: { title: 'Plain Bob Major', n: 8, pn: '-18-18-18-18,12', short: 'Plain Bob' },
  cambridge8: { title: 'Cambridge Surprise Major', n: 8, pn: '-38-14-1258-36-14-58-16-78,12', short: 'Cambridge' },
};
const rounds = n => Array.from({ length: n }, (_, i) => i + 1);
function changesOf(pn) {
  const list = t => t.replace(/-/g, '.-.').split('.').filter(Boolean), there = a => a.concat(a.slice(0, -1).reverse()), blocks = pn.split(',');
  return blocks.length > 1 ? blocks.flatMap(b => there(list(b))) : list(pn);
}
function change(row, c) { // every bell stays, or trades places with a neighbour
  const out = row.slice(), stay = c === '-' ? '' : c;
  for (let p = 0; p < row.length - 1; p++) if (!stay.includes(p + 1) && !stay.includes(p + 2)) { out[p] = row[p + 1]; out[p + 1] = row[p]; p++; }
  return out;
}
/* Ring lead after lead until the bells come home. Returns every row after the opening rounds, the last one being rounds again. */
function course(m) {
  const ch = changesOf(m.pn), rows = [], home = rounds(m.n).join(); let row = rounds(m.n);
  do for (const c of ch) rows.push(row = change(row, c)); while (row.join() !== home && rows.length < 2000);
  return { rows, lead: ch.length };
}
const isTrue = rows => new Set(rows.map(r => r.join())).size === rows.length;
/* The plain changes on four bells, as Duckworth and Stedman printed them in 1668: only one pair moves at a time. */
const PLAIN_1668 = '2134 2314 2341 3241 3214 3124 1324 1342 3142 3412 3421 4321 4312 4132 1432 1423 4123 4213 4231 2431 2413 2143 1243 1234'.split(' ').map(r => [...r].map(Number));
if (typeof module !== 'undefined') module.exports = { METHODS, rounds, changesOf, change, course, isTrue, PLAIN_1668 };
