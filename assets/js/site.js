{
  const root = document.documentElement;

  const setLang = (l) => {
    root.dataset.lang = l;
    root.lang = l;
    for (const b of document.querySelectorAll('[data-set-lang]')) b.setAttribute('aria-pressed', String(b.dataset.setLang === l));
    for (const im of document.querySelectorAll('img[data-alt-fr]')) im.alt = im.dataset['alt' + (l === 'fr' ? 'Fr' : 'En')];
    try { localStorage.setItem('lang', l); } catch (e) {}
  };
  setLang(root.dataset.lang === 'en' ? 'en' : 'fr');
  for (const b of document.querySelectorAll('[data-set-lang]')) b.addEventListener('click', () => setLang(b.dataset.setLang));

  for (const b of document.querySelectorAll('[data-copy]')) {
    b.addEventListener('click', async () => {
      const out = b.parentElement.querySelector('.copied');
      const fr = root.dataset.lang === 'fr';
      try {
        await navigator.clipboard.writeText(b.dataset.copy);
        if (out) out.textContent = fr ? 'Copié !' : 'Copied!';
      } catch (e) {
        if (out) out.textContent = fr ? 'Sélectionne l’adresse pour la copier' : 'Select the address to copy it';
      }
      setTimeout(() => { if (out) out.textContent = ''; }, 2600);
    });
  }

  for (const b of document.querySelectorAll('.yt')) {
    b.addEventListener('click', () => {
      const f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + b.dataset.yt + '?autoplay=1&rel=0';
      f.title = 'Trailer';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      b.replaceWith(f);
    });
  }

  const gal = document.querySelector('.gal');
  for (const b of document.querySelectorAll('[data-scroll]')) {
    b.addEventListener('click', () => {
      if (!gal) return;
      const item = gal.querySelector('li');
      const step = item ? item.getBoundingClientRect().width + 18 : 400;
      gal.scrollBy({ left: step * Number(b.dataset.scroll), behavior: 'smooth' });
    });
  }

  const lb = document.getElementById('lb');
  const shots = [...document.querySelectorAll('.shot')];
  let cur = 0;
  const show = (i) => {
    if (!lb || !shots.length) return;
    cur = (i + shots.length) % shots.length;
    const s = shots[cur];
    const im = lb.querySelector('img');
    const small = s.querySelector('img');
    im.src = s.dataset.full;
    im.alt = small ? small.alt : '';
    lb.querySelector('figcaption').textContent = '';
  };
  shots.forEach((s, i) => s.addEventListener('click', () => {
    show(i);
    try { lb.showModal(); } catch (e) { lb.setAttribute('open', ''); }
  }));
  if (lb) {
    lb.addEventListener('click', (e) => {
      const a = e.target.closest('[data-lb]');
      if (a) {
        const k = a.dataset.lb;
        if (k === 'close') lb.close();
        else show(cur + (k === 'next' ? 1 : -1));
      } else if (e.target === lb) lb.close();
    });
    lb.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') show(cur + 1);
      if (e.key === 'ArrowLeft') show(cur - 1);
    });
  }
}
