'use strict';
{
/* ------------------------------------------------------------------ helpers */
const $ = s => document.querySelector(s);
const TAU = Math.PI * 2, D = Math.PI / 180, NM = 1852;
const mod = (a, b) => ((a % b) + b) % b;
const wrap = a => mod(a + 180, 360) - 180;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const calm = matchMedia('(prefers-reduced-motion:reduce)');
const rng = seed => () => {
  seed = seed + 0x6D2B79F5 | 0;
  let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
  return ((t ^ t >>> 14) >>> 0) / 4294967296;
};
const mix = (a, b, t) => { // two #rrggbb colours
  const p = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), A = p(a), B = p(b);
  return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], t))).join(',')})`;
};

/* --------------------------------------------------------- the chart's ground */
// metres east and north of 48°19.2′N 4°52.2′W
const LA0 = 48.32, LO0 = -4.87, KY = 111195, KX = KY * Math.cos(LA0 * D);
const mx = lo => (lo - LO0) * KX, my = la => (la - LA0) * KY;
const LAND = COAST.map(c => {
  let x = c[0], y = c[1]; const p = [x * 10, y * 10];
  for (let i = 2; i < c.length; i += 2) { x += c[i]; y += c[i + 1]; p.push(x * 10, y * 10); }
  return p;
});
const BOX = LAND.map(p => {
  let a = 1e9, b = 1e9, c = -1e9, d = -1e9;
  for (let i = 0; i < p.length; i += 2) { a = Math.min(a, p[i]); c = Math.max(c, p[i]); b = Math.min(b, p[i + 1]); d = Math.max(d, p[i + 1]); }
  return [a, b, c, d];
});
// rough heights, only used to decide what hides behind what
const relief = LAND.map((p, i) => i < 2 ? 0 : BOX[i][2] - BOX[i][0] > 6000 ? 35 : 9);
const groundAt = (i, y) => i < 2 ? (y > 0 ? 28 : 58) : relief[i];
function landAt(x, y) {
  for (let k = 0; k < LAND.length; k++) {
    const b = BOX[k]; if (x < b[0] || x > b[2] || y < b[1] || y > b[3]) continue;
    const p = LAND[k]; let inside = false;
    for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) {
      const yi = p[i + 1], yj = p[j + 1];
      if ((yi > y) !== (yj > y) && x < (p[j] - p[i]) * (y - yi) / (yj - yi) + p[i]) inside = !inside;
    }
    if (inside) return groundAt(k, y);
  }
  return 0;
}
function shoreWithin(x, y, r) {
  for (let k = 0; k < LAND.length; k++) {
    const b = BOX[k]; if (x < b[0] - r || x > b[2] + r || y < b[1] - r || y > b[3] + r) continue;
    const p = LAND[k];
    for (let i = 0; i < p.length; i += 2) if (Math.hypot(p[i] - x, p[i + 1] - y) < r) return true;
  }
  return false;
}

/* ------------------------------------------------------------------ the lights */
const byId = {};
for (const l of LIGHTS) {
  l.P = l.q.reduce((a, b) => a + b, 0); l.ph = 0; byId[l.id] = l;
  l.brief = l.ch !== 'Q' && l.ch !== 'VQ' && l.q[0] < .6; // a beam sweeping past, not a lamp switched on and off
}
const INK = { W: '#fff3d0', R: '#ff5a45', G: '#4fd98a' };
// how lit the lamp is at time t, 0 to 1
function level(l, t) {
  const u = mod(t, l.P); let a = 0, v = 0;
  for (let i = 0; i < l.q.length; i += 2) {
    const on = l.q[i];
    if (l.brief) {
      let d = Math.abs(u - a - on / 2); d = Math.min(d, l.P - d);
      const w = Math.max(on, .16) * .62; v = Math.max(v, Math.exp(-(d / w) * (d / w)));
    } else if (u >= a && u <= a + on) v = Math.max(v, smooth((u - a) / .06) * smooth((a + on - u) / .06));
    a += on + l.q[i + 1];
  }
  return v;
}
const sectorOf = (l, brg) => l.s.find(s => (s[0] === 0 && s[1] === 360) || mod(brg - s[0], 360) <= mod(s[1] - s[0], 360));
const VIS = [11, 14, 7]; // nautical miles of visibility at dusk, midnight and in the dawn haze
const EYE = 3;
// Allard's law: how much brighter than the faintest visible point a light is, at d nautical miles in visibility v
const bright = (R, d, v) => R * R * Math.pow(.05, -R / 10) * Math.pow(.05, d / v) / (d * d);
function survey(x, y, watch) {
  return LIGHTS.map(l => {
    const dx = l.x - x, dy = l.y - y, m = Math.hypot(dx, dy), d = m / NM;
    const brg = mod(Math.atan2(dx, dy) / D, 360), s = sectorOf(l, brg);
    const o = { l, m, d, brg, s, k: 0, seen: false, loom: false };
    if (!s) return o;
    o.k = bright(s[3], d, VIS[watch]);
    if (o.k < 1.3) return o;
    const over = 2.08 * (Math.sqrt(l.h) + Math.sqrt(EYE));
    if (d > over) { o.loom = d < over * 1.7 && s[3] > 18; return o; }
    let hidden = 0;
    for (let q = 200; q < m - 500; q += 150) {
      const f = q / m, sight = EYE + (l.h - EYE) * f, g = landAt(x + dx * f, y + dy * f);
      if (g > sight) hidden += 150;
    }
    o.seen = hidden < 600;
    return o;
  });
}

/* ------------------------------------------------------------- tonight's sky */
const julian = d => d.getTime() / 864e5 + 2440587.5;
function sunAt(jd) {
  const n = jd - 2451545, L = 280.46 + .9856474 * n, g = (357.528 + .9856003 * n) * D;
  const lam = (L + 1.915 * Math.sin(g) + .02 * Math.sin(2 * g)) * D, e = 23.439 * D;
  return { ra: Math.atan2(Math.cos(e) * Math.sin(lam), Math.cos(lam)) / D, de: Math.asin(Math.sin(e) * Math.sin(lam)) / D, lam: lam / D };
}
function moonAt(jd) { // after Paul Schlyter's low-precision method
  const d = jd - 2451543.5, s = a => Math.sin(a * D), c = a => Math.cos(a * D);
  const N = 125.1228 - .0529538083 * d, i = 5.1454, w = 318.0634 + .1643573223 * d, e = .0549, M = mod(115.3654 + 13.0649929509 * d, 360);
  const Ms = mod(356.047 + .9856002585 * d, 360), Ls = 282.9404 + 4.70935e-5 * d + Ms;
  let E = M + e / D * s(M) * (1 + e * c(M));
  for (let k = 0; k < 4; k++) E -= (E - e / D * s(E) - M) / (1 - e * c(E));
  const xv = c(E) - e, yv = Math.sqrt(1 - e * e) * s(E), l = Math.atan2(yv, xv) / D + w;
  const xh = c(N) * c(l) - s(N) * s(l) * c(i), yh = s(N) * c(l) + c(N) * s(l) * c(i), zh = s(l) * s(i);
  const Lm = N + w + M, Dm = Lm - Ls, F = Lm - N;
  const lam = Math.atan2(yh, xh) / D - 1.274 * s(M - 2 * Dm) + .658 * s(2 * Dm) - .186 * s(Ms) - .059 * s(2 * M - 2 * Dm) - .057 * s(M - 2 * Dm + Ms) + .053 * s(M + 2 * Dm) + .046 * s(2 * Dm - Ms) + .041 * s(M - Ms) - .035 * s(Dm) - .031 * s(M + Ms);
  const bet = Math.asin(zh) / D - .173 * s(F - 2 * Dm) - .055 * s(M - F - 2 * Dm) - .046 * s(M + F - 2 * Dm) + .033 * s(F + 2 * Dm) + .017 * s(2 * M + F);
  const o = 23.439, x = c(bet) * c(lam), y = c(bet) * s(lam) * c(o) - s(bet) * s(o), z = c(bet) * s(lam) * s(o) + s(bet) * c(o);
  return { ra: Math.atan2(y, x) / D, de: Math.asin(z) / D, lit: (1 - Math.cos((lam - sunAt(jd).lam) * D)) / 2, waxing: mod(lam - sunAt(jd).lam, 360) < 180 };
}
function altaz(ra, de, jd) {
  const H = (280.46061837 + 360.98564736629 * (jd - 2451545) + LO0 - ra) * D, d = de * D, p = LA0 * D;
  return [mod(Math.atan2(-Math.cos(d) * Math.sin(H), Math.sin(d) * Math.cos(p) - Math.cos(d) * Math.sin(p) * Math.cos(H)) / D, 360),
    Math.asin(Math.sin(p) * Math.sin(d) + Math.cos(p) * Math.cos(d) * Math.cos(H)) / D];
}
const sunAlt = jd => { const s = sunAt(jd); return altaz(s.ra, s.de, jd); };
function nightOf(date, watch) { // dusk, the middle of the night, or before dawn: the instant the sky should be drawn for
  const noon = new Date(date); noon.setHours(12, 0, 0, 0);
  let first = null, last = null, low = [99, null];
  for (let k = 0; k < 288; k++) {
    const t = new Date(+noon + k * 3e5), a = sunAlt(julian(t))[1];
    if (a < -9) { if (!first) first = t; last = t; }
    if (a < low[0]) low = [a, t];
  }
  return [first, low[1], last][watch];
}

/* ---------------------------------------------------------------------- state */
const S = { seed: 0, watch: 0, x: 0, y: 0, look: 0, sway: 0, step: 'cover', lights: [], bearings: [], cand: null, picked: null, mark: null, dr: null, adapt: .3, red: false, wire: null, t0: performance.now() / 1000, sky: null };
const step = s => { S.step = s; $('#bridge').dataset.step = s; };

function newNight(seed, watch) {
  S.seed = seed; S.watch = watch;
  const r = rng(seed); let best = null;
  for (let k = 0; k < 3000; k++) {
    const x = lerp(-25500, 14500, r()), y = lerp(-30500, 23500, r());
    if (landAt(x, y) || shoreWithin(x, y, 1500)) continue;
    const v = survey(x, y, watch), good = v.filter(o => o.seen && o.k > 4);
    if (good.length < (watch === 2 ? 4 : 6)) continue;
    // three lights must cut across each other at a useful angle
    let cut = 0;
    for (let a = 0; a < good.length; a++) for (let b = a + 1; b < good.length; b++) for (let c = b + 1; c < good.length; c++) {
      const ang = (p, q) => { const w = Math.abs(wrap(good[p].brg - good[q].brg)); return Math.min(w, 180 - w); };
      cut = Math.max(cut, Math.min(ang(a, b), ang(b, c), ang(a, c)));
    }
    if (cut > 34) { best = { x, y, v }; break; }
  }
  if (!best) best = { x: -4000, y: -9000, v: survey(-4000, -9000, watch) };
  S.x = best.x; S.y = best.y; S.lights = best.v;
  for (const l of LIGHTS) l.ph = r() * l.P;
  const a = r() * TAU, off = 4200 * Math.sqrt(r());
  S.dr = { x: S.x + Math.cos(a) * off, y: S.y + Math.sin(a) * off, r: 7200 };
  S.bearings = []; S.cand = null; S.mark = null; S.picked = null;
  buildSky(); buildShore(); dirty();
  let top = -1; const m = S.sky.moon;
  for (let b = 0; b < 360; b += 3) {
    let v = m.alt > 0 && Math.abs(wrap(m.az - b)) < 17 ? 1.6 * m.lit : 0;
    for (const o of S.lights) if (o.seen && Math.abs(wrap(o.brg - b)) < 19) v += Math.min(2.4, Math.log10(o.k)) * Math.min(1, 6 / o.l.P + .35);
    if (v > top) { top = v; S.look = b; }
  }
}

function buildSky() {
  const when = nightOf(new Date(), S.watch), jd = julian(when), stars = [];
  for (let i = 0; i < STARS.length; i += 3) {
    const [az, alt] = altaz(STARS[i] / 50, STARS[i + 1] / 50, jd);
    if (alt > .3 && alt < 48) stars.push([az, alt, STARS[i + 2] / 10, (i * 7.31) % 6.28]);
  }
  const m = moonAt(jd), mp = altaz(m.ra, m.de, jd); mp[1] -= .95 * Math.cos(mp[1] * D);
  S.sky = { when, stars, sun: sunAlt(jd)[0], moon: { az: mp[0], alt: mp[1], lit: m.lit, waxing: m.waxing } };
  const clock = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', hour: '2-digit', minute: '2-digit' }).format(when);
  $('#sky').textContent = ['Dusk, calm sea, ', 'Midnight, long swell, ', 'Before dawn, haze, '][S.watch] + clock;
}
// the dark line of the land, as seen from the boat: for each quarter degree, how high and how far
function buildShore() {
  const n = 1440, hi = new Float32Array(n), far = new Float32Array(n).fill(1e9);
  for (let k = 0; k < LAND.length; k++) {
    const b = BOX[k]; if (S.x < b[0] - 15000 || S.x > b[2] + 15000 || S.y < b[1] - 15000 || S.y > b[3] + 15000) continue;
    const p = LAND[k];
    for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) {
      const ax = p[j] - S.x, ay = p[j + 1] - S.y, bx = p[i] - S.x, by = p[i + 1] - S.y, da = Math.hypot(ax, ay), db = Math.hypot(bx, by);
      if (Math.min(da, db) > 15000) continue;
      const A = Math.atan2(ax, ay) / D, w = wrap(Math.atan2(bx, by) / D - A), steps = Math.max(1, Math.ceil(Math.abs(w) * 4));
      if (steps > 200) continue;
      for (let s = 0; s <= steps; s++) {
        const f = s / steps, d = lerp(da, db, f), q = Math.round(mod(A + w * f, 360) * 4) % n;
        const g = groundAt(k, p[i + 1]) * (.55 + .3 * Math.sin(q * .21 + k) + .15 * Math.sin(q * .73)), h = Math.atan((g - d * d / 15e6) / d) / D;
        if (h > hi[q]) hi[q] = h;
        if (d < far[q]) far[q] = d;
      }
    }
  }
  S.shore = { hi, far };
}

/* ------------------------------------------------------------- canvas plumbing */
function fit(cv, onsize) {
  const o = { cv, g: cv.getContext('2d'), w: 0, h: 0, r: 1 };
  const size = () => {
    const b = cv.getBoundingClientRect(); if (!b.width) return;
    o.r = Math.min(devicePixelRatio || 1, 2); o.w = b.width; o.h = b.height;
    cv.width = Math.round(o.w * o.r); cv.height = Math.round(o.h * o.r);
  };
  size();
  const ro = new ResizeObserver(() => { size(); onsize && onsize(); }); ro.observe(cv); // also fires once at the start
  return o;
}

/* --------------------------------------------------------------- the horizon */
const glow = {};
for (const c in INK) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d');
  const n = INK[c].match(/\w\w/g).map(h => parseInt(h, 16)).join(',');
  const f = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  f.addColorStop(0, `rgba(${n},1)`); f.addColorStop(.07, `rgba(${n},.75)`); f.addColorStop(.2, `rgba(${n},.24)`); f.addColorStop(.5, `rgba(${n},.06)`); f.addColorStop(1, `rgba(${n},0)`);
  g.fillStyle = f; g.fillRect(0, 0, 128, 128); glow[c] = cv;
}
const SKIES = [ // top, middle, horizon, glow towards the sun, far sea, near sea
  { top: '#12233c', mid: '#2b4c66', low: '#6d7f8c', sun: '#d79a72', far: '#4a6070', near: '#0b1c2a', cloud: .5 },
  { top: '#071320', mid: '#0f2739', low: '#21425a', sun: null, far: '#1b3649', near: '#06121c', cloud: .3 },
  { top: '#22364c', mid: '#4b6678', low: '#8b9ba4', sun: '#dcb797', far: '#6b7f8a', near: '#142734', cloud: .8 }];
const smudge = SKIES.map(k => {
  const cv = document.createElement('canvas'); cv.width = cv.height = 64; const g = cv.getContext('2d'), n = mix(k.low, k.top, .72).match(/\d+/g).join(','), f = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  f.addColorStop(0, `rgba(${n},1)`); f.addColorStop(.5, `rgba(${n},.55)`); f.addColorStop(1, `rgba(${n},0)`); g.fillStyle = f; g.fillRect(0, 0, 64, 64); return cv;
});
const CLOUDS = (() => { const r = rng(41), c = []; for (let i = 0; i < 90; i++) { const alt = .6 + r() * r() * 20; c.push([r() * 360, alt, 5 + r() * 15, .22 + r() * .5 + alt * .035, .25 + r() * .5]); } return c; })();
const scene = fit($('#scene'));
const span = () => clamp(scene.w / 13, 28, 66); // degrees across the window
function swayAt(t) {
  if (calm.matches) return { yaw: 0, roll: 0, heave: 0 };
  const a = [.35, 1, .7][S.watch];
  return { yaw: a * (.62 * Math.sin(t * .83) + .4 * Math.sin(t * 1.37 + 1.3) + .2 * Math.sin(t * 2.3 + 4)), roll: a * (1.5 * Math.sin(t * .71 + .6) + .7 * Math.sin(t * 1.13)), heave: a * (5 * Math.sin(t * .9 + 2) + 3 * Math.sin(t * 1.47)) };
}
function drawScene(t) {
  const { g, w: W, h: H, r } = scene; if (!W) return;
  const sw = swayAt(t), sky = SKIES[S.watch], ppd = W / span(), mid = S.look + sw.yaw, hz = H * .6 + sw.heave;
  S.centre = mod(mid, 360);
  const X = b => W / 2 + wrap(b - mid) * ppd, over = 40;
  g.setTransform(r, 0, 0, r, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
  g.save(); g.translate(W / 2, hz); g.rotate(sw.roll * D); g.translate(-W / 2, -hz);

  // sky
  const moon = S.sky.moon, mlit = moon.alt > 0 ? moon.lit * smooth(moon.alt / 12) : 0;
  let f = g.createLinearGradient(0, hz - H * .75, 0, hz);
  f.addColorStop(0, mix(sky.top, '#24425c', mlit * .5)); f.addColorStop(.6, mix(sky.mid, '#3a5b74', mlit * .4)); f.addColorStop(1, mix(sky.low, '#5d7a8c', mlit * .3));
  g.fillStyle = f; g.fillRect(-over, -over, W + over * 2, hz + over);
  if (sky.sun) {
    const x = X(S.sky.sun), R = W * .95;
    g.save(); g.translate(x, hz); g.scale(1, .42);
    f = g.createRadialGradient(0, 0, 0, 0, 0, R); const n = sky.sun.match(/\w\w/g).map(h => parseInt(h, 16)).join(',');
    f.addColorStop(0, `rgba(${n},.75)`); f.addColorStop(.35, `rgba(${n},.32)`); f.addColorStop(1, `rgba(${n},0)`);
    g.fillStyle = f; g.fillRect(-R, -R, R * 2, R); g.restore();
  }
  // stars, fainter ones once the eyes have adapted
  const faint = lerp(3.3, 4.8, S.adapt) - mlit * .5 - (S.watch === 1 ? 0 : .5);
  g.fillStyle = '#f3f6fb';
  for (const [az, alt, mg, tw] of S.sky.stars) {
    if (mg > faint) continue;
    const x = X(az), y = hz - alt * ppd; if (x < -20 || x > W + 20 || y < -20) continue;
    const b = clamp((faint - mg) / 3.2 + .18, 0, 1) * clamp(alt / 7, .12, 1) * (.86 + .14 * Math.sin(t * 5 + tw)), z = clamp(2.5 - mg * .42, .7, 2.6);
    g.globalAlpha = b; g.beginPath(); g.arc(x, y, z * .75, 0, TAU); g.fill();
  }
  g.globalAlpha = 1;
  if (moon.alt > 0) {
    const x = X(moon.az), y = hz - moon.alt * ppd, R = Math.max(7, ppd * .62);
    g.globalCompositeOperation = 'lighter'; g.globalAlpha = .5 * moon.lit; g.drawImage(glow.W, x - R * 13, y - R * 13, R * 26, R * 26);
    g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.fillStyle = '#fbf6e4';
    g.save(); g.translate(x, y); g.rotate((moon.waxing ? 1 : -1) * .5); g.beginPath(); g.arc(0, 0, R, -Math.PI / 2, Math.PI / 2, !moon.waxing); g.ellipse(0, 0, Math.abs(1 - 2 * moon.lit) * R, R, 0, Math.PI / 2, -Math.PI / 2, moon.waxing ? moon.lit < .5 : moon.lit > .5); g.fill(); g.restore();
  }
  // long flat clouds, each a stretched smudge fixed to its own bearing
  for (const [az, alt, w, h, a] of CLOUDS) {
    const x = X(az), y = hz - alt * ppd; if (Math.abs(x - W / 2) > W / 2 + w * ppd) continue;
    g.globalAlpha = a * sky.cloud; g.drawImage(smudge[S.watch], x - w * ppd, y - h * ppd, w * 2 * ppd, h * 2 * ppd);
  }
  g.globalAlpha = 1;

  // sea
  f = g.createLinearGradient(0, hz, 0, H + over); f.addColorStop(0, mix(sky.far, '#6f8b9b', mlit * .25)); f.addColorStop(.25, mix(sky.far, sky.near, .55)); f.addColorStop(1, sky.near);
  g.fillStyle = f; g.fillRect(-over, hz, W + over * 2, H - hz + over * 2);

  // land
  const near = sky.near; let run = null;
  const flush = () => { if (!run) return; g.globalAlpha = clamp(1.12 - run.far / run.n / 13000, .16, .96); g.fillStyle = near; g.beginPath(); g.moveTo(run.p[0][0], hz + 1); for (const [x, y] of run.p) g.lineTo(x, y); g.lineTo(run.p.at(-1)[0], hz + 1); g.fill(); run = null; };
  for (let q = Math.floor((mid - span() / 2 - 4) * 4); q <= (mid + span() / 2 + 4) * 4; q++) {
    const i = mod(q, 1440), h = S.shore.hi[i], d = S.shore.far[i];
    if (h <= 0 || (run && Math.abs(d - run.last) > 2600)) flush();
    if (h > 0) { run ||= { p: [], far: 0, n: 0 }; run.p.push([X(q / 4), hz - Math.max(1, h * ppd)]); run.far += d; run.n++; run.last = d; }
  }
  flush(); g.globalAlpha = 1;

  // lamps, and the towers of the nearest ones
  const lit = [], rays = [];
  let wire = null, off = 28 / ppd;
  for (const o of S.lights) {
    if (!o.seen && !o.loom) continue;
    const x = X(o.brg), e = o.seen ? Math.max(0, Math.atan((o.l.h - EYE - o.m * o.m / 15e6) / o.m) / D * ppd) : 0, y = hz - Math.max(1.5, e);
    const dd = Math.abs(wrap(o.brg - mid)); if (o.seen && dd < off) { off = dd; wire = o; }
    if (x < -80 || x > W + 80) continue;
    if (o.seen && o.m < 9000) { const w = Math.max(1.2, 7 / o.m / D * ppd); g.fillStyle = near; g.globalAlpha = clamp(1.3 - o.m / 9000, .3, 1); g.fillRect(x - w / 2, y, w, hz - y + 1); g.globalAlpha = 1; }
    if (o.seen && o.l.brief && o.k > 25 && !calm.matches) {
      const u = mod(t + o.l.ph, o.l.P); let a = 0;
      for (let i = 0; i < o.l.q.length; i += 2) { let d = u - a - o.l.q[i] / 2; if (d > o.l.P / 2) d -= o.l.P; if (Math.abs(d) < 1.3) rays.push([x, y, d / 1.3, o]); a += o.l.q[i] + o.l.q[i + 1]; }
    }
    const v = level(o.l, t + o.l.ph); if (v < .01) continue;
    lit.push([o, x, y, v, clamp(Math.log10(o.k) / 3.4, .1, 1.15) * lerp(.72, 1, S.adapt)]);
  }
  S.wire = wire;
  g.globalCompositeOperation = 'lighter';
  for (const [x, y, d, o] of rays) { // d runs from -1 to 1; the beam points straight at you at 0
    const L = Math.sin(Math.abs(d) * 1.5) * W * .42 * clamp(Math.log10(o.k) / 3, .4, 1), n = INK[o.s[2]].match(/\w\w/g).map(h => parseInt(h, 16)).join(','), s = Math.sign(d), f = g.createLinearGradient(x, 0, x + s * L, 0);
    f.addColorStop(0, `rgba(${n},${(.3 * (1 - Math.abs(d))).toFixed(3)})`); f.addColorStop(1, `rgba(${n},0)`); g.globalAlpha = 1; g.fillStyle = f;
    g.beginPath(); g.moveTo(x, y - .8); g.lineTo(x + s * L, y - 1 - L * .035); g.lineTo(x + s * L, y + 1 + L * .012); g.lineTo(x, y + .8); g.fill();
  }
  for (const [o, x, y, v, b] of lit) {
    const c = glow[o.s[2]];
    if (o.loom) { g.globalAlpha = v * .32; g.drawImage(c, x - 110, hz - 34, 220, 68); continue; }
    const R = (16 + 64 * b * b) * (.55 + .45 * v);
    g.globalAlpha = clamp(v * (.45 + b * .7), 0, 1); g.drawImage(c, x - R, y - R, R * 2, R * 2);
    if (b > .5) { g.globalAlpha = v * (b - .4) * .55; g.drawImage(c, x - R * 3.6, y - R * .11, R * 7.2, R * .22); }
    g.globalAlpha = v; g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, .9 + 1.7 * b, 0, TAU); g.fill();
  }
  g.globalCompositeOperation = 'source-over';

  // waves, far to near, each catching whatever light stands above it
  const N = 20, sea = [.55, 1.2, .8][S.watch], mxx = X(moon.az), T = calm.matches ? 0 : t;
  for (let i = 0; i < N; i++) {
    const p = (i + .4) / N, y0 = hz + (H - hz + 60) * Math.pow(p, 1.8), amp = (.35 + p * p * 15) * sea, k = TAU / (22 + p * 210), u0 = mid * ppd;
    const wave = x => { const u = x + u0; return y0 + amp * (Math.sin(u * k + T * (.5 + p * .7) + i * 1.9) + .55 * Math.sin(u * k * 1.93 - T * .8 + i * 4.1) + .25 * Math.sin(u * k * 4.7 + T * 1.6 + i)); };
    g.beginPath(); g.moveTo(-over, H + over * 2); const dx = 5 + p * 11;
    for (let x = -over; x <= W + over; x += dx) g.lineTo(x, wave(x));
    g.lineTo(W + over, H + over * 2); g.closePath();
    g.globalAlpha = .34; g.fillStyle = mix(sky.far, sky.near, clamp(p * 1.7 + .12, 0, 1)); g.fill();
    g.globalAlpha = .1 + .12 * (1 - p); g.strokeStyle = sky.low; g.lineWidth = .6 + p * .8; g.stroke();
    g.globalCompositeOperation = 'lighter';
    if (mlit > .03) for (let j = 0; j < 7; j++) {
      const s = Math.sin(i * 12.9 + j * 78.2 + Math.floor(T * 2.4 + j * .37 + i * .21) * 3.7), x = mxx + s * s * s * (18 + p * W * .2), z = 3 + p * 26;
      g.globalAlpha = mlit * .42 * (1 - p * .55) * (.4 + .6 * Math.abs(s)); g.fillStyle = '#e9eedd'; g.fillRect(x - z / 2, wave(x) - .6, z, .8 + p * 1.3);
    }
    for (const [o, x, , v, b] of lit) {
      if (o.loom || p > .25 + b * .75) continue;
      g.fillStyle = INK[o.s[2]];
      for (let j = 0; j < 3; j++) { const s = Math.sin(i * 7.7 + j * 31.3 + Math.floor(T * 3 + j * .33) * 2.1), xx = x + s * (1 + p * 20 * (.4 + j * .5)), z = (2.4 + p * 26 * b) * (1 - j * .26); g.globalAlpha = v * b * .6 * (1 - p) * (1 - j * .28); g.fillRect(xx - z / 2, wave(xx) - .5 + j * p * 3, z, .9 + p * 1.2); }
    }
    g.globalCompositeOperation = 'source-over';
  }
  g.globalAlpha = 1; g.restore();
  drawCompass(g, W, H, ppd);
}
// a hand-bearing compass held up in front of you: the wire, and the glowing card behind it
function drawCompass(g, W, H, ppd) {
  const c = S.centre, cx = W / 2, R = Math.min(190, W * .44), top = H - 58, live = S.wire && S.step === 'aim';
  g.strokeStyle = live ? '#ffffff' : 'rgba(255,255,255,.5)'; g.lineWidth = 1; g.beginPath(); g.moveTo(cx + .5, 46); g.lineTo(cx + .5, top); g.stroke();
  g.fillStyle = '#05090c'; g.beginPath(); g.moveTo(cx - R - 16, H + 2); g.quadraticCurveTo(cx - R - 12, top - 9, cx - R + 26, top - 9); g.lineTo(cx + R - 26, top - 9); g.quadraticCurveTo(cx + R + 12, top - 9, cx + R + 16, H + 2); g.fill();
  g.save(); g.beginPath(); g.rect(cx - R + 10, top, R * 2 - 20, 60); g.clip();
  const f = g.createLinearGradient(cx - R, 0, cx + R, 0); f.addColorStop(0, '#0b1611'); f.addColorStop(.5, '#cfe8c4'); f.addColorStop(1, '#0b1611'); f.addColorStop(.22, '#7fa27a'); f.addColorStop(.78, '#7fa27a');
  g.fillStyle = f; g.fillRect(cx - R, top, R * 2, 60);
  g.fillStyle = '#0a140e'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.font = '800 21px "Alegreya Sans",sans-serif';
  const card = 34; // degrees either side
  for (let d = Math.floor(c - card); d <= c + card; d++) {
    const a = (d - c) / card * 1.25, x = cx + Math.sin(a) * R * 1.02; if (Math.abs(a) > 1.45) continue;
    const ten = mod(d, 10) === 0, five = mod(d, 5) === 0; g.globalAlpha = Math.cos(a);
    g.fillRect(x - (ten ? 1 : .5), top, ten ? 2 : 1, ten ? 17 : five ? 13 : 8);
    if (ten) { g.save(); g.translate(x, top + 38); g.scale(Math.cos(a), 1); g.fillText(String(mod(d, 360)).padStart(3, '0'), 0, 0); g.restore(); }
  }
  g.globalAlpha = 1; g.restore();
  g.fillStyle = '#b3261e'; g.fillRect(cx - .5, top - 9, 2, 26);
}

/* ------------------------------------------------- the strip under the horizon */
const tape = fit($('#tape'));
let tapeText = '';
function strip(g, x0, x1, y0, y1, f, from, to) { // draw a rhythm between two instants
  const w = x1 - x0; g.beginPath(); g.moveTo(x0, y1);
  for (let x = 0; x <= w; x++) { let v = 0; for (let j = 0; j < 4; j++) v = Math.max(v, f(lerp(from, to, (x + j / 4) / w))); g.lineTo(x0 + x, lerp(y1, y0, v)); }
  g.lineTo(x1, y1); g.closePath(); g.fill();
}
function seconds(g, x0, x1, y, from, to, big, small) {
  for (let s = Math.ceil(from); s <= to; s++) { const x = lerp(x0, x1, (s - from) / (to - from)), five = mod(s, 5) === 0; g.globalAlpha = five ? .95 : .5; g.fillRect(x - .5, y - (five ? big : small), 1, five ? big : small); }
  g.globalAlpha = 1;
}
function drawTape(t) {
  const { g, w: W, h: H, r } = tape; if (!W) return;
  g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, W, H);
  const o = S.step === 'name' ? S.pending.o : S.wire, len = W < 500 ? 25 : 30, y1 = H - 9, small = H < 60;
  const text = !o ? 'Nothing on the wire' : S.step === 'name' ? `What you saw at ${pad(S.pending.brg)}, last ${len} seconds` : `On the wire, last ${len} seconds`;
  if (text !== tapeText) $('#tapelabel').textContent = tapeText = text;
  g.fillStyle = '#a9bfcb'; seconds(g, 0, W, H, -len, 0, 9, 5);
  if (!o) return;
  g.fillStyle = INK[o.s[2]]; strip(g, 0, W, small ? 22 : 27, y1 - 2, s => level(o.l, s), t + o.l.ph - len, t + o.l.ph);
}

/* ------------------------------------------------------------------ the chart */
const CH = { x0: mx(-5.3), x1: mx(-4.44), y0: my(47.96), y1: my(48.68) };
const landPath = new Path2D(), haloPath = new Path2D();
for (const p of LAND) {
  let hx = 1e9, hy = 1e9;
  for (let i = 0; i < p.length; i += 2) {
    i ? landPath.lineTo(p[i], p[i + 1]) : landPath.moveTo(p[i], p[i + 1]);
    if (!i || Math.hypot(p[i] - hx, p[i + 1] - hy) > 260) { hx = p[i]; hy = p[i + 1]; i ? haloPath.lineTo(hx, hy) : haloPath.moveTo(hx, hy); }
  }
  landPath.closePath(); haloPath.closePath();
}
const WATER = [ // name, lon, lat, size, turn, hidden below this zoom (px per km)
  ['Mer d’Iroise', -4.98, 48.235, 30, 0, -1, 7], ['Océan Atlantique', -5.16, 48.022, 18, 0, 0, 2], ['Raz de Sein', -4.782, 48.066, 13, -62, 16, 0], ['Chaussée de Sein', -4.935, 48.072, 14, 0, 16, 1],
  ['Baie de Douarnenez', -4.535, 48.145, 14, 0, 0, 0], ['Goulet de Brest', -4.575, 48.327, 12, -22, 13, 0], ['Passage du Fromveur', -5.047, 48.418, 13, -38, 15, 0], ['Chenal du Four', -4.822, 48.455, 13, -76, 13, 0], ['La Manche', -4.93, 48.635, 19, 0, 0, 3], ['Chenal de la Helle', -4.873, 48.407, 12, -38, 19, 0]];
const PLACES = [['Ouessant', -5.088, 48.4545, 16, 0], ['Molène', -4.957, 48.3885, 13, 13], ['Île de Sein', -4.845, 48.027, 12, 16], ['Le Conquet', -4.745, 48.3585, 14, 0], ['Brest', -4.487, 48.392, 18, 0], ['Camaret', -4.578, 48.268, 14, 0], ['Pointe du Raz', -4.692, 48.033, 13, 11], ['Audierne', -4.52, 48.028, 13, 0], ['Porspoder', -4.733, 48.507, 13, 11], ['Ploudalmézeau', -4.64, 48.541, 13, 0], ['Plouguerneau', -4.505, 48.602, 13, 0], ['Cap de la Chèvre', -4.527, 48.182, 13, 13], ['Béniguet', -4.853, 48.338, 11, 18], ['Crozon', -4.487, 48.247, 14, 0]];
const view = { x: 0, y: 0, k: .01 };
const map = fit($('#map'), () => { if (S.step === 'cover') wide(); clampView(); dirty(); });
function minK() { return Math.max(map.w / (CH.x1 - CH.x0), map.h / (CH.y1 - CH.y0)); }
function wide() { view.k = minK(); view.x = mx(-4.9); view.y = my(48.3); clampView(); $('#cartouche').style.setProperty('--mile', NM * view.k + 'px'); }
function clampView() {
  if (!map.w) return;
  view.k = clamp(view.k, minK(), .06);
  const hw = map.w / 2 / view.k, hh = map.h / 2 / view.k;
  view.x = clamp(view.x, CH.x0 + hw, CH.x1 - hw); view.y = clamp(view.y, CH.y0 + hh, CH.y1 - hh);
}
const sx = x => (x - view.x) * view.k + map.w / 2, sy = y => map.h / 2 - (y - view.y) * view.k;
let need = true; function dirty() { need = true; }
let flight = null;
function flyTo(x, y, k, ms = 900) { if (calm.matches) ms = 1; flight = { a: { ...view }, b: { x, y, k: clamp(k, minK(), .06) }, t: performance.now(), ms }; }
function showArea(pts, pad) {
  let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const [x, y] of pts) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); }
  flyTo((a + c) / 2, (b + d) / 2, Math.min(map.w / (c - a + pad * 2), map.h / (d - b + pad * 2)));
}
const pad = b => String(Math.round(mod(b, 360)) % 360).padStart(3, '0') + '°';
const latlon = (x, y) => { const la = LA0 + y / KY, lo = -(LO0 + x / KX), f = v => { const d = Math.floor(v); return `${d}°${((v - d) * 60).toFixed(1).padStart(4, '0')}′`; }; return `${f(la)}N ${f(lo)}W`; };
const far = m => m < 950 ? `${Math.round(m / 10) * 10} metres` : `${(m / 1000).toFixed(1)} km`;

function drawMap() {
  const { g, w: W, h: H, r } = map; if (!W) return;
  const k = view.k, kk = k * 1000;
  g.setTransform(r, 0, 0, r, 0, 0); g.globalAlpha = 1; g.fillStyle = '#fdfdf9'; g.fillRect(0, 0, W, H);
  g.save(); g.setTransform(k * r, 0, 0, -k * r, (W / 2 - view.x * k) * r, (H / 2 + view.y * k) * r);
  g.lineJoin = 'round';
  g.strokeStyle = '#dceef4'; g.lineWidth = 3600; g.stroke(haloPath);
  g.strokeStyle = '#c3e0ec'; g.lineWidth = 1700; g.stroke(haloPath);
  g.strokeStyle = '#a5d0e2'; g.lineWidth = 620; g.stroke(haloPath);
  g.restore();
  // latitude and longitude every ten minutes
  g.strokeStyle = 'rgba(23,25,27,.2)'; g.lineWidth = 1; g.beginPath();
  for (let m = 0; m < 60; m += 10) { const x = Math.round(sx(mx(-5.5 + m / 60))) + .5, x2 = Math.round(sx(mx(-4.5 + m / 60))) + .5; for (const q of [x, x2]) if (q > 0 && q < W) { g.moveTo(q, 0); g.lineTo(q, H); } const y = Math.round(sy(my(47.5 + m / 60))) + .5, y2 = Math.round(sy(my(48.5 + m / 60))) + .5; for (const q of [y, y2]) if (q > 0 && q < H) { g.moveTo(0, q); g.lineTo(W, q); } }
  g.stroke();
  rose(g, sx(mx(-5.17)), sy(my(48.165)), 4300 * k);
  g.save(); g.setTransform(k * r, 0, 0, -k * r, (W / 2 - view.x * k) * r, (H / 2 + view.y * k) * r);
  g.fillStyle = '#f0dea6'; g.fill(landPath); g.strokeStyle = '#4a4636'; g.lineWidth = .8 / k; g.lineJoin = 'round'; g.stroke(landPath); g.restore();
  // names: slanted for water, upright for land
  const grow = clamp(Math.sqrt(kk / 10), .8, 1.5); g.textAlign = 'center'; g.textBaseline = 'middle';
  for (const [t, lo, la, s, a, min, ls] of WATER) { if (kk < min || (min < 0 && S.step === 'cover')) continue; g.save(); g.translate(sx(mx(lo)), sy(my(la))); g.rotate(a * D); g.font = `italic 500 ${s * grow}px Alegreya,Georgia,serif`; if ('letterSpacing' in g) g.letterSpacing = ls * grow + 'px'; g.fillStyle = '#23516a'; g.fillText(t, 0, 0); g.restore(); }
  if ('letterSpacing' in g) g.letterSpacing = '0px';
  g.fillStyle = '#3d3a2c'; for (const [t, lo, la, s, min] of PLACES) { if (kk < min) continue; g.font = `500 ${s * Math.min(grow, 1.25)}px "Alegreya Sans",sans-serif`; g.fillText(t, sx(mx(lo)), sy(my(la))); }

  if (S.step !== 'cover') {
    const d = S.dr; g.strokeStyle = '#17191b'; g.lineWidth = 1.2; g.setLineDash([7, 5]); g.beginPath(); g.arc(sx(d.x), sy(d.y), d.r * k, 0, TAU); g.stroke(); g.setLineDash([]);
    // written along the circle, at the top unless the buttons are in the way
    g.fillStyle = '#17191b'; g.font = '500 14px "Alegreya Sans",sans-serif'; const txt = 'You are somewhere in this circle', under = sy(d.y) - d.r * k < 74, R = d.r * k + (under ? 11 : 9), v = under ? -1 : 1; let a = -g.measureText(txt).width / 2 / R;
    g.lineWidth = 4; g.strokeStyle = '#fdfdf9';
    for (const pass of [0, 1]) { let q = a; for (const ch of txt) { const w = g.measureText(ch).width; q += w / 2 / R; g.save(); g.translate(sx(d.x) + Math.sin(q) * R, sy(d.y) - v * Math.cos(q) * R); g.rotate(v * q); pass ? g.fillText(ch, 0, 0) : g.strokeText(ch, 0, 0); g.restore(); q += w / 2 / R; } }
    // lines of position, in pencil
    const all = S.step === 'name' && S.cand ? [...S.bearings, { id: S.cand, brg: S.pending.brg, ghost: true }] : S.bearings;
    for (const b of all) {
      const l = byId[b.id], u = (b.brg + 180) * D, x = sx(l.x), y = sy(l.y), n = 60000 * k;
      g.strokeStyle = '#2b2b2b'; g.lineWidth = b.ghost ? 1.2 : 1.7; if (b.ghost) g.setLineDash([3, 4]);
      g.beginPath(); g.moveTo(x + Math.sin(u) * 12, y - Math.cos(u) * 12); g.lineTo(x + Math.sin(u) * n, y - Math.cos(u) * n); g.stroke(); g.setLineDash([]);
    }
    if (S.mark) { const x = sx(S.mark.x), y = sy(S.mark.y); g.strokeStyle = '#17191b'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, 9, 0, TAU); g.stroke(); g.fillStyle = '#17191b'; g.beginPath(); g.arc(x, y, 2.4, 0, TAU); g.fill(); }
    if (S.step === 'done') {
      const x = sx(S.x), y = sy(S.y), a = sx(S.mark.x), b = sy(S.mark.y); g.strokeStyle = '#8b2968'; g.lineWidth = 2; g.setLineDash([2, 4]); g.beginPath(); g.moveTo(a, b); g.lineTo(x, y); g.stroke(); g.setLineDash([]);
      g.fillStyle = '#8b2968'; g.beginPath(); g.arc(x, y, 6, 0, TAU); g.fill(); g.lineWidth = 1.6; g.beginPath(); g.arc(x, y, 12, 0, TAU); g.stroke();
      g.font = '800 15px "Alegreya Sans",sans-serif'; g.textAlign = 'left'; g.lineWidth = 5; g.strokeStyle = '#fdfdf9'; g.strokeText('GPS', x + 17, y); g.fillText('GPS', x + 17, y);
    }
  }
  border(g, W, H); layoutLights();
}
function rose(g, x, y, R) {
  if (x < -R || y < -R || x > map.w + R || y > map.h + R) return;
  g.save(); g.translate(x, y); g.strokeStyle = g.fillStyle = '#8b2968'; g.lineWidth = Math.max(.6, R / 160);
  g.beginPath(); g.arc(0, 0, R, 0, TAU); g.stroke();
  const fine = R > 80 ? 1 : R > 45 ? 5 : 10; g.beginPath();
  for (let d = 0; d < 360; d += fine) { const a = d * D, q = d % 10 === 0 ? .13 : d % 5 === 0 ? .09 : .05; g.moveTo(Math.sin(a) * R, -Math.cos(a) * R); g.lineTo(Math.sin(a) * R * (1 - q), -Math.cos(a) * R * (1 - q)); }
  g.stroke();
  g.font = `500 ${Math.max(7, R * .115)}px "Alegreya Sans",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
  if (R > 40) for (let d = 0; d < 360; d += 30) { g.save(); g.rotate(d * D); g.fillText(d ? d : '0', 0, -R * .79); g.restore(); }
  g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * 45 * D, q = i % 2 ? .2 : .1, L = i % 2 ? .42 : .66; g.moveTo(0, 0); g.lineTo(Math.sin(a - .35) * R * .13, -Math.cos(a - .35) * R * .13); g.lineTo(Math.sin(a) * R * L, -Math.cos(a) * R * L); g.closePath(); } g.fill();
  g.fillStyle = '#fdfdf9'; g.beginPath(); for (let i = 0; i < 4; i++) { const a = i * 90 * D; g.moveTo(0, 0); g.lineTo(Math.sin(a + .35) * R * .13, -Math.cos(a + .35) * R * .13); g.lineTo(Math.sin(a) * R * .66, -Math.cos(a) * R * .66); g.closePath(); } g.fill(); g.stroke();
  g.restore();
}
function border(g, W, H) { // the black-and-white scale around the sheet, one step per minute of arc
  const B = 9; g.fillStyle = '#fdfdf9'; g.fillRect(0, 0, W, B); g.fillRect(0, H - B, W, B); g.fillRect(0, 0, B, H); g.fillRect(W - B, 0, B, H);
  g.fillStyle = '#17191b'; const kk = view.k * 1000, unit = kk > 16 ? 1 : 2;
  const lo0 = Math.floor((LO0 + (view.x - W / 2 / view.k) / KX) * 60 / unit) * unit, lo1 = (LO0 + (view.x + W / 2 / view.k) / KX) * 60, la0 = Math.floor((LA0 + (view.y - H / 2 / view.k) / KY) * 60 / unit) * unit, la1 = (LA0 + (view.y + H / 2 / view.k) / KY) * 60;
  for (let m = lo0; m < lo1; m += unit) if (mod(m / unit, 2) === 0) { const a = sx(mx(m / 60)), b = sx(mx((m + unit) / 60)); g.fillRect(a, 2, b - a, B - 4); g.fillRect(a, H - B + 2, b - a, B - 4); }
  for (let m = la0; m < la1; m += unit) if (mod(m / unit, 2) === 0) { const a = sy(my(m / 60)), b = sy(my((m + unit) / 60)); g.fillRect(2, b, B - 4, a - b); g.fillRect(W - B + 2, b, B - 4, a - b); }
  g.strokeStyle = '#17191b'; g.lineWidth = 1; g.strokeRect(1.5, 1.5, W - 3, H - 3); g.strokeRect(B - .5, B - .5, W - B * 2 + 1, H - B * 2 + 1);
  g.font = '500 13px "Alegreya Sans",sans-serif'; g.textBaseline = 'middle'; const lab = m => `${Math.floor(Math.abs(m) / 60 + 1e-9)}°${String(Math.round(mod(Math.abs(m), 60))).padStart(2, '0')}′`;
  g.lineWidth = 4; g.strokeStyle = '#fdfdf9';
  g.textAlign = 'center'; for (let m = Math.ceil(lo0 / 10) * 10; m < lo1; m += 10) { const x = sx(mx(m / 60)); if (x > 60 && x < W - 40) { g.strokeText(lab(m), x, H - B - 10); g.fillText(lab(m), x, H - B - 10); } }
  g.textAlign = 'left'; for (let m = Math.ceil(la0 / 10) * 10; m < la1; m += 10) { const y = sy(my(m / 60)); if (y > 30 && y < H - 34) { g.strokeText(lab(m), B + 5, y); g.fillText(lab(m), B + 5, y); } }
}

