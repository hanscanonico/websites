// What the recorder needs to take up the thread after a restart: the one-second speeds of the last two hours, the last raw seconds of every station so that the
// new ones join on without a gap, the number of each station's last packet, and how far the files had been written.

/** speed: Float32Array, `newest` a list of seconds, `slow` one Slow per station, `numbers` a Map of packet numbers; step and part: the last one worked out, the next one to write */
export function freeze({ list, at, step, part, speed, newest, slow, numbers }) {
  const h = Buffer.from(JSON.stringify({ list, n: slow.length, at, step, part, newest: [...newest], numbers: [...numbers], raw: slow.map(s => [s.start, s.rate, s.next, s.raw.length]) }));
  const head = Buffer.alloc(4 + Math.ceil(h.length / 4) * 4, 32); head.writeUInt32LE(head.length - 4, 0); h.copy(head, 4);
  return Buffer.concat([head, Buffer.from(speed.buffer, speed.byteOffset, speed.byteLength), ...slow.map(s => Buffer.from(s.raw.buffer, s.raw.byteOffset, s.raw.byteLength))]);
}

/** Puts it all back into `speed`, `newest` and `slow` and returns the rest. A file of another list, an old one or a damaged one gives null, and then nothing has been touched. */
export function thaw(b, { list, now, oldest, speed, newest, slow }) {
  let h, at; try { at = 4 + b.readUInt32LE(0); h = JSON.parse(b.toString('utf8', 4, at)); } catch { return null; }
  if (h.list !== list || h.n !== slow.length || !(now - h.at < oldest) || h.newest?.length !== h.n || h.raw?.length !== h.n || !Number.isInteger(h.step) || !Number.isInteger(h.part)) return null;
  if (b.length !== at + speed.byteLength + h.raw.reduce((s, r) => s + r[3] * 8, 0)) return null;
  const cut = size => { const a = b.buffer.slice(b.byteOffset + at, b.byteOffset + at + size); at += size; return a; };
  speed.set(new Float32Array(cut(speed.byteLength))); newest.set(h.newest); h.raw.forEach(([start, rate, next, k], i) => Object.assign(slow[i], { start, rate, next, raw: new Float64Array(cut(k * 8)) }));
  return { at: h.at, step: h.step, part: h.part, numbers: new Map(h.numbers) };
}
