// Two hundred guineas: open the letter lock with the mouse, file a skeleton key, trip Chubb's detector and then beat it, run along the strip of brass,
// open the pin lock by keyboard with its front on, let the proper keys do their work, and read the list of what was opened.
export const gl = true;
const ok = (v, m) => { if (!v) throw new Error(m); };
export default async (page, { w }) => {
  const text = async s => (await page.textContent(s)).replace(/\s+/g, ' ').trim(), feel = id => text(`#${id} .feel`), act = (id, what) => page.click(`#${id} [data-do=${what}]`), still = () => page.evaluate(() => PEEK.still());
  const spot = (id, i) => page.evaluate(([id, i]) => { const b = PEEK.locks[id], r = b.cv.getBoundingClientRect(), p = onscreen(b.shot, b.lock.spot(i), b.cv); return [r.left + p[0], r.top + p[1]]; }, [id, i]);
  const show = async id => { await page.evaluate(i => { document.documentElement.style.scrollBehavior = 'auto'; document.querySelector(`#${i} .stage`).scrollIntoView(); }, id); await page.waitForFunction(i => PEEK.locks[i].near && PEEK.locks[i].shot, id); await still(); };
  // run the pointer along the parts and return the one that won't move
  const stiff = async (id, n, word) => { for (let i = 0; i < n; i++) { await page.mouse.move(...await spot(id, i)); if ((await feel(id)).includes(word)) return i; } throw new Error(`${id}: no part has the strain. ${await feel(id)}`); };
  const pull = async (id, i, dy) => { const [x, y] = await spot(id, i); await page.mouse.move(x, y); await page.mouse.down(); await page.mouse.move(x, y + dy, { steps: 7 }); await page.mouse.up(); };
  const ready = () => page.waitForFunction(() => document.documentElement.dataset.ready === '1'); await ready();
  if (w < 500) { await page.emulateMedia({ reducedMotion: 'reduce' }); await page.reload(); await ready(); } // on the small screen, with nothing moving by itself
  ok(await page.evaluate(() => PEEK.hero.shot && PEEK.hero.cv.width > 60), 'the padlock hangs over the board'); await page.evaluate(() => PEEK.quick());

  await show('letters'); await page.mouse.move(...await spot('letters', 1)); ok((await feel('letters')).startsWith('Put the wire in first'), 'every ring is loose at first'); await act('letters', 'press');
  for (let n = 0, was; n < 4; n++) { const i = await stiff('letters', 4, 'doesn’t wobble'); for (let k = 0; k < 9; k++) { await pull('letters', i, -260); was = await feel('letters'); if (/gave|slides out/.test(was)) break; } ok(/gave|slides out/.test(was), 'the ring gives: ' + was); }
  ok(/^The rod slides out\. That took you \d/.test(await feel('letters')) && await text('#letters [data-do=press]') === 'Lock it again' && await page.isVisible('#letters .seal'), 'the letter lock opens: ' + await feel('letters'));

  await show('wards'); let turns = 0; for (; turns < 14 && !/skeleton key/.test(await feel('wards')); turns++) {
    await act('wards', 'turn'); await page.waitForFunction(() => !PEEK.locks.wards.turning, null, { timeout: 20000 });
    if (turns === 0) { ok(await page.locator('.blank .dent').count() === 2, 'the first ward dents two squares'); const [a] = await page.$$('.blank .dent'); await a.click(); ok(await page.locator('.blank .dent').count() === 1 && await page.locator('.blank .gone').count() === 1, 'a square can be filed by hand'); await page.locator('.blank .dent').focus(); await page.keyboard.press('Enter'); ok(await page.locator('.blank .gone').count() === 2, 'or by keyboard'); }
    else if (await page.isEnabled('#wards [data-do=file]')) await act('wards', 'file');
  }
  ok(/with 24 squares of metal left out of 56/.test(await feel('wards')), 'the skeleton key: ' + await feel('wards')); await act('wards', 'turn'); await page.evaluate(() => { for (const b of document.querySelectorAll('.blank button')) if (b.x === 2) b.click(); }); ok(/filed through it/.test(await feel('wards')), 'a key filed right through is lost');

  await show('levers'); await act('levers', 'press'); const bad = (await stiff('levers', 6, 'doesn’t bounce') + 2) % 6; await pull('levers', bad, -220); ok(/lifted too high/.test(await feel('levers')) && await page.isVisible('#levers [data-do=clear]') && !await page.isVisible('#levers [data-do=press]'), 'a loose lever sets off the detector: ' + await feel('levers'));
  await act('levers', 'clear'); await act('levers', 'press'); for (let n = 0; n < 6; n++) { const i = await stiff('levers', 6, 'doesn’t bounce'); for (let k = 0; k < 3 && !/gave|draws back/.test(await feel('levers')); k++) await pull('levers', i, -160); } ok(/^The bar slides into six slots/.test(await feel('levers')), 'the detector lock opens: ' + await feel('levers'));

  await show('slides'); await act('slides', 'press'); const strip = await page.locator('.strip').boundingBox(), scratches = () => page.locator('.strip i').evaluateAll(a => a.filter(e => +e.style.getPropertyValue('--d') > .1).length);
  const state = () => page.evaluate(() => { const b = PEEK.locks.slides, h = b.hold, r = document.querySelector('.strip').getBoundingClientRect(); return JSON.stringify({ at: b.lock.at, stiff: h.stiff, strip: [r.left, r.top].map(Math.round), says: b.el.querySelector('.feel').textContent, selected: getSelection().toString() }); });
  for (let n = 0; n < 2; n++) { // the second time, wait with the button down: a browser that thinks it is dragging text would start then
    await page.mouse.move(strip.x + 4, strip.y + 20); await page.mouse.down(); ok(/^This slide/.test(await feel('slides')), 'touching the strip is felt at once: ' + await state()); await page.waitForTimeout(n * 350); let i = 0; for (; i < 18; i++) { await page.mouse.move(strip.x + (i + .5) * strip.width / 18, strip.y + 20); if (/doesn’t rattle/.test(await feel('slides'))) break; } await page.mouse.up(); ok(i < 18, 'one slide has the strain: ' + await state()); await page.focus('#slides canvas'); for (let k = 0; k < 26 && !/caught/.test(await feel('slides')); k++) await page.keyboard.press('ArrowDown'); ok(/caught/.test(await feel('slides')), 'it catches: ' + await feel('slides')); }
  await still(); ok(await scratches() === 2, 'two depths are scratched on the strip'); await act('slides', 'press'); await still(); ok(await scratches() === 2, 'and they stay when the barrel is let go'); await act('slides', 'press');
  await page.evaluate(() => { const b = PEEK.locks.slides, h = b.hold; for (let n = 0; n < 60 && !h.open; n++) { b.turnTo(h.stiff); b.push((h.gate[h.stiff] - h.pos[h.stiff]) / .55 * 1.02); } }); ok(/^All eighteen notches are level/.test(await feel('slides')), 'the lock in the window opens: ' + await feel('slides'));

  await show('pins'); await act('pins', 'cover'); await act('pins', 'press'); await page.focus('#pins canvas'); for (let n = 0; n < 5; n++) { for (let k = 0; k < 4; k++) await page.keyboard.press('ArrowLeft'); for (let k = 0; k < 5 && !/doesn’t bounce/.test(await feel('pins')); k++) await page.keyboard.press('ArrowRight'); for (let k = 0; k < 24 && !/clicked|barrel turns/.test(await feel('pins')); k++) await page.keyboard.press('ArrowUp'); }
  ok(/^Five cuts in a row, and the barrel turns\. That took you/.test(await feel('pins')), 'the pin lock opens by keyboard: ' + await feel('pins'));
  const rows = await page.locator('#opened tbody tr').allTextContents(); ok(rows.length === 5 && !rows.some(r => /Not yet/.test(r)) && /with the cover on/.test(rows[4]) && !/cover on/.test(rows[2]), 'the list: ' + rows.join(' | '));
  for (const id of ['pins', 'levers', 'slides', 'letters']) { await show(id); await act(id, 'key'); await page.waitForFunction(i => PEEK.locks[i].hold.open, id, { timeout: 20000 }); ok(!/took you/.test(await feel(id)), 'the proper key is not a time'); } ok(await page.getAttribute('#pins [data-do=cover]', 'aria-pressed') === 'false', 'the key takes the front off');
  await page.click('#copy'); await page.waitForFunction(() => document.getElementById('copy').textContent === 'Copied', null, { timeout: 4000 }); await page.click('#forget'); ok(!await page.locator('.seal').count() && (await page.locator('#opened tbody').textContent()).match(/Not yet/g).length === 5, 'the times can be cleared');
};
