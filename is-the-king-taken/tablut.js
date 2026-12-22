/* The game itself: rules, scoring and search. The same program as experiment/tablut.c, checked against it position by position.
   It is one function, so that the page can also hand its text to a worker. */
function Tablut() {
  const E = 0, M = 1, S = 2, K = 3, W = 4, N = 121, AT = (r, c) => (r + 1) * 11 + c + 1, CASTLE = AT(4, 4), WIN = 30000, D = [1, 11, -1, -11], X = [10, 12, -10, -12];
  const EDGE = new Uint8Array(N), CLS = new Uint8Array(N), NEAR = new Uint8Array(N), abs = Math.abs;
  for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) { const x = Math.min(r, 8 - r), y = Math.min(c, 8 - c), a = Math.min(x, y), b = Math.max(x, y); CLS[AT(r, c)] = b * (b + 1) / 2 + a; EDGE[AT(r, c)] = +(a === 0); NEAR[AT(r, c)] = +(abs(r - 4) + abs(c - 4) === 1); }
  // two random numbers for every man on every square, so that a position has a name
  let z = 7; const roll = () => { z = z + 0x6D2B79F5 | 0; let t = Math.imul(z ^ z >>> 15, 1 | z); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return (t ^ t >>> 14) | 0; };
  const Z1 = Int32Array.from({ length: 5 * N }, roll), Z2 = Int32Array.from({ length: 5 * N }, roll), T1 = roll(), T2 = roll();

  let also = true, hostile = true, w = new Int32Array(70); // the reading of rule 9, rule 14, and what each thing on the board is worth
  const b = new Uint8Array(N); let side = 0, king = CASTLE, v = 0, k1 = 0, k2 = 0; // side 0 the Muscovites, 1 the Swedes
  const p1 = new Int32Array(1024), p2 = new Int32Array(1024); let np = 0, fresh = 0;
  const again = () => { let n = 0; for (let i = np - 1; i >= fresh; i--) if (p1[i] === k1 && p2[i] === k2) n++; return n; };

  const corners = q => +(b[q + 10] === M) + +(b[q + 12] === M) + +(b[q - 10] === M) + +(b[q - 12] === M);
  const worth = (x, q) => x === M ? w[CLS[q]] + w[69] * corners(q) : w[(x - 1) * 15 + CLS[q]];
  function place(cells, turn) { // cells: 81 of 0 to 3
    b.fill(W); v = k1 = k2 = np = fresh = 0; side = turn; for (let i = 0; i < 81; i++) { const q = AT(i / 9 | 0, i % 9), x = cells[i]; b[q] = x; if (x === K) king = q; if (x) { k1 ^= Z1[x * N + q]; k2 ^= Z2[x * N + q]; } }
    if (side) { k1 ^= T1; k2 ^= T2; } for (let i = 12; i < 109; i++) { const x = b[i]; if (x && x < W) v += x === M ? w[CLS[i]] + w[69] * (+(b[i + 10] === M) + +(b[i + 12] === M)) : w[(x - 1) * 15 + CLS[i]]; }
  }
  const OPEN = (() => { const a = new Array(81).fill(0), s = (r, c, x) => { a[r * 9 + c] = x; }; for (let i = 3; i < 6; i++) { s(0, i, M); s(8, i, M); s(i, 0, M); s(i, 8, M); } s(1, 4, M); s(7, 4, M); s(4, 1, M); s(4, 7, M); for (const i of [1, 2]) { s(4 + i, 4, S); s(4 - i, 4, S); s(4, 4 + i, S); s(4, 4 - i, S); } s(4, 4, K); return a; })();

  const beside = () => +(b[king + 1] === M) + +(b[king + 11] === M) + +(b[king - 1] === M) + +(b[king - 11] === M);
  const taken = d => king === CASTLE ? beside() === 4 : NEAR[king] ? beside() === 3 : also ? b[king + D[d]] === M && b[king - D[d]] === M : beside() === 4;
  // Undo records live in one long array: from, to, king, score, two keys, how many were taken, and where.
  const U = new Int32Array(11 * 80);
  function make(from, to, u) { // 0, or 1 if the king is out, 2 if he is taken
    const me = b[from]; let res = 0, n = 0; U[u] = from; U[u + 1] = to; U[u + 2] = king; U[u + 3] = v; U[u + 4] = k1; U[u + 5] = k2;
    b[from] = E; v += worth(me, to) - worth(me, from); b[to] = me; k1 ^= Z1[me * N + from] ^ Z1[me * N + to]; k2 ^= Z2[me * N + from] ^ Z2[me * N + to];
    if (me === K) { king = to; if (EDGE[to]) res = 1; }
    if (!res) for (let d = 0; d < 4; d++) {
      const q = to + D[d], x = b[q]; if (x === E || x === W) continue; const r = q + D[d], y = b[r]; let gone = false;
      if (!side) { if (x === S) gone = y === M || (r === CASTLE && (y === E ? hostile : y === K && beside() === 3)); else if (x === K && taken((d + 2) & 3)) res = 2; }
      else if (x === M) gone = y === S || y === K || (r === CASTLE && y === E && hostile);
      if (gone) { b[q] = E; v -= worth(x, q); k1 ^= Z1[x * N + q]; k2 ^= Z2[x * N + q]; U[u + 7 + n++] = q; }
    }
    U[u + 6] = n; side ^= 1; k1 ^= T1; k2 ^= T2; return res;
  }
  function undo(u) { side ^= 1; b[U[u]] = b[U[u + 1]]; b[U[u + 1]] = E; king = U[u + 2]; v = U[u + 3]; k1 = U[u + 4]; k2 = U[u + 5]; for (let i = 0; i < U[u + 6]; i++) b[U[u + 7 + i]] = side ? M : S; }
  function moves(out) { let n = 0; for (let f = 12; f < 109; f++) { const x = b[f]; if (x === E || x === W || (x === M) === !!side) continue; for (let d = 0; d < 4; d++) for (let t = f + D[d]; b[t] === E && t !== CASTLE; t += D[d]) out[n++] = f << 7 | t; } return n; }
  function shut() { const seen = new Uint8Array(N), st = []; for (let i = 12; i < 109; i++) if (b[i] === S || b[i] === K) { st.push(i); seen[i] = 1; } while (st.length) { const q = st.pop(); if (EDGE[q]) return false; for (let d = 0; d < 4; d++) { const t = q + D[d]; if (!seen[t] && b[t] === E) { seen[t] = 1; st.push(t); } } } return true; }

  const slide = (q, d) => { let t = q + d; while (b[t] === E && t !== CASTLE) t += d; return t; };
  function lines() { let n = 0; for (let d = 0; d < 4; d++) if (b[slide(king, D[d])] === W) n++; return n; }
  const reach = (q, not) => { for (let d = 0; d < 4; d++) if (d !== not && b[slide(q, D[d])] === M) return true; return false; };
  function falls() { // Muscovites to move: can they take the king at once?
    const k = king, need = k === CASTLE ? 4 : NEAR[k] ? 3 : 4;
    if (k !== CASTLE && !NEAR[k] && also) { for (let d = 0; d < 4; d++) if (b[k + D[d]] === M && b[k - D[d]] === E && reach(k - D[d], d)) return true; return false; }
    if (beside() !== need - 1) return false; for (let d = 0; d < 4; d++) { const q = k + D[d]; if (b[q] === E && q !== CASTLE) return reach(q, (d + 2) & 3); } return false;
  }
  const seen = new Uint8Array(N), fq = new Uint8Array(N), way = new Int8Array(N);
  function far() { let h = 0, t = 0; seen.fill(0); fq[t] = king; way[t++] = -1; seen[king] = 1;
    while (h < t) { const s = fq[h], k = seen[s], from = way[h++]; for (let d = 0; d < 4; d++) { if (from >= 0 && !((d ^ from) & 1)) continue; for (let x = s + D[d]; b[x] === E && x !== CASTLE; x += D[d]) { if (seen[x]) continue; if (EDGE[x]) return k > 5 ? 5 : k; seen[x] = k + 1; fq[t] = x; way[t++] = d; } } } return 6; }
  let noise = 0, salt = 1;
  function judge(ply) {
    const k = king, open = k !== CASTLE && !NEAR[k]; let s = v + w[45], l = 0, go = 0, a = 0, axes = 0; if (side) s += w[46];
    for (let d = 0; d < 4; d++) { let t = k + D[d]; if (b[t] === M) { a++; if (b[k - D[d]] === E) axes++; } while (b[t] === E && t !== CASTLE) { t += D[d]; go++; } if (b[t] === W) l++; }
    if (l && !side) s += w[47 + (l > 2 ? 2 : l - 1)]; else if (!l) { const g = far(); if (side && g === 6 && shut()) return -(WIN - ply); s += w[48 + 5 * side + g]; }
    if (a) s += w[59 + (open ? 3 : 0) + (a > 3 ? 3 : a)]; if (open && axes) s += w[66 + side] * axes; s += w[68] * go;
    if (noise) { let h = Math.imul(k1 ^ salt, 0x9E3779B1); h = Math.imul(h ^ h >>> 15, 0x85EBCA6B); s += (((h >>> 13) & 1023) - 512) * noise / 512 | 0; }
    s = s > 20000 ? 20000 : s < -20000 ? -20000 : s; return side ? s : -s;
  }

  const TB = 1 << 17, t1 = new Int32Array(TB), t2 = new Int32Array(TB), tv = new Int16Array(TB), td = new Int8Array(TB), th = new Uint8Array(TB), tm = new Uint16Array(TB), hist = new Int32Array(2 << 14);
  const lists = Array.from({ length: 24 }, () => [new Uint16Array(256), new Int32Array(256)]); let nodes = 0, until = Infinity, late = false, best = 0;
  function search(depth, a, z, ply) {
    if (!(++nodes & 1023) && performance.now() > until) late = true; if (late) return 0;
    if (ply) { if (side) { if (lines()) return WIN - ply - 1; } else if (falls()) return WIN - ply - 1; } if (!depth) return judge(ply);
    const e = k1 & (TB - 1), hit = t1[e] === k1 && t2[e] === k2; if (hit && ply && td[e] >= depth && abs(tv[e]) < WIN - 300 && (!th[e] || (th[e] === 1 ? tv[e] >= z : tv[e] <= a))) return tv[e];
    const [m, sc] = lists[ply], n = moves(m), first = hit ? tm[e] : 0, a0 = a, u = ply * 11, hs = side << 14; let top = -WIN * 2, bm = 0;
    for (let i = 0; i < n; i++) { const f = m[i] >> 7, t = m[i] & 127; let s = hist[hs | m[i]]; if (m[i] === first) s = 1 << 30; else if (b[f] === K) s += 1 << 12; else for (let d = 0; d < 4; d++) { const q = t + D[d], x = b[q]; if (x === (side ? M : S)) { const y = b[q + D[d]]; if (y === (side ? S : M) || (side && y === K)) s += 1 << 20; } else if (!side && x === K) s += 1 << 14; } sc[i] = s; }
    for (let i = 0; i < n; i++) {
      let j = i; for (let k = i + 1; k < n; k++) if (sc[k] > sc[j]) j = k; const mv = m[j]; m[j] = m[i]; m[i] = mv; const ts = sc[j]; sc[j] = sc[i]; sc[i] = ts;
      const r = make(mv >> 7, mv & 127, u); if (!r && again() >= 2) { undo(u); continue; } let s;
      if (r) s = WIN - ply - 1; else if (!bm) s = -search(depth - 1, -z, -a, ply + 1); else { s = -search(depth - 1, -a - 1, -a, ply + 1); if (s > a && s < z) s = -search(depth - 1, -z, -a, ply + 1); }
      undo(u); if (late) return 0; if (s > top) { top = s; bm = mv; if (!ply) best = mv; } if (s > a) a = s; if (a >= z) { if (hist[hs | mv] < 2048) hist[hs | mv] += depth * depth; break; }
    }
    if (!bm) return -WIN + ply; t1[e] = k1; t2[e] = k2; tv[e] = top; td[e] = depth; th[e] = top >= z ? 1 : top <= a0 ? 2 : 0; tm[e] = bm; return top;
  }
  const RC = q => [(q / 11 | 0) - 1, q % 11 - 1], cells = () => Array.from({ length: 81 }, (_, i) => b[AT(i / 9 | 0, i % 9)]);

  return {
    WIN, OPEN,
    rules(o) { also = o.also; hostile = o.hostile ?? true; w = Int32Array.from(o.weights); },
    start(from = OPEN, turn = 0) { place(from, turn); hist.fill(0); t1.fill(0); t2.fill(0); },
    get side() { return side; }, get king() { return RC(king); }, cells, lines, shut, value: () => v,
    // everywhere the man on r, c may go
    from(r, c) { const f = AT(r, c), out = [], m = new Uint16Array(256), n = moves(m); for (let i = 0; i < n; i++) if (m[i] >> 7 === f) { const t = m[i] & 127, res = make(f, t, 869), bad = !res && again() >= 2; undo(869); if (!bad) out.push(RC(t)); } return out; },
    // the squares the king could walk to and be out
    roads() { const out = []; for (let d = 0; d < 4; d++) { const t = slide(king, D[d]); if (b[t] === W) out.push(RC(t - D[d])); } return out; },
    play(r0, c0, r1, c1) { // returns the men taken and, if it is over, how: 'out', 'taken', 'shut' or 'stuck'
      p1[np] = k1; p2[np++] = k2; const res = make(AT(r0, c0), AT(r1, c1), 869), n = U[875], gone = []; for (let i = 0; i < n; i++) gone.push(RC(U[876 + i])); if (n) fresh = np;
      let end = res === 1 ? 'out' : res === 2 ? 'taken' : side && shut() ? 'shut' : ''; if (!end) { const m = new Uint16Array(256), k = moves(m); let any = false; for (let i = 0; i < k && !any; i++) { const x = make(m[i] >> 7, m[i] & 127, 869); any = !!x || again() < 2; undo(869); } if (!any) end = 'stuck'; } return { gone, end };
    },
    // Look depth moves ahead, for at most ms. fuzz makes the program less exact, seed makes each game different.
    think({ depth = 3, ms = Infinity, fuzz = 0, seed = 1 } = {}) { noise = fuzz; salt = seed | 1; until = performance.now() + ms; late = false; best = nodes = 0; let val = 0, move = 0, d = 1; hist.fill(0); for (; d <= depth; d++) { const s = search(d, -WIN * 2, WIN * 2, 0); if (late) break; val = s; move = best; if (abs(s) > WIN - 300) break; } if (!move) { const m = new Uint16Array(256); if (moves(m)) move = m[0]; } return { move: move && [...RC(move >> 7), ...RC(move & 127)], value: val, depth: d - 1, nodes }; },
    // for comparing with the C program: no shortcuts, every move, to a fixed depth
    plain(depth) { const go = (d, ply) => { if (ply) { if (side ? lines() : falls()) return WIN - ply - 1; } if (!d) return judge(ply); const m = new Uint16Array(256), n = moves(m); let top = -WIN + ply; for (let i = 0; i < n; i++) { const u = ply * 11, r = make(m[i] >> 7, m[i] & 127, u), s = r ? WIN - ply - 1 : -go(d - 1, ply + 1); undo(u); if (s > top) top = s; } return top; }; return go(depth, 0); },
    perft(d) { const go = (k, ply) => { if (!k) return 1; const m = new Uint16Array(256), n = moves(m); let s = 0; for (let i = 0; i < n; i++) { const r = make(m[i] >> 7, m[i] & 127, ply * 11); s += r ? 1 : go(k - 1, ply + 1); undo(ply * 11); } return s; }; return go(d, 0); },
  };
}
