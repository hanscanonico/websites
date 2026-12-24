// How recordings travel: a small JSON head, then sixteen-bit numbers, all of it gzipped. Each station's row holds differences from one step to the
// next, low bytes first and high bytes after them, because that packs best. The page has the same reader (solid-ground/box.js).
import { gzipSync, gunzipSync } from 'node:zlib';

/** rows: Int16Array of n rows of `steps`; more: further Int16 numbers, stored as they are */
export function box(head, rows, more = new Int16Array(0)) {
  const { n, steps } = head, N = rows.length + more.length, text = Buffer.from(JSON.stringify({ ...head, more: more.length || undefined }));
  const b = Buffer.alloc(3 + text.length + 2 * N); b.writeUIntLE(text.length, 0, 3); text.copy(b, 3);
  const lo = 3 + text.length, hi = lo + N, put = (i, v) => { b[lo + i] = v & 255; b[hi + i] = (v >> 8) & 255; };
  for (let r = 0; r < n; r++) for (let k = 0, was = 0; k < steps; k++) { const i = r * steps + k; put(i, rows[i] - was); was = rows[i]; }
  for (let i = 0; i < more.length; i++) put(rows.length + i, more[i]);
  return gzipSync(b, { level: 9 });
}

export function unbox(file) {
  const b = gunzipSync(file), len = b.readUIntLE(0, 3), head = JSON.parse(b.toString('utf8', 3, 3 + len)), size = head.n * head.steps, N = size + (head.more || 0), lo = 3 + len, hi = lo + N;
  const all = new Int16Array(N); for (let i = 0; i < N; i++) all[i] = b[lo + i] | b[hi + i] << 8;
  for (let r = 0; r < head.n; r++) for (let k = 1; k < head.steps; k++) all[r * head.steps + k] += all[r * head.steps + k - 1];
  return { head, rows: all.subarray(0, size), more: all.subarray(size) };
}
