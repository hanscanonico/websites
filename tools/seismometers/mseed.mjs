// Reads one miniSEED 2 record, the format seismometers all over the world send their samples in.
// Returns { id: 'NET.STA.LOC.CHA', start (ms), rate, samples (counts) } or null for a record without samples.
// Live lines always send packets of 512 bytes; archives use longer ones too, so `records` reads each one's own length.

const NIB = [[1, 30], [2, 15], [3, 10]], NIB3 = [[5, 6], [6, 5], [7, 4]];

export function record(b) {
  const year = b.readUInt16BE(20), le = year < 1950 || year > 2100;
  const u16 = o => (le ? b.readUInt16LE(o) : b.readUInt16BE(o)), i16 = o => (le ? b.readInt16LE(o) : b.readInt16BE(o)), i32 = o => (le ? b.readInt32LE(o) : b.readInt32BE(o));
  const str = (a, z) => b.toString('latin1', a, z).trim();
  const id = [str(18, 20), str(8, 13), str(13, 15), str(15, 18)].join('.'), n = u16(30), f = i16(32), m = i16(34);
  if (!n || !f) return null;
  let start = Date.UTC(u16(20), 0, u16(22), b[24], b[25], b[26]) + u16(28) / 10;
  if (!(b[36] & 2)) start += i32(40) / 10;
  const rate = (f > 0 ? f : -1 / f) * (m > 0 ? m : -1 / m);
  let enc = 11, big = true;
  for (let o = u16(46), k = 0; o && o + 8 <= b.length && k < 8; o = u16(o + 2), k++) {
    if (u16(o) === 1000) { enc = b[o + 4]; big = b[o + 5] === 1; }
    if (u16(o) === 1001) start += b.readInt8(o + 5) / 1000;
  }
  const samples = decode(b, u16(44), n, enc, big);
  return samples && { id, start, rate, samples };
}

function decode(b, at, n, enc, big) {
  const i32 = o => (big ? b.readInt32BE(o) : b.readInt32LE(o));
  const out = new Float64Array(n);
  if (enc === 1) { for (let i = 0; i < n; i++) out[i] = big ? b.readInt16BE(at + 2 * i) : b.readInt16LE(at + 2 * i); return out; }
  if (enc === 3) { for (let i = 0; i < n; i++) out[i] = i32(at + 4 * i); return out; }
  if (enc === 4) { for (let i = 0; i < n; i++) out[i] = big ? b.readFloatBE(at + 4 * i) : b.readFloatLE(at + 4 * i); return out; }
  if (enc !== 10 && enc !== 11) return null;
  // Steim compression: frames of sixteen words, the first of which says how the others are packed; what is packed are the differences
  let k = 0, x = 0, last = 0;
  const add = d => { if (k < n) { x = k ? x + d : x; out[k++] = x; } };
  const split = (w, count, bits) => { for (let i = count - 1; i >= 0; i--) add((w << (32 - bits * (i + 1))) >> (32 - bits)); };
  for (let frame = at; frame + 64 <= b.length && k < n; frame += 64) {
    const how = i32(frame);
    for (let w = 1; w < 16 && k < n; w++) {
      const o = frame + 4 * w, c = (how >> (30 - 2 * w)) & 3;
      if (frame === at && w === 1) { x = i32(o); continue; }
      if (frame === at && w === 2) { last = i32(o); continue; }
      if (!c) continue;
      if (c === 1) { for (let i = 0; i < 4; i++) add(b.readInt8(o + i)); continue; }
      if (enc === 10 && c === 2) { for (let i = 0; i < 4; i += 2) add(big ? b.readInt16BE(o + i) : b.readInt16LE(o + i)); continue; }
      const v = i32(o);
      if (enc === 10) add(v);
      else { const d = (v >>> 30) & 3; if (c === 2) { if (d) split(v, ...NIB[d - 1]); } else if (d < 3) split(v, ...NIB3[d]); }
    }
  }
  return k === n && out[n - 1] === last ? out : null; // the record carries its own last value: a check that costs nothing
}

/** all the records of a file from an archive */
export function* records(b) {
  for (let o = 0; o + 64 <= b.length;) {
    const year = b.readUInt16BE(o + 20), le = year < 1950 || year > 2100, u16 = i => (le ? b.readUInt16LE(o + i) : b.readUInt16BE(o + i));
    let size = 512; for (let at = u16(46), k = 0; at && k < 8; at = u16(at + 2), k++) if (u16(at) === 1000) size = 1 << b[o + at + 6];
    const r = record(b.subarray(o, o + size)); if (r) yield r; o += size;
  }
}
