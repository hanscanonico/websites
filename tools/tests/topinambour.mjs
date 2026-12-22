// Le jour du topinambour : on cherche une date, on ouvre une fiche, on se promène au clavier.
const ok = (v, m) => { if (!v) throw new Error(m); };
export default async (page, { w }) => {
  await page.waitForFunction(() => document.documentElement.dataset.pret === '1');
  const texte = async s => (await page.textContent(s)).replace(/\s+/g, ' '), pile = await page.evaluate(() => PEEK.montre.i);
  ok(pile === 42 && /13 brumaire an 235/.test(await texte('#cartel-date')) && /topinambour/.test(await texte('#cartel-date')), 'le jour de test est celui du topinambour');
  // des dates connues : fondation, 9 thermidor, 18 brumaire, fin du calendrier, et le jour qui n'existe que les années sextiles
  const dates = await page.evaluate(() => [[1792, 9, 22], [1794, 7, 27], [1799, 11, 9], [1805, 12, 31], [1795, 9, 22], [1792, 9, 21], [2000, 1, 1]].map(d => { const r = PEEK.versRepublicain(PEEK.utc(...d)); return r ? `${r.an}/${r.i}` : 'rien'; }));
  ok(dates.join(' ') === '1/0 2/308 8/47 14/99 3/365 rien 208/100', 'dates connues : ' + dates.join(' '));
  const chercher = async (j, m, a) => { await page.fill('#j', String(j)); await page.selectOption('#m', String(m)); await page.fill('#a', String(a)); await page.click('#naissance button[type=submit]'); };
  await chercher(31, 2, 1990); ok(/n’existe pas/.test(await texte('#refus')), 'le 31 février est refusé');
  await chercher(3, 5, 1700); ok(/1792/.test(await texte('#refus')), 'une date trop ancienne est refusée');
  await chercher(14, 7, 1990); ok(/25 messidor an 198/.test(await texte('#cartel-date')) && /pintade/.test(await texte('#cartel-date')) && !(await texte('#refus')).trim(), 'le 14 juillet 1990 est le jour de la pintade');
  // le tableau est vraiment peint
  ok(await page.evaluate(() => { const c = document.getElementById('peinture'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 3; i < d.length; i += 4) n += d[i] > 40; return n / (d.length / 4); }) > .1, 'le grand carreau est vide');
  await page.click('#voir'); await page.waitForFunction(() => { const c = document.activeElement.firstChild; return c && c.width === c.height; }, null, { timeout: 15000 });
  ok(await page.evaluate(() => document.activeElement.dataset.i === '294'), 'le carreau trouvé reçoit le focus');
  await page.keyboard.press('ArrowRight'); ok(await page.evaluate(() => document.activeElement.dataset.i === '295'), 'la flèche passe au carreau suivant');
  await page.keyboard.press('Enter'); ok(await page.evaluate(() => document.getElementById('fiche').open) && await texte('#fiche-nom') === 'Sauge', 'la fiche s’ouvre');
  await page.click('#apres'); ok(await texte('#fiche-nom') === 'Ail', 'jour suivant');
  await page.click('#fermer'); ok(await page.evaluate(() => !document.getElementById('fiche').open && document.activeElement.dataset.i === '296'), 'la fiche se ferme et rend le focus');
  await page.waitForFunction(() => PEEK.peints() === 366, null, { timeout: 20000 }); // tout le mur se peint au repos
  ok(await page.evaluate(() => PEEK.image(42).width) === 1200, 'le carreau à enregistrer');
  ok(/4\s?h\s?50/.test(await texte('#heure')), 'il est 4 h 50 à l’heure décimale');
};
