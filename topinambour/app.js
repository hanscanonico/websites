'use strict';
const $ = id => document.getElementById(id), el = (n, c, t) => { const e = document.createElement(n); if (c) e.className = c; if (t !== undefined) e.textContent = t; return e; };
const TEST = location.hash === '#peek', CALME = TEST || matchMedia('(prefers-reduced-motion: reduce)').matches;
const maintenant = () => TEST ? new Date(2026, 10, 4, 10, 48, 0) : new Date(); // en test, on est toujours le 13 brumaire
const nettete = () => Math.min(2, window.devicePixelRatio || 1);

let auj = versRepublicain(aujourdhui(maintenant())), AN = auj ? auj.an : 235, montre = null; // montre : le jour peint à l'entrée

/* ---- le mur de l'année ---- */
const slug = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').replace(/[^a-z]+/g, '-'), CASES = [];
for (const [m, [nom, sens]] of MOIS.entries()) {
  const s = el('section', `mois grille ${saison(m * 30)}`), t = el('div', 'mois-titre'), h = el('h3', '', nom), jours = JOURS.filter(j => j.m === m); s.id = 'mois-' + slug(nom); h.id = 'titre-' + m; s.setAttribute('aria-labelledby', h.id);
  t.append(h, el('p', '', sens[0].toUpperCase() + sens.slice(1)), el('p', 'du', m > 11 ? `Du ${dateGregorienne(versGregorien(AN, 360), false).split(/\s/)[0]} au ${dateGregorienne(versGregorien(AN, sextile(AN) ? 365 : 364), false)}` : `Du ${dateGregorienne(versGregorien(AN, m * 30), false)} au ${dateGregorienne(versGregorien(AN, m * 30 + 29), false)}`)); s.append(t);
  for (const j of jours) {
    const b = el('button', 'jour' + (j.nom.length > 13 ? ' long' : '')); b.type = 'button'; b.dataset.i = j.i; b.tabIndex = j.j === 1 ? 0 : -1; b.setAttribute('aria-label', `${j.nom}, ${dateRepublicaine(j.i)}`);
    b.append(el('canvas'), el('span', 'nom', j.nom)); CASES[j.i] = b; s.append(b);
  }
  $('annee').append(s);
  const a = el('a', '', m > 11 ? 'Fêtes' : nom); a.href = '#' + s.id; $('sommaire').append(a);
}
{ const lu = el('span', 'lu'); lu.id = 'lu'; $('regle').append(lu, ...DECADE.map((d, i) => { const s = el('span', '', d); s.append(el('small', '', `${i + 1}, ${i + 11}, ${i + 21}`)); return s; })); }
const lire = i => { $('lu').replaceChildren(dateRepublicaine(i), el('small', '', dateGregorienne(versGregorien(AN, Math.min(i, sextile(AN) ? 365 : 364))))); };

/* On ne peint que ce qui approche de l'écran, quelques carreaux par image. */
const file = new Set(); let enTrain = false, cote = 0;
const taille = () => Math.round((cote - 2) * nettete()), fait = b => b.firstChild.width === taille();
const proche = l => { const y = scrollY + innerHeight / 2; let v = null, d = 1e9; for (const b of l) { const e = Math.abs(b.y - y); if (e < d) { d = e; v = b; } } return v; }; // le plus près du milieu de l'écran
function cuireCase(b) { file.delete(b); if (fait(b)) return; const c = b.firstChild, T = taille(); c.width = c.height = T; carreau(c.getContext('2d', { willReadFrequently: true }), T, +b.dataset.i, { nom: 1 }); }
function peindreFile() {
  const t = performance.now(); while (file.size && performance.now() - t < 14) cuireCase(proche(file));
  if (file.size) requestAnimationFrame(peindreFile); else { enTrain = false; auRepos(); }
}
const demander = b => { if (fait(b)) return; file.add(b); if (!enTrain) { enTrain = true; requestAnimationFrame(peindreFile); } };
// quand rien ne presse, on avance le reste du mur, pour qu'il soit prêt où qu'on aille
let repos = false; const oisif = window.requestIdleCallback ? f => requestIdleCallback(f, { timeout: 1500 }) : f => setTimeout(() => f({ timeRemaining: () => 10 }), 70);
function auRepos() {
  if (repos) return; repos = true;
  oisif(d => { repos = false; if (enTrain) return; let b; do { b = proche(CASES.filter(b => !fait(b))); if (b) cuireCase(b); } while (b && d.timeRemaining() > 9); if (b) auRepos(); });
}
const guet = new IntersectionObserver(l => { for (const e of l) { e.target.vu = e.isIntersecting; if (e.isIntersecting) demander(e.target); else file.delete(e.target); } }, { rootMargin: '500px 0px' });

