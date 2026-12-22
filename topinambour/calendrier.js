'use strict';
/* L'année commence à minuit, le jour où tombe l'équinoxe d'automne à l'Observatoire de Paris (décret du 4 frimaire an II).
   Un chiffre par an de 1792 à 2100 : 2 pour le 22 septembre, 3 pour le 23, 1 pour le 21, 4 pour le 24. */
const EQUINOXES = '222322233334333433333333333333333333333333333333333323332333233323332333233323332233223322332233223322332233334433343334333433343334333433343333333333333333333333333333333333332333233323332333233323332333233322332233223322332233223322332223222322232223222322232223222322222222222222222222222222222222122212222';
const JOUR = 864e5, PREMIERE = 1792, DERNIERE = PREMIERE + EQUINOXES.length - 1;
const utc = (a, m, j) => Date.UTC(a, m - 1, j), nouvelAn = a => utc(a, 9, 20 + +EQUINOXES[a - PREMIERE]);
const aujourdhui = (d = new Date()) => utc(d.getFullYear(), d.getMonth() + 1, d.getDate()); // le jour civil du visiteur
// { an, i } : i va de 0 (1er vendémiaire) à 365 ; null hors du calendrier
function versRepublicain(t) {
  let a = new Date(t).getUTCFullYear(); if (a > DERNIERE) return null; if (a < PREMIERE || t < nouvelAn(a)) a--; if (a < PREMIERE) return null;
  return { an: a - PREMIERE + 1, i: Math.round((t - nouvelAn(a)) / JOUR) };
}
const versGregorien = (an, i) => nouvelAn(an + PREMIERE - 1) + i * JOUR;
const sextile = an => an + PREMIERE <= DERNIERE && nouvelAn(an + PREMIERE) - nouvelAn(an + PREMIERE - 1) === 366 * JOUR;
const DECADE = ['primedi', 'duodi', 'tridi', 'quartidi', 'quintidi', 'sextidi', 'septidi', 'octidi', 'nonidi', 'décadi'];
const MOIS_GREGORIENS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const premier = j => j === 1 ? '1er' : String(j), S = '\u00a0';
const dateGregorienne = (t, annee = true) => { const d = new Date(t); return premier(d.getUTCDate()) + S + MOIS_GREGORIENS[d.getUTCMonth()] + (annee ? S + d.getUTCFullYear() : ''); };
const dateRepublicaine = (i, an) => i > 359 ? `${i > 360 ? i - 359 + 'e' : '1er'}${S}jour complémentaire${an ? ` de l’an${S}${an}` : ''}` : `${premier(i % 30 + 1)}${S}${MOIS[Math.floor(i / 30)][0].toLowerCase()}${an ? ` an${S}${an}` : ''}`;
// la journée de dix heures de cent minutes de cent secondes
function heureDecimale(d = new Date()) { const f = (d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds() + d.getMilliseconds() / 1000) / 86400, s = Math.floor(f * 1e5); return { f, h: Math.floor(s / 1e4), m: Math.floor(s / 100) % 100, s: s % 100 }; }
