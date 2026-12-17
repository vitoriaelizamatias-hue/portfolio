/* Menu: seção ativa, indicador deslizante, progresso de leitura e menu móvel. */
/* Menu: seção ativa, indicador deslizante, progresso e menu mobile */
{
  const hdr = document.getElementById('hdr'),
    nav = document.getElementById('nav'),
    ind = document.getElementById('ind'),
    prog = document.getElementById('prog'),
    cur = document.getElementById('cur'),
    mb = document.getElementById('mbtn'),
    mp = document.getElementById('mpanel');
  const links = [...nav.querySelectorAll('a')];
  mp.innerHTML = [
    ...links.map((a) => [a.getAttribute('href'), a.textContent]),
    ['#habilidades', 'Habilidades'],
    ['#contato', 'Contato'],
  ]
    .sort((x, y) => document.querySelector(x[0]).offsetTop - document.querySelector(y[0]).offsetTop)
    .map(([h, t], i) => `<a href="${h}" style="--i:${i}">${t}</a>`)
    .join('');
  const mlinks = [...mp.querySelectorAll('a')];
  const ids = [...new Set(mlinks.map((a) => a.getAttribute('href')))];
  let act = '';
  const place = () => {
    const a = links.find((l) => l.getAttribute('href') === act);
    if (a) {
      ind.style.left = a.offsetLeft + 'px';
      ind.style.width = a.offsetWidth + 'px';
      ind.style.opacity = 1;
    } else ind.style.opacity = 0;
  };
  const spy = () => {
    const y = innerHeight * 0.4;
    let id = '';
    for (const h of ids) {
      const e = document.querySelector(h);
      if (e && e.getBoundingClientRect().top <= y) id = h;
    }
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) id = '#contato';
    if (id !== act) {
      act = id;
      links.forEach((l) => l.classList.toggle('act', l.getAttribute('href') === id));
      mlinks.forEach((l) => l.classList.toggle('act', l.getAttribute('href') === id));
      cur.textContent = id ? mlinks.find((l) => l.getAttribute('href') === id)?.textContent || '' : '';
      place();
    }
    const max = document.documentElement.scrollHeight - innerHeight;
    prog.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + '%';
    hdr.classList.toggle('sc', scrollY > 40);
  };
  addEventListener('scroll', spy, { passive: true });
  addEventListener('resize', place);
  hdr.querySelector('.hbar').addEventListener('transitionend', place);
  addEventListener('langchange', () => {
    act = '__';
    spy();
    requestAnimationFrame(place);
  });
  spy();
  const setOpen = (o) => {
    hdr.classList.toggle('open', o);
    mb.setAttribute('aria-expanded', o);
    mb.setAttribute('aria-label', o ? 'Fechar menu' : 'Abrir menu');
  };
  mb.addEventListener('click', () => setOpen(!hdr.classList.contains('open')));
  mp.addEventListener('click', (e) => {
    if (e.target.closest('a')) setOpen(false);
  });
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && hdr.classList.contains('open')) {
      setOpen(false);
      mb.focus();
    }
  });
  document.addEventListener('click', (e) => {
    if (!hdr.contains(e.target)) setOpen(false);
  });
}
