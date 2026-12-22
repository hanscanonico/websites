'use strict';
/* Un peintre sur faïence. Chaque dessin tient dans un carré de 100 sur 100 ; les angles se comptent en degrés,
   0 vers la droite, 90 vers le haut. Les couleurs sont celles du grand feu : bleu de cobalt, violet de manganèse,
   vert de cuivre, jaune d'antimoine, et un peu de rouge de fer. Pour chacune : lavis, ombre, trait. */
const EMAIL = '#f8f9f7';
const COULEURS = {
  b: ['#8eaee8', '#4a73ca', '#1c3a8e'], B: ['#5478cc', '#2849a3', '#12296b'], l: ['#d6e3f6', '#a5bfe8', '#4f77c4'],
  m: ['#c8a3c8', '#8f6089', '#4c2a46'], k: ['#856776', '#523646', '#2f1c26'],
  g: ['#a5cf9d', '#57a06c', '#1f6846'], G: ['#6fb283', '#33835a', '#14513a'],
  y: ['#f8d767', '#e5ac2e', '#95620f'], o: ['#f0ac55', '#d08020', '#80430e'], r: ['#e0926f', '#b85034', '#6f2414'],
  w: ['#fdfdfb', '#d3dfec', '#6d86b0'], s: ['#c6d2df', '#8ea3bc', '#3d5274'], t: ['#d6b385', '#a67a45', '#5f3b1d'],
};
/* Une saison, une gamme. L'automne cerne au manganèse et tire ses verts vers l'olive ; l'hiver peint tout en camaïeu bleu,
   avec un peu de jaune et de rouge ; le printemps cerne au cobalt ; l'été revient au manganèse, sur des jaunes plus chauds. */