/* le motif du mur blanc : vingt-quatre carreaux un peu différents, et leurs joints */
function murBlanc() {
  const d = nettete(), T = Math.round(cote * d), c = el('canvas'), r = hasard(1793); c.width = 6 * T; c.height = 4 * T; const x = c.getContext('2d');
  for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) email(x, i * T, j * T, T, r);
  x.fillStyle = '#c9d3de'; const e = Math.max(1, Math.round(d)); for (let i = 0; i <= 6; i++) x.fillRect(i * T - e, 0, 2 * e, 4 * T); for (let j = 0; j <= 4; j++) x.fillRect(0, j * T - e, 6 * T, 2 * e);
  $('mur').style.setProperty('--carreaux', `url(${c.toDataURL()})`);
}
// un bloc de texte occupe toujours un nombre entier de rangées de carreaux
function rangs() { for (const e of document.querySelectorAll('.idee, .cartel, .mode, .sommaire')) { e.style.gridRowEnd = ''; e.style.alignSelf = 'start'; const n = Math.max(e.classList.contains('cartel') ? 2 : 1, Math.ceil((e.scrollHeight - 3) / cote)); e.style.alignSelf = ''; e.style.gridRowEnd = 'span ' + n; } for (const b of CASES) b.y = b.getBoundingClientRect().top + scrollY + cote / 2; }
function mesurer() {
  const c = CASES[0].offsetWidth; if (!c || Math.abs(c - cote) < 1) return; cote = c; murBlanc(); rangs();
  for (const b of CASES) if (b.vu) demander(b);
  if (montre) peindreEntree(0); assiette();
}

/* ---- l'entrée : le jour peint sur cinq carreaux de côté ---- */
function peindreEntree(duree) { const c = $('peinture'); return peindre(c, Math.round(c.offsetWidth * nettete()), montre.i, { duree: CALME ? 0 : duree }); }
function presenter(t, an, i, perso) {
  const j = JOURS[i]; montre = { t, an, i, perso };
  $('cartel-date').textContent = perso ? `Le ${dateGregorienne(t)} était le ${dateRepublicaine(i, an)}, jour ${j.de}.` : `Aujourd’hui, ${dateRepublicaine(i, an)}, c’est le jour ${j.de}.`;
  $('cartel-note').textContent = j.note; $('retour').hidden = !perso; $('peinture').setAttribute('aria-label', `Carreau peint : ${j.nom}`);
  document.querySelector('.jour.vous')?.classList.remove('vous'); if (perso) CASES[i].classList.add('vous');
  rangs(); return peindreEntree(perso ? 2600 : 2200);
}
const presenterAujourdhui = () => auj ? presenter(aujourdhui(maintenant()), auj.an, auj.i, false) : presenter(versGregorien(235, 42), 235, 42, false);
$('naissance').addEventListener('submit', e => {
  e.preventDefault(); const j = +$('j').value, m = +$('m').value, a = +$('a').value, dire = (t, c) => { $('refus').textContent = t; if (c) $(c).focus(); };
  if (!(j >= 1 && j <= 31) || !Number.isInteger(j)) return dire('Il manque le jour, de 1 à 31.', 'j');
  if (!m) return dire('Il manque le mois.', 'm');
  if (!Number.isInteger(a) || a < 1000) return dire('Il manque l’année, en quatre chiffres.', 'a');
  const t = utc(a, m, j); if (new Date(t).getUTCDate() !== j) return dire(`Le ${j} ${MOIS_GREGORIENS[m - 1]} ${a} n’existe pas.`, 'j');
  const r = versRepublicain(t); if (!r) return dire(a > 1900 ? `Ce mur s’arrête en ${DERNIERE}.` : 'Le calendrier commence le 22 septembre 1792.', 'a');
  dire(''); document.activeElement.blur(); presenter(t, r.an, r.i, true);
  const c = $('tableau').getBoundingClientRect(); if (c.top < 0 || c.bottom > innerHeight) $('tableau').scrollIntoView({ block: 'center' });
});
$('retour').addEventListener('click', () => { $('naissance').reset(); presenterAujourdhui(); });
$('voir').addEventListener('click', () => { const b = CASES[montre.i]; b.scrollIntoView({ block: 'center' }); b.focus({ preventScroll: true }); lire(montre.i); });