/* light symbols are buttons laid over the chart */
const FLARE = '<svg viewBox="-15 -15 30 30" aria-hidden="true"><path d="M1 -1C7 -4 15 -12 17 -17C12 -15 4 -7 1 -1Z" transform="rotate(8) scale(1.15)" fill="#8b2968"/><path d="M0 -5.2L1.4 -1.7L5 -1.6L2.2 .7L3.2 4.3L0 2.2L-3.2 4.3L-2.2 .7L-5 -1.6L-1.4 -1.7Z" fill="#17191b"/><circle r="1.1" fill="#fdfdf9"/></svg>';
const box = $('#lights'), pins = {};
for (const l of LIGHTS) {
  const b = document.createElement('button'); b.type = 'button'; b.className = 'light'; b.dataset.id = l.id; b.setAttribute('aria-label', `${l.n}, ${l.lab} ${l.dim}`);
  b.innerHTML = FLARE + '<span class="t"><b></b><span></span></span>'; b.querySelector('b').textContent = l.n; b.querySelector('.t span').textContent = `${l.lab} ${l.dim}`;
  b.addEventListener('click', () => pick(l.id)); box.append(b); pins[l.id] = b;
}
const rank = [...LIGHTS].sort((a, b) => b.r - a.r), ruler = document.createElement('canvas').getContext('2d');
function layoutLights() {
  const taken = [], hit = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
  for (const l of rank) { const x = sx(l.x), y = sy(l.y); taken.push([x - 6, y - 8, x + 14, y + 6]); }
  for (const l of rank) {
    const x = sx(l.x), y = sy(l.y), el = pins[l.id]; const out = x < -20 || y < -20 || x > map.w + 20 || y > map.h + 20;
    el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; el.style.visibility = out ? 'hidden' : ''; if (out) continue;
    if (!l.tw) { ruler.font = '800 14px "Alegreya Sans"'; const a = ruler.measureText(l.n).width; ruler.font = '400 13px "Alegreya Sans"'; l.tw = Math.max(a, ruler.measureText(`${l.lab} ${l.dim}`).width); }
    const w = l.tw, tries = { r: [x + 14, y - 12, x + 14 + w, y + 16], l: [x - 8 - w, y - 12, x - 8, y + 16], t: [x - w / 2, y - 38, x + w / 2, y - 11], b: [x - w / 2, y + 9, x + w / 2, y + 37] };
    let side = 'none'; for (const s in tries) { const q = tries[s]; if (q[0] > 12 && q[2] < map.w - 12 && !taken.some(z => hit(q, z) && !(z[0] === x - 6 && z[1] === y - 8))) { side = s; taken.push(q); break; } }
    el.dataset.side = side; el.classList.toggle('on', S.cand === l.id || S.picked === l.id);
  }
}