const GAMMES = {
  automne: { ...COULEURS, L: 'm', g: ['#bfce8c', '#839c4f', '#435a26'], G: ['#93ad68', '#5b7c3b', '#33481c'], o: ['#f2a94d', '#cf7a1c', '#7d3f0c'] },
  hiver: { ...COULEURS, L: 'b', g: ['#a9c4ee', '#5b83d1', '#1f3f98'], G: ['#7a9be0', '#3a61ba', '#17317c'], t: ['#c3d2ec', '#7f9bce', '#33508f'], m: ['#94a8e0', '#5470bd', '#223a86'], k: ['#5f7cc0', '#304f9c', '#122a6c'], s: ['#d3e0f3', '#94b0dd', '#3e5fa6'], o: ['#f8cf62', '#dfa22a', '#8a5d14'] },
  printemps: { ...COULEURS, L: 'b', g: ['#b4dc92', '#6bb163', '#23713f'], G: ['#82c088', '#3f9360', '#17573a'], r: ['#ee9f8e', '#cd5b4d', '#86291f'], k: ['#7d7396', '#473f6b', '#231f45'], m: ['#cfaad6', '#96659c', '#4b2b5c'] },
  ete: { ...COULEURS, L: 'm', y: ['#fbd75a', '#eaae22', '#9a600a'], o: ['#f4ae4c', '#d98420', '#87450c'] },
};
GAMMES.fete = { ...COULEURS, L: 'm' };
let TEINTES = GAMMES.ete;
const rad = a => a * Math.PI / 180;
function hasard(n) { let a = (n * 2654435761) >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

class Peintre {
  constructor(ctx, taille, graine = 1) { this.x = ctx; this.k = taille / 100; this.r = hasard(graine); this.pas = taille > 200 ? 7 : 4; this.e = taille > 200 ? .85 : 1.2; this.L = TEINTES.L; }
  j(a) { return (this.r() - .5) * 2 * a; }
  va(x, y, a, d) { return [x + d * Math.cos(rad(a)), y - d * Math.sin(rad(a))]; }
  // points d'une courbe lisse (Catmull-Rom) passant par ceux qu'on donne
  courbe(p, ferme) {
    const n = p.length, out = [], q = i => ferme ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))], fin = ferme ? n : n - 1;
    if (n < 3 && !ferme) return p;
    for (let i = 0; i < fin; i++) { const [a, b, c, d] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; for (let s = 0; s < this.pas; s++) { const t = s / this.pas, u = t * t, v = u * t; out.push([0, 1].map(m => .5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * u + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * v))); } }
    if (!ferme) out.push(p[n - 1]); return out;
  }
  chemin(q, dx = 0, dy = 0) { const { x, k } = this; q.forEach(([a, b], i) => i ? x.lineTo((a + dx) * k, (b + dy) * k) : x.moveTo((a + dx) * k, (b + dy) * k)); }
  // un coup de pinceau : appuyé au milieu, fin aux bouts
  trait(p, w = this.e, c = this.L, o = {}) {
    const q = this.courbe(o.d ? p : p.map(([a, b]) => [a + this.j(.25), b + this.j(.25)])), n = q.length - 1, { x, k } = this, g = [], h = [];
    for (let i = 0; i <= n; i++) { const [ax, ay] = q[Math.max(0, i - 1)], [bx, by] = q[Math.min(n, i + 1)], l = Math.hypot(bx - ax, by - ay) || 1, t = i / (n || 1), e = w / 2 * (o.plein ? 1 : o.fin ? 1.1 - .85 * t : .4 + .75 * Math.sin(Math.PI * Math.min(1, t * .92 + .06))), nx = -(by - ay) / l * e, ny = (bx - ax) / l * e; g.push([q[i][0] + nx, q[i][1] + ny]); h.push([q[i][0] - nx, q[i][1] - ny]); }
    x.fillStyle = c.length > 1 ? c : TEINTES[c][2]; x.beginPath(); this.chemin([...g, ...h.reverse()]); x.fill(); return this;
  }
  // une forme fermée : elle cache ce qu'il y a derrière, reçoit un lavis qui déborde ou manque un peu, des hachures côté ombre, puis le trait
  forme(p, c = 'w', o = {}) {
    p = p.map(([a, b]) => [a + this.j(.3), b + this.j(.3)]);
    const q = o.d ? p : this.courbe(p, true), { x } = this;
    x.beginPath(); this.chemin(q); x.closePath(); x.fillStyle = EMAIL; x.fill();
    this.lavis([q], c, o.ombre === undefined ? 1.8 : o.ombre, o.d);
    if (o.t !== 0) this.contour(o.d ? this.droit(q) : q, (o.t || 1) * this.e, o.l || this.L);
    return this;
  }
  droit(q) { const out = []; q.forEach(([a, b], i) => { const [c, d] = q[(i + 1) % q.length], l = Math.hypot(c - a, d - b), n = Math.max(1, Math.round(l / 7)); for (let m = 0; m < n; m++) out.push([a + (c - a) * m / n + (m ? this.j(.18) : 0), b + (d - b) * m / n + (m ? this.j(.18) : 0)]); }); return out; }
  boite(q) { let g = 1e9, h = 1e9, d = -1e9, b = -1e9; for (const [u, v] of q) { g = Math.min(g, u); d = Math.max(d, u); h = Math.min(h, v); b = Math.max(b, v); } return [g, h, d, b]; }
  lavis(formes, c, ombre, droit) {
    const { x, k } = this, [clair, dense] = TEINTES[c], [g, h, d, b] = this.boite(formes.flat()), L = d - g, H = b - h, grand = Math.max(L, H), petit = Math.min(L, H);
    // le fond : une couche posée vite, qui ne suit pas tout à fait le bord
    const f = this.r() * TAU, mou = formes.map(q => q.map(([u, v], i) => { const t = i / q.length * TAU, m = Math.min(.9, petit * .05) * (Math.sin(2 * t + f) + Math.sin(5 * t + 2 * f)) * .6; return [u + m * (u > (g + d) / 2 ? 1 : -1), v + m * (v > (h + b) / 2 ? 1 : -1)]; }));
    x.fillStyle = clair; x.globalAlpha = .84; x.beginPath(); for (const q of mou) { this.chemin(q, this.j(.3), this.j(.3)); x.closePath(); } x.fill();
    if (!ombre) { x.globalAlpha = 1; return; }
    x.save(); x.beginPath(); for (const q of formes) { this.chemin(q); x.closePath(); } x.clip();
    if (petit > 5) { // les passes du pinceau dans le sens de la longueur
      const v = H > L * .9, n = Math.min(6, 2 + Math.floor((v ? L : H) / 7)); x.strokeStyle = dense; x.lineCap = 'round';
      for (let i = 0; i < n; i++) { const t = (i + .3 + this.r() * .4) / n; x.globalAlpha = .08 + this.r() * .16; x.lineWidth = (v ? L : H) / n * (.4 + this.r() * .6) * k; x.beginPath(); if (v) { x.moveTo((g + L * t) * k, (h + H * this.r() * .25) * k); x.quadraticCurveTo((g + L * (t + this.j(.1))) * k, (h + H / 2) * k, (g + L * t) * k, (b - H * this.r() * .2) * k); } else { x.moveTo((g + L * this.r() * .25) * k, (h + H * t) * k); x.quadraticCurveTo((g + L / 2) * k, (h + H * (t + this.j(.1))) * k, (d - L * this.r() * .2) * k, (h + H * t) * k); } x.stroke(); }
    }
    x.strokeStyle = dense; x.lineJoin = 'round'; x.globalAlpha = .3; x.lineWidth = Math.min(2.6, petit * .16) * k; x.beginPath(); for (const q of formes) { this.chemin(q); x.closePath(); } x.stroke(); // la couleur s'amasse au bord
    x.globalAlpha = 1;
    for (const q of formes) { // l'ombre : trois ou quatre hachures qui suivent le contour, en bas à droite
      const [gg, hh, dd, bb] = this.boite(q), mx = (gg + dd) / 2, my = (hh + bb) / 2, taille = Math.min(dd - gg, bb - hh); if (taille < 4) continue;
      const bord = (droit ? this.droit(q) : q).map(([u, v]) => [u, v, Math.atan2((v - my) / (bb - hh || 1), (u - mx) / (dd - gg || 1))]).filter(m => m[2] > -.75 && m[2] < 1.75).sort((m, n) => m[2] - n[2]); if (bord.length < 3) continue;
      const n = taille > 26 ? 4 : taille > 11 ? 3 : 2, w = Math.min(2.7, taille * .13);
      for (let i = 0; i < n; i++) { const e = (.45 + i * 1.12) * w, rogne = i * .11, z = bord.filter((_, m) => m / bord.length >= rogne && m / bord.length <= 1 - rogne * 1.4); if (z.length < 3) break; const pts = [0, .25, .5, .75, 1].map(t => { const [u, v] = z[Math.round(t * (z.length - 1))], l = Math.hypot(u - mx, v - my) || 1; return [u - (u - mx) / l * e, v - (v - my) / l * e]; }); x.globalAlpha = .62 - i * .12; this.trait(pts, w * (1.05 - i * .16), dense); }
    }
    x.restore(); x.globalAlpha = 1;
  }
  // le trait qui cerne : il s'épaissit, s'amincit et ne se referme pas toujours
  contour(q, w, c) {
    const { x, k } = this, n = q.length, d = Math.floor(this.r() * n), f = n > 14 ? Math.ceil(n * (.95 + this.r() * .05)) : n, p1 = this.r() * TAU, p2 = this.r() * TAU, g = [], h = [];
    for (let i = 0; i <= f; i++) { const [ax, ay] = q[(d + i - 1 + n) % n], [mx, my] = q[(d + i) % n], [bx, by] = q[(d + i + 1) % n], l = Math.hypot(bx - ax, by - ay) || 1, t = i / n * TAU, e = w * (.46 + .17 * Math.sin(t + p1) + .1 * Math.sin(3 * t + p2)) * (f < n && (i < 2 || i > f - 2) ? .5 : 1), nx = -(by - ay) / l * e, ny = (bx - ax) / l * e; g.push([mx + nx, my + ny]); h.push([mx - nx, my - ny]); }
    x.fillStyle = c.length > 1 ? c : TEINTES[c][2]; x.beginPath(); this.chemin([...g, ...h.reverse()]); x.closePath(); x.fill();
  }
  // plusieurs formes fondues en une seule silhouette
  union(formes, c, o = {}) {
    const { x, k } = this, sens = q => q.reduce((s, [a, b], i) => { const [c, d] = q[(i + 1) % q.length]; return s + a * d - c * b; }, 0) < 0 ? q.slice().reverse() : q, q = formes.map(f => sens(this.courbe(f, true))); // toutes dans le même sens, sinon leurs recouvrements font des trous dans le lavis
    for (const f of q) this.contour(f, this.e * 2.1, o.l || this.L);
    x.fillStyle = EMAIL; for (const f of q) { x.beginPath(); this.chemin(f); x.closePath(); x.fill(); }
    this.lavis(q, c, o.ombre === undefined ? 2 : o.ombre); return this;
  }
  rond(a, b, r, c = 'w', o = {}) { const n = 8, ry = o.ry || r; return this.forme(Array.from({ length: n }, (_, i) => [a + r * Math.cos(i * TAU / n + .3) + this.j(r * .03), b + ry * Math.sin(i * TAU / n + .3) + this.j(r * .03)]), c, o); }
  point(a, b, r = 1, c = this.L) { const { x, k } = this; x.fillStyle = c.length > 1 ? c : TEINTES[c][2]; x.beginPath(); x.arc((a + this.j(.15)) * k, (b + this.j(.15)) * k, r * k, 0, TAU); x.fill(); return this; }
  poly(p, c, o = {}) { return this.forme(p, c, { d: 1, ...o }); }
  bat(x, y, X, Y, w = 3, c = 'o', o) { const l = Math.hypot(X - x, Y - y), nx = -(Y - y) / l * w / 2, ny = (X - x) / l * w / 2; return this.poly([[x + nx, y + ny], [X + nx, Y + ny], [X - nx, Y - ny], [x - nx, y - ny]], c, { ombre: 1, ...o }); } // un manche, une planche

  /* ---- feuilles ---- */
  limbe(x, y, a, L, f, o = {}) { // le bord d'une feuille : f(t) donne la demi-largeur, de la base à la pointe
    const N = o.n || 7, g = [], d = [], c = o.c === undefined ? this.j(14) : o.c; let px = x, py = y;
    for (let i = 1; i < N; i++) { const t = i / N, b = a + c * t; [px, py] = this.va(px, py, b, L / N); const h = f(t, i) * L; g.push(this.va(px, py, b + 90, h)); d.push(this.va(px, py, b - 90, h)); }
    const bout = this.va(px, py, a + c, L / N); return { p: [[x, y], ...g, bout, ...d.reverse()], bout, mi: this.va(x, y, a + c / 2, L / 2) };
  }
  feuille(x, y, a, L, T = 'o', c = 'g', o = {}) {
    const S = Math.sin, PI = Math.PI, v = c === 'g' || c === 'G' ? 'g' : c, nerf = (p, n = .75) => { if (o.nerf !== 0) this.trait([[x, y], p.mi, this.va(p.mi[0], p.mi[1], a, L * .32)], this.e * n, v); };
    const simple = (f, q = {}) => { const p = this.limbe(x, y, a, L, f, { c: o.c, ...q }); this.forme(p.p, c, { l: v, ombre: Math.min(1.6, L * .06), d: q.d, t: .85 }); nerf(p); return p; };
    switch (T) {
      case 'l': return simple(t => .13 * S(PI * t ** .8) ** .9);                      // lancéolée
      case 'o': return simple(t => .23 * S(PI * t ** .75));                           // ovale
      case 'r': return simple(t => .42 * S(PI * t) ** .6);                            // ronde
      case 's': return simple(t => .065 * S(PI * t ** .6) ** .6, { n: 8 });           // rubanée
      case 'n': return this.trait([[x, y], this.va(x, y, a, L)], Math.max(this.e, L * .11), v); // aiguille
      case 't': return simple((t, i) => .27 * S(PI * t ** .8) * (i % 2 ? 1.12 : .86), { n: 13, d: 1 }); // dentée
      case 'T': return simple((t, i) => .2 * S(PI * t ** .8) * (i % 2 ? 1.15 : .8), { n: 13, d: 1 });
      case 'q': return simple((t, i) => .25 * S(PI * t ** .85) * (i % 2 ? 1.35 : .5), { n: 13, d: 1 }); // épineuse
      case 'c': return simple((t, i) => .25 * S(PI * t ** 1.3) ** .8 * (i % 2 ? 1.18 : .74), { n: 10 }); // chêne, lobes ronds
      case 'C': return simple((t, i) => .33 * S(PI * t ** 1.5) ** .7 * (i % 2 ? 1.1 : .9), { n: 12 }); // ample et ondulée
      case 'd': return simple((t, i) => .2 * S(PI * t ** 1.4) * (i % 2 ? 1.5 : .45), { n: 12, d: 1 }); // dent-de-lion
      case 'h': case 'R': case 'a': { // en cœur, en rein, en fer de flèche
        const k = T === 'h' ? [[-.1, .2], [.08, .36], [.36, .33], [.7, .16]] : T === 'R' ? [[-.2, .26], [0, .5], [.4, .5], [.72, .3]] : [[-.22, .3], [.04, .15], [.36, .17], [.72, .09]];
        const at = (u, w) => { const [X, Y] = this.va(x, y, a, u * L); return this.va(X, Y, a + 90, w * L); };
        this.forme([[x, y], ...k.map(([u, w]) => at(u, w)), at(1, 0), ...k.reverse().map(([u, w]) => at(u, -w))], c, { l: v, ombre: 1.4, t: .85 });
        this.trait([[x, y], at(.75, 0)], this.e * .7, v); if (L > 12) { this.trait([at(.05, 0), at(.4, .2)], this.e * .5, v); this.trait([at(.05, 0), at(.4, -.2)], this.e * .5, v); } return this;
      }
      case 'p': case 'P': case 'V': { // palmée : pointue, ronde (figuier), large (vigne)
        const n = o.n || 5, creux = T === 'V' ? .68 : T === 'P' ? .42 : .45, eq = o.eq || (T === 'V' ? 46 : 50), [X, Y] = this.va(x, y, a, L * .34), R = L * .66, p = [[x, y]];
        const pt = (b, r) => p.push(this.va(X, Y, b, r)); pt(a - eq * (n / 2) - 12, R * .62);
        for (let i = 0; i < n; i++) { const b = a + (i - (n - 1) / 2) * eq, l = R * (1 - .12 * Math.abs(i - (n - 1) / 2)); if (T === 'P') { pt(b - 11, l * .88); pt(b, l); pt(b + 11, l * .88); } else { pt(b - 13, l * .8); pt(b, l); pt(b + 13, l * .8); } if (i < n - 1) pt(b + eq / 2, R * creux); }
        pt(a + eq * (n / 2) + 12, R * .62); this.forme(p, c, { l: v, ombre: 1.5, d: T !== 'P', t: .85 });
        for (let i = 0; i < n; i++) { const b = a + (i - (n - 1) / 2) * eq; this.trait([[x, y].map((q, m) => q + ([X, Y][m] - q) * .3), this.va(X, Y, b, R * .62)], this.e * .6, v); } return this;
      }
      case 'D': { // digitée (chanvre, marronnier, lupin)
        const n = o.n || 7, eq = o.eq || 32; for (const i of [...Array(n).keys()].sort((p, q) => Math.abs(q - (n - 1) / 2) - Math.abs(p - (n - 1) / 2))) { const d = i - (n - 1) / 2; this.feuille(x, y, a + d * eq, L * (1 - .1 * Math.abs(d)), o.f || 'l', c, { c: 0 }); } return this;
      }
      case '3': for (const d of [-68, 68, 0]) this.feuille(x, y, a + d, L * .8, o.f || 'o', c, { c: 0 }); return this;
      case 'f': case 'F': { // pennée ; F sans foliole au bout
        const n = o.n || 4, l = o.l || L * .32, c1 = o.c === undefined ? this.j(18) : o.c, at = t => { let q = [x, y]; for (let i = 0; i < 6; i++) q = this.va(q[0], q[1], a + c1 * t * i / 6, L * t / 6); return q; };
        this.trait([[x, y], at(.5), at(1)], this.e * .9, v); for (let i = 0; i < n; i++) { const t = .25 + .68 * i / (n - (T === 'f' ? 0 : 1) || 1), [X, Y] = at(t), b = a + c1 * t, m = l * (1 - .25 * Math.abs(t - .5)); this.feuille(X, Y, b + 58, m, o.f || 'o', c, { nerf: 0 }); this.feuille(X, Y, b - 58, m, o.f || 'o', c, { nerf: 0 }); }
        if (T === 'f') { const [X, Y] = at(1); this.feuille(X, Y, a + c1, l, o.f || 'o', c, { nerf: 0 }); } return this;
      }
      case 'e': { // finement découpée (carotte, fenouil)
        const c1 = this.j(16), br = (X, Y, b, l, p) => { const [U, V] = this.va(X, Y, b + c1 * .4, l); this.trait([[X, Y], this.va(X, Y, b, l * .5), [U, V]], this.e * (p ? .95 : .75), v, { fin: 1 }); if (p) for (let i = 1; i < 5; i++) { const [P, Q] = this.va(X, Y, b + c1 * .2, l * i / 5); br(P, Q, b + 42, l * .36 * (1.15 - i * .12), p - 1); br(P, Q, b - 42, l * .36 * (1.15 - i * .12), p - 1); } };
        br(x, y, a, L, this.k > 2 ? 2 : 2); return this;
      }
    }
  }

  /* ---- fleurs ---- */
  // les petits pétales sont cernés de leur propre couleur : au manganèse ils tourneraient au noir
  petale(x, y, a, L, k, c, o = {}) { const p = this.limbe(x, y, a, L, t => k * Math.sin(Math.PI * t ** (o.g || 1.25)) ** .7, { c: o.c || 0, n: 6 }), w = L * k * 2, fin = w < 4.4; return this.forme(p.p, c, { ombre: Math.min(1.4, L * .12), t: w < 2.6 ? .5 : fin ? .65 : .8, l: o.l || (fin ? c === 'w' ? '#7f97bd' : c : undefined) }); }
  fleur(x, y, r, T, c = 'y', C = 'y', a = 90, o = {}) {
    const e = this.e, tour = (n, f, d = 0) => { for (let i = 0; i < n; i++) f(a + d + i * 360 / n, i); }, loc = (u, v) => { const [X, Y] = this.va(x, y, a, u * r); return this.va(X, Y, a + 90, v * r); };
    switch (T) {
      case 'd': tour(o.n || 12, b => { const [X, Y] = this.va(x, y, b, r * .25); this.petale(X, Y, b, r * .78, o.k || .15, c); }); this.rond(x, y, r * (o.c || .33), C, { ombre: .8 }); if (r > 6) for (let i = 0; i < 5; i++) this.point(x + this.j(r * .17), y + this.j(r * .17), .45, TEINTES[C][2]); return this;
      case '5': case '4': case '6': { const n = +T; tour(n, b => this.petale(x, y, b, r, o.k || (n === 6 ? .22 : n === 4 ? .4 : .37), c, { g: n === 6 ? 1 : 1.5 })); this.rond(x, y, r * .2, C, { ombre: 0, t: .7 }); if (r > 6) tour(5, b => { const [X, Y] = this.va(x, y, b, r * .36); this.point(X, Y, .5, TEINTES[C][2]); }, 30); return this; }
      case 'c': this.forme([loc(0, .1), loc(.35, .46), loc(1.1, .5), loc(1.25, .62), loc(1.2, .28), loc(.6, 0), loc(0, 0)], c); this.forme([loc(0, -.1), loc(.35, -.46), loc(1.1, -.5), loc(1.25, -.62), loc(1.2, -.28), loc(.6, 0), loc(0, 0)], c); this.forme([loc(-.02, 0), loc(.3, .33), loc(.9, .32), loc(1.3, 0), loc(.9, -.32), loc(.3, -.33)], c); if (C) this.trait([loc(.25, 0), loc(1, 0)], e * .8, C); return this; // coupe
      case 'k': this.trait([loc(-1.3, 0), loc(0, 0)], r * .2, TEINTES[c][1], { plein: 1 }); tour(1, () => { this.forme([loc(0, .06), loc(.5, .42), loc(1.5, .62), loc(1.2, .1)], c); this.forme([loc(0, -.06), loc(.5, -.42), loc(1.5, -.62), loc(1.2, -.1)], c); if (C) { this.trait([loc(.6, 0), loc(1.6, .12)], e, C); this.trait([loc(.6, 0), loc(1.6, -.12)], e, C); } this.forme([loc(-.05, 0), loc(.4, .3), loc(1, .3), loc(1.4, 0), loc(1, -.3), loc(.4, -.3)], c); }); return this; // crocus
      case 'b': this.forme([loc(0, .14), loc(.25, .42), loc(.75, .46), loc(1.05, .7), loc(.95, .32), loc(1.12, 0), loc(.95, -.32), loc(1.05, -.7), loc(.75, -.46), loc(.25, -.42), loc(0, -.14)], c); if (C) this.trait([loc(1, 0), loc(1.35, 0)], e, C); return this; // clochette
      case 't': tour(6, b => this.petale(x, y, b, r, .24, c, { g: 1.1 })); tour(9, b => { const [X, Y] = this.va(x, y, b, r * .36); this.rond(X, Y, r * .13, C, { ombre: 0, t: .6 }); }); this.rond(x, y, r * .34, C, { ombre: 1 }); this.point(x, y, r * .09, TEINTES[C][2]); return this; // narcisse
      case 'p': { const fin = r < 6.2, l = k => fin ? { t: .55, ombre: .5, l: k === 'w' ? '#7f97bd' : k } : {}; this.forme([loc(0, 0), loc(.3, .5), loc(1, .55), loc(1.15, .1), loc(.8, -.2)], c, l(c)); this.forme([loc(-.1, 0), loc(.1, -.45), loc(.6, -.62), loc(.75, -.2), loc(.3, .06)], C || c, l(C || c)); return this; } // pois
      case 'u': { const n = o.n || 9, R = o.L || r * 1.1; for (let i = 0; i < n; i++) { const b = a + (i - (n - 1) / 2) * (o.eq || 17), [X, Y] = this.va(x, y, b, R * (1 - .012 * Math.abs(b - a))); this.trait([[x, y], [X, Y]], e * .7, 'g'); for (let m = 0; m < 4; m++) { const [U, V] = this.va(X, Y, b + (m - 1.5) * 50, r * .13); this.point(U, V, r * .085, TEINTES[c][1]); } if (c === 'w') this.rond(X, Y, r * .13, 'w', { ombre: .4, t: .5, l: 'b' }); else this.point(X, Y, r * .07, TEINTES[c][2]); } return this; } // ombelle
      case 's': { const n = o.n || 9; for (let i = 0; i < n; i++) { const t = i / (n - 1), [X, Y] = this.va(x, y, a, r * t), l = (o.l || r * .2) * (1 - .62 * t); for (const s of [1, -1]) { const [U, V] = this.va(X, Y, a + s * 62, l * .15); this.petale(U, V, a + s * (62 - 22 * t), l, .32, c, { g: 1.2 }); } } const [X, Y] = this.va(x, y, a, r); this.petale(X, Y, a, (o.l || r * .2) * .5, .3, c); return this; } // épi
      case 'h': { for (let i = -5; i <= 5; i++) this.trait([loc(.5, i * .05), loc(1, i * .1), loc(1.45 - Math.abs(i) * .03, i * .17)], e * .95, TEINTES[c][1]); for (let i = -4; i <= 4; i += 2) this.trait([loc(.5, i * .05), loc(1.4, i * .15)], e * .6, c); this.forme([loc(-.05, .12), loc(.2, .46), loc(.6, .42), loc(.72, .25), loc(.72, -.25), loc(.6, -.42), loc(.2, -.46), loc(-.05, -.12)], C, { l: 'g' }); for (const [u, v] of [[.15, -.2], [.15, .2], [.35, 0], [.35, -.3], [.35, .3], [.55, -.17], [.55, .17]]) this.trait([loc(u - .07, v - .1), loc(u + .06, v), loc(u - .07, v + .1)], e * .6, 'g'); return this; } // chardon
      case 'g': this.rond(x, y, r * .8, c, { ombre: 1.2 }); for (let i = 0; i < 26; i++) { const d = Math.sqrt((i + .5) / 26) * r, b = i * 137.5, [X, Y] = this.va(x, y, b, d); this.trait([[X, Y], this.va(X, Y, b, r * .22)], e * .85, d > r * .55 ? TEINTES[c][1] : c); } return this; // boule
      case 'r': tour(6, b => this.petale(x, y, b, r, .46, c, { g: 1.6 })); tour(5, b => this.petale(x, y, b, r * .7, .46, c, { g: 1.6 }), 25); tour(3, b => this.petale(x, y, b, r * .44, .5, c, { g: 1.6 })); this.trait([this.va(x, y, 200, r * .14), [x, y], this.va(x, y, 40, r * .16)], e * .8); return this; // rose
      case 'o': this.forme([loc(-1, .16), loc(0, .28), loc(.1, 0), loc(0, -.28), loc(-1, -.16)], 'g', { l: 'g' }); { const p = [loc(0, .2)]; for (let i = 0; i <= 14; i++) { const b = a + 78 - i * 156 / 14; p.push(this.va(...loc(0, 0), b, r * (i % 2 ? 1.02 : .86))); } p.push(loc(0, -.2)); this.forme(p, c, { d: 1 }); for (const b of [-48, -24, 0, 24, 48]) this.trait([loc(.12, 0), this.va(x, y, a + b, r * .72)], e * .65); } return this; // œillet
      case 'v': for (const b of [128, 52]) this.petale(x, y, b, r, .44, o.haut || c, { g: 1.6 }); for (const b of [188, -8]) this.petale(x, y, b, r * .92, .42, c, { g: 1.6 }); this.petale(x, y, -90, r * 1.02, .5, o.bas || c, { g: 1.7 }); for (const b of [-70, -90, -110]) this.trait([[x, y], this.va(x, y, b, r * .5)], e * .7, 'k'); this.point(x, y, r * .1, TEINTES.y[1]); return this; // violette, pensée
      case 'i': for (const s of [1, -1]) for (const q of [1, .55]) this.forme([loc(0, .06 * s), loc(.45, .42 * s * q), loc(.3, .95 * s * q), loc(-.25, 1 * s * q), loc(.05, .62 * s * q), loc(.1, .3 * s * q)], c); this.forme([loc(-.1, 0), loc(.3, .3), loc(.72, .16), loc(.72, -.16), loc(.3, -.3)], c); for (const v of [-.3, -.1, .1, .3]) { this.trait([loc(.5, v * .4), loc(1.35, v)], e * .7, 'g'); this.trait([loc(1.32, v - .08), loc(1.38, v + .08)], e * 1.5, 'o'); } for (let i = 0; i < 6; i++) this.point(...loc(.15 + this.r() * .4, this.j(.25)), .5, 'k'); return this; // martagon
      case 'a': for (const v of [-.55, 0, .55]) { this.trait([loc(.2, v), loc(-.5, v * .8), loc(-.85, v * .4)], r * .17, TEINTES[c][1]); this.point(...loc(-.85, v * .4), r * .1, TEINTES[c][2]); } for (const v of [-.62, .62]) this.petale(...loc(0, v * .3), a - v * 70, r * .95, .3, c); this.forme([loc(-.1, .3), loc(.5, .5), loc(.95, .34), loc(1.05, 0), loc(.95, -.34), loc(.5, -.5), loc(-.1, -.3)], C || c); this.trait([loc(1, 0), loc(1.45, .06)], e, 'y'); this.trait([loc(1, .1), loc(1.35, .2)], e, 'y'); return this; // ancolie
      case 'm': this.rond(x, y, r, c, { ombre: .7 }); { const [X, Y] = this.va(x, y, a, r); this.trait([this.va(X, Y, a + 90, r * .6), this.va(X, Y, a, r * .1), this.va(X, Y, a - 90, r * .6)], e * .7); } return this; // grelot
      case '*': tour(o.n || 5, b => this.petale(x, y, b, r, .2, c, { g: .8 })); this.rond(x, y, r * .22, C, { ombre: 0, t: .6 }); return this; // étoile
      case 'j': { const p = []; for (let i = 0; i < 10; i++) p.push(this.va(x, y, a + i * 36, r * (i % 2 ? .86 : 1))); this.forme(p, c); tour(5, b => this.trait([[x, y], this.va(x, y, b, r * .8)], e * .6)); this.rond(x, y, r * .2, C, { ombre: 0, t: .6 }); return this; } // corolle soudée
    }
  }

  /* ---- fruits ---- */
  fruit(x, y, r, T, c = 'o', a = 90, o = {}) {
    const e = this.e, loc = (u, v) => { const [X, Y] = this.va(x, y, a, u * r); return this.va(X, Y, a + 90, v * r); }, queue = (l = .5) => this.trait([loc(.82, 0), loc(.95 + l, this.j(.15))], e * 1.2, 'k'), reflet = () => { const A = [x - r * .52, y - r * .06], B = [x - r * .42, y - r * .4], C = [x - r * .12, y - r * .56]; this.x.globalAlpha = .8; this.trait([A, B, C], r * .17, EMAIL); this.x.globalAlpha = 1; };
    switch (T) {
      case 'o': this.rond(x, y, r, c, { ombre: r * .32 }); reflet(); if (o.q !== 0) { queue(o.q); this.trait([loc(.82, .22), loc(.74, 0), loc(.82, -.22)], e * .8); } return this;
      case 'O': this.forme([loc(.8, 0), loc(.95, .35), loc(.6, .9), loc(-.2, 1), loc(-.85, .5), loc(-.78, 0), loc(-.85, -.5), loc(-.2, -1), loc(.6, -.9), loc(.95, -.35)], c, { ombre: r * .3 }); reflet(); queue(.45); this.trait([loc(-.8, .14), loc(-.88, 0), loc(-.8, -.14)], e); return this; // pomme
      case 'e': this.forme([loc(1, 0), loc(.55, .55), loc(-.3, .62), loc(-1, 0), loc(-.3, -.62), loc(.55, -.55)], c, { ombre: r * .25 }); reflet(); if (o.q !== 0) this.trait([loc(.95, 0), loc(1.4, .05)], e, 'k'); return this;
      case 'p': this.forme([loc(1.2, .12), loc(.75, .34), loc(.2, .55), loc(-.45, .82), loc(-.98, .42), loc(-.98, -.42), loc(-.45, -.82), loc(.2, -.55), loc(.75, -.34), loc(1.2, -.12)], c, { ombre: r * .3 }); reflet(); this.trait([loc(1.18, 0), loc(1.65, .12)], e * 1.2, 'k'); this.trait([loc(-.94, .1), loc(-1.02, 0), loc(-.94, -.1)], e); return this; // poire
      case 'k': { const n = o.n || 5, q = r * .27; for (let i = 0; i < n; i++) for (let m = 0; m <= n - 1 - i; m++) this.rond(x + (m - (n - 1 - i) / 2) * q * 1.62 + this.j(.4), y - r * .55 + i * q * 1.5 + this.j(.4), q, c, { ombre: q * .4, t: .8 }); this.trait([[x, y - r * .7], [x, y - r * 1.15]], e, 'g'); return this; } // grappe
      case 'b': for (const [u, v] of [[.7, .4], [.7, -.4], [.75, 0], [.35, .62], [.35, .2], [.35, -.2], [.35, -.62], [-.05, .7], [-.05, .24], [-.05, -.24], [-.05, -.7], [-.45, .45], [-.45, 0], [-.45, -.45], [-.8, .15], [-.8, -.15]]) this.rond(...loc(u, v), r * .27, c, { ombre: r * .1, t: .7 }); for (const b of [-60, -25, 25, 60]) this.feuille(...loc(.85, 0), a + b, r * .5, 'l', 'g', { nerf: 0 }); this.trait([loc(.9, 0), loc(1.4, 0)], e, 'g'); return this; // mûre
      case 's': this.forme([loc(.75, 0), loc(.7, .6), loc(.2, .82), loc(-.5, .45), loc(-1, 0), loc(-.5, -.45), loc(.2, -.82), loc(.7, -.6)], c, { ombre: r * .28 }); for (const [u, v] of [[.4, .4], [.4, 0], [.4, -.4], [.05, .5], [.05, .18], [.05, -.18], [.05, -.5], [-.3, .28], [-.3, 0], [-.3, -.28], [-.62, .1], [-.62, -.1]]) this.trait([loc(u + .05, v), loc(u - .06, v)], e * .9, 'y'); for (const b of [-80, -40, 0, 40, 80]) this.feuille(...loc(.72, 0), a + b, r * .5, 'l', 'g', { nerf: 0 }); this.trait([loc(.8, 0), loc(1.5, .1)], e, 'g'); return this; // fraise
      case 'n': this.forme([loc(.2, .5), loc(-.5, .48), loc(-1, .12), loc(-1.12, 0), loc(-1, -.12), loc(-.5, -.48), loc(.2, -.5)], c); this.forme([loc(.75, .2), loc(.62, .52), loc(.12, .62), loc(.06, 0), loc(.12, -.62), loc(.62, -.52), loc(.75, -.2)], 't'); for (const v of [-.3, 0, .3]) this.trait([loc(.62, v), loc(.2, v + .1)], e * .6); this.trait([loc(.75, 0), loc(1.2, .1)], e * 1.2, 'k'); return this; // gland
      case 'h': for (const b of [-50, -18, 18, 50]) this.feuille(...loc(.75, 0), a + 180 + b, r * 1.5, 'T', 'g', { nerf: 0, c: 0 }); this.forme([loc(.35, .6), loc(-.35, .72), loc(-.85, .3), loc(-1, 0), loc(-.85, -.3), loc(-.35, -.72), loc(.35, -.6)], c); this.trait([loc(.2, 0), loc(-.75, 0)], e * .6); for (const b of [-32, 0, 32]) this.feuille(...loc(.85, 0), a + 180 + b, r * .75, 'T', 'g', { nerf: 0, c: 0 }); this.trait([loc(.8, 0), loc(1.3, 0)], e, 'g'); return this; // noisette
      case 'c': for (let i = 0; i < 40; i++) { const b = i * 9 + this.j(3); this.trait([this.va(x, y, b, r * .8), this.va(x, y, b + this.j(6), r * (1.18 + this.r() * .16))], e * .7, 'g'); } this.rond(x, y, r * .92, 'g', { l: 'g' }); this.forme([loc(.62, 0), loc(.35, .5), loc(-.35, .6), loc(-.62, 0), loc(-.35, -.6), loc(.35, -.5)], 'w', { ombre: 0, l: 'g' }); this.forme([loc(.56, .02), loc(.3, .3), loc(-.4, .5), loc(-.5, .02)], c); this.forme([loc(.56, -.02), loc(.3, -.3), loc(-.4, -.5), loc(-.5, -.02)], c); return this; // châtaigne dans sa bogue
      case 'g': { const y1 = r * .78; this.rond(x, y, r, c, { ry: y1, ombre: r * .2 }); for (const f of [.72, .38]) for (const s of [1, -1]) this.trait([[x + s * r * f * .35, y - y1 * .86], [x + s * r * f, y], [x + s * r * f * .35, y + y1 * .92]], e * .9); this.trait([[x, y - y1 * .85], [x, y + y1 * .92]], e * .9); this.trait([[x, y - y1 * .82], [x + 1, y - y1 * 1.2], [x + 5, y - y1 * 1.4]], e * 3, 'g'); return this; } // courge
      case 'q': this.rond(x, y, r, c, { ombre: r * .3 }); this.poly([loc(-.85, .3), loc(-1.35, .42), loc(-1.15, .12), loc(-1.42, 0), loc(-1.15, -.12), loc(-1.35, -.42), loc(-.85, -.3)], c); this.forme([loc(.55, .1), loc(.25, .6), loc(-.35, .5), loc(-.5, .05), loc(.1, -.12)], 'w', { ombre: 0 }); for (const [u, v] of [[.3, .15], [.3, .38], [.02, .1], [.02, .35], [-.24, .15], [-.24, .38]]) this.rond(...loc(u, v), r * .12, 'r', { ombre: .5, t: .6 }); queue(.3); return this; // grenade
      case 'f': this.forme([loc(1.15, 0), loc(.7, .26), loc(.1, .7), loc(-.55, .75), loc(-.95, .3), loc(-.95, -.3), loc(-.55, -.75), loc(.1, -.7), loc(.7, -.26)], c, { ombre: r * .3 }); for (const v of [-.42, -.14, .14, .42]) this.trait([loc(.7, v * .5), loc(0, v * 1.25), loc(-.8, v * .7)], e * .6); return this; // figue
      case 'l': this.forme([loc(1.2, 0), loc(.85, .32), loc(.2, .72), loc(-.5, .62), loc(-1, .22), loc(-1.3, 0), loc(-1, -.22), loc(-.5, -.62), loc(.2, -.72), loc(.85, -.32)], c, { ombre: r * .28 }); reflet(); for (let i = 0; i < 7; i++) this.point(x + this.j(r * .45), y + this.j(r * .45), .45, TEINTES[c][1]); return this; // citron
      case 'y': { const n = o.n || 5; this.forme([loc(1, 0), loc(.6, .24), loc(-.6, .26), loc(-1.1, .06), loc(-.6, -.14), loc(.6, -.14)], c, { l: c === 'g' ? 'g' : undefined }); for (let i = 0; i < n; i++) this.trait([loc(.62 - i * 1.25 / (n - 1), .15), loc(.56 - i * 1.25 / (n - 1), .04)], e * 1.2, TEINTES[c][1]); this.trait([loc(1, 0), loc(1.3, .04)], e, 'g'); return this; } // gousse
      case 'z': this.rond(x, y, r * .8, c, { ry: r * .9, ombre: r * .25 }); this.poly(Array.from({ length: 9 }, (_, i) => [x - r * .7 + i * r * .175, y - r * (.92 + (i % 2) * .2)]).concat([[x + r * .45, y - r * .78], [x - r * .45, y - r * .78]]), c); for (const v of [-.35, 0, .35]) this.trait([[x + v * r * .6, y - r * .7], [x + v * r, y], [x + v * r * .6, y + r * .75]], e * .6); return this; // pavot
      case 'u': this.forme([loc(.85, .3), loc(.3, .5), loc(-.6, .62), loc(-1.25, .25), loc(-1.25, -.3), loc(-.6, -.62), loc(.3, -.5), loc(.85, -.3)], c, { ombre: r * .25 }); reflet(); this.poly([loc(1.05, .12), loc(.95, .42), loc(.5, .55), loc(.75, .22), loc(.42, .05), loc(.72, -.15), loc(.5, -.52), loc(.95, -.42), loc(1.05, -.12)], 'g', { l: 'g' }); this.trait([loc(1, 0), loc(1.5, .1)], e * 2.4, 'g'); return this; // aubergine
      case 'i': this.forme([loc(.8, .18), loc(.4, .28), loc(-.5, .2), loc(-1.3, -.22), loc(-.55, -.12), loc(.4, -.26), loc(.8, -.18)], c, { ombre: r * .14 }); this.forme([loc(.95, .1), loc(.7, .26), loc(.62, 0), loc(.7, -.26), loc(.95, -.1)], 'g', { l: 'g' }); this.trait([loc(.9, 0), loc(1.35, .1)], e * 1.4, 'g'); return this; // piment
      case 't': this.forme([loc(.7, 0), loc(.85, .4), loc(.4, .95), loc(-.1, .85), loc(-.6, .75), loc(-.82, 0), loc(-.6, -.75), loc(-.1, -.9), loc(.4, -.95), loc(.85, -.4)], c, { ombre: r * .3 }); reflet(); for (const v of [-.45, .45]) this.trait([loc(.6, v * .4), loc(.1, v), loc(-.4, v)], e * .6); for (const b of [-100, -50, 0, 50, 100]) this.feuille(...loc(.7, 0), a + b, r * .5, 'l', 'g', { nerf: 0 }); this.trait([loc(.72, 0), loc(1.25, .05)], e * 1.2, 'g'); return this; // tomate
      case 'j': this.forme([loc(1.2, .1), loc(.8, .36), loc(-.7, .38), loc(-1.25, .05), loc(-.8, -.32), loc(.8, -.3)], c, { l: 'g', ombre: r * .15 }); for (let i = 0; i < 12; i++) this.point(...loc(-.95 + this.r() * 1.9, this.j(.24)), .55, 'g'); return this; // concombre
      case 'd': this.rond(x, y, r * .9, c, { ombre: r * .3 }); for (const b of [-52, -26, 0, 26, 52]) this.feuille(...loc(-.62, 0), a + 180 + b * 1.4, r * .62, 'l', 't', { nerf: 0, c: 0 }); this.rond(...loc(-.62, 0), r * .24, 'k', { ombre: 0 }); this.trait([loc(.85, 0), loc(1.35, 0)], e * 1.3, 'k'); return this; // nèfle
      case 'w': this.rond(x, y, r, c, { ry: r * 1.08, ombre: r * .25 }); this.trait([[x, y - r], [x + 1, y], [x, y + r]], e * 1.1); for (const s of [1, -1]) for (const [p, q] of [[.35, -.4], [.6, 0], [.35, .4]]) this.trait([[x + s * r * p, y + r * (q - .2)], [x + s * r * (p + .14), y + r * q], [x + s * r * p, y + r * (q + .2)]], e * .8); return this; // noix
      case 'a': this.forme([loc(1.05, 0), loc(.4, .5), loc(-.5, .58), loc(-1, 0), loc(-.5, -.58), loc(.4, -.5)], c, { ombre: r * .2 }); for (const v of [-.25, 0, .25]) this.trait([loc(.75, v * .4), loc(0, v), loc(-.75, v * .6)], e * .55); return this; // amande
    }
  }

  /* ---- épis ---- */
  epi(x, y, a, L, T, c = 'y') {
    const e = this.e, n = { ble: 7, orge: 8, seigle: 9, epeautre: 7, ivraie: 7, mais: 0 }[T];
    if (n) for (let i = 0; i < n; i++) { const t = i / n, [X, Y] = this.va(x, y, a, L * t), g = T === 'epeautre' ? .26 : T === 'ivraie' ? .24 : .2; for (const s of [1, -1]) { if (T === 'ivraie' && (i % 2 ? 1 : -1) !== s) continue; if (T !== 'ble' && T !== 'epeautre' && T !== 'ivraie' || (T === 'ble' && i > 4)) { const [U, V] = this.va(X, Y, a + s * 20, L * .15); this.trait([[U, V], this.va(U, V, a + s * (T === 'orge' ? 14 : 9), L * (T === 'orge' ? .62 : T === 'seigle' ? .4 : .2))], e * .6, c, { fin: 1 }); } this.petale(X, Y, a + s * 26, L * g, .24, c, { g: 1 }); } }
    if (n) this.petale(...this.va(x, y, a, L * .92), a, L * .18, .24, c, { g: 1 });
    if (T === 'avoine' || T === 'millet' || T === 'sorgho') { const m = T === 'avoine' ? 6 : 9; this.trait([[x, y], this.va(x, y, a, L)], e, 'g'); for (let i = 0; i < m; i++) { const [X, Y] = this.va(x, y, a, L * i / m); for (const s of [1, -1]) { const l = L * (T === 'avoine' ? .42 : .3) * (1 - .6 * i / m), [U, V] = this.va(X, Y, a + s * (T === 'sorgho' ? 24 : 38), l); if (T === 'avoine') { this.trait([[X, Y], [U, V], [U + s * 1.6, V + 3]], e * .6, 'g'); this.petale(U + s * 1.6, V + 3, -90 + s * 12, 7, .24, c, { g: .9 }); } else { this.trait([[X, Y], [U, V]], e * .6, 'g'); for (let q = 0; q < 4; q++) { const [P, Q] = this.va(X, Y, a + s * (T === 'sorgho' ? 24 : 38), l * (.4 + q * .2)); this.rond(P + this.j(.8), Q + this.j(.8), 1.5, c, { ombre: .6, t: .6 }); } } } } this.rond(...this.va(x, y, a, L), 1.6, c, { ombre: .5, t: .6 }); }
    if (T === 'mais') { const w = L * .2, loc = (u, v) => { const [X, Y] = this.va(x, y, a, u * L); return this.va(X, Y, a + 90, v); }; this.forme([loc(0, w * .8), loc(.4, w), loc(.85, w * .7), loc(1, 0), loc(.85, -w * .7), loc(.4, -w), loc(0, -w * .8)], c); for (let i = 1; i < 9; i++) for (let m = -2; m <= 2; m++) this.rond(...loc(i * .105, m * w * .36 * (1 - .035 * i)), w * .17, c, { ombre: .5, t: .5 }); for (const s of [1, -1]) this.forme([loc(-.08, 0), loc(.1, s * w * 1.25), loc(.5, s * w * 1.5), loc(.78, s * w * 1.9), loc(.42, s * w * .7), loc(.1, s * w * .2)], 'g', { l: 'g' }); for (const s of [-1, 0, 1]) this.trait([loc(1, 0), loc(1.14, s * 3), loc(1.2, s * 6)], e * .7, 'o'); }
    if (T === 'roseau') { for (let i = 0; i < 26; i++) { const t = i / 26, [X, Y] = this.va(x, y, a, L * t), s = i % 2 ? 1 : -1; this.trait([[X, Y], this.va(X, Y, a + s * 24, L * .22 * (1 - .4 * t)), this.va(X, Y, a + s * 4, L * .3 * (1 - .3 * t))], e * 1.2, i % 3 ? TEINTES[c][1] : c, { fin: 1 }); } }
    return this;
  }
}
const TAU = Math.PI * 2;

