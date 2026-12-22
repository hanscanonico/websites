// Treble's going: ring a touch a little late, solve the puzzle with its own buttons, follow a method, add bells up to twelve.
const ok = (v, m) => { if (!v) throw new Error(m); };
export default async (page, { w }) => {
  await page.waitForFunction(() => document.documentElement.dataset.ready === '1');
  const text = async s => (await page.textContent(s)).replace(/\s+/g, ' ').trim();
  // every method comes home without repeating a row, and no bell ever moves more than one place
  const wrong = await page.evaluate(() => Object.entries(METHODS).filter(([, m]) => { const { rows } = course(m), all = [rounds(m.n), ...rows]; return !isTrue(rows) || rows.at(-1).join() !== rounds(m.n).join() || all.some((r, i) => i && r.some((b, p) => Math.abs(p - all[i - 1].indexOf(b)) > 1)); }).map(([id]) => id));
  ok(!wrong.length, 'methods that do not work: ' + wrong);
  ok(await page.evaluate(() => { const [r, g, b] = tower.x.getImageData(Math.round(tower.w * tower.k / 2) - 3, Math.round((tower.y2 + 60) * tower.k), 1, 1).data; return r > 190 && b < 110 && g > 110; }), 'the ringing room is painted');
  // rounds, quickly: 25 ms late every time, and the fifth blow left out
  await page.evaluate(() => { window.PEEK_PACE = 110; }); await page.click('#ask .main');
  await page.evaluate(() => { const g = PEEK.ring, go = () => { if (PEEK.ring !== g || g.mine >= g.rows.length) return; if (g.mine !== 4 && g.clock() >= g.due(g.mine, g.me) + .025) dispatchEvent(new KeyboardEvent('keydown', { key: ' ' })); setTimeout(go, 3); }; go(); });
  await page.waitForTimeout(1500); const pad = await page.locator('#pull').boundingBox(), tall = await page.evaluate(() => innerHeight); ok(pad.height >= 44 && pad.y + pad.height <= tall, 'the place to tap is on screen'); ok(/Treble|Look to|gone/.test(await text('#call')), 'the calls are shown');
  await page.waitForFunction(() => !document.getElementById('end').hidden, null, { timeout: 25000 });
  const v = await page.evaluate(() => PEEK.last); ok(v.n === 14 && v.missed >= 1 && v.missed <= 4 && v.fine + v.fair >= 9 && v.mean > .01 && v.mean < .09, 'the score: ' + JSON.stringify(v)); ok((await text('#end-title')).startsWith(`${v.fine + v.fair} of 14`), 'the score is told');
  await page.click('#choose'); await page.click('#listen'); await page.waitForTimeout(400); await page.keyboard.press('Escape'); ok(await page.evaluate(() => !PEEK.job && !document.getElementById('ask').hidden), 'Escape stops the ringing');
  // the puzzle, played with its buttons all the way round
  await page.click('#swaps button:nth-child(1)'); ok(await page.isDisabled('#swaps button:nth-child(1)'), 'swapping straight back would repeat a row'); await page.click('#clear');
  const taps = await page.evaluate(() => { const all = [rounds(4), ...PLAIN_1668]; return PLAIN_1668.map((r, i) => SWAPS.findIndex(([c]) => key(change(all[i], c)) === key(r)) + 1); });
  for (const t of taps) await page.click(`#swaps button:nth-child(${t})`); ok(/^All 24, and home again/.test(await text('#count')), 'the puzzle can be finished: ' + await text('#count'));
  await page.click('#undo'); ok(/^All 24\. One more/.test(await text('#count')), 'one can be taken back');
  // the printed line
  await page.selectOption('#method', 'cambridge8'); ok(await page.locator('#leads svg').count() === 7, 'Cambridge Major has seven leads'); const lead = page.locator('#leads svg').first(), q = await lead.boundingBox(), was = await page.evaluate(() => PEEK.lineOf.bell);
  await lead.click({ position: { x: q.width * 2.5 / 8, y: 9 } }); ok(was === 5 && await page.evaluate(() => PEEK.lineOf.bell) === 3, 'picking a bell follows it');
  await page.click('#hear-line'); await page.waitForTimeout(900); ok(await page.locator('#leads circle[visibility=visible]').count() === 1, 'a mark shows the blow being heard'); await page.click('#hear-line');
  for (let n = 5; n < 13; n++) await page.click('#more'); ok(/479,001,600/.test(await text('#all-title')) && /32\.5 years/.test(await text('#all-time')) && await page.isDisabled('#more'), 'twelve bells');
};