/* moving the chart about */
{
  const el = $('#chart'), P = new Map(); let moved = 0, pinch = null;
  const at = e => { const b = el.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  const zoomAt = (x, y, f) => { const wx = view.x + (x - map.w / 2) / view.k, wy = view.y - (y - map.h / 2) / view.k; view.k = clamp(view.k * f, minK(), .06); view.x = wx - (x - map.w / 2) / view.k; view.y = wy + (y - map.h / 2) / view.k; clampView(); dirty(); };
  el.addEventListener('pointerdown', e => { if (S.step === 'cover' || e.target.closest('.tools,.cartouche')) return; P.set(e.pointerId, at(e)); moved = 0; flight = null; if (P.size === 2) { const [a, b] = [...P.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); } });
  addEventListener('pointermove', e => {
    if (!P.has(e.pointerId)) return; const q = at(e), p = P.get(e.pointerId); P.set(e.pointerId, q);
    if (P.size === 1) { moved += Math.hypot(q[0] - p[0], q[1] - p[1]); if (moved > 5) { view.x -= (q[0] - p[0]) / view.k; view.y += (q[1] - p[1]) / view.k; clampView(); dirty(); } }
    else { moved = 99; const [a, b] = [...P.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); zoomAt((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, d / pinch); pinch = d; }
  });
  const up = e => { if (!P.delete(e.pointerId)) return; if (e.type === 'pointerup' && moved <= 5 && !e.target.closest('.light')) { const [x, y] = at(e); tapChart(view.x + (x - map.w / 2) / view.k, view.y - (y - map.h / 2) / view.k); } setTimeout(() => { if (!P.size) moved = 0; }); };
  addEventListener('pointerup', up); addEventListener('pointercancel', up);
  el.addEventListener('wheel', e => { if (S.step === 'cover') return; e.preventDefault(); flight = null; const [x, y] = at(e); zoomAt(x, y, Math.exp(-e.deltaY * (e.ctrlKey ? .01 : .0016))); }, { passive: false });
  const nudge = f => flyTo(view.x, view.y, view.k * f, 250);
  $('#zin').onclick = () => nudge(1.6); $('#zout').onclick = () => nudge(1 / 1.6);
  S.dragged = () => moved > 5;
}

/* turning your head */
{
  const el = scene.cv; let last = null, moved = 0, vel = 0;
  el.addEventListener('pointerdown', e => { last = e.clientX; moved = 0; vel = 0; S.turn = null; el.setPointerCapture(e.pointerId); });
  el.addEventListener('pointermove', e => { if (last === null) return; const d = e.clientX - last; last = e.clientX; moved += Math.abs(d); S.look -= d / scene.w * span(); vel = -d / scene.w * span(); });
  const up = e => { if (last === null) return; last = null; if (moved < 5 && e.type === 'pointerup') { const b = el.getBoundingClientRect(); S.turn = S.look + (e.clientX - b.left - scene.w / 2) / scene.w * span(); } else S.vel = vel; };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  el.addEventListener('wheel', e => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); S.look += e.deltaX * .06; } }, { passive: false });
  el.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1, PageDown: -15, PageUp: 15 }[e.key]; if (d) { e.preventDefault(); S.turn = (S.turn ?? S.look) + d * (e.shiftKey ? 8 : 1); } if (e.key === 'Enter' && S.step === 'aim') { e.preventDefault(); take(); } });
}

