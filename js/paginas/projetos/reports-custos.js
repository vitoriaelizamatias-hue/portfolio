/* Estudo de caso: reports-custos. */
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

const M = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
const PO = [9800, 9600, 10200, 10400, 10600, 10800, 11000, 11000, 10800, 10600, 10200, 9800];
const PR = [9950, 9500, 10350, 10300, 10900, 10750, 11400, 11600, 11200, 10900, 10500, 10100];
const U = {
  energia: {
    n: 'Energia elétrica',
    un: 'kWh/t',
    co: 118,
    po: 0.63,
    cr: [117, 119, 118, 117, 119, 118, 124, 127, 129, 126, 123, 121],
    pr: [0.62, 0.62, 0.63, 0.63, 0.64, 0.64, 0.68, 0.69, 0.7, 0.7, 0.71, 0.71],
    f: 1000,
    pun: 'R$/kWh',
    d: 1,
  },
  agua: {
    n: 'Água',
    un: 'm³/t',
    co: 1.9,
    po: 4.8,
    cr: [1.88, 1.9, 1.92, 1.9, 1.87, 1.85, 1.9, 1.93, 1.95, 1.9, 1.88, 1.86],
    pr: [4.8, 4.8, 4.8, 4.9, 4.9, 4.9, 5.1, 5.1, 5.1, 5.2, 5.2, 5.2],
    f: 1000,
    pun: 'R$/m³',
    d: 2,
  },
  gas: {
    n: 'Gás natural',
    un: 'Nm³/t',
    co: 31,
    po: 3.1,
    cr: [31, 30.5, 31.2, 31, 30.8, 31.4, 31.2, 32.8, 33.5, 32.1, 31.5, 31.2],
    pr: [3.1, 3.1, 3.1, 3.12, 3.15, 3.2, 3.25, 3.3, 3.4, 3.4, 3.35, 3.3],
    f: 1000,
    pun: 'R$/Nm³',
    d: 1,
  },
};
const KEYS = ['energia', 'agua', 'gas'];
const cost = (k, m, real) => {
  const u = U[k];
  return real ? (PR[m] * u.cr[m] * u.pr[m]) / u.f : (PO[m] * u.co * u.po) / u.f;
};
function eff(k, m) {
  const u = U[k];
  return {
    vol: ((PR[m] - PO[m]) * u.co * u.po) / u.f,
    ef: (PR[m] * (u.cr[m] - u.co) * u.po) / u.f,
    pr: (PR[m] * u.cr[m] * (u.pr[m] - u.po)) / u.f,
  };
}
const PERS = [
  ['Ano inteiro', 0, 11],
  ['1º semestre', 0, 5],
  ['2º semestre', 6, 11],
  ['1º trimestre', 0, 2],
  ['2º trimestre', 3, 5],
  ['3º trimestre', 6, 8],
  ['4º trimestre', 9, 11],
];
$('per').innerHTML =
  '<optgroup label="Períodos">' +
  PERS.map((p, i) => `<option value="p${i}"${i == 2 ? ' selected' : ''}>${p[0]}</option>`).join('') +
  '</optgroup><optgroup label="Meses">' +
  M.map((m, i) => `<option value="m${i}">${m}</option>`).join('') +
  '</optgroup>';
