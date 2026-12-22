'use strict';
/* The tower, drawn like a lithograph: flat colours, and shadows rubbed on with a crayon. */
const INK = '#1b2540', SKY = '#a6ccd9', WALL = '#f0bb3c', RED = '#cb3f28', BLUE = '#1d57b8', WOOL = '#fffdf6', OAK = '#8c5932', BRONZE = '#d49a3c';
const TAU = Math.PI * 2, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t);
const seeded = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const sheetOf = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; };

/* ---- one swing ----
   A bell is a heavy pendulum let go near the top: phi runs from 18 degrees past mouth-up, right round, to 18 degrees short of it.
   PHI[i] is where the bell is after i/240 of the swing. It strikes on the way up, STRIKE of the way through. */
const REST = 18 * Math.PI / 180, SWING = 1.55, GARTER = 95 * Math.PI / 180;
const PHI = (() => { const path = []; let p = REST, v = 0; const dt = .0005; while (p < TAU - REST - 1e-6 && path.length < 1e5) { v += Math.sin(p) * dt; p += v * dt; path.push(p); if (v < 0) break; } return Array.from({ length: 241 }, (_, i) => path[Math.min(path.length - 1, Math.round(i / 240 * (path.length - 1)))]); })();
const STRIKE = PHI.findIndex(p => p > 290 * Math.PI / 180) / 240, LAG = STRIKE * SWING; // LAG: from the pull to the sound, in seconds
const phiAt = u => { const x = clamp(u, 0, 1) * 240, i = Math.floor(x); return i >= 240 ? PHI[240] : mix(PHI[i], PHI[i + 1], x - i); };

/* ---- the crayon ---- */
const TOOTH = (() => { // the tooth of the stone: noise the crayon catches on
  const n = 256, r = seeded(1677), a = Float32Array.from({ length: n * n }, r), b = new Float32Array(n * n); let lo = 1, hi = 0;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { let s = 0; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) s += a[(y + j & 255) * n + (x + i & 255)] * (i || j ? 1 : 3); b[y * n + x] = s; lo = Math.min(lo, s); hi = Math.max(hi, s); }
  const order = Array.from(b.keys()).sort((i, j) => b[i] - b[j]); order.forEach((k, i) => { b[k] = i / order.length; }); return b; // flattened, so that a half-grey really covers half
})();
const tooth = (u, v) => { const i = u | 0, j = v | 0, f = u - i, g = v - j, a = (j & 255) * 256, b = (j + 1 & 255) * 256, m = i & 255, n = i + 1 & 255; return (TOOTH[a + m] * (1 - f) + TOOTH[a + n] * f) * (1 - g) + (TOOTH[b + m] * (1 - f) + TOOTH[b + n] * f) * g; };
function crayon(w, h, k, paint) { // paint draws soft greys; the tooth turns them into grain. k = device pixels per css pixel
  const c = sheetOf(w * k, h * k), x = c.getContext('2d', { willReadFrequently: true }); x.scale(k, k); paint(x);
  const im = x.getImageData(0, 0, c.width, c.height), d = im.data, s = 1 / Math.max(1, k * .8);
  for (let v = 0, i = 3; v < c.height; v++) for (let u = 0; u < c.width; u++, i += 4) if (d[i]) d[i] = 255 * clamp((d[i] / 255 - tooth(u * s, v * s)) * 5 + .4, 0, 1);
  x.putImageData(im, 0, 0); return c;
}
const fade = (x, x0, y0, x1, y1, rgb, stops) => { const g = x.createLinearGradient(x0, y0, x1, y1); for (const [t, a] of stops) g.addColorStop(t, `rgba(${rgb},${a})`); return g; };

