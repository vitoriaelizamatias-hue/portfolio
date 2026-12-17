/* Projetos: player estilo música (capas, lista, reprodução automática). */
const art = (p, big) => {
  const c = p.c,
    w = 'rgba(255,255,255,';
  let g = '';
  if (p.art === 'bars')
    g = [20, 34, 28, 46, 58]
      .map(
        (h, i) =>
          `<rect x="${14 + i * 15}" y="${80 - h}" width="10" height="${h}" rx="2" fill="${w}${0.5 + i * 0.1})"/>`,
      )
      .join('');
  if (p.art === 'line')
    g = `<path d="M12 70 L30 58 L46 63 L62 40 L78 46 L90 24" fill="none" stroke="${w}.95)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="90" cy="24" r="5" fill="#fff"/>`;
  if (p.art === 'donut')
    g = `<circle cx="50" cy="50" r="26" fill="none" stroke="${w}.25)" stroke-width="12"/><circle cx="50" cy="50" r="26" fill="none" stroke="${w}.95)" stroke-width="12" stroke-dasharray="110 200" transform="rotate(-90 50 50)"/>`;
  if (p.art === 'flow')
    g = `<rect x="14" y="20" width="26" height="16" rx="3" fill="${w}.9)"/><rect x="60" y="42" width="26" height="16" rx="3" fill="${w}.7)"/><rect x="14" y="64" width="26" height="16" rx="3" fill="${w}.5)"/><path d="M40 28 H50 V50 H60 M40 72 H50 V50" fill="none" stroke="${w}.9)" stroke-width="3"/>`;
  if (p.art === 'budget')
    g = [
      [22, 40],
      [36, 52],
      [50, 34],
      [64, 58],
      [78, 46],
    ]
      .map(
        ([x, h], i) =>
          `<rect x="${x - 6}" y="${80 - h}" width="5" height="${h}" rx="1.5" fill="${w}.45)"/><rect x="${x}" y="${80 - h * (i === 3 ? 1.25 : i === 1 ? 0.8 : 1.05)}" width="5" height="${h * (i === 3 ? 1.25 : i === 1 ? 0.8 : 1.05)}" rx="1.5" fill="${w}.95)"/>`,
      )
      .join('');
  if (p.art === 'dre')
    g = `<rect x="12" y="20" width="12" height="60" rx="2" fill="${w}.95)"/><rect x="28" y="20" width="12" height="26" rx="2" fill="${w}.55)"/><rect x="44" y="46" width="12" height="10" rx="2" fill="${w}.55)"/><rect x="60" y="56" width="12" height="6" rx="2" fill="${w}.55)"/><rect x="76" y="62" width="12" height="18" rx="2" fill="${w}.95)"/>`;
  if (p.art === 'auto')
    g = `<circle cx="40" cy="44" r="15" fill="none" stroke="${w}.95)" stroke-width="7" stroke-dasharray="7 4.8"/><circle cx="40" cy="44" r="6" fill="${w}.95)"/><circle cx="68" cy="66" r="10" fill="none" stroke="${w}.6)" stroke-width="5" stroke-dasharray="5 3.4"/><path d="M18 82 H86" stroke="${w}.5)" stroke-width="3" stroke-linecap="round"/>`;
  if (p.art === 'obz')
    g =
      [
        [14, 64, 0.95],
        [34, 50, 0.8],
        [54, 38, 0.65],
        [74, 26, 0.5],
      ]
        .map(([x, h, o]) => `<rect x="${x}" y="${80 - h}" width="16" height="${h}" rx="3" fill="${w}${o})"/>`)
        .join('') + `<path d="M12 84 H92" stroke="${w}.6)" stroke-width="3" stroke-linecap="round"/>`;
  if (p.art === 'kpi')
    g = `<path d="M18 62 A32 32 0 0 1 82 62" fill="none" stroke="${w}.3)" stroke-width="10" stroke-linecap="round"/><path d="M18 62 A32 32 0 0 1 70 36" fill="none" stroke="${w}.95)" stroke-width="10" stroke-linecap="round"/><circle cx="50" cy="62" r="5" fill="#fff"/><path d="M20 80 H80" stroke="${w}.5)" stroke-width="3" stroke-linecap="round"/>`;
  if (p.art === 'util')
    g =
      [
        [16, 30],
        [32, 50],
        [48, 38],
        [64, 62],
        [80, 46],
      ]
        .map(([x, h]) => `<rect x="${x - 5}" y="${82 - h}" width="10" height="${h}" rx="2" fill="${w}.85)"/>`)
        .join('') +
      `<path d="M14 24 Q50 8 88 24" fill="none" stroke="${w}.5)" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="16" r="4" fill="#fff"/>`;
  if (p.art === 'diverge')
    g = `<path d="M12 56 L36 50 L60 46 L88 44" fill="none" stroke="${w}.55)" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 7"/><path d="M12 56 L36 56 L60 34 L88 22" fill="none" stroke="${w}.95)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M60 34 V46" stroke="#fff" stroke-width="3"/><circle cx="60" cy="34" r="5" fill="#fff"/><path d="M12 82 H88" stroke="${w}.4)" stroke-width="3" stroke-linecap="round"/>`;
  if (p.art === 'hub')
    g = `<path d="M50 50L22 24M50 50L78 24M50 50L22 78M50 50L78 78" stroke="${w}.55)" stroke-width="3"/><circle cx="22" cy="24" r="8" fill="${w}.7)"/><circle cx="78" cy="24" r="8" fill="${w}.7)"/><circle cx="22" cy="78" r="8" fill="${w}.7)"/><circle cx="78" cy="78" r="8" fill="${w}.7)"/><circle cx="50" cy="50" r="13" fill="#fff"/>`;
  if (p.art === 'scatter')
    g =
      [
        [20, 70],
        [30, 60],
        [38, 64],
        [48, 48],
        [58, 44],
        [66, 34],
        [78, 28],
        [86, 20],
      ]
        .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${4 + (i % 3)}" fill="${w}${0.55 + i * 0.05})"/>`)
        .join('') + `<path d="M16 76 L90 18" stroke="${w}.5)" stroke-width="2" stroke-dasharray="4 4"/>`;
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="${c}"/><rect width="100" height="100" fill="url(#gl)" opacity=".35"/>${g}</svg>`;
};

const ICON = {
  play: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4l13 8-13 8z"/></svg>',
  pause:
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>',
  prev: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h2v14H6zM20 5L9 12l11 7z"/></svg>',
  next: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16 5h2v14h-2zM4 5l11 7-11 7z"/></svg>',
};

document.body.insertAdjacentHTML(
  'beforeend',
  '<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient></defs></svg>',
);

const $p = (id) => document.getElementById(id);

$p('pcover').innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true">${projs
  .slice(0, 4)
  .map(
    (p, i) =>
      `<g transform="translate(${(i % 2) * 50} ${(i >> 1) * 50}) scale(.5)">${art(p).replace(/<\/?svg[^>]*>/g, '')}</g>`,
  )
  .join('')}</svg>`;