/* ------------------------------------------------------------------- the log */
const say = $('#say'), list = $('#lines');
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const btn = (text, cls, fn) => el('button', { type: 'button', className: cls, textContent: text, onclick: fn });
let takeBtn = null, lastReading = '';
function render() {
  say.replaceChildren(); takeBtn = null; lastReading = '';
  for (const id in pins) pins[id].tabIndex = S.step === 'name' ? 0 : -1;
  const n = S.bearings.length;
  if (S.step === 'cover') {
    const ol = el('ol', { className: 'steps' });
    for (const t of ['Turn until a light sits on the wire and take its bearing.', 'Count its flashes, and find the light on the chart with the same rhythm.', 'Do it three times. Where the lines cross, that is you.']) ol.append(el('li', { textContent: t }));
    say.append(el('h2', { textContent: 'How you find yourself' }), ol);
  } else if (S.step === 'aim') {
    say.append(el('h2', { textContent: ['Put a light on the wire', 'Now a second light, off to one side', 'One more, to check the first two'][n] }));
    say.append(el('p', { textContent: ['Drag the horizon to turn. The boat rolls, so wait for a flash that lands right on the wire.', 'Lines that cross at a wide angle fix you better than two lights close together.', 'If the third line misses the crossing by a lot, one of your lights is not the one you think.'][n] }));
    takeBtn = btn('Take bearing', 'act', take); const row = el('div', { className: 'row' }, takeBtn);
    if (n === 2) row.append(btn('Two is enough', 'plain', () => { step('mark'); render(); }));
    say.append(row);
  } else if (S.step === 'name') {
    say.append(el('h2', { textContent: `Which light bears ${pad(S.pending.brg)}?` }));
    if (!S.cand) say.append(el('p', { textContent: 'Read its rhythm on the dark strip above: how many flashes, how many seconds before it starts again. Then choose the light on the chart that matches.' }));
    else {
      const l = byId[S.cand], cv = el('canvas'); say.append(el('div', { className: 'cand' }, el('b', { textContent: l.n }), ` is ${l.lab}. Its rhythm looks like this:`, cv)); candStrip(cv, l);
      const dup = S.bearings.some(b => b.id === l.id), go = btn('Draw the line', 'act', keep); go.disabled = dup;
      if (dup) say.append(el('p', { textContent: 'You already have a line from this light, and a second one would not cross it.' }));
      say.append(el('div', { className: 'row' }, go, btn('Drop this bearing', 'plain', drop)));
    }
    if (!S.cand) say.append(el('div', { className: 'row' }, btn('Drop this bearing', 'plain', drop)));
  } else if (S.step === 'mark') {
    say.append(el('h2', { textContent: 'Where are you?' }), el('p', { textContent: S.mark ? `${latlon(S.mark.x, S.mark.y)}. Tap elsewhere to move the mark.` : 'Tap the chart where the lines cross. If they do not, remove the one you trust least and take it again.' }));
    const b = btn('Check with the GPS', 'act', check); b.disabled = !S.mark; const row = el('div', { className: 'row' }, b);
    if (n < 3) row.append(btn('Take another bearing', 'plain', () => { S.mark = null; step('aim'); render(); dirty(); }));
    say.append(row);
  } else if (S.step === 'done') {
    const m = Math.hypot(S.mark.x - S.x, S.mark.y - S.y), wrong = S.bearings.filter(b => b.id !== b.was);
    say.append(el('h2', { textContent: m < 400 ? 'That is a navigator’s fix' : m < 1000 ? 'A good fix' : m < NM ? 'Within a mile' : 'You were not there' }));
    say.append(el('p', { textContent: `The GPS is back: you were at ${latlon(S.x, S.y)}, ${far(m)} from your mark.` + (wrong.length ? ` The light you took for ${byId[wrong[0].id].n} was ${byId[wrong[0].was].n}.` : '') }));
    say.append(el('div', { className: 'row' }, btn('Another night', 'act', () => begin((Math.random() * 1e9) | 0, (S.watch + 1) % 3)), el('span', { className: 'past', textContent: past() })));
  }
  list.replaceChildren();
  for (let i = 0; i < 3; i++) {
    const b = S.bearings[i], li = el('li');
    if (b) {
      li.append(el('b', { textContent: pad(b.brg) }), el('span', { className: 'who', textContent: byId[b.id].n }));
      if (S.step === 'done') { const e = b.id === b.was ? wrap(b.brg - S.lights.find(o => o.l.id === b.id).brg) : null; li.append(el('span', { textContent: e === null ? 'wrong light' : Math.abs(e) < .5 ? 'spot on' : `${Math.abs(e).toFixed(1)}° out` })); }
      else li.append(btn('Remove', '', () => { S.bearings.splice(i, 1); S.mark = null; step('aim'); render(); dirty(); }));
    } else li.append(el('span', { className: 'who empty', textContent: ['First bearing', 'Second bearing', 'Third bearing'][i] }));
    list.append(li);
  }
}
function candStrip(cv, l) {
  const draw = () => { const b = cv.getBoundingClientRect(), r = Math.min(devicePixelRatio || 1, 2); if (!b.width) return; cv.width = b.width * r; cv.height = b.height * r; const g = cv.getContext('2d'); g.scale(r, r); g.fillStyle = '#081722'; g.fillRect(0, 0, b.width, b.height); g.fillStyle = '#a9bfcb'; const len = map.w < 500 ? 25 : 30; seconds(g, 0, b.width, b.height, 0, len, 7, 4); g.fillStyle = INK[l.s.length === 1 ? l.s[0][2] : (sectorOf(l, S.pending.brg) || l.s[0])[2]]; strip(g, 0, b.width, 4, b.height - 8, s => level(l, s), 0, len); };
  requestAnimationFrame(draw);
}
function take() {
  if (!S.wire) return;
  S.pending = { brg: S.centre, o: S.wire }; S.cand = null; S.picked = null; step('name'); render();
  showArea([[S.dr.x - S.dr.r, S.dr.y - S.dr.r], [S.dr.x + S.dr.r, S.dr.y + S.dr.r], ...S.lights.filter(o => o.seen).map(o => [o.l.x, o.l.y])], 2200); dirty();
}
function pick(id) {
  if (S.dragged()) return;
  if (S.step === 'name') { S.cand = S.cand === id ? null : id; render(); } else if (S.step !== 'cover') S.picked = S.picked === id ? null : id;
  dirty();
}
function keep() {
  S.bearings.push({ id: S.cand, brg: S.pending.brg, was: S.pending.o.l.id }); S.cand = null;
  step(S.bearings.length === 3 ? 'mark' : 'aim'); render();
  if (S.step === 'mark') showArea([[S.dr.x - S.dr.r, S.dr.y - S.dr.r], [S.dr.x + S.dr.r, S.dr.y + S.dr.r]], 1500);
  dirty();
}
function drop() { S.cand = null; step('aim'); render(); dirty(); }
function tapChart(x, y) { if (S.step === 'mark') { S.mark = { x, y }; render(); dirty(); } else if (S.picked) { S.picked = null; dirty(); } }
const KEY = 'three-lights-fixes';
const saved = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
function past() { const s = saved(); return s.length > 1 ? `Your best so far: ${far(Math.min(...s))}, over ${s.length} nights.` : ''; }
function check() {
  const m = Math.hypot(S.mark.x - S.x, S.mark.y - S.y); try { localStorage.setItem(KEY, JSON.stringify([...saved(), Math.round(m)].slice(-200))); } catch {}
  step('done'); render(); showArea([[S.x, S.y], [S.mark.x, S.mark.y], ...S.bearings.map(b => [byId[b.id].x, byId[b.id].y])], 2500); dirty();
}
function begin(seed, watch) { newNight(seed, watch); step('aim'); render(); showArea([[S.dr.x - S.dr.r, S.dr.y - S.dr.r], [S.dr.x + S.dr.r, S.dr.y + S.dr.r]], 3500); }
$('#start').onclick = () => { step('aim'); render(); showArea([[S.dr.x - S.dr.r, S.dr.y - S.dr.r], [S.dr.x + S.dr.r, S.dr.y + S.dr.r]], 3500); dirty(); scene.cv.focus({ preventScroll: true }); };
$('#lamp').onclick = e => { S.red = !S.red; e.currentTarget.setAttribute('aria-pressed', S.red); $('#bridge').classList.toggle('redlamp', S.red); };