/* ---- bell, wheel, sally: drawn once at the right size, then only turned and moved. Units: the wheel's radius is 1. ---- */
const bellPath = x => { x.beginPath(); x.moveTo(-.19, .04); x.bezierCurveTo(-.32, .05, -.345, .14, -.355, .27); x.bezierCurveTo(-.37, .5, -.41, .66, -.5, .77); x.bezierCurveTo(-.57, .855, -.67, .87, -.7, .94); x.quadraticCurveTo(-.705, .995, -.64, .995); x.lineTo(.64, .995); x.quadraticCurveTo(.705, .995, .7, .94); x.bezierCurveTo(.67, .87, .57, .855, .5, .77); x.bezierCurveTo(.41, .66, .37, .5, .355, .27); x.bezierCurveTo(.345, .14, .32, .05, .19, .04); x.closePath(); };
function sprite(R, k, half, base, shade) { // base: flat colours; shade: crayon on top, kept inside the base
  const s = half * R * 2, c = sheetOf(s * k, s * k), x = c.getContext('2d'); x.scale(k, k); x.translate(s / 2, s / 2); x.scale(R, R); base(x);
  if (shade) { const g = crayon(s, s, k, y => { y.translate(s / 2, s / 2); y.scale(R, R); shade(y); }); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-atop'; x.drawImage(g, 0, 0); }
  return { c, s };
}
function wheelSprite(R, k, rim) {
  return sprite(R, k, 1.1, x => {
    x.lineCap = 'round'; x.strokeStyle = OAK; x.lineWidth = .045; for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + TAU / 16; x.beginPath(); x.moveTo(.1 * Math.cos(a), .1 * Math.sin(a)); x.lineTo(.95 * Math.cos(a), .95 * Math.sin(a)); x.stroke(); }
    x.lineWidth = .105; x.strokeStyle = rim; x.beginPath(); x.arc(0, 0, .96, 0, TAU); x.stroke();
    x.fillStyle = OAK; x.fillRect(-.036, -.93, .072, .9); // the stay: a stout post opposite the bell
  }, x => { x.strokeStyle = fade(x, -1, -1, 1, 1, '27,37,64', [[0, 0], [.55, .05], [1, .6]]); x.lineWidth = .24; x.beginPath(); x.arc(0, 0, .95, 0, TAU); x.stroke(); });
}
function bellSprite(R, k) {
  return sprite(R, k, 1.1, x => {
    x.fillStyle = BRONZE; bellPath(x); x.fill(); x.fillStyle = OAK; x.beginPath(); x.roundRect ? x.roundRect(-.4, -.12, .8, .2, .03) : x.rect(-.4, -.12, .8, .2); x.fill();
  }, x => {
    bellPath(x); x.fillStyle = fade(x, -.5, .1, .66, .3, '74,42,20', [[0, .2], [.16, 0], [.5, .03], [.78, .5], [1, .95]]); x.fill();
    x.fillStyle = fade(x, 0, .8, 0, 1, '74,42,20', [[0, 0], [1, .5]]); x.fill(); x.fillStyle = 'rgba(27,37,64,.5)'; x.fillRect(-.42, .0, .84, .085);
  });
}
function engrave(x, R) { // the few firm lines on top: outline, moulding wires, the light down one side
  x.save(); x.scale(R, R); x.lineCap = 'round'; bellPath(x); x.strokeStyle = '#4a2a14'; x.lineWidth = .034; x.stroke(); x.lineWidth = .02; for (const [y, w] of [[.2, .335], [.245, .345], [.69, .42], [.85, .575]]) { x.beginPath(); x.moveTo(-w, y); x.quadraticCurveTo(0, y + .035, w, y); x.stroke(); }
  x.strokeStyle = '#fff3d2'; x.lineWidth = .055; x.beginPath(); x.moveTo(-.215, .3); x.bezierCurveTo(-.225, .5, -.27, .62, -.345, .74); x.stroke(); x.restore();
}
function sallySprite(R, k, colours) { // the woolly grip: bands of coloured wool, slightly slanted, with a hairy edge
  const L = 1.3 * R, W = .43 * R, c = sheetOf((W + 8) * k, (L + 8) * k), x = c.getContext('2d'), r = seeded(9 + colours.length); x.scale(k, k); x.translate(W / 2 + 4, 4);
  const half = t => W / 2 * Math.min(1, .42 + 1.5 * Math.sin(Math.PI * clamp(t * .94 + .03, 0, 1))), hairs = Math.round(L * W * 1.6), band = L / 7.5;
  for (let i = 0; i < hairs; i++) { const t = i / hairs, y = t * L, u = (r() * 2 - 1), xx = u * half(t), n = Math.floor((y + u * W * .22) / band + 40); x.strokeStyle = colours[n % colours.length]; x.lineWidth = .5 + r() * .8; x.beginPath(); x.moveTo(xx, y); x.lineTo(xx + u * (1.2 + r() * R * .045), y + 1.4 + r() * 2.6); x.stroke(); }
  const g = crayon(W + 8, L + 8, k, y => { y.translate(W / 2 + 4, 4); y.fillStyle = fade(y, -W / 2, 0, W / 2, 0, '27,37,64', [[0, .04], [.5, 0], [1, .42]]); y.fillRect(-W, 0, W * 2, L); }); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-atop'; x.drawImage(g, 0, 0);
  return { c, w: W + 8, h: L + 8, L };
}
const kits = new Map(); // sprites by size and colour, shared by the tower and the figures below it
function kit(R, k, who) { const id = [Math.round(R * 4), k, who].join(); if (!kits.has(id)) kits.set(id, { wheel: wheelSprite(R, k, who === 'you' ? BLUE : who === 'treble' ? RED : OAK), bell: bellSprite(R, k), sally: sallySprite(R, k, who === 'you' ? [BLUE, WOOL] : who === 'treble' ? [RED, WOOL] : ['#6d4526', WOOL]) }); return kits.get(id); }

