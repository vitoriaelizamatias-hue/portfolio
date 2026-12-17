/* Experiência: linha do tempo animada e lista de conquistas. */
const BI = [
  '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  '<path d="M4 6h16M4 12h10M4 18h6"/>',
  '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/>',
  '<path d="M12 3l2.4 5.6L20 11l-5.6 2.4L12 19l-2.4-5.6L4 11l5.6-2.4z"/>',
  '<path d="M4 7h16v12H4zM9 7V5h6v2"/>',
].map(
  (p) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`,
);

const tl = document.getElementById('tl');

tl.innerHTML =
  '<div class="fill"></div>' +
  exp
    .map(
      (e) =>
        `<div class="item${e.now ? ' now' : ''}"><span class="dot"></span><div class="box"><div class="when">${e.w}<span class="dur">${e.d}</span>${e.now ? '<span class="badge">Período atual</span>' : ''}</div><div><h3>${e.t}</h3><div class="org">${e.o}</div><div class="ach"><b>Conquistas</b><span>${e.l.length} de ${e.l.length} desbloqueadas</span><i class="pb"><i></i></i></div><ul>${e.l.map((x, k) => `<li style="--k:${k}"><i class="bi">${BI[k % BI.length]}</i><span>${x}</span><em class="un" style="font-style:normal"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>Desbloqueada</em></li>`).join('')}</ul></div></div></div>`,
    )
    .join('');

const fill = tl.querySelector('.fill'),
  items = [...tl.querySelectorAll('.item')];

const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;

if (reduce || !('IntersectionObserver' in window)) {
  items.forEach((i) => i.classList.add('in'));
  fill.style.height = 'calc(100% - 16px)';
} else {
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.25 },
  );
  items.forEach((i) => io.observe(i));
  const prog = () => {
    const r = tl.getBoundingClientRect(),
      h = innerHeight * 0.6 - r.top;
    fill.style.height = Math.max(0, Math.min(r.height - 16, h)) + 'px';
  };
  addEventListener('scroll', prog, { passive: true });
  addEventListener('resize', prog);
  prog();
}