/* --------------------------------------------------------------------- sound */
let ac = null, seaOut = null;
const audio = () => { if (navigator.audioSession) navigator.audioSession.type = 'playback'; /* iPhones: play even when set to silent */ ac ||= new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); return ac; };
$('#sound').onclick = e => {
  const on = e.currentTarget.getAttribute('aria-pressed') !== 'true'; e.currentTarget.setAttribute('aria-pressed', on); audio();
  if (!seaOut) {
    const n = ac.sampleRate * 7, b = ac.createBuffer(2, n, ac.sampleRate);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let v = 0; for (let i = 0; i < n; i++) { v = v * .985 + (Math.random() * 2 - 1) * .13; d[i] = v; } for (let i = 0; i < 4000; i++) d[i] = lerp(d[n - 4000 + i], d[i], i / 4000); }
    seaOut = ac.createGain(); seaOut.gain.value = 0; seaOut.connect(ac.destination);
    const layer = (type, freq, q, gain, rate, depth) => { const s = ac.createBufferSource(); s.buffer = b; s.loop = true; s.loopEnd = b.duration - .1; const f = ac.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q; const g = ac.createGain(); g.gain.value = gain; const o = ac.createOscillator(); o.frequency.value = rate; const og = ac.createGain(); og.gain.value = depth; o.connect(og).connect(g.gain); s.connect(f).connect(g).connect(seaOut); s.start(0, Math.random() * 3); o.start(); };
    layer('lowpass', 260, .6, .9, .11, .45); layer('bandpass', 900, .5, .34, .17, .26); layer('highpass', 2600, .4, .2, .13, .16); layer('bandpass', 420, 5, .28, .07, .18);
  }
  seaOut.gain.setTargetAtTime(on ? .55 : 0, ac.currentTime, .5);
};

