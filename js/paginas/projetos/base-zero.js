/* Estudo de caso: base-zero. */
const $ = (id) => document.getElementById(id);
const nf = (v, d = 0) => v.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
const sg = (v, d = 0) => (v > 0 ? '+' : v < 0 ? '−' : '') + nf(Math.abs(v), d);
const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const tipEl = document.body.appendChild(
  Object.assign(document.createElement('div'), { className: 'tip', role: 'tooltip' }),
);
function tip(el, html) {
  const f = () => (typeof html === 'function' ? html() : html);
  el.addEventListener('pointermove', (e) => {
    tipEl.innerHTML = f();
    tipEl.style.opacity = 1;
    const w = tipEl.offsetWidth,
      x = Math.min(e.clientX + 14, innerWidth - w - 8);
    tipEl.style.transform = `translate(${Math.max(8, x)}px,${e.clientY + 16}px)`;
  });
  el.addEventListener('pointerleave', () => (tipEl.style.opacity = 0));
  el.addEventListener('focus', () => {
    const r = el.getBoundingClientRect();
    tipEl.innerHTML = f();
    tipEl.style.opacity = 1;
    tipEl.style.transform = `translate(${Math.max(8, Math.min(r.left, innerWidth - tipEl.offsetWidth - 8))}px,${r.bottom + 8}px)`;
  });
  el.addEventListener('blur', () => (tipEl.style.opacity = 0));
}
const KW = {
  py: 'def|return|import|from|as|if|elif|else|for|in|while|with|try|except|raise|and|or|not|None|True|False|class|lambda|print',
  sql: 'SELECT|FROM|WHERE|GROUP BY|ORDER BY|JOIN|LEFT|ON|AS|AND|OR|CASE|WHEN|THEN|ELSE|END|SUM|COUNT|AVG|ROUND|BETWEEN|DESC|ASC|OVER|WITH|date_trunc|CURRENT_DATE',
  dax: 'VAR|RETURN|CALCULATE|SUMX|SUM|DIVIDE|IF|SWITCH|FILTER|ALL|AVERAGEX|MAX|MIN|DATESYTD|SAMEPERIODLASTYEAR|SELECTEDVALUE|TRUE|FALSE|BLANK|COUNTROWS|ISBLANK',
  m: 'let|in|each|type|number|date|null|true|false|if|then|else',
  ps: 'Get-ChildItem|ForEach-Object|Rename-Item|Write-Host|Filter|NewName|Where-Object|Copy-Item|Join-Path',
  flow: 'Gatilho|Ações|Condição|Sim|Não|Para cada|Se|Então|Senão|Recorrência|Fim',
  xl: 'SE|SOMASES|SOMARPRODUTO|PROCV|PROCX|SEERRO|MÁXIMO|MÍNIMO|ARRED',
};
const CM = { py: '#', sql: '--', dax: '//', m: '//', ps: '#', flow: '#', xl: '//' };
function hl(src, lang) {
  const kw = KW[lang] || '',
    cm = (CM[lang] || '#').replace(/[/\-]/g, '\\$&');
  const re = new RegExp(
    `(${cm}.*$)|("(?:[^"\\\\\\n]|\\\\.)*"|'(?:[^'\\\\\\n]|\\\\.)*')|\\b(\\d+(?:[.,]\\d+)?)\\b|(${kw ? `(?<![\\wÀ-ÿ])(?:${kw})(?![\\wÀ-ÿ])` : '(?!)'})`,
    'gm',
  );
  let o = '',
    i = 0,
    m;
  while ((m = re.exec(src))) {
    o += esc(src.slice(i, m.index));
    const t = esc(m[0]);
    o += m[1]
      ? `<span class="c">${t}</span>`
      : m[2]
        ? `<span class="s">${t}</span>`
        : m[3]
          ? `<span class="n">${t}</span>`
          : `<span class="k">${t}</span>`;
    i = m.index + m[0].length;
  }
  return o + esc(src.slice(i));
}
function codeBox(host, title, lang, src) {
  const id = 'cb' + Math.random().toString(36).slice(2, 8);
  host.insertAdjacentHTML(
    'beforeend',
    `<div class="codebox"><h3>${esc(title)}</h3><button class="cp" data-t="${id}">Copiar</button><pre id="${id}" tabindex="0">${hl(src, lang)}</pre></div>`,
  );
}
document.addEventListener('click', async (e) => {
  const b = e.target.closest('.cp');
  if (!b) return;
  const el = $(b.dataset.t);
  try {
    await navigator.clipboard.writeText(el.textContent);
    b.textContent = 'Copiado';
  } catch (x) {
    b.textContent = 'Selecione e copie';
  }
  setTimeout(() => (b.textContent = 'Copiar'), 1600);
});
const svg = (w, h, inner, extra = '') =>
  `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" ${extra}>${inner}</svg>`;

