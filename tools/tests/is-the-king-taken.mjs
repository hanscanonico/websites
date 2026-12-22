// Read the squiggle both ways, check the rules on small positions, play by click, drag and keyboard, then run the experiment.
export default async (page, { w }) => {
  const must = (ok, what) => { if (!ok) throw new Error(what); }, text = s => page.textContent(s), now = () => text('#now');
  const until = async (fn, what, arg) => { try { await page.waitForFunction(fn, arg, { timeout: 15000 }); } catch { throw new Error(`${what}; the page says "${await now()}"`); } };

  // the rules, on positions made for the purpose
  const rules = await page.evaluate(() => {
    const T = Tablut(), out = {}, set = (men, turn) => { const c = new Array(81).fill(0); for (const [r, k, x] of men) c[r * 9 + k] = x; T.start(c, turn); }, M = 1, S = 2, K = 3;
    for (const also of [true, false]) { T.rules({ also, weights: LEARNED.also }); set([[2, 2, K], [2, 1, M], [2, 6, M], [6, 6, S]], 0); out[also ? 'also' : 'except'] = T.play(2, 6, 2, 3).end; set([[2, 2, K], [2, 1, M], [1, 2, M], [3, 2, M], [2, 6, M], [6, 6, S]], 0); out['four' + also] = T.play(2, 6, 2, 3).end; }
    T.rules({ also: true, weights: LEARNED.also });
    set([[4, 4, K], [3, 4, M], [5, 4, M], [4, 0, M], [6, 6, S]], 0); out.three = T.play(4, 0, 4, 3).end; set([[4, 4, K], [3, 4, M], [5, 4, M], [4, 5, M], [4, 0, M], [6, 6, S]], 0); out.castle = T.play(4, 0, 4, 3).end;
    set([[4, 5, K], [3, 5, M], [5, 5, M], [4, 8, M], [6, 6, S]], 0); out.beside = T.play(4, 8, 4, 6).end; set([[4, 5, K], [3, 5, M], [5, 8, M], [6, 6, S]], 0); out.besideTwo = T.play(5, 8, 5, 5).end;
    set([[4, 3, S], [4, 0, M], [2, 2, K]], 0); out.castleHelps = T.play(4, 0, 4, 2).gone.length; set([[2, 4, S], [2, 3, M], [2, 8, M], [6, 6, K]], 0); out.man = T.play(2, 8, 2, 5).gone.length;
    set([[2, 4, S], [2, 3, M], [2, 5, M], [6, 6, K], [3, 0, M]], 0); T.play(3, 0, 3, 1); out.stepIn = T.cells()[22]; set([[1, 1, K], [6, 6, M]], 1); out.edge = T.play(1, 1, 1, 0).end;
    set([[0, 0, M], [4, 6, K], [4, 7, S]], 1); out.enter = T.from(4, 6).some(([r, c]) => r === 4 && c <= 4); T.start(); out.perft = [T.perft(1), T.perft(2), T.perft(3)].join();
    set([[4, 4, K], [0, 0, M], [8, 8, M], [8, 0, S]], 0); const go = [[0, 0, 0, 1], [8, 0, 8, 1], [0, 1, 0, 0], [8, 1, 8, 0]]; for (let i = 0; i < 2; i++) for (const m of go.slice(0, i ? 3 : 4)) T.play(...m); out.third = T.from(8, 1).some(([r, c]) => r === 8 && c === 0);
    return out;
  });
  const want = { also: 'taken', except: '', fourtrue: 'taken', fourfalse: 'taken', three: '', castle: 'taken', beside: 'taken', besideTwo: '', castleHelps: 1, man: 1, stepIn: 2, edge: 'out', enter: false, perft: '80,4400,353200', third: false };
  for (const k in want) must(rules[k] === want[k], `rule "${k}" gave ${JSON.stringify(rules[k])} instead of ${JSON.stringify(want[k])}`);

  // the question
  await page.click('[data-read=except]'); must((await text('.verdict')).includes('1811') && (await text('.word .gloss')) === 'except', 'no answer to "except"'); must(await page.isChecked('#reading input[value=except]'), 'the game does not take over the reading'); must((await text('#open')).includes('four'), 'the short rules do not follow the reading');
  await page.click('[data-read=also]'); await until(() => document.querySelector('#scene .K.fell'), 'the king does not fall'); must((await text('.verdict')).includes('today') && await page.isChecked('#reading input[value=also]'), 'no answer to "also"');

  // a move by clicking, the computer's reply, and taking back
  const sq = (r, c) => page.locator(`.sq[data-i="${r * 9 + c}"]`), mine = n => until(n => PEEK.game.past.length === n && !PEEK.game.moving, `no turn for the player after ${n} moves`, n); await page.evaluate(() => document.querySelector('#play').scrollIntoView()); await mine(1);
  await sq(2, 4).click(); must(await page.locator('.sq.can').count() > 3, 'no squares to go to'); const to = await page.evaluate(() => +document.querySelector('.sq.can').dataset.i); await sq(to / 9 | 0, to % 9).click(); await mine(3); must((await text('#hour')).includes('half past two'), `the clock says ${await text('#hour')}`);
  await page.click('#back'); await mine(1); must(await page.evaluate(() => PEEK.men().get(22)?.kind === 'S' && PEEK.G.cells()[22] === 2 && PEEK.men().size === 25), 'taking back does not put the man back');
  // the same by dragging
  const a = await sq(2, 4).boundingBox(), b = await sq(2, 5).boundingBox(); await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2); await page.mouse.down(); await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 6 }); await page.mouse.up(); await mine(3); must(await page.evaluate(() => PEEK.game.past[1].move.join() === '2,4,2,5'), 'dragging does not move the man');
  // and by keyboard, after switching to the other side
  await page.click('#you label:nth-of-type(2)'); await mine(4); await page.click('#again'); await page.click('#you label:nth-of-type(2)'); await until(() => PEEK.game.you === 0 && !PEEK.game.past.length && !PEEK.game.moving, 'the Muscovites do not start');
  await sq(4, 4).focus(); for (const k of ['ArrowUp', 'ArrowUp', 'ArrowUp', 'Enter', 'ArrowRight', 'Enter']) await page.keyboard.press(k); await mine(2); must(await page.evaluate(() => PEEK.game.past[0].move.join() === '1,4,1,5'), 'the keyboard does not move the man');
  await page.click('#hint'); await until(() => document.querySelectorAll('.mark-sq.tip').length === 2, 'no hint');
  // a road to the edge is called, and a game can end
  await page.evaluate(() => PEEK.set(0, [[7, 4, 7, 3], [4, 5, 2, 5], [1, 4, 1, 7], [5, 4, 5, 6], [4, 1, 1, 1], [3, 4, 3, 2], [4, 7, 6, 7], [4, 3, 3, 3], [0, 3, 0, 1], [4, 6, 3, 6], [8, 5, 6, 5], [5, 6, 6, 6], [5, 0, 5, 2], [6, 4, 6, 2], [7, 3, 7, 1], [4, 4, 7, 4]])); must((await text('.board .bubble, #board .bubble')) === 'Raichi!', 'the king does not call his road');
  await sq(0, 1).click(); await sq(0, 0).click(); await until(() => PEEK.game.end === 'out', 'the king does not take his road'); must((await now()).includes('You lose'), `the end says "${await now()}"`);

  // the experiment
  must((await text('.count[data-reading=also]')).includes('598') && (await text('.count[data-reading=except]')).includes('996'), 'the counts are wrong'); await page.click('#dm label:nth-of-type(4)'); must((await text('.count[data-reading=also]')).includes('117'), `the dial gives ${await text('.count[data-reading=also]')}`);
  await page.click('#dm label:nth-of-type(2)'); await page.click('#ds label:nth-of-type(2)'); await page.click('#live'); await until(() => document.querySelector('#live-says').textContent.startsWith('Finished') && Object.values(PEEK.field).every(f => f.games.length === 6), 'the live games do not finish');
  must(await page.locator('#gaps tr').count() === 6 && await page.locator('#all tr').count() === 16 && await page.locator('.sheet').count() === 2, 'a table or a sheet is missing'); if (w < 700) must(await page.evaluate(() => document.querySelector('#board').getBoundingClientRect().width > 340), 'the board is too small on a phone');
};
