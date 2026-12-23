// Au fil de l'eau, against its real service with rivers that stand still: the picture for the gallery, a boat of the house, the whole voyage, nine folds and a launch
// on the Tarn, the same boat the next day, the map, a boat nobody knows, a service that has had enough, and the page without its service.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { load } from '../../server/boats/data.mjs';
import { index } from '../../server/boats/journey.mjs';
import { Water } from '../../server/boats/water.mjs';
import { Fleet } from '../../server/boats/fleet.mjs';
import { serve, house } from '../../server/boats/server.mjs';

const ok = (v, m) => { if (!v) throw new Error(m); }, HOUR = 36e5, began = Date.now(), NOON = Date.parse('2026-06-14T10:00:00Z'); // in Paris
let later = 0; const clock = () => NOON + Date.now() - began + later;
const R = index(load(new URL('../../server/boats/data/rivers.bin.br', import.meta.url))), water = new Water(R), fleet = new Fleet(R, water, path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'boats-')), 'boats.json'));
const read = more => water.take(R.gauges.map((g, k) => [g.code, g.mean * more * (.6 + k % 5 * .2), clock() - HOUR]), clock()); read(1); for (let lat = 42; lat < 52; lat++) for (let lon = -5; lon < 10; lon++) water.weather.push({ lat, lon, get t() { return clock(); }, name: 'Test', temp: 21, wind: 2, from: 270, clouds: .3, fall: null, heavy: 0, storm: false, see: null });
house(R, fleet, NOON - 30 * HOUR); fleet.moveAll(clock());
const server = serve({ R, water, fleet, clock }).listen(0, '127.0.0.1'); await new Promise(go => server.on('listening', go));

export const before = page => page.route('https://sites.vantage-ledger.com/boats/**', async r => {
  const q = r.request(), a = await fetch(`http://127.0.0.1:${server.address().port}${new URL(q.url()).pathname.replace('/boats', '')}`, { method: q.method(), body: q.postData() ?? undefined, headers: { 'accept-encoding': 'identity' } });
  await r.fulfill({ status: a.status, headers: { 'content-type': 'application/json', 'access-control-allow-origin': '*' }, body: await a.text() }).catch(() => { /* the page has left */ });
});