/* ---- la fiche ---- */
let ouvert = 0;
function ouvrir(i) {
  const j = JOURS[i], an = i === 365 && !sextile(AN) ? null : AN; ouvert = i;
  $('fiche-date').textContent = dateRepublicaine(i); $('fiche-date').textContent = $('fiche-date').textContent[0].toUpperCase() + $('fiche-date').textContent.slice(1);
  $('fiche-nom').textContent = j.nom; $('fiche-note').textContent = j.note; $('grand').setAttribute('aria-label', `Carreau peint : ${j.nom}`);
  $('fiche-annee').textContent = an ? `En l’an ${an}, ce jour tombe le ${dateGregorienne(versGregorien(an, i))}.` : `Il n’y en a pas en l’an ${AN}. Ce jour n’existe que les années sextiles.`;
  if (!$('fiche').open) $('fiche').showModal();
  peindre($('grand'), Math.round($('grand').offsetWidth * nettete()), i, { fond: 'email', duree: CALME ? 0 : 900 });
  if (!TEST) history.replaceState(null, '', '#' + slug(j.nom));
}
$('annee').addEventListener('click', e => { const b = e.target.closest('.jour'); if (b) ouvrir(+b.dataset.i); });
for (const t of ['pointerover', 'focusin']) $('annee').addEventListener(t, e => { const b = e.target.closest('.jour'); if (b) lire(+b.dataset.i); });
$('annee').addEventListener('keydown', e => { // les flèches passent d'un carreau à l'autre
  const b = e.target.closest('.jour'); if (!b) return; const n = Math.round(b.parentElement.clientWidth / cote) > 9 ? 10 : Math.floor(b.parentElement.clientWidth / cote), d = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: n, ArrowUp: -n }[e.key]; if (!d) return;
  const v = CASES[+b.dataset.i + d]; if (!v) return; e.preventDefault(); v.focus();
});
const tourner = d => ouvrir((ouvert + d + 366) % 366);
$('avant').addEventListener('click', () => tourner(-1)); $('apres').addEventListener('click', () => tourner(1)); $('fermer').addEventListener('click', () => $('fiche').close());
$('fiche').addEventListener('keydown', e => { if (e.key === 'ArrowLeft') tourner(-1); if (e.key === 'ArrowRight') tourner(1); });
$('fiche').addEventListener('click', e => { if (e.target === $('fiche')) $('fiche').close(); });
$('fiche').addEventListener('close', () => { const b = CASES[ouvert]; b.focus({ preventScroll: true }); if (!TEST) history.replaceState(null, '', location.pathname + location.search); });
function image(i) { // le carreau à garder, avec son nom peint dessus
  const T = 1200, c = el('canvas'); c.width = c.height = T; const x = c.getContext('2d'); carreau(x, T, i, { nom: 1 });
  x.fillStyle = TEINTES[TEINTES.L][2]; x.textAlign = 'center'; x.font = `112px 'Jacques Francois', serif`; const l = x.measureText(JOURS[i].nom).width; if (l > 900) x.font = `${112 * 900 / l}px 'Jacques Francois', serif`;
  x.fillText(JOURS[i].nom, T / 2, 1062); x.font = `50px 'Jacques Francois', serif`; x.fillText(dateRepublicaine(i), T / 2, 1140); return c;
}
$('garder').addEventListener('click', () => image(ouvert).toBlob(b => { const a = el('a'); a.href = URL.createObjectURL(b); a.download = `${slug(JOURS[ouvert].nom)}.png`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4e3); }));

