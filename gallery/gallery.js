'use strict';
{
  const make = (tag, props, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  const names = document.querySelector('#names'), main = document.querySelector('#sites');
  SITES.forEach((s, k) => {
    const href = `${s.slug}/index.html`;
    const day = new Date(s.date + 'T12:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    if (k) names.append(k === SITES.length - 1 ? ' and ' : ', ');
    names.append(make('a', { href: '#' + s.slug, textContent: s.title }));
    const a = make('article', { id: s.slug },
      make('div', {}, make('h2', { textContent: s.title }), make('p', { textContent: s.text }), make('a', { className: 'open', href, textContent: 'Open ' + s.title }), make('time', { dateTime: s.date, textContent: 'Made on ' + day })),
      make('a', { className: 'pic', href, tabIndex: -1, ariaHidden: 'true' }, make('img', { src: `gallery/shots/${s.slug}.webp`, alt: s.alt, width: s.w, height: s.h, loading: k ? 'lazy' : 'eager' })));
    a.style.setProperty('--b', s.b); a.style.setProperty('--i', s.i); main.append(a);
  });
}