let met = 'cu';
function rng() {
  const v = $('per').value;
  if (v[0] === 'p') {
    const p = PERS[+v.slice(1)];
    return [p[1], p[2], p[0]];
  }
  const i = +v.slice(1);
  return [i, i, M[i]];
}
const keysOf = (u) => (u === 'total' ? KEYS : [u]);
const sumC = (ks, a, b, real) => {
  let s = 0;
  for (const k of ks) for (let m = a; m <= b; m++) s += cost(k, m, real);
  return s;
};
const sumEff = (ks, a, b) => {
  const r = { vol: 0, ef: 0, pr: 0 };
  for (const k of ks)
    for (let m = a; m <= b; m++) {
      const e = eff(k, m);
      r.vol += e.vol;
      r.ef += e.ef;
      r.pr += e.pr;
    }
  return r;
};
const prodSum = (a, b, arr) => {
  let s = 0;
  for (let m = a; m <= b; m++) s += arr[m];
  return s;
};
function render() {
  const uk = $('u').value,
    ks = keysOf(uk),
    [a, b, pl] = rng(),
    O = sumC(ks, a, b, 0),
    R = sumC(ks, a, b, 1),
    V = R - O,
    e = sumEff(ks, a, b);
  const tO = prodSum(a, b, PO),
    tR = prodSum(a, b, PR),
    cuO = (O * 1000) / tO,
    cuR = (R * 1000) / tR;
  const name = uk === 'total' ? 'as três utilidades' : U[uk].n.toLowerCase();
  $('kp').innerHTML = [
    ['Custo realizado', 'R$ ' + nf(R) + ' mil', sg(V) + ' mil vs orçado (' + sg((V / O) * 100, 1) + '%)'],
    ['Custo orçado', 'R$ ' + nf(O) + ' mil', 'Produção orçada: ' + nf(tO) + ' t'],
    [
      'Custo por tonelada',
      'R$ ' + nf(cuR, 2),
      'Orçado: R$ ' + nf(cuO, 2) + ' (' + sg((cuR / cuO - 1) * 100, 1) + '%)',
    ],
    ['Produção', '' + nf(tR) + ' t', sg((tR / tO - 1) * 100, 1) + '% vs orçada'],
  ]
    .map((x) => `<div class="kpi"><span>${x[0]}</span><b>${x[1]}</b><em>${x[2]}</em></div>`)
    .join('');
  // waterfall
  const steps = [
    ['Orçado', O, 't'],
    ['Volume', e.vol, 'd'],
    ['Eficiência', e.ef, 'd'],
    ['Preço', e.pr, 'd'],
    ['Realizado', R, 't'],
  ];
  const base = Math.min(O, R) - Math.max(Math.abs(e.vol), Math.abs(e.ef), Math.abs(e.pr), Math.abs(V)) * 1.6,
    top = Math.max(O, R) + Math.max(Math.abs(e.vol), Math.abs(e.ef), Math.abs(e.pr)) * 0.9;
  const W = 520,
    H = 270,
    pl_ = 16,
    pb = 44,
    pt = 26,
    bw = 62,
    gap = (W - pl_ * 2 - bw * 5) / 4,
    y = (v) => pt + (H - pt - pb) * (1 - (v - base) / (top - base));
  let run = O,
    g = '';
  steps.forEach((s, i) => {
    const x = pl_ + i * (bw + gap);
    let y0, y1, fill, lab;
    if (s[2] === 't') {
      y0 = y(s[1]);
      y1 = y(base);
      fill = i === 0 ? 'var(--orc)' : 'var(--c1)';
      lab = 'R$ ' + nf(s[1]);
    } else {
      const nxt = run + s[1];
      y0 = y(Math.max(run, nxt));
      y1 = y(Math.min(run, nxt));
      fill = s[1] > 0 ? 'var(--c2)' : 'var(--c3)';
      lab = sg(s[1]) + ' mil';
      run = nxt;
    }
    const hh = Math.max(2, y1 - y0);
    g += `<rect x="${x}" y="${y0}" width="${bw}" height="${hh}" rx="4" fill="${fill}" data-i="${i}" tabindex="0"/><text x="${x + bw / 2}" y="${y0 - 7}" text-anchor="middle" style="font-weight:700;fill:var(--ink)">${lab}</text><text x="${x + bw / 2}" y="${H - pb + 20}" text-anchor="middle">${s[0]}</text>`;
    if (i < 4)
      g += `<line x1="${x + bw}" x2="${x + bw + gap}" y1="${s[2] === 't' ? y(s[1]) : y(run)}" y2="${s[2] === 't' ? y(s[1]) : y(run)}" stroke="var(--orc)" stroke-dasharray="3 3"/>`;
  });
  g += `<line class="ax" x1="0" x2="${W}" y1="${H - pb}" y2="${H - pb}"/>`;
  $('wf').innerHTML = svg(W, H, g, 'aria-label="Ponte do custo orçado ao realizado"');
  $('wfc').textContent =
    `Eixo vertical cortado (começa em R$ ${nf(base)} mil) para os efeitos aparecerem. Laranja: aumenta o custo. Verde: reduz.`;
  const tx = [
    'Custo orçado de R$ ' + nf(O) + ' mil',
    'Efeito do volume produzido: ' + sg(e.vol) + ' mil',
    'Efeito do consumo por tonelada: ' + sg(e.ef) + ' mil',
    'Efeito do preço pago: ' + sg(e.pr) + ' mil',
    'Custo realizado de R$ ' + nf(R) + ' mil',
  ];
  $('wf')
    .querySelectorAll('rect')
    .forEach((r) => tip(r, () => tx[+r.dataset.i]));
  // comentario
  const arr = [
    ['do volume produzido', e.vol],
    ['do consumo por tonelada (eficiência)', e.ef],
    ['do preço pago', e.pr],
  ].sort((x, y) => Math.abs(y[1]) - Math.abs(x[1]));
  const dir = V >= 0 ? 'acima' : 'abaixo';
  let c = `Em ${pl.toLowerCase()}, o custo de ${name} foi de R$ ${nf(R)} mil, ${nf(Math.abs((V / O) * 100), 1)}% ${dir} do orçado (${sg(V)} mil). O maior efeito veio ${arr[0][0]} (${sg(arr[0][1])} mil)`;
  c += arr[1] && Math.abs(arr[1][1]) > 1 ? `, seguido ${arr[1][0]} (${sg(arr[1][1])} mil).` : '.';
  c += ` O custo por tonelada ficou em R$ ${nf(cuR, 2)}, contra R$ ${nf(cuO, 2)} previstos.`;
  const ex =
    e.ef > Math.abs(V) * 0.3
      ? ' O desvio de eficiência é o que a operação consegue atacar: vale investigar equipamentos e rotinas nos meses mais afastados da meta.'
      : e.pr > Math.abs(V) * 0.3
        ? ' A tarifa explica boa parte do desvio; vale avaliar contrato, horário de consumo ou reajuste do orçado.'
        : '';
  $('cm').textContent = c + ex;
  // linha
  const isCE = met === 'ce' && uk !== 'total';
  $('lt').textContent = isCE ? 'Consumo específico (' + U[uk].un + ')' : 'Custo por tonelada (R$/t)';
  const real = [],
    orc = [];
  for (let m = 0; m < 12; m++) {
    if (isCE) {
      real.push(U[uk].cr[m]);
      orc.push(U[uk].co);
    } else {
      real.push((sumC(ks, m, m, 1) * 1000) / PR[m]);
      orc.push((sumC(ks, m, m, 0) * 1000) / PO[m]);
    }
  }
  const all = real.concat(orc),
    mn = Math.min(...all),
    mx = Math.max(...all),
    pad = (mx - mn) * 0.18 || 1,
    lo = mn - pad,
    hi = mx + pad;
  const W2 = 520,
    H2 = 270,
    L = 44,
    Rr = 70,
    T = 18,
    B = 30,
    x = (m) => L + ((W2 - L - Rr) * m) / 11,
    y2 = (v) => T + (H2 - T - B) * (1 - (v - lo) / (hi - lo));
  let s = '';
  for (let i = 0; i <= 4; i++) {
    const v = lo + ((hi - lo) * i) / 4;
    s += `<line class="ax" x1="${L}" x2="${W2 - Rr}" y1="${y2(v)}" y2="${y2(v)}"/><text x="${L - 6}" y="${y2(v) + 4}" text-anchor="end">${nf(v, isCE && U[uk].d > 1 ? 2 : isCE ? 0 : 1)}</text>`;
  }
  s += `<rect class="sel" x="${x(a) - 12}" y="${T}" width="${x(b) - x(a) + 24}" height="${H2 - T - B}" rx="6"/>`;
  M.forEach((m, i) => (s += `<text x="${x(i)}" y="${H2 - 8}" text-anchor="middle">${m}</text>`));
  const path = (a) => a.map((v, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y2(v).toFixed(1)).join(' ');
  s += `<path d="${path(orc)}" fill="none" stroke="var(--orc)" stroke-width="2" stroke-dasharray="5 4"/><path d="${path(real)}" fill="none" stroke="var(--c1)" stroke-width="2.5" stroke-linejoin="round"/>`;
  real.forEach(
    (v, i) =>
      (s += `<circle cx="${x(i)}" cy="${y2(v)}" r="4" fill="var(--c1)" stroke="var(--surf)" stroke-width="2"/>`),
  );
  s += `<text x="${x(11) + 10}" y="${y2(real[11]) + 4}" style="fill:var(--ink);font-weight:700">Realizado</text><text x="${x(11) + 10}" y="${y2(orc[11]) + (real[11] > orc[11] ? 18 : -6)}">Orçado</text>`;
  s += M.map(
    (m, i) =>
      `<rect x="${x(i) - (W2 - L - Rr) / 22}" y="${T}" width="${(W2 - L - Rr) / 11}" height="${H2 - T - B}" fill="transparent" data-m="${i}" tabindex="0"/>`,
  ).join('');
  $('ln').innerHTML = svg(W2, H2, s, 'aria-label="Evolução mensal"');
  $('ln')
    .querySelectorAll('rect[data-m]')
    .forEach((r) => {
      const i = +r.dataset.m;
      tip(
        r,
        () =>
          `<b>${M[i]}</b><br>Realizado: ${nf(real[i], isCE && U[uk].d > 1 ? 2 : 1)}<br>Orçado: ${nf(orc[i], isCE && U[uk].d > 1 ? 2 : 1)}<br>Desvio: ${sg((real[i] / orc[i] - 1) * 100, 1)}%`,
      );
    });
  // tabela
  let t =
    '<thead><tr><th>Mês</th><th>Produção (t)</th><th>vs orç.</th>' +
    (uk !== 'total' ? `<th>Consumo (${U[uk].un})</th><th>Meta</th>` : '') +
    '<th>Custo (R$ mil)</th><th>Orçado</th><th>Desvio</th><th class="l">Status</th></tr></thead><tbody>';
  for (let m = 0; m < 12; m++) {
    const r = sumC(ks, m, m, 1),
      o = sumC(ks, m, m, 0),
      d = (r / o - 1) * 100,
      st = d <= 2 ? ['g', '✓', 'Dentro'] : d <= 5 ? ['w', '!', 'Atenção'] : ['b', '✕', 'Fora'];
    t += `<tr${m >= a && m <= b ? ' style="background:color-mix(in srgb,var(--blue) 7%,transparent)"' : ''}><td>${M[m]}</td><td>${nf(PR[m])}</td><td>${sg((PR[m] / PO[m] - 1) * 100, 1)}%</td>${uk !== 'total' ? `<td>${nf(U[uk].cr[m], U[uk].d > 1 ? 2 : 1)}</td><td>${nf(U[uk].co, U[uk].d > 1 ? 2 : 1)}</td>` : ''}<td>${nf(r)}</td><td>${nf(o)}</td><td>${sg(d, 1)}%</td><td class="l"><span class="chip ${st[0]}">${st[1]} ${st[2]}</span></td></tr>`;
  }
  $('tb').innerHTML = t + '</tbody>';
}
['u', 'per'].forEach((i) => $(i).addEventListener('change', render));
$('met').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  met = b.dataset.m;
  $('met')
    .querySelectorAll('button')
    .forEach((x) => x.setAttribute('aria-pressed', x === b));
  render();
});
$('u').addEventListener('change', () => {
  const ce = $('met').querySelector('[data-m=ce]');
  ce.disabled = $('u').value === 'total';
  ce.style.opacity = ce.disabled ? 0.45 : 1;
});
// modelos
const MOD = [
  {
    t: 'One-page executivo',
    w: '<div class="b hd">Título com a conclusão do mês</div><div class="t4"><div class="b">Custo total</div><div class="b">Custo por t</div><div class="b">Produção</div><div class="b">Status geral</div></div><div class="t2"><div class="b tall">Ponte orçado → realizado</div><div class="b tall">Tendência 12 meses</div></div><div class="b">O que mudou · Por quê · O que fazer</div>',
    s: [
      ['Público', 'Diretoria e gerência'],
      ['Frequência', 'Mensal, até o 5º dia útil'],
      ['Pergunta', 'O custo está sob controle e, se não, por quê?'],
      ['Campos', 'Custo real e orçado, custo por tonelada, três efeitos, status, plano de ação'],
      ['Regra de ouro', 'Cabe em uma página e abre com a conclusão'],
    ],
  },
  {
    t: 'Operacional semanal',
    w: '<div class="b hd">Semana 27 · consumo por turno e por linha</div><div class="t2"><div class="b tall">Consumo específico por turno</div><div class="b tall">Ranking de linhas fora da meta</div></div><div class="t4"><div class="b">Alertas</div><div class="b">Paradas</div><div class="b">Meta da semana</div><div class="b">Ações abertas</div></div>',
    s: [
      ['Público', 'Supervisão e manutenção'],
      ['Frequência', 'Semanal, toda segunda-feira'],
      ['Pergunta', 'Onde o consumo saiu da meta e o que fazer hoje?'],
      ['Campos', 'Consumo por turno e linha, alerta de desvio, ocorrências de parada, ações em aberto'],
      ['Regra de ouro', 'Mostra o problema onde alguém consegue agir'],
    ],
  },
  {
    t: 'Custo unitário por produto',
    w: '<div class="b hd">Custo por tonelada por produto</div><div class="t2"><div class="b tall">Composição: energia, água, gás, mão de obra</div><div class="b tall">Real × padrão por produto</div></div><div class="b">Produtos com maior desvio de margem</div>',
    s: [
      ['Público', 'Controladoria e comercial'],
      ['Frequência', 'Mensal, após o fechamento'],
      ['Pergunta', 'Quanto custa produzir cada item e qual margem sobra?'],
      ['Campos', 'Custo por tonelada por componente, custo padrão, desvio, margem de contribuição'],
      ['Regra de ouro', 'Mesma regra de rateio todo mês, documentada'],
    ],
  },
];
let mi = 0;
$('mt').innerHTML = MOD.map(
  (m, i) => `<button role="tab" aria-selected="${i == 0}" data-i="${i}">${m.t}</button>`,
).join('');
const mrender = () => {
  $('mw').innerHTML = MOD[mi].w;
  $('ms').innerHTML = MOD[mi].s.map((x) => `<dt>${x[0]}</dt><dd>${x[1]}</dd>`).join('');
  $('mt')
    .querySelectorAll('button')
    .forEach((b, i) => b.setAttribute('aria-selected', i == mi));
};
$('mt').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (b) {
    mi = +b.dataset.i;
    mrender();
  }
});
mrender();
codeBox(
  $('codes'),
  'DAX · três efeitos',
  'dax',
  `Efeito Volume =
SUMX ( Fato,
  ( Fato[ProdReal] - Fato[ProdOrc] ) * Fato[ConsOrc] * Fato[PrecoOrc] ) / 1000

Efeito Eficiencia =
SUMX ( Fato,
  Fato[ProdReal] * ( Fato[ConsReal] - Fato[ConsOrc] ) * Fato[PrecoOrc] ) / 1000

Efeito Preco =
SUMX ( Fato,
  Fato[ProdReal] * Fato[ConsReal] * ( Fato[PrecoReal] - Fato[PrecoOrc] ) ) / 1000

Custo por tonelada =
DIVIDE ( SUMX ( Fato, Fato[ProdReal] * Fato[ConsReal] * Fato[PrecoReal] ),
         SUM ( Fato[ProdReal] ) )`,
);
codeBox(
  $('codes'),
  'Excel · mesma lógica na planilha',
  'xl',
  `// colunas: B produção real | C produção orç. | D consumo real | E consumo orç. | F preço real | G preço orç.
Volume      =(B2-C2)*E2*G2/1000
Eficiência  =B2*(D2-E2)*G2/1000
Preço       =B2*D2*(F2-G2)/1000
Variação    =B2*D2*F2/1000-C2*E2*G2/1000
Confere     =SE(ARRED(H2-(I2+J2+K2);6)=0;"ok";"revisar")`,
);
render();
