/* Formação: cartões com progresso por curso. */
const R = 33,
  CIRC = 2 * Math.PI * R;

const ecard = (e) => {
  const done = e.p >= 100;
  return `<article class="ecard${done ? ' done' : ''}" tabindex="0" style="--c:${e.c}" data-p="${e.p}">
  <div class="eart"><div class="seal"><svg viewBox="0 0 78 78"><circle class="tr" cx="39" cy="39" r="${R}" fill="none" stroke-width="5"/><circle class="pg" cx="39" cy="39" r="${R}" fill="none" stroke-width="5" stroke-dasharray="${CIRC}" stroke-dashoffset="${CIRC}"/></svg><span>${e.m}</span></div>
  ${done ? `<div class="ok"><svg width="22" height="22" viewBox="0 0 22 22"><path d="M5 11.5l4 4 8-9"/></svg></div>` : `<div class="pct"><span data-n="${e.p}">0</span>%<small>concluído</small></div>`}</div>
  <div class="ebar"><i></i></div>
  <div class="ebody"><b>${e.t}</b><em>${e.i} · ${e.y}</em><p>${e.d}</p><span class="tagst ${done ? 'dn' : 'go'}">${done ? 'Concluída' : 'Em andamento'}</span></div></article>`;
};

const going = edu.filter((e) => e.p < 100),
  done = edu.filter((e) => e.p >= 100);

const erow = (t, list, id) =>
  `<div class="row"><div class="rowhead"><h3>${t}<span>${list.length}</span></h3><div class="arrows"><button aria-label="Anterior" data-rail="${id}" data-d="-1">‹</button><button aria-label="Próximo" data-rail="${id}" data-d="1">›</button></div></div><div class="rail" id="${id}" tabindex="0">${list.map(ecard).join('')}</div></div>`;

document.getElementById('edrows').innerHTML =
  erow('Continuar de onde parei', going, 'eg') + erow('Concluídas', done, 'ed');

document.getElementById('edsum').innerHTML =
  `<span><b>${going.length}</b>em andamento</span><span><b>${done.length}</b>concluídas</span><span><b>${edu.length}</b>instituições</span>`;

const fillCard = (c) => {
  const p = +c.dataset.p;
  c.classList.add('on');
  c.querySelector('.pg').style.strokeDashoffset = CIRC * (1 - p / 100);
  c.querySelector('.ebar i').style.width = p + '%';
  const n = c.querySelector('[data-n]');
  if (n) {
    const t0 = performance.now(),
      go = (t) => {
        const k = Math.min(1, (t - t0) / 1600),
          e = 1 - (1 - k) ** 3;
        n.textContent = Math.round(p * e);
        if (k < 1) requestAnimationFrame(go);
      };
    requestAnimationFrame(go);
  }
};

const ecards = [...document.querySelectorAll('.ecard')];

if (matchMedia('(prefers-reduced-motion:reduce)').matches || !('IntersectionObserver' in window))
  ecards.forEach(fillCard);
else {
  const eio = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          setTimeout(() => fillCard(e.target), (ecards.indexOf(e.target) % 5) * 120);
          eio.unobserve(e.target);
        }
      }),
    { threshold: 0.4 },
  );
  ecards.forEach((c) => eio.observe(c));
}