/* One bell on its wheel. phi: 0 is mouth up, pi mouth down. The rope is tied to the rim at the garter hole and leaves at the bottom. Returns how much rope is wound up. */
const wound = phi => Math.sqrt((phi - GARTER) ** 2 + .012) - .02;
function drawBell(x, cx, cy, R, k, phi, o = {}) {
  const q = kit(R, k, o.who), turn = phi - Math.PI, put = s => x.drawImage(s.c, -s.s / 2, -s.s / 2, s.s, s.s);
  x.save(); x.translate(cx, cy); x.save(); x.rotate(turn); put(q.wheel); x.restore();
  const a = Math.PI / 2 + (phi - GARTER); x.lineCap = 'round'; for (const [w, c] of [[.12, INK], [.07, WOOL]]) { x.strokeStyle = c; x.lineWidth = Math.max(w * R, c === INK ? 2.6 : 1.4); x.beginPath(); x.arc(0, 0, R * .985, Math.PI / 2, a, a < Math.PI / 2); x.stroke(); }
  x.save(); x.rotate(turn); x.save(); x.rotate(o.clapper || 0); x.strokeStyle = x.fillStyle = INK; x.lineWidth = R * .06; x.beginPath(); x.moveTo(0, .2 * R); x.lineTo(0, 1.12 * R); x.stroke(); x.beginPath(); x.arc(0, 1.0 * R, R * .1, 0, TAU); x.fill(); x.restore(); put(q.bell); engrave(x, R); x.restore();
  if (o.ring > 0) { x.rotate(turn); x.strokeStyle = o.who === 'you' ? BLUE : INK; for (const i of [0, 1, 2]) { const t = o.ring * 1.5 - i * .24; if (t <= 0 || t >= 1) continue; x.globalAlpha = (1 - t) * .9; x.lineWidth = Math.max(1.4, R * .035); x.beginPath(); x.arc(0, .7 * R, R * (.5 + t * .85), Math.PI * .2, Math.PI * .8); x.stroke(); } }
  x.restore(); return wound(phi) * R;
}
const clapperAt = (u, hand) => { const side = hand ? 1 : -1, s = STRIKE; return side * .2 * (u < s - .22 ? 1 : u < s ? mix(1, -1, ease((u - s + .22) / .22)) : -1); }; // it lags behind, then flies across