/* --------------------------------------------------------- one minute of light */
const STORY = {
  creach: 'Lit on 19 December 1863. The old power station at its foot is now a museum of lighthouses and buoys.',
  stiff: 'Vauban decided on it in 1699: two towers side by side, one for the lamp and one for the stairs. It is among the oldest lights in France still working.',
  jument: 'Paid for by the will of Charles-Eugène Potron, who left 400,000 francs on condition that the work was done within seven years. On 21 December 1989 Jean Guichard photographed its keeper, Théodore Malgorn, standing at the door as a wave closed around the tower.',
  nividic: 'Finished in 1936 and designed from the start to run without keepers. A cable car on concrete pylons was to bring supplies across the rocks.',
  kereon: 'Amicie Lebaudy gave 585,000 francs to have it named after her great-uncle, a naval officer guillotined in 1794. The money also bought a marquetry floor, in a tower that stands in open sea. Its last keepers left in 2004.',
  pierresnoires: 'The corvette Gorgone was lost on this reef with her crew of 93 in December 1869, while the tower was being built.',
  mathieu: 'It stands inside the ruins of an abbey. Lit on 15 June 1835.',
  kermorvan: 'The westernmost lighthouse on the French mainland, joined to the shore by a granite bridge.',
  four: 'Three men drowned when the supply boat capsized in the last months of building. Lit in March 1874.',
  tevennec: 'Its keepers said it was haunted. In 1893 a priest came out to exorcise the rock.',
  vieille: 'In 1925 two disabled war veterans were posted here under a law that reserved state jobs for them. Winter storms cut them off, and the lamp had gone out by the time they were taken off by rope, early in 1926.',
  sein: 'Destroyed by retreating German troops on 4 August 1944. The tower that stands now was lit in 1952.',
  armen: 'In 1867 the builders managed to land on the rock seven times, for eight hours of drilling in all. It took fourteen years to finish. Keepers called it the Hell of Hells.',
  vierge: '82.5 metres of granite, counted as the tallest lighthouse in Europe. The inside is lined with 12,500 tiles of blue opaline glass.'
};
const roll = $('#roll'), order = [...LIGHTS].sort((a, b) => b.y - a.y);
const NAMES = { W: 'white', R: 'red', G: 'green' };
function marks(l, len, colour) {
  let s = '';
  for (let t = 0; t < len; t += l.P) { let a = t; for (let i = 0; i < l.q.length; i += 2) { const on = l.q[i], w = Math.min(on, len - a); if (w > 0) s += `<rect x="${(a / len * 1000).toFixed(2)}" width="${Math.max(2.4, w / len * 1000).toFixed(2)}" height="20"/>`; a += on + l.q[i + 1]; } }
  return `<svg viewBox="0 0 1000 20" preserveAspectRatio="none" aria-hidden="true" fill="${colour}">${s}</svg>`;
}
for (const l of order) {
  const main = l.c.length === 1 ? l.c : 'W', d = el('div', { className: 'lt' }); d.style.setProperty('color', '');
  d.innerHTML = `<div class="n"><i style="color:${INK[main]}"></i><b></b><span></span></div><div><div class="strip">${marks(l, 60, INK[main])}</div>${STORY[l.id] ? '<p></p>' : ''}</div>`;
  d.querySelector('b').textContent = l.n; d.querySelector('.n span').textContent = `${l.lab} ${l.dim}`; if (STORY[l.id]) d.querySelector('p').textContent = STORY[l.id];
  roll.append(d); l.dot = d.querySelector('i');
}
/* the coast as an instrument: far-reaching lights ring low, continuous quick lights tick */
const scale = [62, 65, 67, 69, 72, 74, 77, 79, 81, 84, 86, 89, 91]; // D minor pentatonic
[...LIGHTS].sort((a, b) => b.r - a.r || a.y - b.y).forEach((l, i, all) => { l.note = scale[Math.round(i / (all.length - 1) * (scale.length - 1))] - (l.r > 20 ? 12 : 0); });
function ring(l, when) {
  const tick = l.ch === 'Q' || l.ch === 'VQ', f = 440 * 2 ** ((l.note - 69) / 12), g = ac.createGain(), pan = ac.createStereoPanner ? ac.createStereoPanner() : ac.createGain();
  if (pan.pan) pan.pan.value = clamp(l.x / 30000, -.8, .8); g.connect(pan).connect(bell);
  const vol = tick ? .035 : .05 + .1 * Math.min(1, l.r / 30), dur = tick ? .09 : .7 + l.r / 14;
  g.gain.setValueAtTime(0, when); g.gain.linearRampToValueAtTime(vol, when + .006); g.gain.exponentialRampToValueAtTime(.0004, when + dur);
  const parts = tick ? [[f * 2, 1, 'triangle']] : l.c === 'R' ? [[f, 1, 'triangle'], [f * 2.01, .25, 'sine']] : [[f, 1, 'sine'], [f * 2.76, .22, 'sine'], [f * 5.4, .06, 'sine']];
  for (const [fr, a, ty] of parts) { const o = ac.createOscillator(), h = ac.createGain(); o.type = ty; o.frequency.value = fr; h.gain.value = a; o.connect(h).connect(g); o.start(when); o.stop(when + dur + .05); }
}
let bell = null, playing = false, minute = performance.now() / 1000, queued = 0;
$('#play').onclick = e => {
  playing = !playing; e.currentTarget.setAttribute('aria-pressed', playing); e.currentTarget.textContent = playing ? 'Stop' : 'Play the coast'; audio();
  if (!bell) { bell = ac.createGain(); const d = ac.createDelay(1), fb = ac.createGain(), lp = ac.createBiquadFilter(); d.delayTime.value = .37; fb.gain.value = .38; lp.type = 'lowpass'; lp.frequency.value = 2200; bell.connect(ac.destination); bell.connect(d); d.connect(lp).connect(fb).connect(d); lp.connect(ac.destination); }
  bell.gain.setTargetAtTime(playing ? .9 : 0, ac.currentTime, .05); queued = 0; if (playing) minute = performance.now() / 1000 - .02;
};
function schedule(now) { // called every frame: queue the notes that start in the next fifth of a second
  const pos = now - minute, to = pos + .2; if (queued < pos - .5) queued = pos;
  for (const l of LIGHTS) for (let n = Math.floor(queued / l.P); n * l.P < to; n++) { let a = n * l.P; for (let i = 0; i < l.q.length; i += 2) { if (a >= queued && a < to && a < 60) ring(l, ac.currentTime + Math.max(0, a - pos)); a += l.q[i] + l.q[i + 1]; } }
  queued = to;
}
const KINDS = [['Fl', 'Flashing', 'dark longer than light', [.5, 4.5]], ['LFl', 'Long flash', 'each lasts two seconds or more', [2.4, 5.6]], ['Oc', 'Occulting', 'light longer than dark', [4.8, 1.2]], ['Iso', 'Isophase', 'light and dark the same length', [2, 2]], ['Q', 'Quick', 'sixty flashes a minute', [.35, .65]], ['VQ', 'Very quick', 'a hundred and twenty a minute', [.2, .3]]];
const kinds = KINDS.map(([a, n, d, q]) => { const l = { q, P: q[0] + q[1], ch: a, brief: false }, li = el('li'); li.innerHTML = `<span class="dot"><i></i></span><b>${a}</b><span>${n}: ${d}</span>${marks(l, 24, INK.W)}`; $('#kinds').append(li); l.dot = li.querySelector('i'); return l; });
const lampdot = $('.lampdot'), seen = new Set(), io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
const zones = { bridge: $('#bridge'), read: $('.read'), roll }; for (const z in zones) io.observe(zones[z]);

