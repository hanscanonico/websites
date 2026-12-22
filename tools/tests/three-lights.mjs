// Takes three true bearings, names each light correctly, marks the crossing, and expects a good fix.
export default async page => {
  await page.click('#start');
  for (let n = 0; n < 3; n++) {
    const id = await page.evaluate(() => {
      const { S } = window.PEEK, used = S.bearings.map(b => b.brg);
      const apart = a => used.length ? Math.min(...used.map(u => { const d = Math.abs(((a - u + 540) % 360) - 180); return Math.min(d, 180 - d); })) : 90;
      const o = S.lights.filter(o => o.seen && o.k > 4 && !S.bearings.some(b => b.was === o.l.id)).sort((a, b) => apart(b.brg) - apart(a.brg))[0];
      S.look = o.brg; S.turn = null; return o.l.id;
    });
    await page.waitForTimeout(250);
    await page.click('.say .act');
    await page.evaluate(id => window.PEEK.pick(id), id);
    await page.click('.say .act');
  }
  await page.evaluate(() => { const { S, tapChart } = window.PEEK; tapChart(S.x + 200, S.y + 100); });
  await page.click('.say .act');
  const text = await page.textContent('#say');
  if (!/navigator’s fix/.test(text)) throw new Error('expected a good fix, got: ' + text);
  if (/took for/.test(text)) throw new Error('a correctly named light was called wrong: ' + text);
};