class Tower {
  constructor(canvas) { this.c = canvas; this.x = canvas.getContext('2d'); }
  /* zone: the part of the picture the ropes hang in, in css pixels */
  lay(w, h, n, zone) {
    const k = Math.min(2, window.devicePixelRatio || 1); Object.assign(this, { w, h, n, k }); this.c.width = Math.round(w * k); this.c.height = Math.round(h * k);
    const cw = (zone.x1 - zone.x0) / n, R = this.R = Math.min(cw * .45, 64, (h - zone.top - 78) / 8.7); this.beam = clamp(R * .62, 20, 38);
    this.axis = zone.top + R + 10; this.y1 = this.axis + R + 16; this.y2 = this.y1 + this.beam; this.floor = h - clamp(R * .4, 12, 26); // y1..y2: the floor between the bells and the ringers
    const wide = Math.min(cw, R * 2.7), mid = (zone.x0 + zone.x1) / 2; this.bells = rounds(n).map(i => ({ i, x: mid + (i - (n + 1) / 2) * wide, r: R * (n > 1 ? mix(.78, 1, (i - 1) / (n - 1)) : 1) }));
    this.low = this.floor - R * .55; this.back = this.paint(zone); return this;
  }
  paint(zone) { // everything that never moves
    const { w, h, k, R, y1, y2, floor, axis } = this, c = sheetOf(w * k, h * k), x = c.getContext('2d'); x.scale(k, k); const r = seeded(40320);
    x.fillStyle = SKY; x.fillRect(0, 0, w, y1); x.fillStyle = WALL; x.fillRect(0, y1, w, h - y1);
    const slat = Math.max(15, R * .42); x.fillStyle = '#c4dfe7'; for (let y = -slat * .3; y < y1; y += slat) { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y + slat * .06); x.lineTo(w, y + slat * .42); x.lineTo(0, y + slat * .36); x.fill(); }
    const fx = this.frame = zone.frame || 0; x.fillStyle = OAK; x.fillRect(fx, axis - R * .07, w - fx, R * .14); // the frame the bells turn in
    x.fillStyle = INK; x.fillRect(0, y1, w, y2 - y1); x.fillStyle = '#7b4a2b'; x.fillRect(0, floor, w, h - floor);
    const g = crayon(w, h, k, y => {
      y.fillStyle = fade(y, 0, 0, 0, y1, '92,146,172', [[0, .5], [.3, .1], [.7, .06], [1, .7]]); y.fillRect(0, 0, w, y1);
      y.fillStyle = fade(y, 0, axis - R * .07, 0, axis + R * .07, '40,22,14', [[0, .1], [1, .75]]); y.fillRect(fx, axis - R * .07, w - fx, R * .14);
      y.fillStyle = fade(y, 0, y2, 0, floor, '217,145,38', [[0, .75], [.12, .32], [.4, .06], [.82, .05], [1, .5]]); y.fillRect(0, y2, w, floor - y2);
      y.fillStyle = fade(y, 0, floor, 0, h, '27,20,30', [[0, .15], [1, .6]]); y.fillRect(0, floor, w, h - floor);
      y.strokeStyle = 'rgba(27,20,30,.8)'; y.lineWidth = 1.2; for (let u = r() * 60; u < w; u += 58 + r() * 34) { y.beginPath(); y.moveTo(u, floor); y.lineTo(u + (u - w / 2) * .05, h); y.stroke(); }
    }); x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(g, 0, 0); return c;
  }
  /* state(i) gives { phi, clapper, ring, who } for bell i */
  draw(state) {
    const { x, k, R, y1, y2, floor, low } = this; x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(this.back, 0, 0); x.scale(k, k);
    const num = clamp(R * .23, 8.5, 13);
    for (const b of this.bells) {
      const s = state(b.i), q = kit(b.r, k, s.who), y0 = this.axis + b.r * .985, up = wound(s.phi) * b.r, top = low - up - q.sally.L, end = low - up + R * .95, cord = (a, b1) => { for (const [w, c] of [[Math.max(2.6, R * .07), INK], [Math.max(1.4, R * .04), WOOL]]) { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.moveTo(b.x, a); x.lineTo(b.x, b1); x.stroke(); } };
      x.fillStyle = 'rgba(27,37,64,.25)'; x.beginPath(); x.ellipse(b.x, floor + (this.h - floor) * .4, R * .3, R * .07, 0, 0, TAU); x.fill();
      cord(y0, top + 4); x.lineCap = 'round'; cord(low - up - 4, Math.min(end, floor + 4)); if (end < floor) { x.strokeStyle = INK; x.lineWidth = Math.max(1.4, R * .035); x.beginPath(); x.arc(b.x, end - 1, R * .07, 0, TAU); x.stroke(); }
      x.drawImage(q.sally.c, b.x - q.sally.w / 2, top - 4, q.sally.w, q.sally.h);
      drawBell(x, b.x, this.axis, b.r, k, s.phi, s);
      const ny = (y1 + y2) / 2, nr = num * 1.02; x.fillStyle = s.who === 'you' ? BLUE : s.who === 'treble' ? RED : WOOL; x.beginPath(); x.arc(b.x, ny, nr, 0, TAU); x.fill(); x.fillStyle = s.who ? '#fff' : INK; x.font = `700 ${num * 1.25}px Besley, serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(b.i, b.x, ny + num * .05);
    }
  }
}