/* ---- le carreau : l'émail, la peinture, et ce que le feu en fait ---- */
const GRAIN = (() => { let c; return () => { if (c) return c; c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), d = x.createImageData(256, 256), r = hasard(99); for (let i = 0; i < d.data.length; i += 4) { const v = r(); d.data[i + 3] = v > .93 ? 120 : v * 58; } x.putImageData(d, 0, 0); return c; }; })();
/* Les écoinçons : un quart de motif dans chaque coin. Quand quatre carreaux se touchent, le motif du mois est entier. */
const COINS = [
  p => { for (const [x, y] of [[3, 3], [6.6, 3.4], [3.4, 6.6]]) p.rond(x, y, 1.9, 'm', { ombre: .7, t: .6, l: 'b' }); p.trait([[6, 6], [8.4, 7.6], [9.6, 10.4]], 1, 'b', { fin: 1 }); },
  p => { for (const r of [4, 7, 10]) p.trait([[r, .6], [r * .82, r * .4], [r * .5, r * .66], [.6, r]], 1.1, 'b'); },
  p => { for (const a of [-4, -45, -86]) p.trait([[.4, .4], p.va(0, 0, a, a === -45 ? 11.6 : 8)], 1.1, 'b'); for (const [r, d] of [[6, 1], [9, .8]]) p.trait([p.va(0, 0, -45 + 24 / d, r), p.va(0, 0, -45, r - 2), p.va(0, 0, -45 - 24 / d, r)], .9, 'b'); },
  p => { p.trait([[.4, .4], [8.6, 8.6]], 1.2, 'b'); for (const [r, l] of [[5, 3.4], [8.4, 3]]) for (const d of [48, -48]) p.trait([p.va(0, 0, -45, r), p.va(...p.va(0, 0, -45, r), -45 + d, l)], 1, 'b'); p.trait([[.6, 1], [.6, 7.4]], 1, 'b'); p.trait([[1, .6], [7.4, .6]], 1, 'b'); for (const [x, y] of [[8.4, 1], [1, 8.4], [9.8, 9.8]]) p.point(x, y, .8, 'b'); },
  p => { for (const [x, y] of [[2.6, 2.6], [8, 3.6], [3.6, 8.2]]) p.forme([[x + 1.8, y - 2.2], [x + 1.3, y + .6], [x - .4, y + 1.6], [x - 1.4, y + .2], [x - .6, y - 1]], 'b', { ombre: .6, t: .6, l: 'b' }); },
  p => { const q = []; for (let i = 0; i < 16; i++) q.push(p.va(5, 5, -20 + i * 34, 4.6 - i * .26)); p.trait([[11, 9], [10, 6.4], ...q], 1.2, 'b', { d: 0 }); p.trait([[1, 10], [3, 11.4], [6, 11]], 1, 'b'); },
  p => { p.trait([[.6, .6], [5, 5]], 1.4, 'g'); p.feuille(4.6, 4.6, -12, 6.4, 'o', 'g', { nerf: 0, c: -16 }); p.feuille(4.6, 4.6, -78, 6.4, 'o', 'g', { nerf: 0, c: 16 }); },
  p => { for (const a of [2, -92, -45]) p.petale(0, 0, a, 8.6, .36, 'b', { l: 'b', g: 1.5 }); p.rond(0, 0, 2.6, 'y', { ombre: 0, t: .6 }); },
  p => { for (const [a, L] of [[-6, 9], [-26, 11], [-45, 12.6], [-64, 11], [-84, 9]]) p.trait([[0, 0], p.va(0, 0, a, L * .5), p.va(0, 0, a - (a + 45) * .25, L)], 1.4, 'g', { fin: 1 }); },
  p => { p.trait([[0, 0], [9, 9]], 1, 'y'); for (let i = 0; i < 4; i++) for (const s of [1, -1]) p.petale(...p.va(0, 0, -45, 2.4 + i * 2.5), -45 + s * 30, 4, .28, 'y'); p.petale(...p.va(0, 0, -45, 11), -45, 4, .28, 'y'); },
  p => { p.rond(0, 0, 4.4, 'y', { ombre: .6, t: .7 }); for (const a of [-3, -24, -45, -66, -87]) p.trait([p.va(0, 0, a, 5.8), p.va(0, 0, a, a === -45 ? 11 : 9)], 1.5, 'o', { fin: 1 }); },
  p => { p.rond(4.4, 4.4, 3.4, 'r', { ombre: 1, t: .7 }); p.trait([[2, 2], [.6, .6]], 1.1, 'k'); p.feuille(2, 2, -4, 6, 'o', 'g', { nerf: 0 }); p.feuille(2, 2, -86, 6, 'o', 'g', { nerf: 0 }); },
  p => { p.rond(0, 0, 9.4, 'b', { ombre: 0, t: .7 }); p.rond(0, 0, 6.4, 'w', { ombre: 0, t: .5 }); p.rond(0, 0, 3.4, 'r', { ombre: 0, t: .6 }); },
];
const SAISONS = ['automne', 'hiver', 'printemps', 'ete'], saison = jour => jour > 359 ? 'fete' : SAISONS[Math.floor(jour / 90)];
const toile = (n, w, h = w) => { const c = toile[n] || (toile[n] = document.createElement('canvas')); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } else c.getContext('2d').clearRect(0, 0, w, h); return c; }; // des brouillons qu'on réutilise

