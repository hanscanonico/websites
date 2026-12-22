// Counts the ghosts independently, picks people off the disc, adds siblings, and follows one line down.
const need = (ok, what) => { if (!ok) throw new Error(what); };
export default async (page, { w }) => {
  const line = () => page.textContent('#line'), number = async re => +(await line()).match(re)[1].replace(/,/g, '');
  const settle = d => page.waitForFunction(d => window.PEEK.S.view === d, d);
  const ghosts = await page.evaluate(() => { let n = 0; for (let id = 1024; id < 2048; id++) if (!window.PEEK.has(id)) n++; return n; });
  need(ghosts > 480 && ghosts < 620, 'an unlikely number of ghosts: ' + ghosts);
  need(await number(/([\d,]+) of them/) === ghosts, 'the headline disagrees with the simulation');

  // click the middle of somebody's place in the outer ring; the panel must name the right person
  const click = async id => {
    await page.locator('#disc').scrollIntoViewIfNeeded();
    const at = await page.evaluate(id => { const { mid, edge, start, gen, S } = window.PEEK, { cx, cy, R } = mid(), k = gen(id), q = (edge(R, S.view, k - 1) + edge(R, S.view, k)) / 2, a = start(id) + Math.PI / 2 ** k; return { x: cx + q * Math.cos(a), y: cy + q * Math.sin(a) }; }, id);
    await page.locator('#disc').click({ position: at });
    need(await page.evaluate(() => window.PEEK.S.pick) === id, 'clicked ' + id + ' but picked ' + await page.evaluate(() => window.PEEK.S.pick));
    return page.textContent('#whotext');
  };
  const ring = w < 500 ? 8 : 10; // places further out are narrower than a pixel on a phone
  const [ghost, giver] = await page.evaluate(n => { const ids = [...Array(n).keys()].map(i => i + n); return [ids.find(id => !window.PEEK.has(id)), ids.find(id => window.PEEK.has(id))]; }, 2 ** ring);
  need(/None of (her|his) DNA reached you/.test(await click(ghost)), 'a ghost was not reported as one');
  need((await page.locator('#rows li').last().textContent()).endsWith('nothing'), 'a ghost’s line should end in nothing');
  need(/left you (a single piece|\w+ pieces)/.test(await click(giver)), 'a giver was not reported as one');
  need(!(await page.locator('#rows li').last().textContent()).endsWith('nothing'), 'a giver’s line should reach you');
  need(await page.locator('#rows li').count() === ring, 'there should be a row for each generation');

  await page.click('#sib');
  need(await number(/([\d,]+) of them/) < ghosts, 'a sibling should bring some ghosts back');
  await page.click('#more'); await settle(11);
  need(/2,048 ancestors/.test(await line()), 'one step further back should double the tree');
  await page.click('#up-f'); await page.click('#down');
  await page.click('#roll'); await page.click('#other');
  for (let d = 10; d >= 1; d--) { await page.click('#less'); await settle(d); }
  need(/2 ancestors\. Each gave you half/.test(await line()), 'the first generation reads wrong: ' + await line());
  await page.check('input[name=x][value="1"]');
  need(await page.textContent('#xcount') === '89', 'a man’s X should have 89 possible sources');
  need(await page.locator('#table tbody tr').count() === 20, 'the table should list 20 generations');
};
