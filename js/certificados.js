/* Certificados: visões por categoria e por ano, diálogo de detalhes. */
const col = {
  Alura: '#0a4a8c',
  CEFIS: '#0e6b5c',
  FM2S: '#b23a1e',
  'Grupo Voitto': '#5b3a8f',
  LinkedIn: '#0a66c2',
  'Fundação Bradesco': '#c8102e',
  'Data Science Academy': '#1d3557',
  DATAB: '#d4a017',
  TRACTIAN: '#1f4fd1',
  CIEE: '#00838f',
  IFRN: '#2e7d32',
  FGV: '#00305a',
  'Jovens Talentos Finanças': '#2f6bff',
  iluminus: '#e86a10',
  Adapta: '#6b3fd4',
  Asimov: '#0f766e',
  'Edson Toshio Institute': '#8a1c2b',
};

const M = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

const fd = (s) => {
  const [y, m] = s.split('-');
  return M[m - 1] + ' ' + y;
};

const all = [],
  catOf = [];
let rows = '';

const tile = (c, i, cat) => {
  const bg = col[c[1]] || '#28475a';
  return `<button class="tile" style="background:${bg}" data-open="${i}" data-cat="${cat}">${c[2] >= '2025' ? '<span class="new">Novo</span>' : ''}<span class="ini">${c[1][0]}</span><em>${c[1]}</em><b>${c[0]}</b><i>${fd(c[2])}</i></button>`;
};

const rowHtml = (title, n, id, inner, extra = '') =>
  `<div class="row"${extra}><div class="rowhead"><h3>${title}<span>${n}</span></h3><div class="arrows"><button aria-label="Anterior" data-rail="${id}" data-d="-1">‹</button><button aria-label="Próximo" data-rail="${id}" data-d="1">›</button></div></div><div class="rail" id="${id}" tabindex="0">${inner}</div></div>`;

for (const [cat, list] of Object.entries(C)) {
  const id = 'r' + all.length;
  rows += rowHtml(
    cat,
    list.length,
    id,
    list
      .map((c) => {
        const i = all.push(c) - 1;
        catOf[i] = cat;
        return tile(c, i, cat);
      })
      .join(''),
  );
}

/* linha do tempo por ano */
const byY = {};
all.forEach((c, i) => (byY[c[2].slice(0, 4)] = byY[c[2].slice(0, 4)] || []).push(i));

const yrs2 = Object.keys(byY).sort().reverse(),
  maxY = Math.max(...yrs2.map((y) => byY[y].length));

const ybars = `<div class="ybars" id="ybars" role="group" aria-label="Certificados por ano">${[...yrs2]
  .reverse()
  .map(
    (y, k) =>
      `<button type="button" data-y="${y}" style="--h:${Math.round((byY[y].length / maxY) * 118) + 8}px;--d:${k * 90}ms" aria-label="${y}: ${byY[y].length}"><b>${byY[y].length}</b><i></i><em>${y}</em></button>`,
  )
  .join('')}</div>`;

const yrows = yrs2
  .map((y) =>
    rowHtml(
      y,
      byY[y].length,
      'y' + y,
      byY[y]
        .sort((a, b) => all[b][2].localeCompare(all[a][2]))
        .map((i) => tile(all[i], i, catOf[i]))
        .join(''),
      ` id="yr-${y}"`,
    ),
  )
  .join('');

document
  .getElementById('rows')
  .insertAdjacentHTML(
    'beforeend',
    `<div id="vcat">${rows}</div><div id="vyear" class="vyear" hidden>${ybars}${yrows}</div>`,
  );

const iss = new Set(all.map((c) => c[1])).size,
  yrs = new Set(all.map((c) => c[2].slice(0, 4)));

document.getElementById('count').innerHTML =
  `<span><b>${all.length}</b>certificados</span><span><b>${iss}</b>instituições</span><span><b>${Math.min(...yrs)}–${Math.max(...yrs)}</b>aprendendo sem parar</span>`;

const dlg = document.getElementById('dlg');

document.addEventListener('click', (e) => {
  const a = e.target.closest('[data-rail]');
  if (a) {
    const r = document.getElementById(a.dataset.rail);
    r.scrollBy({ left: a.dataset.d * r.clientWidth * 0.9, behavior: 'smooth' });
    return;
  }
  const o = e.target.closest('[data-open]');
  if (o) {
    const c = all[+o.dataset.open];
    document.getElementById('dtop').style.background = col[c[1]] || '#28475a';
    document.getElementById('dtop').innerHTML =
      `<button class="close" aria-label="Fechar" data-close>×</button><em style="font-style:normal;font-weight:600;opacity:.85">${c[1]}</em><h3>${c[0]}</h3>`;
    document.getElementById('dbody').innerHTML =
      `<dl><dt>Emitido em</dt><dd>${fd(c[2])}</dd><dt>Instituição</dt><dd>${c[1]}</dd>${c[3] ? `<dt>Credencial</dt><dd>${c[3]}</dd>` : ''}</dl>${c[4] ? `<p>${c[4]}</p>` : ''}${c[5] || c[6] ? `<div class="dact">${c[6] ? `<a class="dbtn p" href="${c[6]}" target="_blank" rel="noopener">Ver certificado (PDF)</a>` : ''}${c[5] ? `<a class="dbtn" href="${c[5]}" target="_blank" rel="noopener">Verificar credencial</a>` : ''}</div>` : ''}`;
    dlg.showModal();
    return;
  }
  if (e.target.closest('[data-close]') || e.target === dlg) dlg.close();
});

document.querySelectorAll('.rail').forEach((r) =>
  r.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      r.scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * r.clientWidth * 0.9, behavior: 'smooth' });
    }
  }),
);