// l'émail n'est jamais deux fois le même blanc ; les bords sont un peu arrondis, le haut prend la lumière
function email(ctx, x, y, T, r) {
  const g = ctx.createLinearGradient(x, y, x + T * (.6 + r() * .8), y + T), e = Math.max(1.5, T * .017), voile = (X, Y, L, H, c) => { ctx.fillStyle = c; ctx.fillRect(X, Y, L, H); };
  voile(x, y, T, T, `hsl(${200 + r() * 30} ${10 + r() * 16}% ${97.4 + r() * 1.5}%)`); g.addColorStop(0, 'rgba(255,255,255,.7)'); g.addColorStop(1, `rgba(150,170,205,${.015 + r() * .055})`); voile(x, y, T, T, g);
  const bord = (X, Y, L, H, dx, dy, c, a) => { const d = ctx.createLinearGradient(X + (dx < 0 ? L : 0), Y + (dy < 0 ? H : 0), X + (dx > 0 ? L : 0), Y + (dy > 0 ? H : 0)); d.addColorStop(0, `rgba(${c},${a})`); d.addColorStop(.35, `rgba(${c},${a * .55})`); d.addColorStop(1, `rgba(${c},0)`); voile(X, Y, L, H, d); }, L = e * 3;
  bord(x, y, T, L, 0, 1, '255,255,255', .95); bord(x, y, L, T, 1, 0, '255,255,255', .95); bord(x, y + T - L, T, L, 0, -1, '70,95,140', .17); bord(x + T - L, y, L, T, -1, 0, '70,95,140', .17);
}
// le dessin seul, sur un fond transparent. jour : de 0 (1er vendémiaire) à 365 (jour de la Révolution)
function tracer(x, T, jour, o = {}) {
  TEINTES = GAMMES[saison(jour)];
  if (o.coins !== 0) { const p = new Peintre(x, T, jour + 501), motif = COINS[Math.floor(jour / 30)]; for (let i = 0; i < 4; i++) { x.save(); x.translate(T / 2, T / 2); x.rotate(i * Math.PI / 2); x.translate(-T / 2, -T / 2); motif(p); x.restore(); } }
  // chaque dessin remplit au mieux la place : tout le carreau, ou ce qu'en laisse le nom
  const [g, h, d, b] = CADRES[jour].map(v => v / 100), [G, H, D, B] = o.nom ? [.055, .045, .945, .8] : [.06, .06, .94, .94], e = Math.min(o.nom ? .98 : 1.02, (D - G) / (d - g), (B - H) / (b - h)), entre = (v, m, M) => Math.max(Math.min(m, M), Math.min(Math.max(m, M), v));
  x.save(); x.translate(T * entre((1 - e) / 2, G - e * g, D - e * d), T * entre(o.nom ? B - e * Math.max(b, .88) : (1 - e) / 2, H - e * h, B - e * b)); x.scale(e, e); DESSIN[jour](new Peintre(x, T, jour + 1), T); x.restore();
}
// la cuisson : la couleur prend du grain, puis fuse un peu dans l'émail (la même image, réduite et agrandie, sous la vraie)
function cuire(ctx, T, couche) {
  const x = couche.getContext('2d'), s = 256 * Math.max(1, T / 420), m = Math.max(8, Math.round(T / (T > 200 ? 7 : 3.2))), flou = toile('flou', m);
  x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'destination-out'; x.globalAlpha = T > 200 ? .75 : .4; for (let i = 0; i < T; i += s) for (let j = 0; j < T; j += s) x.drawImage(GRAIN(), i, j, s, s); x.restore();
  const y = flou.getContext('2d'); y.imageSmoothingQuality = 'high'; y.drawImage(couche, 0, 0, m, m);
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.imageSmoothingQuality = 'high'; ctx.globalAlpha = .38; ctx.drawImage(flou, 0, 0, T, T); ctx.globalAlpha = .97; ctx.drawImage(couche, 0, 0); ctx.restore();
}
function carreau(ctx, T, jour, o = {}) {
  const r = hasard((jour + 1) * 7 + 3), c = toile('couche', T); email(ctx, 0, 0, T, r); tracer(c.getContext('2d'), T, jour, o); cuire(ctx, T, c);
  for (let i = r() * 3 | 0; i > 0; i--) { ctx.fillStyle = 'rgba(76,42,70,.35)'; ctx.beginPath(); ctx.arc(r() * T, r() * T, T * (.0015 + r() * .003), 0, TAU); ctx.fill(); } // une piqûre dans l'émail
}