export default async (page, { w }) => {
  read(1); // the same water for every width; each run ends two days later, at noon again
  const text = async (s, p = page) => (await p.textContent(s)).replace(/\s+/g, ' ').trim(), until = async (f, what, arg, p = page) => { try { await p.waitForFunction(f, arg, { timeout: 40000 }); } catch { throw new Error(`${what}; the page says: ${await text('#state', p)}`); } };
  const ready = (p = page) => until(() => document.documentElement.dataset.ready === '1', 'the page begins', null, p), says = (s, re, what, p = page) => until(([s, re]) => new RegExp(re).test(document.querySelector(s).textContent.replace(/\s+/g, ' ')), what, [s, re.source], p);
  const colours = s => page.evaluate(s => { const c = document.querySelector(s), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, seen = new Set(); for (let i = 0; i < d.length; i += 4 * 61) seen.add(d[i] >> 4 << 8 | d[i + 1] >> 4 << 4 | d[i + 2] >> 4); return seen.size; }, s), to = s => page.evaluate(s => document.querySelector(s).scrollIntoView({ behavior: 'instant' }), s);
  await ready(); ok(await page.evaluate(() => window.PEEK && App.still && App.mode === 'look' && Math.abs(Service.now() - EXAMPLE.boat.now) < 60e3), 'the picture for the gallery stands still'); ok(await colours('#scene') > 60, 'and is painted'); ok(/^Le Tarn, .*Millau/.test(await text('#state')), 'in Millau: ' + await text('#state'));

  // a boat of the house
  await page.evaluate(() => { history.replaceState(null, '', location.pathname); location.reload(); }); await page.waitForTimeout(300); await ready();
  await says('#state', /^Il (descend|traverse) .+ à [\d,]+ km\/h, .+\. \d+ km depuis son départ le 13 juin\. La mer est encore à \d+ km : il y sera vers le \d+/, 'a boat of the house is on its way'); await says('#tagTime', /^1[2-4] h/, 'with the time in Paris'); ok(await text('#tagSky') === '21 °C, quelques nuages', 'and the weather: ' + await text('#tagSky')); ok(await colours('#scene') > 60, 'the scene is painted');
  const days = await page.evaluate(() => [document.querySelectorAll('#pages li').length, document.querySelectorAll('#pages .today').length, document.querySelectorAll('#pages .past').length]); ok(days[0] > 2 && days[1] === 1 && days[2] > 0, 'the logbook has yesterday, today and the days to come: ' + days);
  await page.click('#play'); const from = await page.evaluate(() => App.at); await until(a => App.mode === 'film' && App.at > a + 5000, 'the voyage plays', from); await page.click('#play'); await page.focus('#river'); await page.keyboard.press('End'); await says('#state', /, voici (la |l’)\S+.*, après \d+ km et \d+ jours\.$/, 'it ends in the sea'); await page.keyboard.press('Home'); await says('#state', /\b0 km depuis le départ/, 'and begins at the start'); await page.click('#live'); await says('#state', /^Il (descend|traverse)/, 'back to the present');
  const stage = () => page.evaluate(() => App.voyage.boat.id), first = await stage(); await page.click('a[href="#carte"]'); await page.waitForTimeout(400); ok(await stage() === first && await page.evaluate(() => document.activeElement.id === 'carte' && !App.loading), 'a link within the page leaves the boat on stage');
  const dates = await page.evaluate(() => [[0, 1], [0, 11], [0, 31], [1, 1]].map(([m, d]) => dayName(Date.UTC(2027, m, d, 12))).join(', ')); ok(dates === 'vendredi 1er janvier, lundi 11 janvier, dimanche 31 janvier, lundi 1er février', 'only the first of a month is “1er”: ' + dates);

  // a sheet, a drawing, nine folds, a river
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' })); await page.click('#fold'); await page.click('#toFold'); await page.click('#foldAll'); await page.waitForTimeout(700); await page.keyboard.press('Escape'); await until(() => !document.querySelector('#shop').open, 'the workshop closes in the middle of a fold'); await page.click('#fold'); ok(await page.evaluate(() => !Workshop.busy && Workshop.k === 0), 'and opens again as new');
  await page.locator('#sheets input').nth(3).check({ force: true }); const box = await page.locator('#table').boundingBox(), cx = box.x + box.width / 2, cy = box.y + box.height / 2; await page.mouse.move(cx - 20, cy); await page.mouse.down(); await page.mouse.move(cx + 30, cy - 30, { steps: 5 }); await page.mouse.up(); ok(await page.evaluate(() => Workshop.strokes.length) === 1, 'one can draw on the sheet');
  await page.click('#toFold'); await page.waitForTimeout(100); const path_ = await page.evaluate(() => { const v = Workshop.camera(), r = document.querySelector('#table').getBoundingClientRect(), f = Workshop.grips(DRAGS[0]).at(-1); return [0, .2, .4, .6, .8].map(t => { const q = Workshop.put(f(t), v); return [q[0] + r.left, q[1] + r.top]; }); });
  await page.mouse.move(...path_[0]); await page.mouse.down(); for (const q of path_) await page.mouse.move(...q, { steps: 3 }); await page.mouse.up(); await until(() => Workshop.k === 1 && !Workshop.busy, 'the first fold is made by hand'); await page.click('#foldAll'); await until(() => Workshop.k === 9 && !Workshop.busy, 'the other eight by themselves'); await page.click('#toWater');
  await page.selectOption('#boatName', { index: 7 }); const [called, name] = await page.evaluate(() => [+$('#boatName').value, BOATS[+$('#boatName').value]]); await page.fill('#where', 'millau'); await page.click('#whereForm button'); await until(() => document.querySelectorAll('#found .streams button').length > 2, 'rivers are found near Millau'); await page.locator('#found .streams button', { hasText: 'Le Tarn' }).click(); await page.click('#launch');
  await says('#state', /^Il vient de toucher l’eau\. Il descend le Tarn à [\d,]+ km\/h, .*Millau\. La mer est à 5\d\d km/, 'the boat is on the Tarn'); ok(!await page.evaluate(() => $('#shop').open) && await text('#name') === name.replace(/'/g, '’'), 'under its name'); const id = (await page.evaluate(() => location.hash)).slice(3), own = fleet.get(id, clock()); ok(own && own.paper === 3 && own.name === called && !own.house, `the service knows it: ${id} ${JSON.stringify(own)?.slice(0, 120)}`); ok(await page.evaluate(() => Mine.all().length === 1 && Mine.all()[0].art.startsWith('data:image/')), 'the drawing stays in the browser');
  await until(() => document.activeElement.id === 'name', 'its name has the focus'); await until(id => Atlas.boats.some(b => b.id === id), 'its owner sees it on the map', id); ok(/^sur le Tarn, après 0 km$/.test(await text('#own button span span')) && await page.evaluate(async n => (await Service.fleet()).boats.every(b => b[2] !== n), own.n), 'others do not, so close to where it started: ' + await text('#own button span span'));
  const page_ = () => text('#pages .today h3 + p + p'), today = await page_(); later += 26 * HOUR; read(2); await page.evaluate(() => news()); const now = await page.evaluate(() => [document.querySelectorAll('#pages .past').length, Logbook.voyage === App.voyage, App.voyage.boat.speed]); ok(now[0] === 1 && now[1] && await page_() !== today, 'the logbook turns its page at midnight and follows the water: ' + now);

  // the next day
  later += 22 * HOUR; fleet.moveAll(clock()); await page.reload(); await ready(); await says('#since', /^Depuis votre dernière visite, le \d+ juin à 1\d h.*, il a fait \d+ km/, 'the page tells what happened since'); ok(await text('#name') === name.replace(/'/g, '’') && own.m > 20e3, 'to the same boat: ' + own.m); await page.click('#since button'); await until(() => App.mode === 'film', 'and shows it again'); await page.click('#live');

  // the map
  await to('#carte'); await until(() => Atlas.boats.length > 9, 'the boats are on the map'); ok(await page.locator('#own button').count() === 1 && await page.locator('#house button').count() === [...fleet.boats.values()].filter(b => b.house && !b.done).length, `and in the list: ${await text('#own')} / ${await text('#house')}`); ok(await colours('#map') > 40, 'the rivers have their colours'); await page.fill('#seek', 'annecy'); await page.click('#seekForm button'); await until(() => /Méditerranée.*\d+ km, \d+ jours, par le Thiou, le Fier et le Rhône/.test($('#here').textContent.replace(/\s+/g, ' ')), 'Annecy looks towards the Rhône');
  await page.click('#here .acts .plain'); await until(() => App.mode === 'film' && /^Du Thiou à la mer$/.test($('#name').textContent), 'its way to the sea can be watched first');

  // things that go wrong, on a page of their own: the browser complains about them
  const other = await page.context().newPage(), url = page.url().replace(/#.*/, ''); await before(other); await other.goto(url + '#b=AAAAAAAAAAAA'); await ready(other); await says('#toast', /^Ce bateau n’existe pas/, 'an unknown boat is unknown', other); await says('#state', /^Il descend/, 'and another one is shown', other);
  await other.route('https://sites.vantage-ledger.com/boats/boat/**', r => r.fulfill({ status: 429, headers: { 'access-control-allow-origin': '*' }, contentType: 'application/json', body: '{"error":"too-many"}' })); const kept = await other.evaluate(() => App.voyage.boat.id); await other.evaluate(() => document.querySelectorAll('#house button')[3].click()); await says('#toast', /^Trop de demandes aujourd’hui/, 'a service that has had enough says so', other); ok(await other.evaluate(() => !App.loading && App.voyage.boat.id) === kept, 'and the boat on stage stays there');
  await other.unrouteAll({ behavior: 'ignoreErrors' }); await other.route('https://sites.vantage-ledger.com/boats/**', r => r.abort()); await other.goto('about:blank'); await other.goto(url); await ready(other); await says('#toast', /^Le service des bateaux ne répond pas/, 'without the service the page says so', other); await says('#state', /^Le Tarn/, 'and shows a voyage worked out before', other);
  await other.unrouteAll({ behavior: 'ignoreErrors' }); await before(other); await other.evaluate(() => news()); await says('#state', /^Il (descend|traverse)/, 'until the service is back', other); await other.close();
};