/* ----------------------------------------------------------- the cocked hat */
const hat = fit($('#hat'), () => drawHat()), hats = []; let inside = 0;
function oneFix() {
  const g = () => { let s = 0; for (let i = 0; i < 6; i++) s += Math.random() - .5; return s * .115; }; // a bearing error, as likely left as right
  const L = [20, 140, 255].map(a => { const e = g(), u = a * D; return { nx: Math.cos(u), ny: Math.sin(u), c: e }; });
  const X = (p, q) => { const d = p.nx * q.ny - q.nx * p.ny; return [(p.c * q.ny - q.c * p.ny) / d, (p.nx * q.c - q.nx * p.c) / d]; };
  const t = [X(L[0], L[1]), X(L[1], L[2]), X(L[2], L[0])], s = (a, b) => a[0] * b[1] - a[1] * b[0], k = [s(t[0], t[1]), s(t[1], t[2]), s(t[2], t[0])];
  const hit = k.every(v => v > 0) || k.every(v => v < 0); hats.push({ t, L, hit }); inside += hit;
}
oneFix();
function drawHat() {
  const { g, w: W, h: H, r } = hat; if (!W) return; g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, W, H); g.translate(W / 2, H / 2); const z = W * 1.25, many = hats.length > 6;
  hats.forEach((q, i) => {
    const last = i === hats.length - 1 && !many; g.beginPath(); q.t.forEach((p, j) => j ? g.lineTo(p[0] * z, p[1] * z) : g.moveTo(p[0] * z, p[1] * z)); g.closePath();
    if (q.hit) { g.fillStyle = many ? 'rgba(139,41,104,.035)' : 'rgba(139,41,104,.4)'; g.fill(); }
    g.strokeStyle = q.hit ? `rgba(139,41,104,${many ? .55 : .95})` : `rgba(23,25,27,${many ? .34 : .55})`; g.lineWidth = 1; g.stroke();
    if (last) for (const l of q.L) { g.strokeStyle = 'rgba(23,25,27,.8)'; g.beginPath(); g.moveTo(l.nx * l.c * z - l.ny * W, l.ny * l.c * z + l.nx * W); g.lineTo(l.nx * l.c * z + l.ny * W, l.ny * l.c * z - l.nx * W); g.stroke(); }
  });
  g.fillStyle = '#fdfdf9'; g.beginPath(); g.arc(0, 0, 8, 0, TAU); g.fill(); g.fillStyle = '#17191b'; g.beginPath(); g.arc(0, 0, 5, 0, TAU); g.fill();
}
function tally() { const n = hats.length, t = $('#tally'); t.textContent = n === 1 ? (hats[0].hit ? 'The boat is inside this one.' : 'The boat is outside this one.') : `${inside} of ${n} triangles have the boat inside: ${Math.round(inside / n * 100)}%.`; }
$('#fix1').onclick = () => { oneFix(); drawHat(); tally(); };
$('#fix200').onclick = () => { for (let i = 0; i < 200; i++) oneFix(); if (hats.length > 1200) { for (const h of hats.splice(0, hats.length - 1200)) inside -= h.hit; } drawHat(); tally(); };