/* Peindre sous les yeux du visiteur : on note tous les ordres donnés au contexte, puis on les redonne coup par coup. */
function noter(fait) {
  const ordres = [], x = {}; let coups = 0;
  for (const m of ['save', 'restore', 'translate', 'rotate', 'scale', 'beginPath', 'closePath', 'moveTo', 'lineTo', 'quadraticCurveTo', 'arc', 'clip', 'fill', 'stroke']) x[m] = (...a) => { ordres.push([m, a]); if (m === 'fill' || m === 'stroke') coups++; };
  for (const p of ['fillStyle', 'strokeStyle', 'globalAlpha', 'lineWidth', 'lineCap', 'lineJoin']) Object.defineProperty(x, p, { set: v => { ordres.push([p, v]); } });
  fait(x); return { ordres, coups };
}
const enCours = new WeakMap();
// fond : 'email' peint aussi le carreau ; sinon on laisse du blanc, que la page multiplie avec le mur
function peindre(canvas, T, jour, o = {}) {
  cancelAnimationFrame(enCours.get(canvas)); canvas.width = canvas.height = T;
  const ctx = canvas.getContext('2d'), fond = () => { if (o.fond === 'email') email(ctx, 0, 0, T, hasard((jour + 1) * 7 + 3)); else { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, T, T); } };
  if (!o.duree) { fond(); const c = toile('couche', T); tracer(c.getContext('2d'), T, jour, o); cuire(ctx, T, c); return Promise.resolve(); }
  const { ordres, coups } = noter(x => tracer(x, T, jour, o)), couche = document.createElement('canvas'), cx = couche.getContext('2d'); couche.width = couche.height = T; let i = 0, fait = 0, debut;
  return new Promise(ok => {
    const image = t => {
      debut = debut || t; const but = Math.min(1, (t - debut) / o.duree) * coups;
      while (i < ordres.length && (fait < but || but >= coups)) { const [m, a] = ordres[i++]; if (Array.isArray(a)) { cx[m](...a); if (m === 'fill' || m === 'stroke') fait++; } else cx[m] = a; }
      const c = toile('copie', T); c.getContext('2d').drawImage(couche, 0, 0); fond(); cuire(ctx, T, c);
      if (i < ordres.length) enCours.set(canvas, requestAnimationFrame(image)); else ok();
    };
    fond(); enCours.set(canvas, requestAnimationFrame(image));
  });
}
