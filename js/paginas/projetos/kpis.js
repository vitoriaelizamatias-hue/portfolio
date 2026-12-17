/* Estudo de caso: kpis. */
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

const T = [
  {
    id: 'e',
    n: 'Margem EBITDA',
    p: null,
    f: 'EBITDA ÷ Receita líquida',
    src: 'DRE gerencial',
    fr: 'Mensal',
    ow: 'Diretoria financeira',
    pol: 'Maior é melhor',
    meta: '24%',
    tr: 'Não mostra investimento nem capital de giro. Olhar junto com o caixa.',
  },
  {
    id: 'r',
    n: 'Receita líquida',
    p: 'e',
    f: 'Receita bruta − deduções',
    src: 'ERP, faturamento',
    fr: 'Mensal',
    ow: 'Comercial',
    pol: 'Maior é melhor',
    meta: 'R$ 98 mi',
    tr: 'Receita sem margem pode destruir resultado.',
  },
  {
    id: 'v',
    n: 'Volume vendido',
    p: 'r',
    f: 'Toneladas faturadas no período',
    src: 'Faturamento',
    fr: 'Mensal',
    ow: 'Comercial',
    pol: 'Maior é melhor',
    meta: '125 mil t',
    tr: 'Separar volume contratado de volume spot.',
  },
  {
    id: 'pm',
    n: 'Preço médio líquido',
    p: 'r',
    f: 'Receita líquida ÷ Volume vendido',
    src: 'Faturamento',
    fr: 'Mensal',
    ow: 'Comercial',
    pol: 'Maior é melhor',
    meta: 'R$ 790/t',
    tr: 'Compare com a mesma base de mix para não confundir preço e mix.',
  },
  {
    id: 'mx',
    n: 'Mix de produtos',
    p: 'r',
    f: '% do volume por linha de produto',
    src: 'Faturamento',
    fr: 'Mensal',
    ow: 'Comercial',
    pol: 'Mais volume nas linhas de maior margem',
    meta: 'Mix orçado',
    tr: 'Mix muda sem aviso e afeta margem sem aparecer no preço médio.',
  },
  {
    id: 'c',
    n: 'Custo do produto vendido',
    p: 'e',
    f: 'Custos diretos e indiretos de produção',
    src: 'Contabilidade de custos',
    fr: 'Mensal',
    ow: 'Operações',
    pol: 'Menor é melhor',
    meta: 'R$ 71 mi',
    tr: 'Precisa de rateio padronizado entre meses.',
  },
  {
    id: 'cu',
    n: 'Custo por tonelada',
    p: 'c',
    f: 'Custo do produto vendido ÷ Produção',
    src: 'Custos',
    fr: 'Mensal',
    ow: 'Operações',
    pol: 'Menor é melhor',
    meta: 'R$ 790/t',
    tr: 'Queda por diluição de custo fixo pode esconder ineficiência.',
  },
  {
    id: 'ce',
    n: 'Consumo específico de energia',
    p: 'c',
    f: 'kWh consumidos ÷ toneladas produzidas',
    src: 'Medidores e apontamento',
    fr: 'Diário',
    ow: 'Manutenção e operação',
    pol: 'Menor é melhor',
    meta: '118 kWh/t',
    tr: 'Medidor descalibrado gera alarme falso.',
  },
  {
    id: 'rd',
    n: 'Rendimento da produção',
    p: 'c',
    f: 'Produto acabado ÷ Matéria-prima processada',
    src: 'Apontamento de produção',
    fr: 'Diário',
    ow: 'Operações',
    pol: 'Maior é melhor',
    meta: '96%',
    tr: 'Apontamento manual atrasa e distorce.',
  },
  {
    id: 'd',
    n: 'Despesas operacionais',
    p: 'e',
    f: 'Despesas comerciais + administrativas',
    src: 'Contabilidade',
    fr: 'Mensal',
    ow: 'Planejamento',
    pol: 'Menor é melhor',
    meta: 'R$ 8,8 mi',
    tr: 'Cortar despesa que gera venda piora o resultado.',
  },
  {
    id: 'dr',
    n: 'Despesas % da receita',
    p: 'd',
    f: 'Despesas operacionais ÷ Receita líquida',
    src: 'DRE gerencial',
    fr: 'Mensal',
    ow: 'Planejamento',
    pol: 'Menor é melhor',
    meta: '9,0%',
    tr: 'Receita maior melhora o índice mesmo sem controle de gasto.',
  },
  {
    id: 'he',
    n: 'Horas extras % da folha',
    p: 'd',
    f: 'Custo de horas extras ÷ Folha total',
    src: 'Folha de pagamento',
    fr: 'Mensal',
    ow: 'Recursos humanos',
    pol: 'Menor é melhor',
    meta: '4%',
    tr: 'Pico sazonal precisa de comparação com o mesmo mês do ano anterior.',
  },
];
let sel = 'e';
const byP = (p) => T.filter((t) => t.p === p);
function tree(p) {
  const k = byP(p);
  return k.length ? '<ul>' + k.map((t) => `<li>${node(t)}</li>`).join('') + '</ul>' : '';
}
function node(t) {
  return `<button aria-pressed="${t.id === sel}" data-id="${t.id}">${t.n}</button>${tree(t.id)}`;
}
function showT() {
  $('tree').innerHTML = `<li class="root">${node(T[0])}</li>`;
  const t = T.find((x) => x.id === sel),
    pais = [];
  let c = t;
  while (c.p) {
    c = T.find((x) => x.id === c.p);
    pais.unshift(c.n);
  }
  $('det').innerHTML =
    `<h3>${t.n}</h3><dl><dt>Definição</dt><dd>${t.f}</dd><dt>Fonte</dt><dd>${t.src}</dd><dt>Frequência</dt><dd>${t.fr}</dd><dt>Dono</dt><dd>${t.ow}</dd><dt>Polaridade</dt><dd>${t.pol}</dd><dt>Meta</dt><dd>${t.meta}</dd><dt>Caminho</dt><dd>${pais.length ? pais.join(' → ') + ' → ' : ''}${t.n}</dd><dt>Cuidado</dt><dd>${t.tr}</dd></dl>`;
}
$('tree').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (b) {
    sel = b.dataset.id;
    showT();
  }
});
showT();
// scorecard
const S = [
  [
    'Financeira',
    'Margem EBITDA',
    '%',
    1,
    24,
    [22.1, 22.8, 23.0, 23.6, 23.9, 24.4, 24.8, 24.1, 23.5, 23.2, 23.7, 24.2],
    1,
  ],
  [
    'Financeira',
    'Custo por tonelada',
    'R$/t',
    0,
    790,
    [812, 806, 801, 797, 792, 788, 781, 796, 805, 810, 801, 792],
    0,
  ],
  [
    'Financeira',
    'Despesas % da receita',
    '%',
    0,
    9,
    [9.6, 9.5, 9.3, 9.2, 9.1, 9, 8.9, 9.1, 9.2, 9.3, 9.1, 9],
    1,
  ],
  ['Clientes', 'OTIF', '%', 1, 95, [91, 92, 93, 94, 94, 95, 96, 95, 93, 92, 94, 95], 0],
  [
    'Clientes',
    'Reclamações por mil entregas',
    '',
    0,
    4,
    [5.2, 4.9, 4.6, 4.4, 4.1, 3.9, 3.6, 3.8, 4.3, 4.5, 4, 3.7],
    1,
  ],
  [
    'Processos',
    'Rendimento da produção',
    '%',
    1,
    96,
    [94.8, 95.1, 95.4, 95.7, 96, 96.2, 96.4, 95.8, 95.2, 95, 95.6, 96.1],
    1,
  ],
  [
    'Processos',
    'Disponibilidade de equipamentos',
    '%',
    1,
    92,
    [90, 91, 91.5, 92, 92.5, 92.8, 93, 91, 89.5, 90, 91.5, 92.3],
    1,
  ],
  [
    'Processos',
    'Consumo de energia',
    'kWh/t',
    0,
    118,
    [117, 119, 118, 117, 119, 118, 124, 127, 129, 126, 123, 121],
    0,
  ],
  [
    'Pessoas',
    'Taxa de frequência de acidentes',
    '',
    0,
    2,
    [2.6, 2.4, 2.4, 2.2, 2.1, 2, 1.9, 2.1, 2.2, 2, 1.8, 1.7],
    1,
  ],
  ['Pessoas', 'Absenteísmo', '%', 0, 2.5, [3.1, 3, 2.8, 2.9, 2.7, 2.6, 2.5, 2.8, 2.9, 2.7, 2.5, 2.4], 1],
];
const MS = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
const ach = (s, m) => (s[3] ? s[5][m] / s[4] : s[4] / s[5][m]);
const stt = (a) => (a >= 1 ? ['g', '✓', 'Dentro'] : a >= 0.95 ? ['w', '!', 'Atenção'] : ['b', '✕', 'Fora']);
function spark(s, m) {
  const a = s[5],
    mn = Math.min(...a, s[4]),
    mx = Math.max(...a, s[4]),
    x = (i) => 4 + i * (102 / 11),
    y = (v) => 26 - ((v - mn) / (mx - mn || 1)) * 22;
  return `<svg class="sp" viewBox="0 0 110 30" aria-hidden="true"><line x1="4" x2="106" y1="${y(s[4])}" y2="${y(s[4])}" stroke="var(--orc)" stroke-dasharray="3 3"/><path d="${a.map((v, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1)).join(' ')}" fill="none" stroke="var(--c1)" stroke-width="2" stroke-linejoin="round"/><circle cx="${x(m)}" cy="${y(a[m])}" r="4" fill="var(--c1)" stroke="var(--surf)" stroke-width="2"/></svg>`;
}
function sc() {
  const m = +$('mo').value;
  $('mv').textContent = MS[m] + '/2026';
  const A = S.map((s) => ach(s, m)),
    idx = (A.reduce((a, b) => a + Math.min(b, 1.2), 0) / A.length) * 100,
    n = [0, 0, 0];
  A.forEach((a) => n[a >= 1 ? 0 : a >= 0.95 ? 1 : 2]++);
  $('kp').innerHTML = [
    ['Índice de atingimento', nf(idx, 1) + '%', 'média, com teto de 120% por indicador'],
    ['Dentro da meta', n[0] + ' de 10', '✓ indicadores'],
    ['Em atenção', n[1] + ' de 10', '! entre 95% e 99,9%'],
    ['Fora da meta', n[2] + ' de 10', '✕ abaixo de 95%'],
  ]
    .map((x) => `<div class="kpi"><span>${x[0]}</span><b>${x[1]}</b><em>${x[2]}</em></div>`)
    .join('');
  let t =
      '<thead><tr><th>Indicador</th><th>Realizado</th><th>Meta</th><th>Atingimento</th><th class="l">12 meses</th><th class="l">Status</th></tr></thead><tbody>',
    last = '';
  S.forEach((s, i) => {
    const a = A[i],
      st = stt(a),
      d = s[6] ? 1 : s[4] < 10 ? 1 : 0;
    const pe = s[0] !== last ? `<span class="pers">${s[0]}</span><br>` : '';
    last = s[0];
    t += `<tr><td>${pe}${s[1]}</td><td>${nf(s[5][m], d)} ${s[2]}</td><td>${nf(s[4], d)} ${s[2]}</td><td>${nf(a * 100, 1)}%</td><td class="l">${spark(s, m)}</td><td class="l"><span class="chip ${st[0]}">${st[1]} ${st[2]}</span></td></tr>`;
  });
  $('sc').innerHTML = t + '</tbody>';
  const bad = S.map((s, i) => [s[1], A[i]])
      .filter((x) => x[1] < 0.95)
      .sort((a, b) => a[1] - b[1]),
    war = S.map((s, i) => [s[1], A[i]]).filter((x) => x[1] >= 0.95 && x[1] < 1);
  $('cm').textContent =
    `Em ${MS[m]}, o índice de atingimento foi de ${nf(idx, 1)}%, com ${n[0]} indicadores dentro da meta. ` +
    (bad.length
      ? `Fora da meta: ${bad.map((x) => x[0].toLowerCase() + ' (' + nf(x[1] * 100, 1) + '%)').join(', ')}. `
      : 'Nenhum indicador ficou abaixo de 95% da meta. ') +
    (war.length ? `Em atenção: ${war.map((x) => x[0].toLowerCase()).join(', ')}.` : '');
  const r = $('sc').querySelectorAll('tbody tr');
  r.forEach((tr, i) => {
    const s = S[i];
    tip(
      tr.querySelector('svg'),
      () => `<b>${s[1]}</b><br>${MS[m]}: ${nf(s[5][m], 2)} ${s[2]}<br>Meta: ${nf(s[4], 2)} ${s[2]}`,
    );
  });
}
$('mo').addEventListener('input', sc);
sc();
// dicionario
const D = [
  ['Finanças', 'Margem EBITDA', 'EBITDA ÷ Receita líquida', 'DRE gerencial', 'Mensal'],
  [
    'Finanças',
    'Prazo médio de recebimento',
    'Contas a receber ÷ Receita × dias do período',
    'Contas a receber',
    'Mensal',
  ],
  [
    'Finanças',
    'Prazo médio de pagamento',
    'Fornecedores ÷ Custos e compras × dias do período',
    'Contas a pagar',
    'Mensal',
  ],
  [
    'Finanças',
    'Dívida líquida ÷ EBITDA',
    '(Dívida bruta − Caixa) ÷ EBITDA dos últimos 12 meses',
    'Balanço e DRE',
    'Trimestral',
  ],
  ['Finanças', 'Desvio orçamentário', '(Realizado − Orçado) ÷ Orçado', 'Orçamento e contabilidade', 'Mensal'],
  [
    'Finanças',
    'ROIC',
    'Resultado operacional após impostos ÷ Capital investido',
    'Balanço e DRE',
    'Trimestral',
  ],
  ['Operações', 'OEE', 'Disponibilidade × Performance × Qualidade', 'Apontamento de máquina', 'Diário'],
  [
    'Operações',
    'Rendimento',
    'Produto acabado ÷ Matéria-prima processada',
    'Apontamento de produção',
    'Diário',
  ],
  ['Operações', 'Consumo específico', 'Consumo da utilidade ÷ Produção', 'Medidores', 'Diário'],
  ['Operações', 'MTBF', 'Horas em operação ÷ Número de falhas', 'Ordens de manutenção', 'Mensal'],
  ['Operações', 'MTTR', 'Horas de reparo ÷ Número de falhas', 'Ordens de manutenção', 'Mensal'],
  ['Operações', 'Giro de estoque', 'Custo dos produtos vendidos ÷ Estoque médio', 'ERP', 'Mensal'],
  ['Comercial', 'Ticket médio', 'Receita ÷ Número de pedidos', 'Faturamento', 'Mensal'],
  ['Comercial', 'Taxa de conversão', 'Propostas ganhas ÷ Propostas emitidas', 'CRM', 'Mensal'],
  ['Comercial', 'Churn de clientes', 'Clientes perdidos no período ÷ Clientes no início', 'CRM', 'Mensal'],
  ['Comercial', 'OTIF', 'Pedidos entregues no prazo e completos ÷ Total de pedidos', 'Logística', 'Mensal'],
  ['Comercial', 'NPS', '% de promotores − % de detratores', 'Pesquisa de satisfação', 'Trimestral'],
  ['Pessoas', 'Turnover', 'Desligamentos ÷ Quadro médio', 'Folha de pagamento', 'Mensal'],
  ['Pessoas', 'Absenteísmo', 'Horas de ausência ÷ Horas previstas', 'Ponto eletrônico', 'Mensal'],
  [
    'Pessoas',
    'Taxa de frequência de acidentes',
    'Acidentes com afastamento × 1.000.000 ÷ Horas trabalhadas',
    'Segurança do trabalho',
    'Mensal',
  ],
  [
    'Pessoas',
    'Horas de treinamento',
    'Horas de treinamento ÷ Número de pessoas',
    'Gestão de pessoas',
    'Mensal',
  ],
  ['Qualidade', 'Reclamações por mil entregas', 'Reclamações × 1.000 ÷ Entregas', 'SAC', 'Mensal'],
  ['Qualidade', 'Retrabalho', 'Peças retrabalhadas ÷ Peças produzidas', 'Apontamento de produção', 'Semanal'],
  [
    'Qualidade',
    'Aprovação na primeira passagem',
    'Peças aprovadas sem retrabalho ÷ Peças produzidas',
    'Controle de qualidade',
    'Semanal',
  ],
];
const AR = ['Todas', ...new Set(D.map((d) => d[0]))];
let ar = 'Todas';
$('ar').innerHTML = AR.map(
  (a) => `<button class="pill" aria-pressed="${a === ar}" data-a="${a}">${a}</button>`,
).join('');
function dt() {
  const q = $('q').value.toLowerCase().trim(),
    rows = D.filter(
      (d) => (ar === 'Todas' || d[0] === ar) && (!q || (d[1] + ' ' + d[2]).toLowerCase().includes(q)),
    );
  $('dt').innerHTML =
    '<thead><tr><th>Indicador</th><th class="l">Área</th><th class="l">Fórmula</th><th class="l">Fonte</th><th class="l">Frequência</th></tr></thead><tbody>' +
    (rows
      .map(
        (d) =>
          `<tr><td>${d[1]}</td><td class="l">${d[0]}</td><td class="l" style="white-space:normal;min-width:240px">${d[2]}</td><td class="l">${d[3]}</td><td class="l">${d[4]}</td></tr>`,
      )
      .join('') ||
      '<tr><td colspan="5" class="l">Nenhum indicador encontrado. Tente outro termo ou escolha Todas.</td></tr>') +
    '</tbody>';
  return rows;
}
$('ar').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (b) {
    ar = b.dataset.a;
    $('ar')
      .querySelectorAll('button')
      .forEach((x) => x.setAttribute('aria-pressed', x === b));
    dt();
  }
});
$('q').addEventListener('input', dt);
dt();
$('cpd').onclick = async () => {
  const csv =
    'area;indicador;formula;fonte;frequencia\n' +
    dt()
      .map((d) => d.join(';'))
      .join('\n');
  try {
    await navigator.clipboard.writeText(csv);
    $('cpd').textContent = 'Copiado';
  } catch (e) {
    $('cpd').textContent = 'Não foi possível copiar';
  }
  setTimeout(() => ($('cpd').textContent = 'Copiar como CSV'), 1600);
};
// setores
const SE = [
  [
    'Companhias aéreas',
    'ASK, RPK, taxa de ocupação, RASK, CASK, yield',
    'Compare RASK (receita por assento-quilômetro oferecido) com CASK (custo por ASK): a diferença é a margem unitária.',
  ],
  [
    'Varejo',
    'Vendas nas mesmas lojas, EBITDA ajustado, giro de estoque, vendas por m²',
    'Crescimento total mistura lojas novas e antigas. As vendas nas mesmas lojas mostram o desempenho orgânico.',
  ],
  [
    'Bancos',
    'Índice de eficiência, inadimplência acima de 90 dias, ROE, margem financeira',
    'Eficiência baixa é melhor. Olhe inadimplência junto com a provisão para devedores duvidosos.',
  ],
  [
    'Saneamento',
    'Índice de perdas na distribuição, cobertura de água e esgoto, inadimplência',
    'Perdas menores aumentam a receita sem aumentar a produção de água.',
  ],
  [
    'Mineração e siderurgia',
    'Custo caixa por tonelada, volume produzido, EBITDA por tonelada',
    'Custo caixa não inclui depreciação. Compare com o preço de venda do mesmo período.',
  ],
  [
    'Alimentos e bebidas',
    'Volume, preço e mix, margem bruta, EBITDA',
    'Separe quanto do crescimento veio de volume e quanto de preço e mix.',
  ],
];
$('set').innerHTML = SE.map(
  (s) =>
    `<div class="card"><h3>${s[0]}</h3><strong>Indicadores comuns</strong><p>${s[1]}</p><p style="margin-top:10px"><strong>Como ler</strong><br>${s[2]}</p></div>`,
).join('');
$('cu').innerHTML = [
  [
    'Indicador não é o objetivo',
    'Quando uma medida vira meta, as pessoas passam a otimizá-la. Combine indicadores que se equilibram, como custo e qualidade.',
  ],
  ['Um dono por indicador', 'Se todos respondem, ninguém responde. O dono explica o desvio e propõe a ação.'],
  [
    'Polaridade explícita',
    'Escreva se maior ou menor é melhor. Sem isso, o semáforo pinta de verde o que piorou.',
  ],
  [
    'Indicador de causa e de efeito',
    'Resultado (EBITDA) chega tarde. Acompanhe também as causas (consumo, disponibilidade) que avisam antes.',
  ],
  ['Meta com base', 'Meta sem histórico nem benchmark vira chute. Registre como foi definida.'],
  [
    'Poucos e revisados',
    'Dez indicadores bem cuidados valem mais que cinquenta esquecidos. Revise a lista uma vez por ano.',
  ],
]
  .map((c) => `<div class="card"><h3>${c[0]}</h3><p>${c[1]}</p></div>`)
  .join('');
codeBox(
  $('codes'),
  'DAX · atingimento e status',
  'dax',
  `Atingimento % =
VAR real = [Realizado]
VAR meta = [Meta]
RETURN
IF ( SELECTEDVALUE ( KPI[Polaridade] ) = "alta",
     DIVIDE ( real, meta ),
     DIVIDE ( meta, real ) )

Status =
VAR a = [Atingimento %]
RETURN SWITCH ( TRUE (),
     a >= 1,    "Dentro",
     a >= 0.95, "Atenção",
     "Fora" )`,
);
codeBox(
  $('codes'),
  'DAX · acumulado e comparação',
  'dax',
  `Realizado YTD =
CALCULATE ( [Realizado], DATESYTD ( Calendario[Data] ) )

Mês anterior =
CALCULATE ( [Realizado], DATEADD ( Calendario[Data], -1, MONTH ) )

Variação vs mês anterior =
DIVIDE ( [Realizado] - [Mês anterior], [Mês anterior] )

// índice geral, com teto de 120% por indicador
Índice de atingimento =
AVERAGEX ( VALUES ( KPI[Indicador] ),
           MIN ( [Atingimento %], 1.2 ) )`,
);
