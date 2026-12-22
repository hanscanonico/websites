'use strict';
// For browsers without WebGL 2: the same pins on a flat map, drawn with the plain canvas.
window.Flat = function Flat(canvas) {
  const c = canvas.getContext('2d'), me = { flat: true, lat: 0, lon: 10, zoom: 1, dpr: 1, width: 0, height: 0, x: 0, y: 0, radius: 100, left: 0, right: 0 }, rad = Math.PI / 180; let map = null;
  me.dir = (lat, lon) => { const a = lat * rad, b = lon * rad; return [Math.cos(a) * Math.cos(b), Math.cos(a) * Math.sin(b), Math.sin(a)]; };
  me.resize = (w, h, dpr) => { me.width = w; me.height = h; me.dpr = dpr; canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); };
  me.wear = img => { map = img; };
  const box = () => { const w = me.right - me.left, h = w / 2; return { x: me.left, y: me.y - h / 2, w, h }; }; // between `left` and `right`, which the page sets
  me.place = (p, up = 0) => { const b = box(), lon = Math.atan2(p[1], p[0]) / rad, lat = Math.asin(p[2]) / rad; return { x: b.x + (lon + 180) / 360 * b.w, y: b.y + (90 - lat) / 180 * b.h - up * me.radius * .8, front: true, z: 1 }; };
  me.under = (x, y) => { const b = box(), lon = (x - b.x) / b.w * 360 - 180, lat = 90 - (y - b.y) / b.h * 180; return Math.abs(lon) <= 180 && Math.abs(lat) <= 90 ? { lat, lon } : null; };
  const ring = (e, r, style, width) => { if (!(r > 0 && r < 180)) return; const n = Math.hypot(e[0], e[1]) || 1e-6, ea = [-e[1] / n, e[0] / n, 0], no = [-e[2] * ea[1] * -1, 0, 0]; no[0] = -e[2] * e[0] / n; no[1] = -e[2] * e[1] / n; no[2] = n; const cr = Math.cos(r * rad), sr = Math.sin(r * rad), b = box(); c.beginPath(); let last = null;
    for (let i = 0; i <= 180; i++) { const a = i * 2 * rad, p = [0, 1, 2].map(k => e[k] * cr + (no[k] * Math.cos(a) + ea[k] * Math.sin(a)) * sr), q = me.place(p); if (last && Math.abs(q.x - last.x) < b.w / 2) c.lineTo(q.x, q.y); else c.moveTo(q.x, q.y); last = q; } c.strokeStyle = style; c.lineWidth = width; c.stroke(); };
  me.draw = (list, quake) => {
    c.setTransform(me.dpr, 0, 0, me.dpr, 0, 0); c.clearRect(0, 0, me.width, me.height); const b = box(); c.fillStyle = '#e6ecef'; c.fillRect(b.x, b.y, b.w, b.h); if (map) c.drawImage(map, b.x, b.y, b.w, b.h); c.strokeStyle = '#14203a'; c.lineWidth = 1; c.strokeRect(b.x, b.y, b.w, b.h);
    if (quake) for (const [r, w] of [[quake.first, 1.2], [quake.second, 2], [quake.front > 180 ? 360 - quake.front : quake.front, 3]]) { ring(quake.p, r, '#14203a', w + 2.4); ring(quake.p, r, '#fff', w); }
    c.lineWidth = 1; for (const s of list) { const a = me.place(s.p), h = me.place(s.p, s.h * (1 - s.blur) + s.high * s.blur), r = s.size * .8; c.globalAlpha = 1 - s.faint * .8; c.strokeStyle = '#14203a'; c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(h.x, h.y); c.stroke(); const v = Math.round(255 - s.shade * 235); c.fillStyle = `rgb(${v},${v},${Math.min(255, v + 18)})`; c.beginPath(); c.arc(h.x, h.y, r, 0, 7); c.fill(); c.stroke(); } c.globalAlpha = 1;
  };
  return me;
};
