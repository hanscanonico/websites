'use strict';
// The rings of the lens: black metal bands seen from above, with numbers cut into them. Drag them, or use the arrow keys.
/** o: { min, max, step, big, px (points on the ring for one unit), round (a full turn), marks(put, tick, low, high), band(value) a colour for the thin strip, say(value) } */
function Ring(host, o, turned) {
  const canvas = host.querySelector('canvas'), out = host.querySelector('output'), g = canvas.getContext('2d'); let value = o.value, W = 0, H = 0, R = 1, grip = null;
  const fit = v => o.round ? mod(v, o.round) : clamp(v, o.min, o.max), INK = { white: '#f4f2ec', orange: '#ffab52', dim: '#8e8c88', yellow: '#ffd83a' };
  /** where a value lies on the curved metal: x, and how much it is squeezed by the curve */
  const at = v => { let d = v - value; if (o.round) d = mod(d + o.round / 2, o.round) - o.round / 2; const a = d * o.px / R; return Math.abs(a) > 1.5 ? null : { x: W / 2 + R * Math.sin(a), k: Math.cos(a) }; };
  function put(v, text, { size = 17, ink = 'white', y = .43, weight = 500 } = {}) { const p = at(v); if (!p || p.k < .12) return; g.save(); g.translate(p.x, H * y); g.scale(p.k, 1); g.globalAlpha = Math.min(1, .15 + p.k); g.fillStyle = INK[ink] || ink; g.font = `${weight} ${size}px "National Park", sans-serif`; g.fillText(text, 0, 0); g.restore(); }
  function tick(v, long, ink = 'white') { const p = at(v); if (!p) return; g.globalAlpha = Math.min(1, .1 + p.k * .9); g.fillStyle = INK[ink] || ink; g.fillRect(p.x - .7 * p.k, 5, 1.5 * p.k, H * long); g.globalAlpha = 1; }
  function draw() {
    if (!W) return; const scale = canvas.width / W; g.setTransform(scale, 0, 0, scale, 0, 0); const metal = g.createLinearGradient(0, 0, W, 0); for (const [p, c] of [[0, '#050505'], [.08, '#171717'], [.3, '#303030'], [.46, '#3f3f3f'], [.54, '#3a3a3a'], [.78, '#222'], [1, '#040404']]) metal.addColorStop(p, c); g.fillStyle = metal; g.fillRect(0, 0, W, H); g.textAlign = 'center'; g.textBaseline = 'middle';
    // the ridges for the fingers, cut round the lower edge
    const y = H * .7, each = 9 / o.px, half = 1.5 * R / o.px, first = Math.ceil((value - half) / each); for (let i = first; i * each < value + half; i++) { const a = (i * each - value) * o.px / R, x = W / 2 + R * Math.sin(a), k = Math.cos(a); if (k < .05) continue; g.fillStyle = `rgba(0,0,0,${.75 * k})`; g.fillRect(x - 2.4 * k, y, 4.8 * k, H - y); g.fillStyle = `rgba(255,255,255,${.16 * k})`; g.fillRect(x + 2.4 * k, y, 1.2 * k, H - y); }
    if (o.band) { for (let x = 0; x < W; x += 3) { const a = Math.asin(clamp((x + 1.5 - W / 2) / R, -1, 1)), v = value + a * R / o.px; g.fillStyle = v < o.min || v > o.max ? '#000' : o.band(v); g.fillRect(x, 0, 3, 4); } }
    o.marks(put, tick, value - half, value + half, at, g, H); g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(0, H - 1, W, 1); g.fillStyle = 'rgba(255,255,255,.14)'; g.fillRect(0, o.band ? 4 : 0, W, 1);
  }
  function say() { const t = o.say(value); out.textContent = o.short ? o.short(value) : t; canvas.setAttribute('aria-valuenow', Math.round(value * 10) / 10); canvas.setAttribute('aria-valuetext', t); }
  function set(v, quiet) { const n = fit(v); if (n === value && quiet !== 'fresh') return; value = n; draw(); say(); if (!quiet) turned(value); }
  canvas.setAttribute('aria-valuemin', o.min); canvas.setAttribute('aria-valuemax', o.max);
  canvas.addEventListener('pointerdown', e => { if (e.button) return; grip = { x: e.clientX, v: value }; canvas.setPointerCapture(e.pointerId); api.held?.(true); canvas.focus({ preventScroll: true }); });
  canvas.addEventListener('pointermove', e => { if (!grip) return; set(grip.v - (e.clientX - grip.x) / o.px); });
  const drop = () => { if (!grip) return; grip = null; set(Math.round(value / o.fine) * o.fine); api.held?.(false); }; canvas.addEventListener('pointerup', drop); canvas.addEventListener('pointercancel', drop); canvas.addEventListener('lostpointercapture', drop);
  canvas.addEventListener('keydown', e => { const k = { ArrowRight: o.step, ArrowUp: o.step, ArrowLeft: -o.step, ArrowDown: -o.step, PageUp: o.big, PageDown: -o.big }[e.key]; if (k) set(Math.round((value + k) / o.fine) * o.fine); else if (e.key === 'Home') set(o.min); else if (e.key === 'End') set(o.round ? 0 : o.max); else return; e.preventDefault(); });
  new ResizeObserver(() => { const b = canvas.getBoundingClientRect(), s = Math.min(2, devicePixelRatio || 1); if (!b.width) return; W = b.width; H = b.height; R = Math.max(W * .53, 190); canvas.width = Math.round(W * s); canvas.height = Math.round(H * s); draw(); }).observe(canvas);
  document.fonts?.ready.then(draw); say(); const api = { set: v => set(v, true), get value() { return value; }, fresh() { set(value, 'fresh'); }, held: null }; return api;
}
