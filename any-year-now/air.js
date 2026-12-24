// What is on the air. The page asks the stations themselves, and only when somebody switches the radio on: a few at a time, those first that play a lot from the wanted year.
// Most stations keep a small page that says what they are playing. Some with old records only carry the title inside the sound; of those the first second is read.
// Until 24 December 2026 a computer at home listened to 3,000 stations for this page. The stations, the years of the songs and one whole evening are what it left.
const Air = (() => {
  // A British court decided in 2021 (TuneIn v Warner and Sony) that a site may not lead people in the United Kingdom to stations without a licence there. So from there the dial holds British stations only.
  const british = window.RADIO?.british ?? /^(?:Europe\/(?:London|Belfast)|GB(?:-Eire)?)$/.test(Intl.DateTimeFormat().resolvedOptions().timeZone || '');
  const AT_ONCE = 10, on = new Map(), ears = new Set(), asked = new Map(); let S = [], likely = {}, alive = false, failed = false;
  const now = () => Date.now() / 1000, tell = changed => { for (const f of ears) f(changed); }, mine = i => !british || S[i].cc === 'GB';
  const script = src => new Promise((ok, no) => { const e = document.createElement('script'); e.src = src; e.onload = ok; e.onerror = () => { e.remove(); no(new Error(src)); }; document.head.append(e); });
  const NAMES = ['name', 'cc', 'place', 'tz', 'stream', 'open', 'home', 'kind', 'ask', 'mount', 'era'];
  async function start() {
    try { await Promise.all([script('stations.js'), script('years.js')]); Songs.open(window.RADIO?.years || YEARS); S = (window.RADIO?.stations || STATIONS).map(v => Object.fromEntries(NAMES.map((n, k) => [n, v[k]]))); likely = window.RADIO?.likely || (british ? BRITISH : LIKELY); alive = true; failed = false; setInterval(sweep, 10e3); } catch { failed = true; setTimeout(start, 30e3); } tell(null);
  }

  /* ---- one station ---- */
  const quiet = { cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer' };
  async function open(s) {
    const stop = new AbortController(), t = setTimeout(() => stop.abort(), 9000), url = s.ask || s.stream, o = { ...quiet, signal: stop.signal }; try {
      if (s.kind !== 'icy' && s.kind !== 'dated') { const r = await fetch(url, o); if (!r.ok || /audio|video/.test(r.headers.get('content-type') || '')) throw new Error('status ' + r.status); return Songs.heard(s.kind, Songs.parse(new Uint8Array(await r.arrayBuffer())), s.mount); }
      const r = await fetch(url, { ...o, headers: { 'Icy-MetaData': '1' } }), from = r.body.getReader(); let b = new Uint8Array(0); while (b.length < 1e5) { const { done, value } = await from.read(); if (done) break; const c = new Uint8Array(b.length + value.length); c.set(b); c.set(value, b.length); b = c; const title = Songs.inside(b); if (title !== null) return [title]; } return null;
    } finally { clearTimeout(t); stop.abort(); }
  }
  /** Asks one station: { song, text }. Within eight seconds everybody gets the same answer, and laut.fm wants to be asked only once for each song. */
  function ask(i) {
    const was = asked.get(i), t = now(); if (was && (was.busy || t - was.t < 8 || S[i].kind === 'laut' && was.over > t)) return was.answer;
    const me = { t, busy: true, over: 0, text: '' }; asked.set(i, me); me.answer = open(S[i]).then(v => {
      const [text, began, length] = v || [''], known = text && Songs.read(text, S[i]), same = was && was.text === text && was.song, at = began > t - 1800 && began <= t + 5 ? began : same ? same.s : t - 40 /* it began at some time before the question */; me.busy = false; me.text = text;
      const song = me.song = known ? { i, y: known.year, m: 0, a: known.artist, t: known.title, s: at, d: length || 0 } : null; me.over = at + (length || (song ? 210 : 100)); if (song) on.set(i, song); else on.delete(i); tell(new Set([i])); return { song, text, home: S[i].home };
    }, e => { me.busy = false; me.bad = true; if (on.delete(i)) tell(new Set([i])); throw e; }); return me.answer;
  }
  /** how long a song will go on, in seconds; without a length it is taken for three and a half minutes */
  const left = o => o.s + (o.d || 210) - now(), of = y => [...on.values()].filter(o => o.y === y);
  function sweep() { const gone = [...on.values()].filter(o => left(o) < -60).map(o => o.i); for (const i of gone) on.delete(i); if (gone.length) tell(new Set(gone)); }

  /* ---- a year ---- */
  /** the stations to ask for a year, the likeliest first, but not always in the same order; without those that have just said what they are playing, or that do not answer */
  function candidates(y) {
    const p = new Map(), t = now(); for (const [d, w] of [[0, 1], [-1, .3], [1, .3], [-2, .15], [2, .15]]) { const l = likely[y + d] || []; if (d && p.size >= 40) break; for (let k = 0; k < l.length; k += 2) if (!p.has(l[k])) p.set(l[k], l[k + 1] * w); }
    return [...p].filter(([i]) => { const a = asked.get(i); return !a || (a.bad ? t - a.t > 600 : !a.busy && t > Math.min(a.over + 5, a.t + 240)); }).map(([i, v]) => [i, v * (.4 + Math.random())]).sort((a, b) => b[1] - a[1]).map(v => v[0]);
  }
  /** Looks for songs from a year until `enough` are found or everybody has been asked. next() waits for the next answer; `still` says whether anybody wants to know. */
  function look(y, enough, still) {
    const list = candidates(y), it = { asked: 0, over: false, next: () => it.over ? Promise.resolve() : new Promise(ok => waiting.push(ok)) }; let waiting = [], k = 0; const go = () => { const w = waiting; waiting = []; for (const f of w) f(); }, found = () => of(y).filter(o => left(o) > 30).length;
    const line = async () => { while (k < list.length && still() && found() < enough) { try { await ask(list[k++]); } catch { /* the next one, then */ } it.asked++; go(); } }; Promise.all(Array.from({ length: AT_ONCE }, line)).then(() => { it.over = true; go(); }); return it;
  }
  return { now, start, on, ask, look, left, of, british, listen: f => ears.add(f), station: i => S[i], usable: i => i >= 0 && !!S[i] && mine(i), get stations() { return S; }, get alive() { return alive; }, get failed() { return failed; },
    /** how many songs from a year these stations play at once, on average */
    usual: y => { const l = likely[y] || []; let n = 0; for (let k = 1; k < l.length; k += 2) n += l[k]; return n / 1000; },
    /** a few stations of one country, in any order */
    from: cc => S.map((s, i) => i).filter(i => S[i].cc === cc && mine(i)).sort(() => Math.random() - .5).slice(0, 6) };
})();
