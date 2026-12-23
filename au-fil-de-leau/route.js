// One journey as the server tells it, unpacked: where the river runs, what stands on its banks, how long the water takes. All by distance from the start, in metres.
// And the sky above it: sun, moon and stars as seen from a place at a time.
'use strict';
const RISE = [0, 2, 4, 8, 14, 22, 35, 55, 85, 130, 200, 300, 450, 650, 950, 1400], HORIZON = [0, .005, .01, .017, .026, .04, .06, .085, .115, .15, .2, .26, .34, .45, .6, .8], RAD = Math.PI / 180;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, mix = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t);
/** last index whose value is not above v, in a rising list */
const below = (l, v, n = l.length) => { let a = 0, b = n - 1; while (a < b) { const c = a + b + 1 >> 1; if (l[c] <= v) a = c; else b = c - 1; } return a; };
const unbase = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));

// Lambert 93, the flat map of France, back to degrees
const LN = .7256077650532670, LC = 11754255.426096, LX = 700000, LY = 12655612.049876, LE = .0818191910428158;
function degrees(x, y) { const r = Math.hypot(x - LX, y - LY), g = Math.atan((x - LX) / (LY - y)), L = -1 / LN * Math.log(r / LC); let p = 2 * Math.atan(Math.exp(L)) - Math.PI / 2; for (let k = 0; k < 6; k++) { const s = LE * Math.sin(p); p = 2 * Math.atan(Math.pow((1 + s) / (1 - s), LE / 2) * Math.exp(L)) - Math.PI / 2; } return [p / RAD, 3 + g / LN / RAD]; }
function lambert(lat, lon) { const p = lat * RAD, s = LE * Math.sin(p), L = Math.log(Math.tan(Math.PI / 4 + p / 2) * Math.pow((1 - s) / (1 + s), LE / 2)), r = LC * Math.exp(-LN * L), g = LN * (lon - 3) * RAD; return [LX + r * Math.sin(g), LY - r * Math.cos(g)]; }

class Route {
  constructor(j) {
    Object.assign(this, j); const n = j.line.length / 2; this.X = new Float64Array(n); this.Y = new Float64Array(n); this.S = new Float64Array(n); let x = 0, y = 0;
    for (let i = 0; i < n; i++) { this.X[i] = x += j.line[2 * i] * 10; this.Y[i] = y += j.line[2 * i + 1] * 10; }
    for (let k = 0, p = 0; k < j.from.length; k++) { const c = j.points[k], end = j.from[k + 1] ?? j.length; let whole = 0; for (let i = p; i < p + c; i++) whole += Math.hypot(this.X[i + 1] - this.X[i], this.Y[i + 1] - this.Y[i]); let gone = 0; for (let i = p; i < p + c; i++) { this.S[i] = j.from[k] + (whole ? gone / whole : 0) * (end - j.from[k]); gone += Math.hypot(this.X[i + 1] - this.X[i], this.Y[i + 1] - this.Y[i]); } p += c; } this.S[n - 1] = j.length;
    this.T = new Float64Array(j.from.length + 1); j.from.forEach((m, k) => { this.T[k + 1] = this.T[k] + ((j.from[k + 1] ?? j.length) - m) / j.speed[k]; });
    const b = unbase(j.banks), s = unbase(j.skies), at = (l, k) => (l[k] | l[k + 1] << 8 | l[k + 2] << 16) * 10; this.bankAt = []; this.bank = []; this.skyAt = []; this.sky = [];
    for (let k = 0; k < b.length; k += 8) { this.bankAt.push(at(b, k)); this.bank.push([{ cover: b[k + 3] >> 4, rise: [b[k + 4] >> 4, b[k + 4] & 15, b[k + 5] >> 4, b[k + 5] & 15].map(v => RISE[v]) }, { cover: b[k + 3] & 15, rise: [b[k + 6] >> 4, b[k + 6] & 15, b[k + 7] >> 4, b[k + 7] & 15].map(v => RISE[v]) }]); }
    for (let k = 0; k < s.length; k += 7) { this.skyAt.push(at(s, k)); this.sky.push([3, 4, 5, 6].flatMap(q => [s[k + q] >> 4, s[k + q] & 15]).map(v => HORIZON[v])); }
    this.landAt = j.lands.map(l => l[0]); this.riverAt = j.rivers.map(l => l[0]);
  }
  piece(m) { return below(this.from, m); }
  /** where the river is after m metres, on the flat map */
  at(m) { m = clamp(m, 0, this.length); const i = Math.min(below(this.S, m), this.S.length - 2), d = this.S[i + 1] - this.S[i], u = d ? clamp((m - this.S[i]) / d, 0, 1) : 0; return [mix(this.X[i], this.X[i + 1], u), mix(this.Y[i], this.Y[i + 1], u)]; }
  /** direction of the water, degrees from north, clockwise, over a stretch of `span` metres */
  heading(m, span = 200) { const a = this.at(m - span / 2), b = this.at(m + span / 2); if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 1) return this.was || 0; const lon = degrees(...b)[1]; return this.was = (90 - Math.atan2(b[1] - a[1], b[0] - a[0]) / RAD + LN * (lon - 3) + 360) % 360; }
  /** a value kept per stretch, without jumps: width, flow, height */
  soft(l, m) { const k = this.piece(m), a = this.from[k], b = this.from[k + 1] ?? this.length, c = (a + b) / 2, o = m < c ? k - 1 : k + 1; if (l[o] === undefined) return l[k]; const q = ((this.from[o] + (this.from[o + 1] ?? this.length)) / 2 - c) || 1, u = clamp((m - c) / q, 0, 1); return Math.exp(mix(Math.log(Math.max(l[k], 1e-3)), Math.log(Math.max(l[o], 1e-3)), u)); }
  banksAt(m) { if (!this.bank.length) return [{ cover: 7, rise: [0, 0, 0, 0] }, { cover: 7, rise: [0, 0, 0, 0] }]; const i = below(this.bankAt, m); return this.bank[this.bankAt[i + 1] !== undefined && this.bankAt[i + 1] - m < m - this.bankAt[i] ? i + 1 : i]; }
  /** the real skyline ahead, from 35 degrees left to 35 degrees right of the heading, sliding from one place to the next */
  skyline(m) { if (!this.sky.length) return [0, 0, 0, 0, 0, 0, 0, 0]; const i = below(this.skyAt, m), a = this.sky[i], b = this.sky[i + 1] || a, u = clamp((m - this.skyAt[i]) / ((this.skyAt[i + 1] ?? m + 1) - this.skyAt[i]), 0, 1); return a.map((v, k) => mix(v, b[k], u)); }
  river(m) { return this.rivers.length ? this.rivers[below(this.riverAt, m)][1] : ''; }
  land(m) { const l = this.lands.length && this.lands[below(this.landAt, m)]; return l ? this.landNames[l[1]] : ['', '']; }
  lake(m) { return this.lakes.find(l => m >= l[0] && m <= l[1]); }
  /** seconds the water takes from the start to m, at the speeds the server gave */
  seconds(m) { const k = this.piece(m); return this.T[k] + (m - this.from[k]) / this.speed[k]; }
  metres(t) { const k = Math.min(below(this.T, t), this.from.length - 1); return clamp(this.from[k] + (t - this.T[k]) * this.speed[k], 0, this.length); }
}