/* ---- l'horloge ---- */
function assiette() { // une assiette à cadran : dix heures en haut, cinq en bas
  const c = $('assiette'), T = Math.round(c.offsetWidth * nettete()); if (!T) return; c.width = c.height = T; const x = c.getContext('2d'), k = T / 200, couche = el('canvas'); couche.width = couche.height = T; TEINTES = GAMMES.printemps;
  const bord = () => { x.beginPath(); for (let i = 0; i <= 240; i++) { const a = i / 240 * TAU, r = (96 + 2.2 * Math.abs(Math.sin(a * 5))) * k; x.lineTo(T / 2 + r * Math.cos(a), T / 2 + r * Math.sin(a)); } x.closePath(); };
  x.save(); bord(); x.clip(); email(x, 0, 0, T, hasard(10)); const g = x.createRadialGradient(T / 2, T / 2, 62 * k, T / 2, T / 2, 98 * k); g.addColorStop(0, 'rgba(90,110,150,0)'); g.addColorStop(.08, 'rgba(90,110,150,.22)'); g.addColorStop(.3, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(90,110,150,.12)'); x.fillStyle = g; x.fillRect(0, 0, T, T);
  const p = new Peintre(couche.getContext('2d'), T, 10), q = (a, r) => [50 + r / 2 * Math.cos(rad(a)), 50 - r / 2 * Math.sin(rad(a))], cercle = (r, w, cl) => p.trait(Array.from({ length: 61 }, (_, i) => q(i * 6 + 90, r)), w, cl, { plein: 1, d: 1 });
  cercle(94, .9, 'b'); cercle(66, .7, 'b'); cercle(63.6, .35, 'b');
  for (let i = 0; i < 100; i++) if (i % 10) p.trait([q(90 - i * 3.6, 63.6), q(90 - i * 3.6, i % 5 ? 60.6 : 58.6)], .4, 'b', { d: 1, plein: 1 });
  for (let i = 0; i < 10; i++) { const a = 90 - i * 36 - 18; for (const s of [1, -1]) { p.trait([q(a, 78), q(a + s * 6, 82 - s * 3), q(a + s * 11, 79)], .7, 'g'); p.feuille(...q(a + s * 5, 81), a + s * 62, 4.2, 'o', 'g', { nerf: 0, c: 0 }); p.feuille(...q(a + s * 9, 80), a + s * 100, 4.2, 'o', 'g', { nerf: 0, c: 0 }); } p.fleur(...q(a, 80), 3.6, 'd', 'y', 'o', a, { n: 9, k: .2 }); }
  p.fleur(50, 50, 9, 'd', 'l', 'y', 90, { n: 14, k: .13, c: .4 });
  const y = couche.getContext('2d'); y.fillStyle = TEINTES.b[2]; y.textAlign = 'center'; y.textBaseline = 'middle'; y.font = `${19 * k}px 'Jacques Francois', serif`; for (let i = 1; i <= 10; i++) { const [u, v] = q(90 - i * 36, 48); y.fillText(i, u * 2 * k, v * 2 * k + k); }
  cuire(x, T, couche); x.restore(); x.save(); bord(); x.strokeStyle = 'rgba(40,64,130,.55)'; x.lineWidth = 1.2 * k; x.stroke(); x.restore();
}
function tic() {
  const n = maintenant(), t = heureDecimale(n), d = v => String(v).padStart(2, '0'); $('heures').setAttribute('transform', `rotate(${t.f * 360})`); $('minutes').setAttribute('transform', `rotate(${t.f * 3600})`); $('secondes').setAttribute('transform', `rotate(${t.s * 3.6})`);
  const txt = `Il est ${t.h}\u00a0h\u00a0${d(t.m)} en temps décimal, soit ${n.getHours()}\u00a0h\u00a0${d(n.getMinutes())}.`; if ($('heure').textContent !== txt) $('heure').textContent = txt;
}

/* ---- c'est parti ---- */
document.fonts.load("20px 'Jacques Francois'", 'é10').catch(() => {}).then(() => {
  mesurer(); for (const b of CASES) guet.observe(b); presenterAujourdhui(); lire(montre.i); assiette(); tic(); if (!TEST) setInterval(tic, 216);
  const h = decodeURIComponent(location.hash.slice(1)), v = h && JOURS.find(j => slug(j.nom) === h); if (v) { CASES[v.i].scrollIntoView({ block: 'center' }); ouvrir(v.i); }
  let attente; addEventListener('resize', () => { clearTimeout(attente); attente = setTimeout(mesurer, 180); });
  document.documentElement.dataset.pret = '1';
});
if (TEST) window.PEEK = { get montre() { return montre; }, get ouvert() { return ouvert; }, peints: () => CASES.filter(fait).length, file: () => file.size, image, versRepublicain, utc, auj };