/* ------------------------------------------------------------------- the clock */
const set = (n, v) => { const s = v.toFixed(2); if (n._v !== s) { n._v = s; n.style.opacity = s; } };
let prev = 0;
function frame(ms) {
  const t = ms / 1000, dt = Math.min(.1, t - prev); prev = t;
  if (seen.has(zones.bridge)) {
    if (S.turn != null) { const d = S.turn - S.look; if (Math.abs(d) < .03) { S.look = S.turn; S.turn = null; } else S.look += d * Math.min(1, dt * 9); }
    if (S.vel) { S.look += S.vel * dt * 60; S.vel *= Math.pow(.03, dt); if (Math.abs(S.vel) < .005) S.vel = 0; }
    S.adapt += ((S.red ? 1 : .3) - S.adapt) * Math.min(1, dt * (S.red ? .45 : 3));
    if (flight) { const f = smooth((ms - flight.t) / flight.ms), a = flight.a, b = flight.b; view.k = a.k * Math.pow(b.k / a.k, f); view.x = lerp(a.x, b.x, f); view.y = lerp(a.y, b.y, f); clampView(); need = true; if (f >= 1) flight = null; }
    if (need) { need = false; drawMap(); }
    drawScene(t); drawTape(t);
    const reading = pad(S.centre) + (S.wire ? 1 : 0);
    if (reading !== lastReading) { lastReading = reading; scene.cv.setAttribute('aria-valuenow', Math.round(S.centre) % 360); scene.cv.setAttribute('aria-valuetext', pad(S.centre) + (S.wire ? ', a light on the wire' : '')); if (takeBtn) { takeBtn.disabled = !S.wire; takeBtn.textContent = S.wire ? `Take bearing ${pad(S.centre)}` : 'No light on the wire'; } }
  }
  if (seen.has(zones.read)) { for (const k of kinds) set(k.dot, .06 + .94 * level(k, t)); set(lampdot, .04 + .96 * level(byId.stiff, t)); }
  if (playing || seen.has(zones.roll)) {
    let p = t - minute; if (p > 60) { minute += 60 * Math.floor(p / 60); p = t - minute; queued = 0; }
    roll.style.setProperty('--p', (p / 60 * 100).toFixed(2) + '%'); for (const l of LIGHTS) set(l.dot, .05 + .95 * level(l, p));
    if (playing) schedule(t);
  }
  requestAnimationFrame(frame);
}
const today = new Date();
newNight(today.getFullYear() * 1e4 + (today.getMonth() + 1) * 100 + today.getDate(), 0);
step('cover'); render(); wide();
document.fonts.ready.then(() => { for (const l of LIGHTS) l.tw = 0; dirty(); });
tally();
// for automated tests: open the page at #peek
if (/^#peek/.test(location.hash)) window.PEEK = { S, view, LIGHTS, begin, take, pick, keep, check, tapChart, dirty, survey, moonAt, sunAlt, julian, altaz, nightOf, newNight };
requestAnimationFrame(frame);
}