// ---- the sky: sun, moon (Paul Schlyter's low-precision method) and how high they stand
const mod = (a, n) => ((a % n) + n) % n, julian = t => t / 864e5 + 2440587.5;
function sunAt(jd) { const n = jd - 2451545, L = 280.46 + .9856474 * n, g = (357.528 + .9856003 * n) * RAD, lam = (L + 1.915 * Math.sin(g) + .02 * Math.sin(2 * g)) * RAD, e = 23.439 * RAD; return { ra: Math.atan2(Math.cos(e) * Math.sin(lam), Math.cos(lam)) / RAD, de: Math.asin(Math.sin(e) * Math.sin(lam)) / RAD, lam: lam / RAD }; }
function moonAt(jd) {
  const d = jd - 2451543.5, s = a => Math.sin(a * RAD), c = a => Math.cos(a * RAD), N = 125.1228 - .0529538083 * d, i = 5.1454, w = 318.0634 + .1643573223 * d, e = .0549, M = mod(115.3654 + 13.0649929509 * d, 360), Ms = mod(356.047 + .9856002585 * d, 360), Ls = 282.9404 + 4.70935e-5 * d + Ms;
  let E = M + e / RAD * s(M) * (1 + e * c(M)); for (let k = 0; k < 4; k++) E -= (E - e / RAD * s(E) - M) / (1 - e * c(E));
  const xv = c(E) - e, yv = Math.sqrt(1 - e * e) * s(E), l = Math.atan2(yv, xv) / RAD + w, xh = c(N) * c(l) - s(N) * s(l) * c(i), yh = s(N) * c(l) + c(N) * s(l) * c(i), zh = s(l) * s(i), Lm = N + w + M, Dm = Lm - Ls, F = Lm - N;
  const lam = Math.atan2(yh, xh) / RAD - 1.274 * s(M - 2 * Dm) + .658 * s(2 * Dm) - .186 * s(Ms) - .059 * s(2 * M - 2 * Dm) - .057 * s(M - 2 * Dm + Ms) + .053 * s(M + 2 * Dm) + .046 * s(2 * Dm - Ms) + .041 * s(M - Ms) - .035 * s(Dm) - .031 * s(M + Ms);
  const bet = Math.asin(zh) / RAD - .173 * s(F - 2 * Dm) - .055 * s(M - F - 2 * Dm) - .046 * s(M + F - 2 * Dm) + .033 * s(F + 2 * Dm) + .017 * s(2 * M + F), o = 23.439, x = c(bet) * c(lam), y = c(bet) * s(lam) * c(o) - s(bet) * s(o), z = c(bet) * s(lam) * s(o) + s(bet) * c(o), away = mod(lam - sunAt(jd).lam, 360);
  return { ra: Math.atan2(y, x) / RAD, de: Math.asin(z) / RAD, lit: (1 - Math.cos(away * RAD)) / 2, waxing: away < 180 };
}
/** [direction from north, height above the horizon], in degrees */
function altaz(ra, de, jd, lat, lon) { const H = (280.46061837 + 360.98564736629 * (jd - 2451545) + lon - ra) * RAD, d = de * RAD, p = lat * RAD; return [mod(Math.atan2(-Math.cos(d) * Math.sin(H), Math.sin(d) * Math.cos(p) - Math.cos(d) * Math.sin(p) * Math.cos(H)) / RAD, 360), Math.asin(Math.sin(p) * Math.sin(d) + Math.cos(p) * Math.cos(d) * Math.cos(H)) / RAD]; }
