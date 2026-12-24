// French: articles, dates, numbers; the connection to the worker that knows the rivers; and the boats this browser keeps.
'use strict';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], make = (tag, props = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(props)) k in e ? e[k] = v : e.setAttribute(k, v); e.append(...kids); return e; };
/** the spaces French puts before its double punctuation, and real apostrophes */
const fr = s => s.replace(/'/g, '’').replace(/ ([;?!»])/g, '\u202f$1').replace(/ :/g, '\u00a0:').replace(/« /g, '«\u00a0').replace(/(\d) (?=(km|m|h|°C|min|%)\b)/g, '$1\u00a0');
const num = (v, d = 0) => new Intl.NumberFormat('fr-FR', { maximumFractionDigits: d }).format(v), many = (n, one, more = one + 's') => `${num(n)} ${n < 2 ? one : more}`;
const ZONE = 'Europe/Paris', format = o => { const f = new Intl.DateTimeFormat('fr-FR', { timeZone: ZONE, ...o }); return t => f.format(t).replace(/(^|\s)1(?=\s[a-zéû])/, (_, before) => before + '1er'); }; // the first of a month is “1er”, the 11th is not
const dayName = format({ weekday: 'long', day: 'numeric', month: 'long' }), dayFull = format({ day: 'numeric', month: 'long', year: 'numeric' }), dayShort = format({ day: 'numeric', month: 'short' }), dayPlain = format({ day: 'numeric', month: 'long' }), clock_ = new Intl.DateTimeFormat('fr-FR', { timeZone: ZONE, hour: 'numeric', minute: '2-digit', hourCycle: 'h23' });
const hour = (t, about) => { const p = Object.fromEntries(clock_.formatToParts(t).map(q => [q.type, q.value])), h = +p.hour, m = +p.minute; if (about) { const q = (h + (m >= 30 ? 1 : 0)) % 24; return q === 0 ? 'minuit' : q === 12 ? 'midi' : `${q} h`; } return m ? `${h} h ${String(m).padStart(2, '0')}` : `${h} h`; };
/** the day in Paris as a number, and the moment that day begins */
const dayOf = t => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: ZONE, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(t).map(q => [q.type, q.value])); return Date.UTC(p.year, p.month - 1, p.day) / 864e5; };
const midnight = d => { let t = d * 864e5 - 36e5; for (let k = 0; k < 3 && dayOf(t) < d; k++) t += 36e5; while (dayOf(t - 1) === d) t -= 36e5; while (dayOf(t) < d) t += 36e5; return t; };
const lasting = s => { const d = s / 86400; if (d >= 1.8) return `${num(Math.round(d))} jours`; const h = Math.round(s / 3600); return h < 1 ? 'moins d’une heure' : many(h, 'heure'); };

