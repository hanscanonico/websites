'use strict';
/* Ce que le peintre sait composer : une herbe, un rameau, une racine, un arbre, une bête, un oiseau, un poisson. */
const { sin, cos, abs, min, max, floor, ceil, round, sqrt, PI } = Math;
const rang = n => [...Array(n).keys()].map(i => i - (n - 1) / 2).sort((a, b) => abs(b) - abs(a)); // du bord vers le milieu

Object.assign(Peintre.prototype, {
  miroir(f) { const { x, k } = this; x.save(); x.translate(100 * k, 0); x.scale(-1, 1); f(this); x.restore(); return this; },
  // la couleur seule, sans trait
  tache(p, c, a = .8, o = {}) { const { x, k } = this, q = o.d ? p : this.courbe(p, true); x.globalAlpha = a; x.fillStyle = TEINTES[c][o.ton ?? 1]; x.beginPath(); this.chemin(q); x.closePath(); x.fill(); x.globalAlpha = 1; return this; },
  ligne(p, w = .8, c = this.L) { return this.trait(p, this.e * w, c, { d: p.length < 3 }); },
  sol(y = 89, g = 24, d = 76, c = 'g') {
    const { x } = this;
    for (let i = 0; i < 4; i++) { const m = (g + d) / 2 + this.j(5), l = (d - g) / 2 * (1 - i * .18) * (.78 + this.r() * .22), v = y + i * 1.25 + this.j(.3); x.globalAlpha = .55; this.trait([[m - l, v], [m, v + this.j(.5)], [m + l, v]], 2.3 - i * .25, TEINTES[c][i % 2]); }
    x.globalAlpha = 1; return this.trait([[g + 4, y + .3], [(g + d) / 2, y + .9 + this.j(.4)], [d - 6, y + .2]], this.e * .8);
  },
  // une tige part de (x, y) vers l'angle a et tourne de c degrés en route ; rend la fonction qui donne [x, y, angle] à la fraction t
  tige(x, y, a, L, o = {}) {
    const c = o.c === undefined ? this.j(14) : o.c, N = 12, q = [[x, y, a]], w = o.w === undefined ? 1.7 : o.w, col = o.col || 'g';
    for (let i = 1; i <= N; i++) { const b = a + c * i / N, [u, v] = this.va(q[i - 1][0], q[i - 1][1], b, L / N); q.push([u, v, b]); }
    const s = q.filter((_, i) => i % 3 === 0);
    if (w > 2.3) { const bord = m => s.map(([u, v, b], i) => this.va(u, v, b + 90 * m, w / 2 * (1 - (o.fuse ?? .5) * i / (s.length - 1)))); this.forme([...bord(1), ...bord(-1).reverse()], col, { ombre: .9, t: .85, l: col === 'g' ? 'g' : undefined }); }
    else if (w) this.trait(s.map(m => [m[0], m[1]]), w, col, { d: 1, fin: 1 });
    return t => { const f = max(0, min(N - .001, t * N)), i = floor(f), u = f - i; return [0, 1, 2].map(m => q[i][m] + (q[i + 1][m] - q[i][m]) * u); };
  },
  vrille(x, y, a, L, s = 1, c = 'g') { const p = [[x, y]]; let b = a, r = L * .15, u = x, v = y; for (let i = 0; i < 15; i++) { [u, v] = this.va(u, v, b, r); p.push([u, v]); b += s * (6 + i * 8); r *= .94; } return this.trait(p, this.e, c, { d: 1, fin: 1 }); },
  // un épi serré, un chaton, une queue : une silhouette le long d'un axe courbe, puis des touches
  chaton(x, y, a, L, w, c, o = {}) {
    const at = this.tige(x, y, a, L, { c: o.c ?? 0, w: 0 }), N = 6, h = t => w / 2 * (o.pointu ? 1.05 - t * .8 : .5 + .55 * sin(PI * min(1, t * .85 + .12))), g = [], d = [];
    for (let i = 0; i <= N; i++) { const t = i / N, [u, v, b] = at(t); g.push(this.va(u, v, b + 90, h(t))); d.push(this.va(u, v, b - 90, h(t))); }
    this.forme([...g, at(1).slice(0, 2), ...d.reverse()], c, { ombre: .8, t: .8 });
    const n = ceil(L / (o.pas || 2.4)); for (let i = 0; i < n; i++) { const t = (i + .5) / n, [u, v, b] = at(t); for (const s of [-.62, 0, .62]) { const [U, V] = this.va(u, v, b + 90, s * h(t)); this.trait([[U, V], this.va(U, V, b + s * (o.ouvert ?? 45), w * .28)], this.e * .9, i % 2 ? TEINTES[c][2] : TEINTES[c][1]); } }
    return this;
  },
  // du feuillage par petites touches, clair en haut à gauche, dense en bas à droite
  touffe(x, y, rx, ry, n, c = 'g', l = 4) {
    for (let i = 0; i < n; i++) { const b = this.r() * TAU, d = sqrt(this.r()), u = x + rx * d * cos(b), v = y + ry * d * sin(b), f = d * (cos(b) + sin(b)) * .55 + this.j(.4), q = this.va(u, v, this.r() * 360, l * (.6 + this.r() * .6)); this.x.globalAlpha = .85; this.trait([[u, v], [(u + q[0]) / 2 + this.j(.6), (v + q[1]) / 2 + this.j(.6)], q], l * .5, TEINTES[c][f < -.15 ? 0 : f < .32 ? 1 : 2]); }
    this.x.globalAlpha = 1; return this;
  },

  /* t tiges en éventail (écart e, hauteur H), n nœuds de feuilles f longues de L, disposées a(lternes), o(pposées) ou v(erticillées) ;
     b : feuilles de la base ; F : une fleur au bout ; haut : ce qu'on met au bout ; X : ce qu'on met à l'aisselle des feuilles */
  herbe(o) {
    const n = o.t || 1, H = o.H || 66, X = o.x ?? 50, Y = o.y ?? 90, e = o.e ?? 17, cf = o.cf || 'g';
    if (o.sol !== 0) this.sol(Y - .5, X - 22, X + 22, o.csol);
    const pied = () => { if (o.b) for (const d of rang(o.bn || 5)) this.feuille(X + d * (o.bx ?? 1), Y, 90 - d * (o.be || 27) + this.j(3), (o.bL || 30) * (1 - .05 * abs(d)), o.b, o.bc || cf, { c: -d * (o.bc2 ?? 7), ...o.fo }); };
    if (!o.devant) pied();
    const cimes = rang(n).map(d => {
      const at = this.tige(X + d * (o.ec ?? 1.4), Y, 90 - d * e, H * (1 - .1 * abs(d) + (n > 1 ? this.j(.05) : 0)), { c: (o.c ?? this.j(8)) - d * (o.ev ?? 5), w: o.w, col: o.col, fuse: o.fuse });
      const N = o.n ?? 4, t0 = o.t0 ?? .15, t1 = o.t1 ?? .78;
      for (let i = 0; i < N; i++) {
        const t = N > 1 ? t0 + (t1 - t0) * i / (N - 1) : t0, [x, y, a] = at(t), L = (o.L || 18) * (1 - (o.dim ?? .45) * t), s1 = (i + (d > 0 ? 1 : 0)) % 2 ? 1 : -1;
        for (const s of o.d === 'o' ? [1, -1] : o.d === 'v' ? [1.5, -1.5, .95, -.95, .4, -.4] : [s1]) this.feuille(x, y, a + s * (o.fa || 52), L, o.f || 'l', cf, o.fo);
        if (o.X) for (const s of o.d === 'o' ? [1, -1] : [-s1]) o.X(this, x, y, a, s, t);
      }
      return at;
    });
    if (o.devant) pied();
    cimes.forEach((at, i) => { const [x, y, a] = at(1); if (o.F) { const [T, r, c, C, q] = o.F; this.fleur(x, y, r, T, c, C, q && q.a !== undefined ? q.a : a, q); } if (o.haut) o.haut(this, x, y, a, at, i); });
    return this;
  },
  // un rameau : du bois, des feuilles de part et d'autre, et ce qu'on veut dessus
  rameau(o) {
    const at = this.tige(o.x ?? 12, o.y ?? 82, o.a ?? 58, o.B ?? 84, { c: o.c ?? -26, w: o.w ?? 2.8, col: o.bois || 't', fuse: .65 }), N = o.n ?? 7, t0 = o.t0 ?? .18, t1 = o.t1 ?? .93;
    if (o.sous) o.sous(this, at);
    if (o.f) { for (let i = 0; i < N; i++) { const t = t0 + (t1 - t0) * i / (N - 1 || 1), [x, y, a] = at(t); for (const s of o.d === 'o' ? [1, -1] : [i % 2 ? 1 : -1]) this.feuille(x, y, a + s * (o.fa || 52), (o.L || 22) * (1 - (o.dim ?? .25) * t), o.f, o.cf || 'g', o.fo); } if (o.bout !== 0) { const [x, y, a] = at(1); this.feuille(x, y, a, (o.L || 22) * .8, o.f, o.cf || 'g', o.fo); } }
    if (o.sur) o.sur(this, at); return this;
  },
  // un bout de branche en haut, des fruits pendus dessous. dos, av : feuilles [t, angle, longueur, forme] derrière et devant ; fr : fruits [t, longueur de queue, rayon, forme, couleur, décalage, angle]
  fruitier(o) {
    const at = this.tige(o.x ?? 14, o.y ?? 20, o.a ?? 10, o.B ?? 72, { c: o.c ?? -20, w: o.w ?? 2.8, col: o.bois || 't' }), poser = l => { for (const [t, a, L, T] of l || []) { const [u, v] = at(t); this.feuille(u, v, a, L, T || o.f || 'o', o.cf || 'g', o.fo); } };
    poser(o.dos);
    for (const [t, l, r, T, c, dx = 0, q = 90] of o.fr) { const [u, v] = at(t), X = u + dx, Y = v + l; this.trait([[u, v], [u + dx * .6, v + l * .6], [X, Y + r * .25]], 1.3, o.cq || 'k'); this.fruit(X, Y + r, r, T, c, q, { q: 0 }); }
    poser(o.av); if (o.sur) o.sur(this, at); return this;
  },
  // une racine sous sa touffe : p donne le profil [profondeur, demi-largeur] depuis le collet
  racine(o) {
    const X = o.x ?? 50, Y = o.y ?? 45;
    for (const d of rang(o.n ?? 5)) this.feuille(X + d * (o.ec ?? 1.5), Y + 1, 90 - d * (o.e ?? 24) + this.j(4), (o.L || 38) * (1 - .06 * abs(d)), o.f || 'C', o.cf || 'g', { c: -d * 9, ...o.fo });
    const bord = s => o.p.map(([v, h]) => [X + s * (h + this.j(.4)), Y + v]), fond = Y + o.p.at(-1)[0] + 3.5;
    this.forme([...bord(1), [X + (o.dx || 0), fond], ...bord(-1).reverse()], o.c, { ombre: 2.2 });
    if (o.collet) { const q = o.p.filter(m => m[0] <= o.hc); this.tache([...q.map(([v, h]) => [X + h - .4, Y + v]), [X, Y + o.hc + 3], ...q.map(([v, h]) => [X - h + .4, Y + v]).reverse()], o.collet, .75); }
    for (let i = 0; i < (o.raies ?? 6); i++) { const t = this.r() * .8 + .08, m = t * (o.p.length - 1), j = floor(m), u = m - j, v = o.p[j][0] + (o.p[j + 1][0] - o.p[j][0]) * u, h = o.p[j][1] + (o.p[j + 1][1] - o.p[j][1]) * u, s = i % 2 ? 1 : -1; this.trait([[X + s * h * .92, Y + v], [X + s * h * .55, Y + v + .7], [X + s * h * .25, Y + v + .4]], this.e * .7); }
    this.trait([[X + (o.dx || 0), fond - .5], [X + (o.dx || 0) + 1, fond + 3], [X + (o.dx || 0) + 3, fond + 6]], this.e, TEINTES[o.c][2], { fin: 1 }); return this;
  },
  tronc(x, y0, y1, w, c = 't', o = {}) { const h = w / 2; this.forme([[x - h * .7, y1], [x - h * .8, (y0 + y1) / 2], [x - h * 1.5, y0], [x, y0 + .6], [x + h * 1.6, y0], [x + h * .85, (y0 + y1) / 2], [x + h * .7, y1]], c, { ombre: w * .2, ...o }); return this; },

  /* ---- les bêtes : tournées vers la droite, le sol à 86 ---- */
  patte(x, y, w, P, o = {}) { // du ventre au sol ; ar : patte arrière, avec sa cuisse et son jarret
    const b = 86, k = o.d || 0, s = o.s ?? 1.25, haut = y - (o.h || 8), q = o.ar ? [[x - w * 1.15, haut], [x + w * 1.5, haut], [x + w * 1.05, y + P * .12], [x - w * .1 + k * .3, y + P * .5], [x + w * .34 + k, b - 4], [x + w * s * .55 + k, b], [x - w * .55 + k, b], [x - w * .5 + k, b - 4], [x - w * .95 + k * .3, y + P * .46], [x - w * 1.05, y + P * .05]] : [[x - w * .9, haut], [x + w * .9, haut], [x + w * .62 + k * .2, y + P * .2], [x + w * .5 + k * .7, y + P * .52], [x + w * .36 + k, b - 4], [x + w * s * .56 + k, b], [x - w * .5 + k, b], [x - w * .42 + k, b - 4], [x - w * .46 + k * .7, y + P * .5], [x - w * .62 + k * .2, y + P * .2]];
    return q;
  },
  bete(o) {
    const { L = 46, H = 22, P = 26, c = 't', w = 5.5 } = o, y1 = 86 - P, y0 = y1 - H, x0 = (o.x ?? 44) - L / 2, x1 = x0 + L, fond = o.fond || c;
    if (o.sol !== 0) this.sol(86, x0 - 4, x1 + 8, o.csol);
    if (o.queue) o.queue(this, x0, y0);
    for (const q of [this.patte(x0 + w * 1.9, y1, w * .9, P, { ar: 1, d: o.pas ?? 3 }), this.patte(x1 - w * 2.3, y1, w * .9, P, { d: -(o.pas ?? 3) })]) { this.forme(q, fond, { ombre: 1.2 }); this.tache(q, fond, .45); }
    const D = o.dos ?? 1.5, tronc = [[x0 + 1, y0 + H * .2], [x0 + L * .14, y0 + .5], [x0 + L * .45, y0 + D], [x1 - L * .2, y0 + (o.garrot ?? 0)], [x1 - 1, y0 + H * .3], [x1 - .5, y0 + H * .68], [x1 - L * .15, y1 + .5], [x0 + L * .5, y1 + (o.ventre ?? .5)], [x0 + L * .2, y1 - H * .12], [x0 - .5, y0 + H * .55]];
    const [ca, cl, cb = H * .62, ch = 8] = o.cou, B = [x1 - H * .26, y0 + H * .32], J = this.va(...B, ca, cl), n = (q, s, d) => this.va(...q, ca + 90 * s, d), cou = [n(B, 1, cb * .55), n(this.va(...B, ca, cl * .55), 1, (cb * .3 + ch * .22)), n(J, 1, ch * .5), n(J, -1, ch * .5), n(this.va(...B, ca, cl * .5), -1, (cb * .28 + ch * .24)), n(B, -1, cb * .6)];
    const [ta, tl, th, tm] = o.tete, T = (u, v) => { const [a, b] = this.va(...J, ta, u * tl); return this.va(a, b, ta + 90, v); };
    const tete = [T(-.18, th * .28), T(.05, th * .54), T(.42, th * .44), T(.8, tm * .56), T(1, tm * .3), T(1.02, -tm * .25), T(.85, -tm * .5), T(.45, -th * .4), T(.05, -th * .46)];
    if (o.arriere) o.arriere(this, T, J);
    const formes = [tronc, cou, this.patte(x0 + w * .9, y1, w, P, { ar: 1, d: -(o.pas ?? 3) * .8 }), this.patte(x1 - w * 1.5, y1, w, P, { d: (o.pas ?? 3) * .7 }), tete];
    if (o.laine) { const m = []; for (let i = 0; i < 15; i++) { const t = i / 15 * TAU; m.push(Array.from({ length: 7 }, (_, z) => [x0 + L * .47 + (L * .47) * cos(t) + 5 * cos(z * TAU / 7), y0 + H * .5 + H * .45 * sin(t) + 5 * sin(z * TAU / 7)])); } formes[0] = tronc; formes.splice(1, 0, ...m); }
    this.union(formes, c, { ombre: 2.2 });
    if (o.laine) for (let i = 0; i < 26; i++) { const u = x0 + 3 + this.r() * (L - 8), v = y0 + 1 + this.r() * (H - 3); this.trait([[u - 1.6, v], [u, v - 1.7], [u + 1.7, v], [u + .3, v + .8]], this.e * .8, i % 3 ? TEINTES.s[1] : 's'); }
    if (o.robe) o.robe(this, x0, y0, x1, y1);
    this.trait([[x0 + w * 2.1, y1 - H * .3], [x0 + w * 1.9, y1 - H * .02], [x0 + w * 1.2, y1 + P * .14]], this.e * .8); this.trait([[x1 - w * 2.5, y1 - H * .22], [x1 - w * 2.4, y1 + P * .02]], this.e * .8);
    if (o.sabot !== 0) for (const [u, d] of [[x0 + w * .9, -(o.pas ?? 3) * .8], [x1 - w * 1.5, (o.pas ?? 3) * .7]]) this.tache([[u + d - w * .45, 83.4], [u + d + w * .45, 83.4], [u + d + w * .62, 86], [u + d - w * .5, 86]], 'k', .9, { d: 1, ton: 2 });
    this.point(...T(.36, th * .16), 1.05, 'k'); this.trait([T(.26, th * .3), T(.38, th * .33), T(.48, th * .22)], this.e * .7); this.point(...T(.93, tm * .14), .75, 'k'); this.trait([T(1, -tm * .16), T(.84, -tm * .22), T(.74, -tm * .16)], this.e * .7);
    if (o.avant) o.avant(this, T, J, { x0, y0, x1, y1 }); return this;
  },
  oreille(x, y, a, l, c, o = {}) { return this.feuille(x, y, a, l, o.T || 'l', c, { nerf: 0, c: o.c ?? 0 }); },
  // une corne : une forme effilée le long d'une courbe
  corne(p, w, c = 's') { const q = this.courbe(p), n = q.length - 1, g = [], d = []; q.forEach(([a, b], i) => { const [u, v] = q[max(0, i - 1)], [m, z] = q[min(n, i + 1)], l = Math.hypot(m - u, z - v) || 1, e = w / 2 * (1 - .9 * i / n); g.push([a - (z - v) / l * e, b + (m - u) / l * e]); d.push([a + (z - v) / l * e, b - (m - u) / l * e]); }); return this.forme([...g, ...d.reverse()], c, { d: 1, ombre: .6, t: .8 }); },
  griffes(x, y0, y1, c = 'o', palme) { this.trait([[x, y0], [x + .4, (y0 + y1) / 2], [x, y1]], 1.7, c, { plein: 1 }); if (palme) return this.forme([[x - 1.5, y1 - .6], [x + 3, y1 - .4], [x + 8, y1 + 2.2], [x - 2.5, y1 + 2.4]], c, { ombre: .6, t: .7 }); for (const d of [-3.5, 3, 6]) this.trait([[x, y1], [x + d, y1 + 1.8]], 1.3, c); return this; },
  aile(p, c, n = 5, o = {}) { this.forme(p, c, { ombre: 1.4 }); const [a, b] = o.de || p[0], q = this.courbe(p, true), m = q.length, z = q.slice(floor(m * (o.t0 ?? .35)), floor(m * (o.t1 ?? .8))); for (let i = 0; i < n; i++) { const [u, v] = z[floor((i + .5) / n * z.length)]; this.trait([[u, v], [u + (a - u) * .4, v + (b - v) * .4 + 1], [u + (a - u) * .62, v + (b - v) * .62]], this.e * .8, o.l || this.L); } return this; },
  poisson(o) { // tourné vers la gauche
    const { L = 70, H = 26, c = 's', y = 50, x = 12 } = o, X = u => x + u * L, q = o.q ?? .84, ep = o.ep ?? .13;
    this.trait([[14, y + 27], [32, y + 25.5], [50, y + 27], [68, y + 25.5], [86, y + 27]], 1.4, 'b'); this.trait([[26, y + 31], [44, y + 29.8], [62, y + 31], [76, y + 30]], 1.2, 'l');
    const nag = (p, k = o.cn || c) => { this.forme(p, k, { ombre: .9, t: .85 }); };
    nag([[X(.4), y - H * .4], [X(.44), y - H * (o.hd ?? .78)], [X(.6), y - H * (o.hd ?? .78) * .72], [X(.68), y - H * .26]]);
    nag([[X(.46), y + H * .4], [X(.5), y + H * .72], [X(.58), y + H * .62], [X(.58), y + H * .34]]); nag([[X(.68), y + H * .26], [X(.7), y + H * .56], [X(.78), y + H * .42], [X(.78), y + H * .18]]);
    const f = o.fourche ?? .5; nag([[X(q - .02), y - H * ep], [X(.94), y - H * .36], [X(1.02), y - H * .56], [X(1 - .06 * f), y - H * .2], [X(1 - .13 * f), y], [X(1 - .06 * f), y + H * .2], [X(1.02), y + H * .56], [X(.94), y + H * .36], [X(q - .02), y + H * ep]]);
    this.forme([[X(0), y + (o.nez ?? 0)], [X(.08), y - H * .22], [X(.24), y - H * .44], [X(.42), y - H * .5], [X(.62), y - H * .36], [X(q), y - H * ep], [X(q + .02), y], [X(q), y + H * ep], [X(.62), y + H * .34], [X(.42), y + H * .48], [X(.22), y + H * .4], [X(.07), y + H * .2]], c, { ombre: 2.4 });
    if (o.ventre) this.tache([[X(.05), y + H * .12], [X(.3), y + H * .16], [X(.6), y + H * .12], [X(.8), y + H * .06], [X(.62), y + H * .3], [X(.42), y + H * .42], [X(.22), y + H * .34]], o.ventre, .85, { ton: 0 });
    this.trait([[X(.2), y - H * .36], [X(.245), y], [X(.19), y + H * .34]], this.e * 1.1); this.trait([[X(0), y + (o.nez ?? 0)], [X(.045), y + H * .09], [X(.08), y + H * .08]], this.e);
    const e = o.ecaille ?? 5; if (e) for (let i = 0; i * e < L * .56; i++) for (let j = -3; j <= 3; j++) { const u = .29 + i * e / L, h = H * (.44 - max(0, u - .42) * .72) - 2, v = (j + (i % 2) * .5) * e * .82; if (abs(v) < h) this.trait([[X(u), y + v - e * .36], [X(u) + e * .42, y + v], [X(u), y + v + e * .36]], this.e * .65); }
    nag([[X(.25), y + H * .08], [X(.36), y + H * .02], [X(.42), y + H * .16], [X(.33), y + H * .24]]); this.rond(X(.1), y - H * .1, 1.9, 'w', { ombre: 0, t: .8 }); this.point(X(.1), y - H * .1, 1, 'k'); if (o.sur) o.sur(this, X, y, H); return this;
  },
  /* ---- le bois, l'osier, la pierre ---- */
  planche(p, c = 'o', o = {}) { this.poly(p, c, { ombre: 1, ...o }); const [a, b, d, e] = p; for (const t of [.33, .68]) this.trait([[a[0] + (e[0] - a[0]) * t, a[1] + (e[1] - a[1]) * t], [(a[0] + (e[0] - a[0]) * t + b[0] + (d[0] - b[0]) * t) / 2, (a[1] + (e[1] - a[1]) * t + b[1] + (d[1] - b[1]) * t) / 2 + this.j(.4)], [b[0] + (d[0] - b[0]) * t, b[1] + (d[1] - b[1]) * t]], this.e * .5, TEINTES[c][2]); return this; },
  bloc(x, y, l, h, p, c, o = {}) { this.poly([[x, y], [x + p, y - p * .6], [x + l + p, y - p * .6], [x + l, y]], c, { ombre: 0 }); this.poly([[x + l, y], [x + l + p, y - p * .6], [x + l + p, y + h - p * .6], [x + l, y + h]], c, { ombre: 0 }); this.tache([[x + l + .4, y + .3], [x + l + p - .4, y - p * .6 + .6], [x + l + p - .4, y + h - p * .6 - .4], [x + l + .4, y + h - .5]], c, .7, { d: 1 }); this.poly([[x, y], [x + l, y], [x + l, y + h], [x, y + h]], c, { ombre: 1.4 }); return this; },
  osier(p, n, m, c = 'o') { // un tressage entre deux bords : p = [haut gauche, haut droite, bas droite, bas gauche]
    const [a, b, d, e] = p, Q = (u, v) => { const L = [a[0] + (e[0] - a[0]) * v, a[1] + (e[1] - a[1]) * v], R = [b[0] + (d[0] - b[0]) * v, b[1] + (d[1] - b[1]) * v]; return [L[0] + (R[0] - L[0]) * u, L[1] + (R[1] - L[1]) * u + 2.2 * sin(PI * u)]; };
    this.forme([a, Q(.5, 0), b, Q(1, .5), d, Q(.5, 1), e, Q(0, .5)], c, { ombre: 2.4 });
    for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const v = (i + .5) / m, u = (j + (i % 2) * .5) / n; if (u + 1 / n > 1.02) continue; this.trait([Q(u, v), Q(u + .5 / n, v - .28 / m), Q(min(1, u + 1 / n), v)], this.e * .9, i % 2 ? TEINTES[c][2] : this.L); }
    return this;
  },
  roue(x, y, r, c = 'o', n = 8) { this.rond(x, y, r, c, { ombre: 1 }); this.rond(x, y, r * .78, 'w', { ombre: 0 }); for (let i = 0; i < n; i++) { const [u, v] = this.va(x, y, i * 360 / n + 12, r * .8); this.trait([[x, y], [u, v]], 1.5, TEINTES[c][1], { plein: 1 }); } this.rond(x, y, r * .2, c, { ombre: .5 }); return this; },
});
// des fleurs en grappe le long du haut de la tige, ou en bouquet au bout de petits pédoncules
const grappe = (T, r, c, C, n, t0 = .5, o = {}) => (p, x, y, a, at) => { for (let i = 0; i < n; i++) { const t = t0 + (1 - t0) * i / (n - 1), [X, Y, A] = at(t), s = o.cote || (i % 2 ? 1 : -1), z = 1 - (o.dim ?? .4) * i / n, [U, V] = p.va(X, Y, A + s * (o.a ?? 58), r * (o.l ?? 1) * z); p.trait([[X, Y], [U, V]], p.e * .9, 'g'); p.fleur(U, V, r * z, T, c, C, o.pend ? -90 + s * (o.pend === 1 ? 0 : o.pend) : A + s * (o.a ?? 58) * .8, o); } };
const bouquet = (T, r, c, C, n, l, eq = 34, o = {}) => (p, x, y, a) => { for (const d of rang(n)) { const [U, V] = p.va(x, y, a - d * eq, l * (1 - .06 * abs(d))); p.trait([[x, y], p.va(x, y, a - d * eq * .7, l * .5), [U, V]], p.e, o.col || 'g'); p.fleur(U, V, r, T, c, C, o.pend ? -90 : a - d * eq, o); } };
const epis = (L, w, c, o = {}) => (p, x, y, a) => p.chaton(x, y, a, L, w, c, o);
Object.assign(Peintre.prototype, {
  tourne(a, f, cx = 50, cy = 50) { const { x, k } = this; x.save(); x.translate(cx * k, cy * k); x.rotate(-rad(a)); x.translate(-cx * k, -cy * k); f(this); x.restore(); return this; },
  touffes(l, c, n = 26, m = 4.2) { for (const [x, y, rx, ry] of l) { this.tache(Array.from({ length: 9 }, (_, i) => [x + rx * cos(i * TAU / 9) * (1 + this.j(.12)), y + ry * sin(i * TAU / 9) * (1 + this.j(.12))]), c, .55, { ton: 0 }); this.touffe(x, y, rx * 1.05, ry * 1.05, n, c, m); } return this; },
  caillou(p, c, o = {}) { this.forme(p, c, { d: 1, ombre: o.ombre ?? 3 }); for (const q of o.aretes || []) this.trait(q, this.e * .9, o.l || this.L, { d: 1 }); return this; },
  grains(n, x, y, rx, ry, c = 'y', r = 1.2) { for (let i = 0; i < n; i++) { const b = this.r() * TAU, d = sqrt(this.r()), u = x + rx * d * cos(b), v = y + ry * d * sin(b); this.trait([[u - r, v + r * .5], [u + r, v - r * .5]], r * 1.3, TEINTES[c][i % 3 ? 1 : 2]); } return this; },
});