const P = [
  { n: 'Folha e encargos da equipe mínima', nv: 1, im: 10, c: 1480, d: 'Equipe necessária para operar' },
  { n: 'Licenças de ERP e contabilidade', nv: 1, im: 10, c: 360, d: 'Contratos obrigatórios' },
  { n: 'Seguros e obrigações legais', nv: 1, im: 10, c: 220, d: 'Exigência regulatória' },
  { n: 'Manutenção e utilidades do escritório', nv: 2, im: 7, c: 310, d: 'Funcionamento do dia a dia' },
  { n: 'Auditoria e consultoria contábil', nv: 2, im: 8, c: 280, d: 'Revisão das demonstrações' },
  { n: 'Locação de veículos', nv: 2, im: 5, c: 330, d: 'Frota de apoio' },
  { n: 'Viagens e deslocamentos', nv: 3, im: 5, c: 240, d: 'Visitas a unidades' },
  { n: 'Treinamentos e certificações', nv: 3, im: 6, c: 150, d: 'Capacitação da equipe' },
  { n: 'Eventos e confraternizações', nv: 3, im: 3, c: 90, d: 'Clima e integração' },
  { n: 'Assinaturas e publicações', nv: 3, im: 2, c: 45, d: 'Material de consulta' },
  { n: 'Ferramentas de BI e automação', nv: 4, im: 9, c: 120, d: 'Novo: reduz horas manuais' },
  { n: 'Analista de dados (nova vaga)', nv: 4, im: 8, c: 210, d: 'Novo: análises de custo' },
];
const NV = {
  1: ['Essencial', 'var(--c1)'],
  2: ['Necessário', 'var(--c3)'],
  3: ['Desejável', 'var(--c2)'],
  4: ['Novo', 'var(--c2)'],
};
const ANT = 3600,
  IPCA = 0.045;