/** does a name take an apostrophe before it? Vowels do, and a mute h: d'Hyères, but de Haguenau, de Hésingue, de Honfleur */
const soft = n => /^[aeiouyàâäéèêëîïôöûüœæ]/i.test(n) || /^h(?:[eéèêiîy]|abère|abas|agetmau|asparren|astingues|ôpital|ossegor|ostens|ourtin|uez|uriel)/i.test(n) && !/^h[eéèi][^ -]*(?:heim|bach|berg|b[ou]+rg|brunn|dorf|feld|felden|hoffen|willer|ingue|ingen|ange|eren|graben|runz|baechel|loch|lach)(?:$|[ -])|^hem$/i.test(n);
// names of rivers come with their article: le Cher, la Loire, l'Yèvre
const of = n => /^le /i.test(n) ? 'du ' + n.slice(3) : /^les /i.test(n) ? 'des ' + n.slice(4) : /^(la |l['’])/i.test(n) ? 'de ' + n : (soft(n) ? 'd’' : 'de ') + n;
const to = n => /^le /i.test(n) ? 'au ' + n.slice(3) : /^les /i.test(n) ? 'aux ' + n.slice(4) : 'à ' + n;
// a common noun loses its capital: le ruisseau de Ladoux. « \\b » does not know accents, hence the look ahead
const NOUN = /^(ruisseau|torrent|ravin|fossé|canal|bras|cours|bief|ruisson|chenal|ru|gave|vallon|fleuve|rieu|étier|estey|marais|courant|béal|rivière|dérivation|rigole|combe|vallée|fontaine|source|fosse|goutte|craste|noue|douve|roubine|coulée|ravine|mare)(?= |$)/i, SHE_RUNS = /^(rivière|dérivation|rigole|combe|vallée|fontaine|source|fosse|goutte|craste|noue|douve|roubine|coulée|ravine|mare|goute|becque|barade|petite|grande|vieille|ribera|agulla|mayre|ferme|coume|course|conche|hoque)(?= |$)/i;
const water = n => { if (!n) return 'un ruisseau sans nom'; const [, article = '', bare] = /^(le |la |les |l['’]|un |une |el |els )?(.*)$/i.exec(n), low = bare.replace(NOUN, w => w.toLowerCase()); if (article) return article.toLowerCase().replace("'", '’') + low; return (soft(low) ? 'l’' : SHE_RUNS.test(low) ? 'la ' : 'le ') + low; };
// The article of a monument, by the first word of its name: French has no rule for it, so these are all the words met along the rivers
const words_ = s => new Set(s.split(' ')), MALE = words_('château castel castelet castellas castello logis donjon manoir palais fort fortin bastion réduit pont ponceau viaduc barrage seuil moulin pavillon domaine site centre complexe musée parc phare canal tunnel terre siphon réservoir réseau système groupe bâtiment quai rendez gisement gadage doyenné prieuré couvent monastère sanctuaire temple calvaire cloître saut gouffre trou goul gour blagour cuzoul creux puits pertuis vallon lac chaos rocher roc projet premier deuxième second nouveau vieux petit grand double saumoduc'),
  FEMALE = words_('cathédrale cocathédrale concathédrale pro primatiale basilique collégiale chapelle chartreuse commanderie grotte caverne cave caune baume balme caborne spoulga cascade chute source fontaine font foux tufière falaise rivière prise citadelle forteresse batterie bastille tour porte motte levée digue chaussée passerelle centrale retenue réserve villa maison demeure résidence gentilhommière malouinière folie ferme terrasse place cour salle chaire partie cité mairie glacière scierie minoterie buanderie léproserie première nouvelle vieille petite grande'),
  VOWEL = words_('abbaye abbatiale abbiette église ermitage hospice hôtel école enceinte ensemble oppidum ouvrage usine auberge abri aven abîme évent aqueduc arche écluse estacade aménagement ancien ancienne'), ALONE = words_('logis palais puits creux chaos vieux'), LEADS = /^(petite?|grande?|vieux|vieille|nouveau|nouvelle|premier|première|second|deuxième|double)$/;
const the = name => {
  const n = name.replace(/ ?\([^)]*\)$/, '').replace(/^(chateau|châeau|ecluse|reseau)(?= )/, w => ({ ecluse: 'écluse', reseau: 'réseau' }[w] || 'château')); if (/^(l[ae]s? |l['’])/i.test(n)) return n.charAt(0).toLowerCase() + n.slice(1);
  const first = /^[^ ,'’-]*/.exec(n)[0], k = first.toLowerCase(), one = ALONE.has(k) ? k : k.replace(/[sx]$/, ''), article = MALE.has(one) ? 'le ' : FEMALE.has(one) ? 'la ' : VOWEL.has(one) ? 'l’' : '';
  if (!article && (k !== first || k === one)) return n; return (k !== one ? 'les ' : article) + (n[first.length] === ' ' && !LEADS.test(k) ? k + n.slice(first.length) : n); // a proper name stays as it is
};
/** a lake: le lac du Bourget, l'étang de Thau, la retenue du barrage du Chastang */
const pond = (name, kind) => {
  const n = name.replace(/ ?\([^)]*\)$/, '').replace(/( d['’]| du | de l['’]| de la )(Barrage|Eau|Étang|Lac|Retenue|Ville)(?= |$)/g, (_, a, w) => a + w.toLowerCase()); if (!n) return /retenue|réservoir/.test(kind) ? 'une retenue' : 'un plan d’eau'; if (/^(l[ae]s? |l['’])/i.test(n)) return n.charAt(0).toLowerCase() + n.slice(1);
  const [w, rest] = [/^[^ -]*/.exec(n)[0], n.replace(/^[^ -]*/, '')], k = w.toLowerCase(); if (k === 'barrage') return `la retenue du ${k}${rest.toLowerCase().startsWith('-réservoir') ? rest.toLowerCase().slice(0, 10) + rest.slice(10) : rest}`;
  const a = /^(lac|réservoir|bassin|complexe|port|marais|havre|plan)$/.test(k) ? 'le ' : /^(retenue|réserve|boire|darse|plaine|mare)$/.test(k) ? 'la ' : k === 'étang' ? 'l’' : /^(étangs|lacs|fosses)$/.test(k) ? 'les ' : ''; return a ? a + k + rest : /^(Petit|Grand) /.test(n) ? 'le ' + n : /^Grands /.test(n) ? 'les ' + n : `${/retenue|réservoir/.test(kind) ? 'la retenue' : 'le plan d’eau'} « ${n} »`;
};
/** the sea at the end, with its article */
const shore = s => (/^[AE]/.test(s) ? 'l’' : 'la ') + s;
const Up = s => s.charAt(0).toUpperCase() + s.slice(1);

// ---- the rivers, which a worker of this page keeps (service/worker.mjs)
const Service = {
  late: window.BOATS?.late || 0, k: 0, waiting: new Map(), worker: null, broken: 0, // late: how far the clock is off, in ms, for a picture of another day and for the tests
  loading: () => {}, // hears how much of the rivers has arrived, from 0 to 1
  fresh: () => {}, // hears that all of today's readings are there
  start() {
    if (this.worker) return true; if (Date.now() - this.broken < 50e3) return false;
    try { const w = this.worker = new Worker('service/worker.mjs', { type: 'module' }); w.onmessage = ({ data: { k, d, status, loading, broken, fresh } }) => { if (loading !== undefined) return this.loading(loading); if (broken) return this.fail(); if (fresh) return this.fresh(); const q = this.waiting.get(k); if (!q) return; this.waiting.delete(k); d ? q[0](d) : q[1](Object.assign(new Error('refused'), { status })); }; w.onerror = () => this.fail(); w.postMessage({ begin: window.BOATS || {} }); return true; } catch { this.fail(); return false; }
  },
  /** nothing came: whoever waits is told so, and in a minute it may be tried again */
  fail() { this.worker?.terminate(); this.worker = null; this.broken = Date.now(); for (const [, no] of this.waiting.values()) no(Object.assign(new Error('no answer'), { status: 0 })); this.waiting.clear(); },
  ask(what, data) { return new Promise((ok, no) => { if (!this.start()) return no(Object.assign(new Error('no answer'), { status: 0 })); const k = ++this.k; this.waiting.set(k, [ok, no]); this.worker.postMessage({ k, what, data, now: Math.round(Service.now()) }); }); },
  now: () => Date.now() + Service.late,
  async boat(id, log = Mine.log(id)) { const b = await Service.ask('boat', { id, log }); if (b.log && Mine.get(b.id)) Mine.keep({ [b.id]: b.log }); return b; },
  async mine() { const d = await Service.ask('mine', { boats: Mine.all().map(b => ({ id: b.id, log: Mine.log(b.id) })) }); Mine.keep(d.logs); return d; },
  journey: (i, s) => Service.ask('journey', { i, s }), fleet: () => Service.ask('fleet'), rivers: () => Service.ask('rivers'), places: q => Service.ask('places', { q }), near: (lat, lon) => Service.ask('near', { lat, lon }), launch: d => Service.ask('launch', d),
};
const MISSING = 'Les rivières n’ont pas pu être chargées.';
/** the boats folded in this browser, with their drawing, and how far each has come. The first twenty signs of its address name a boat */
const Mine = {
  read(k, none) { try { return JSON.parse(localStorage.getItem(k)) ?? none; } catch { return none; } }, write(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } },
  all: () => Mine.read('au-fil-de-leau', []), save(l) { for (;;) { if (Mine.write('au-fil-de-leau', l)) return true; const k = l.findLastIndex(b => b.art); if (k < 0) return false; l = l.map((b, i) => i === k ? { ...b, art: undefined } : b); } },
  get: id => Mine.all().find(b => b.id === id?.slice(0, 20)), put(b) { const l = Mine.all().filter(o => o.id !== b.id); return Mine.save([b, ...l].slice(0, 40)); }, drop: id => Mine.save(Mine.all().filter(b => b.id !== id)),
  log: id => Mine.read('au-fil-de-leau-chemins', {})[id?.slice(0, 20)], keep(logs) { const l = { ...Mine.read('au-fil-de-leau-chemins', {}), ...logs }, own = new Set(Mine.all().map(b => b.id)); for (const k of Object.keys(l)) if (!own.has(k)) delete l[k]; Mine.write('au-fil-de-leau-chemins', l); },
};