$p('pmeta').innerHTML =
  `<b>Vitória Eliza Leonez</b> · ${projs.length} projetos · ${projs.filter((p) => p.sys).length} sistemas · ${projs.filter((p) => p.u).length} estudos de caso interativos`;

const GRP = {
  0: ['Financial Systems & Digital Solutions', projs.filter((p) => p.sys).length],
  [projs.filter((p) => p.sys).length]: ['Estudos de caso e trabalhos', projs.filter((p) => !p.sys).length],
};

$p('tracks').innerHTML = projs
  .map(
    (p, i) =>
      (GRP[i] ? `<div class="grp"><b>${GRP[i][0]}</b><span>${GRP[i][1]}</span></div>` : '') +
      `<button class="tr" data-p="${i}"><span class="num"><span>${i + 1}</span>${ICON.play}<span class="eq"><i></i><i></i><i></i></span></span><span class="tt"><span class="mini">${art(p)}</span><span style="min-width:0"><b>${p.t}${p.u ? '<span class="cs">Case</span>' : ''}${p.sys ? '<span class="cs sy">Sistema</span>' : ''}</b><em>${p.o}</em></span></span><span class="ar">${p.a}</span><span class="yr">${p.y}</span></button>`,
  )
  .join('');

$p('pprev').innerHTML = ICON.prev;
$p('pnext').innerHTML = ICON.next;

const DUR = 8000;
let ci = 0,
  playing = false,
  el = 0,
  lastT = 0;

const reduceP = matchMedia('(prefers-reduced-motion:reduce)').matches;

const show = (i) => {
  ci = (i + projs.length) % projs.length;
  el = 0;
  const p = projs[ci];
  document.querySelectorAll('.tr').forEach((t) => t.classList.toggle('on', +t.dataset.p === ci));
  $p('sphead').style.setProperty('--hc', p.c);
  $p('np').innerHTML =
    `<div class="npfade" style="display:flex;flex-direction:column;gap:14px"><h4>Tocando agora</h4><div class="big">${art(p)}</div><h3>${p.t}</h3><div class="org">${p.o} · ${p.a} · ${p.y}</div><p>${p.d}</p><div class="tags">${p.g.map((x) => `<span>${x}</span>`).join('')}</div>${p.u ? `<a class="openp" href="#case-${p.u}">Abrir estudo de caso</a>` : ''}</div>`;
  $p('pleft').innerHTML =
    `<span class="mini">${art(p)}</span><span style="min-width:0"><b>${p.t}</b><em>${p.o}</em></span>`;
  $p('pright').textContent = p.g.slice(0, 3).join(' · ');
  $p('pstat').textContent = `${ci + 1} de ${projs.length} · ${p.a}`;
};

const setPlay = (v) => {
  playing = v;
  $p('sp').classList.toggle('paused', !v);
  for (const b of [$p('bigplay'), $p('ppl')]) {
    b.innerHTML = v ? ICON.pause : ICON.play;
    b.setAttribute('aria-label', v ? 'Pausar' : 'Reproduzir projetos');
  }
};

const step = (t) => {
  if (playing && !reduceP) {
    el += t - (lastT || t);
    if (el >= DUR) show(ci + 1);
  }
  lastT = t;
  $p('pbar').style.width = (el / DUR) * 100 + '%';
  const sec = Math.floor(el / 1000);
  $p('pt0').textContent = `0:0${Math.min(8, sec)}`;
  requestAnimationFrame(step);
};

$p('tracks').addEventListener('click', (e) => {
  const b = e.target.closest('.tr');
  if (b) {
    show(+b.dataset.p);
    setPlay(true);
  }
});

$p('bigplay').onclick = $p('ppl').onclick = () => setPlay(!playing);

$p('pprev').onclick = () => show(ci - 1);
$p('pnext').onclick = () => show(ci + 1);

show(0);
setPlay(false);
requestAnimationFrame(step);