let ov = {};
const tot = P.reduce((s, p) => s + p.c, 0);
function solve(cap) {
  let rest = cap;
  const f = {};
  P.forEach((p, i) => {
    if (ov[i] === 'in' || p.nv === 1) {
      f[i] = 1;
      rest -= p.c;
    }
  });
  const order = P.map((p, i) => i)
    .filter((i) => f[i] === undefined && ov[i] !== 'out')
    .sort((a, b) =>
      (P[a].nv === 2) !== (P[b].nv === 2) ? (P[a].nv === 2 ? -1 : 1) : P[b].im / P[b].c - P[a].im / P[a].c,
    );
  for (const i of order) {
    if (P[i].c <= rest) {
      f[i] = 1;
      rest -= P[i].c;
    }
  }
  return f;
}
function render() {
  const cap = +$('cap').value;
  $('capv').textContent = 'R$ ' + nf(cap) + ' mil';
  const f = solve(cap),
    ok = P.filter((p, i) => f[i]),
    cut = P.filter((p, i) => !f[i]);
  const used = ok.reduce((s, p) => s + p.c, 0),
    ess = P.filter((p) => p.nv === 1).reduce((s, p) => s + p.c, 0),
    trad = ANT * (1 + IPCA);
  const lost = cut.reduce((s, p) => s + p.im, 0);
  $('kp').innerHTML = [
    ['Orçamento proposto', 'R$ ' + nf(used) + ' mil', sg(used - ANT) + ' mil vs ano anterior'],
    ['Tradicional (+4,5%)', 'R$ ' + nf(trad) + ' mil', sg(used - trad) + ' mil do base zero'],
    ['Pacotes financiados', ok.length + ' de ' + P.length, cut.length + ' ficaram de fora'],
    ['Impacto não financiado', lost + ' pontos', cut.length ? 'soma das notas dos cortados' : 'nenhum corte'],
  ]
    .map((x) => `<div class="kpi"><span>${x[0]}</span><b>${x[1]}</b><em>${x[2]}</em></div>`)
    .join('');
  $('rows').innerHTML = P.map((p, i) => {
    const on = !!f[i],
      m = ov[i];
    const st = on
      ? p.nv === 1
        ? ['g', '✓', 'Obrigatório']
        : m === 'in'
          ? ['n', '📌', 'Fixado']
          : ['g', '✓', 'Financiado']
      : m === 'out'
        ? ['n', '✕', 'Cortado por você']
        : ['b', '✕', 'Cortado'];
    return `<button class="row${on ? '' : ' off'}" data-i="${i}" role="listitem" aria-label="${p.n}, ${st[2]}"><span><b>${p.n}</b><em>${NV[p.nv][0]} · impacto ${p.im}/10 · ${p.d}</em></span><span class="v">${nf(p.c)}</span><span class="chip ${st[0]}">${st[1]} ${st[2]}</span></button>`;
  }).join('');
  const seg = [];
  for (const nv of [1, 2, 3, 4])
    ok.filter((p) => p.nv === nv).forEach((p) => seg.push([p.c, NV[nv][1], p.n]));
  const cutSum = cut.reduce((s, p) => s + p.c, 0);
  $('stk').innerHTML =
    seg
      .map((s) => `<i style="width:${(s[0] / tot) * 100}%;background:${s[1]}" title="${esc(s[2])}"></i>`)
      .join('') +
    (cutSum
      ? `<i style="width:${(cutSum / tot) * 100}%;background:var(--grid);box-shadow:inset 0 0 0 1px var(--orc)" title="Cortado"></i>`
      : '');
  let c =
    cap < ess
      ? `O teto de R$ ${nf(cap)} mil está abaixo do mínimo essencial (R$ ${nf(ess)} mil). Os pacotes obrigatórios continuam financiados e o orçamento passa do teto: é o sinal de que a discussão precisa subir para a liderança.`
      : `Com teto de R$ ${nf(cap)} mil, ${ok.length} pacotes são financiados por R$ ${nf(used)} mil. `;
  if (cap >= ess)
    c += cut.length
      ? `Ficam de fora: ${cut.map((p) => p.n.toLowerCase()).join(', ')}. `
      : 'Nenhum pacote foi cortado. ';
  const nw = ok.filter((p) => p.nv === 4).length;
  if (cap >= ess)
    c += nw
      ? `${nw} dos 2 pacotes novos entraram, financiados pela redução de gastos de menor impacto.`
      : 'Nenhum investimento novo coube neste teto.';
  $('cm').textContent = c;
  $('cmp').innerHTML =
    `<thead><tr><th>Critério</th><th class="l">Tradicional</th><th class="l">Base zero</th></tr></thead><tbody>
 <tr><td>Ponto de partida</td><td class="l">Orçamento do ano anterior</td><td class="l">Zero, com pacotes de decisão</td></tr>
 <tr><td>O que é discutido</td><td class="l">Só o aumento</td><td class="l">Todo o gasto</td></tr>
 <tr><td>Valor neste exemplo</td><td class="l">R$ ${nf(trad)} mil (+4,5% sobre o ano anterior)</td><td class="l">R$ ${nf(used)} mil com o teto atual</td></tr>
 <tr><td>Trabalho para as áreas</td><td class="l">Baixo</td><td class="l">Alto no primeiro ano, menor depois</td></tr>
 <tr><td>Risco principal</td><td class="l">Levar ineficiências adiante</td><td class="l">Cortar demais e desmotivar equipes</td></tr></tbody>`;
}
$('rows').addEventListener('click', (e) => {
  const b = e.target.closest('.row');
  if (!b) return;
  const i = +b.dataset.i;
  if (P[i].nv === 1) return;
  if (ov[i]) delete ov[i];
  else ov[i] = solve(+$('cap').value)[i] ? 'out' : 'in';
  render();
});
$('cap').addEventListener('input', render);
$('rst').addEventListener('click', () => {
  ov = {};
  $('cap').value = 3600;
  render();
});
render();
