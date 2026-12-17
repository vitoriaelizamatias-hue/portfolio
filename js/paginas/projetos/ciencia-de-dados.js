/* Estudo de caso: ciencia-de-dados. */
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

// ---- dicas
const TP = [
  [
    'Limpeza',
    'Olhe antes de limpar',
    'Rode info, describe e a proporção de nulos antes de mexer. Você descobre tipos errados e colunas vazias em um minuto.',
    'df.info()\ndf.describe(include="all")\ndf.isna().mean().sort_values()',
  ],
  [
    'Limpeza',
    'Padronize nomes de coluna',
    'Nomes sem espaço, acento e maiúscula evitam erro de digitação e facilitam juntar bases.',
    'df.columns = (df.columns.str.strip()\n  .str.lower().str.replace(" ", "_"))',
  ],
  [
    'Limpeza',
    'Formato brasileiro de data e número',
    'Datas dia/mês e números com vírgula decimal são fonte clássica de erro silencioso.',
    'pd.read_csv(f, sep=";", decimal=",",\n  thousands=".", parse_dates=["data"], dayfirst=True)',
  ],
  [
    'Limpeza',
    'Defina o que é duplicata',
    'Linha igual e registro repetido não são a mesma coisa. Escolha as colunas-chave e confira antes de apagar.',
    'df.duplicated(subset=["id","data"]).sum()',
  ],
  [
    'Estatística',
    'Média engana com outliers',
    'Um valor muito alto puxa a média. Compare com a mediana e olhe a distribuição antes de resumir.',
    'df["valor"].agg(["mean","median"])',
  ],
  [
    'Estatística',
    'Correlação não é causa',
    'Duas variáveis sobem juntas por causa de uma terceira com frequência. Pergunte qual mecanismo explicaria a relação.',
    '',
  ],
  [
    'Estatística',
    'Amostra pequena faz barulho',
    'Uma taxa de 40% em 10 casos e em 1.000 casos não têm a mesma confiança. Calcule a margem de erro.',
    'p, n = 0.40, 100\n1.96 * (p*(1-p)/n) ** 0.5   # ≈ 0,096',
  ],
  [
    'Estatística',
    'Teste muitas hipóteses, ache falsos positivos',
    'Com 20 testes a 5% de significância, espera-se cerca de um resultado "significativo" só por acaso.',
    '',
  ],
  [
    'Estatística',
    'Compare com um período equivalente',
    'Janeiro contra dezembro mistura efeito sazonal com mudança real. Compare mês com o mesmo mês do ano anterior.',
    '',
  ],
  [
    'Visualização',
    'Barras começam no zero',
    'Eixo cortado em barras exagera diferenças. Se precisar cortar, use ponto ou linha e avise.',
    '',
  ],
  [
    'Visualização',
    'Um gráfico, uma mensagem',
    'Escreva o título como conclusão: "Energia subiu 9% no segundo semestre". Quem lê entende sem decifrar.',
    '',
  ],
  [
    'Visualização',
    'Cor com função',
    'Use cor para identificar categorias, mostrar magnitude ou sinalizar status. Cor decorativa distrai.',
    '',
  ],
  [
    'Visualização',
    'Rótulo direto no lugar da legenda',
    'Escrever o nome na própria linha poupa o leitor de ir e voltar entre o gráfico e a legenda.',
    '',
  ],
  [
    'Modelagem',
    'Comece com um modelo simples',
    'Uma média ou uma regressão linear dá a referência. Se o modelo complexo não ganha dela, não compensa.',
    'from sklearn.dummy import DummyRegressor\nbase = DummyRegressor().fit(X_tr, y_tr)',
  ],
  [
    'Modelagem',
    'Separe treino e teste primeiro',
    'Qualquer ajuste feito com todos os dados (escala, imputação) vaza informação do teste para o treino.',
    'X_tr, X_te, y_tr, y_te = train_test_split(\n  X, y, test_size=0.2, random_state=42)',
  ],
  [
    'Modelagem',
    'Acurácia engana em classes raras',
    'Se 1% das transações são fraude, dizer "nenhuma é fraude" acerta 99%. Use precisão, recall e matriz de confusão.',
    'from sklearn.metrics import classification_report',
  ],
  [
    'Modelagem',
    'Confira o overfitting',
    'Desempenho ótimo no treino e fraco no teste indica que o modelo decorou. Use validação cruzada.',
    'cross_val_score(modelo, X, y, cv=5)',
  ],
  [
    'Carreira',
    'Comece pela pergunta de negócio',
    'Pergunte qual decisão será tomada e quando. Isso define a precisão necessária e evita análises que ninguém usa.',
    '',
  ],
  [
    'Carreira',
    'Documente as suposições',
    'Registre filtros, exclusões e regras. Na revisão, você explica em um minuto o que normalmente leva uma reunião.',
    '',
  ],
  [
    'Carreira',
    'SQL e Excel são base',
    'Antes de uma biblioteca nova, domine filtrar, agrupar e juntar tabelas. É o que mais se usa no dia a dia.',
    '',
  ],
];
const CATS = ['Todas', ...new Set(TP.map((t) => t[0]))];
let cat = 'Todas';
$('cats').innerHTML = CATS.map(
  (c) =>
    `<button aria-pressed="${c === cat}" class="pill" data-c="${c}" style="border:1px solid var(--line);background:none;border-radius:999px;font:600 13px Inter,sans-serif;color:var(--soft);padding:0 14px;min-height:44px;cursor:pointer">${c}</button>`,
).join('');
function paintCats() {
  $('cats')
    .querySelectorAll('button')
    .forEach((b) => {
      const on = b.dataset.c === cat;
      b.style.background = on ? 'var(--blue)' : 'none';
      b.style.color = on ? '#fff' : 'var(--soft)';
      b.style.borderColor = on ? 'var(--blue)' : 'var(--line)';
    });
}
function tips() {
  const q = $('q').value.toLowerCase().trim(),
    r = TP.filter(
      (t) => (cat === 'Todas' || t[0] === cat) && (!q || (t[1] + t[2] + t[3]).toLowerCase().includes(q)),
    );
  paintCats();
  $('tips').innerHTML =
    r
      .map(
        (t) =>
          `<div class="card"><span class="cat">${t[0]}</span><h3>${t[1]}</h3><p>${t[2]}</p>${t[3] ? `<pre>${hl(t[3], 'py')}</pre>` : ''}</div>`,
      )
      .join('') || '<p class="lead">Nenhuma dica encontrada. Tente outro termo.</p>';
}
$('cats').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (b) {
    cat = b.dataset.c;
    tips();
  }
});
$('q').addEventListener('input', tips);
tips();
// ---- anscombe
const AX = [10, 8, 13, 9, 11, 14, 6, 4, 12, 7, 5],
  AX4 = [8, 8, 8, 8, 8, 8, 8, 19, 8, 8, 8];
const AN = [
  [AX, [8.04, 6.95, 7.58, 8.81, 8.33, 9.96, 7.24, 4.26, 10.84, 4.82, 5.68]],
  [AX, [9.14, 8.14, 8.74, 8.77, 9.26, 8.1, 6.13, 3.1, 9.13, 7.26, 4.74]],
  [AX, [7.46, 6.77, 12.74, 7.11, 7.81, 8.84, 6.08, 5.39, 8.15, 6.42, 5.73]],
  [AX4, [6.58, 5.76, 7.71, 8.84, 8.47, 7.04, 5.25, 12.5, 5.56, 7.91, 6.89]],
];
const mean = (a) => a.reduce((s, v) => s + v, 0) / a.length,
  vr = (a) => {
    const m = mean(a);
    return a.reduce((s, v) => s + (v - m) ** 2, 0) / (a.length - 1);
  };
function reg(x, y) {
  const mx = mean(x),
    my = mean(y);
  let sxy = 0,
    sxx = 0,
    syy = 0;
  x.forEach((v, i) => {
    sxy += (v - mx) * (y[i] - my);
    sxx += (v - mx) ** 2;
    syy += (y[i] - my) ** 2;
  });
  const b = sxy / sxx;
  return { b, a: my - b * mx, r: sxy / Math.sqrt(sxx * syy) };
}
let ai = 0;
const ROM = ['I', 'II', 'III', 'IV'];
$('aq').innerHTML = ROM.map(
  (r, i) => `<button aria-pressed="${i == 0}" data-i="${i}">Conjunto ${r}</button>`,
).join('');
const ACM = [
  'Uma relação linear comum, com algum ruído. A reta descreve bem.',
  'Os pontos seguem uma curva. A reta é o modelo errado, e só o gráfico mostra isso.',
  'Uma reta quase perfeita, com um ponto fora da curva que puxa a reta. Vale investigar esse registro.',
  'Todos os x são iguais, menos um. A reta depende de um único ponto.',
];
function anscombe() {
  const [x, y] = AN[ai],
    g = reg(x, y),
    W = 420,
    H = 300,
    L = 36,
    B = 28,
    T = 10,
    R = 12,
    X = (v) => L + ((W - L - R) * (v - 2)) / 18,
    Y = (v) => T + (H - T - B) * (1 - (v - 2) / 12);
  let s = '';
  for (let v = 2; v <= 14; v += 2)
    s += `<line class="ax" x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end">${v}</text>`;
  for (let v = 4; v <= 20; v += 4) s += `<text x="${X(v)}" y="${H - 8}" text-anchor="middle">${v}</text>`;
  s += `<line x1="${X(3)}" x2="${X(19)}" y1="${Y(g.a + g.b * 3)}" y2="${Y(g.a + g.b * 19)}" stroke="var(--orc)" stroke-width="2" stroke-dasharray="5 4"/>`;
  x.forEach(
    (v, i) =>
      (s += `<circle cx="${X(v)}" cy="${Y(y[i])}" r="5" fill="var(--c1)" stroke="var(--surf)" stroke-width="2" tabindex="0" data-i="${i}"/>`),
  );
  $('ach').innerHTML = svg(W, H, s, 'aria-label="Dispersão do conjunto de Anscombe"');
  $('ach')
    .querySelectorAll('circle')
    .forEach((c) => {
      const i = +c.dataset.i;
      tip(c, () => `x: ${x[i]}<br>y: ${y[i]}`);
    });
  const row = (n, f) =>
    `<tr><td>${n}</td>${AN.map((d, k) => `<td${k === ai ? ' style="font-weight:700"' : ''}>${f(d[0], d[1])}</td>`).join('')}</tr>`;
  $('ast').innerHTML =
    `<thead><tr><th>Medida</th>${ROM.map((r) => `<th>${r}</th>`).join('')}</tr></thead><tbody>${row('Média de x', (x, y) => nf(mean(x), 2))}${row('Média de y', (x, y) => nf(mean(y), 2))}${row('Variância de x', (x, y) => nf(vr(x), 2))}${row('Variância de y', (x, y) => nf(vr(y), 2))}${row('Correlação', (x, y) => nf(reg(x, y).r, 3))}${row(
      'Reta: y =',
      (x, y) => {
        const q = reg(x, y);
        return nf(q.a, 2) + ' + ' + nf(q.b, 2) + 'x';
      },
    )}</tbody>`;
  $('acm').textContent = ACM[ai] + ' As medidas ao lado são praticamente idênticas nos quatro conjuntos.';
  $('aq')
    .querySelectorAll('button')
    .forEach((b, i) => b.setAttribute('aria-pressed', i === ai));
}
$('aq').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (b) {
    ai = +b.dataset.i;
    anscombe();
  }
});
anscombe();
// ---- benford
function rnd(seed) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const fmt = (v) => v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
function sample(kind) {
  const r = rnd(kind ? 7 : 11),
    a = [];
  for (let i = 0; i < 2000; i++) {
    let v = Math.pow(10, 2 + 4 * r());
    if (kind && r() < 0.35) v = 4500 + r() * 499;
    a.push(Math.round(v * 100) / 100);
  }
  return a.map(fmt).join('\n');
}
function parse(t) {
  return t
    .split(/[\s;]+/)
    .map((s) => {
      s = s.replace(/[^\d.,-]/g, '');
      if (!s) return NaN;
      if (s.includes(',') && s.includes('.')) s = s.replace(/\./g, '').replace(',', '.');
      else if (s.includes(',')) s = s.replace(',', '.');
      return parseFloat(s);
    })
    .filter((v) => isFinite(v) && Math.abs(v) >= 1e-9);
}
function benford() {
  const v = parse($('bt').value),
    n = v.length,
    c = Array(10).fill(0);
  v.forEach((x) => {
    const s = Math.abs(x).toExponential().charAt(0);
    c[+s]++;
  });
  $('bn').textContent = n
    ? `${nf(n)} valores lidos.`
    : 'Nenhum valor encontrado. Cole números separados por linha, espaço ou ponto e vírgula.';
  if (n < 1) {
    $('bch').innerHTML = '';
    $('bcm').textContent = '';
    return;
  }
  const W = 420,
    H = 280,
    L = 34,
    B = 28,
    T = 14,
    R = 8,
    mx = Math.max(35, ...c.map((x) => (x / n) * 100)) + 3,
    X = (d) => L + ((W - L - R) * (d - 0.5)) / 9,
    Y = (p) => T + (H - T - B) * (1 - p / mx),
    bw = ((W - L - R) / 9) * 0.6;
  let s = '';
  for (let p = 0; p <= mx; p += 10)
    s += `<line class="ax" x1="${L}" x2="${W - R}" y1="${Y(p)}" y2="${Y(p)}"/><text x="${L - 6}" y="${Y(p) + 4}" text-anchor="end">${p}%</text>`;
  let mad = 0,
    pts = [];
  for (let d = 1; d <= 9; d++) {
    const o = (c[d] / n) * 100,
      e = Math.log10(1 + 1 / d) * 100;
    mad += Math.abs(o - e);
    s += `<rect x="${X(d) - bw / 2}" y="${Y(o)}" width="${bw}" height="${Y(0) - Y(o)}" rx="4" fill="var(--c1)" data-d="${d}" tabindex="0"/><text x="${X(d)}" y="${H - 8}" text-anchor="middle">${d}</text>`;
    pts.push([X(d), Y(e), e]);
  }
  s +=
    `<path d="${pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ')}" fill="none" stroke="var(--c2)" stroke-width="2.5"/>` +
    pts
      .map(
        (p) =>
          `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="var(--c2)" stroke="var(--surf)" stroke-width="2"/>`,
      )
      .join('');
  mad /= 9;
  $('bch').innerHTML = svg(W, H, s, 'aria-label="Primeiro dígito observado contra o esperado por Benford"');
  $('bch')
    .querySelectorAll('rect')
    .forEach((r) => {
      const d = +r.dataset.d;
      tip(
        r,
        () =>
          `<b>Dígito ${d}</b><br>Observado: ${nf((c[d] / n) * 100, 1)}% (${c[d]})<br>Esperado: ${nf(Math.log10(1 + 1 / d) * 100, 1)}%`,
      );
    });
  const cl =
    mad <= 0.6
      ? ['g', '✓', 'Conformidade próxima']
      : mad <= 1.2
        ? ['g', '✓', 'Aceitável']
        : mad <= 1.5
          ? ['w', '!', 'Marginal']
          : ['b', '✕', 'Não conforme'];
  const big = [1, 2, 3, 4, 5, 6, 7, 8, 9]
    .map((d) => [d, (c[d] / n) * 100 - Math.log10(1 + 1 / d) * 100])
    .sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]))[0];
  $('bcm').innerHTML =
    `Desvio médio absoluto: <b>${nf(mad, 2)} p.p.</b> <span class="chip ${cl[0]}">${cl[1]} ${cl[2]}</span><br>O dígito mais afastado do esperado é o <b>${big[0]}</b> (${sg(big[1], 1)} p.p.). ${mad > 1.2 && n < 100 ? 'Poucos valores deixam o resultado instável. ' : ''}${mad > 1.2 ? 'Vale olhar os lançamentos que começam com esse dígito e ver se há limite de aprovação ou arredondamento por perto.' : 'A distribuição está dentro do esperado para dados naturais.'}`;
}
$('b1').onclick = () => {
  $('bt').value = sample(0);
  benford();
};
$('b2').onclick = () => {
  $('bt').value = sample(1);
  benford();
};
$('bt').addEventListener('input', benford);
$('bt').value = sample(0);
benford();
// ---- simpson
const SM = [
  [
    'Campanha A',
    [
      ['Clientes pequenos', 81, 87],
      ['Clientes grandes', 192, 263],
    ],
  ],
  [
    'Campanha B',
    [
      ['Clientes pequenos', 234, 270],
      ['Clientes grandes', 55, 80],
    ],
  ],
];
let sv = 's';
function simpson() {
  const pc = (a, b) => nf((a / b) * 100, 1) + '%';
  let t = '';
  if (sv === 's') {
    t =
      '<thead><tr><th>Segmento</th><th>Campanha A</th><th>Campanha B</th><th class="l">Quem converte mais</th></tr></thead><tbody>';
    [0, 1].forEach((i) => {
      const a = SM[0][1][i],
        b = SM[1][1][i];
      t += `<tr><td>${a[0]}</td><td>${a[1]} de ${a[2]} (${pc(a[1], a[2])})</td><td>${b[1]} de ${b[2]} (${pc(b[1], b[2])})</td><td class="l"><span class="chip g">✓ Campanha A</span></td></tr>`;
    });
    t += '</tbody>';
  } else {
    const A = SM[0][1].reduce((s, x) => [s[0] + x[1], s[1] + x[2]], [0, 0]),
      B = SM[1][1].reduce((s, x) => [s[0] + x[1], s[1] + x[2]], [0, 0]);
    t = `<thead><tr><th>Total</th><th>Campanha A</th><th>Campanha B</th><th class="l">Quem converte mais</th></tr></thead><tbody><tr><td>Todos os clientes</td><td>${A[0]} de ${A[1]} (${pc(...A)})</td><td>${B[0]} de ${B[1]} (${pc(...B)})</td><td class="l"><span class="chip g">✓ Campanha B</span></td></tr></tbody>`;
  }
  $('st').innerHTML = t;
  $('scm').textContent =
    sv === 's'
      ? 'Em cada segmento, a Campanha A converte mais. Mas a Campanha A foi aplicada principalmente a clientes grandes, que convertem menos em qualquer campanha.'
      : 'No total, a Campanha B parece melhor, só porque recebeu muito mais clientes pequenos, que convertem mais. O tamanho do cliente confunde a comparação. Antes de concluir, pergunte como os grupos foram formados.';
  $('sm')
    .querySelectorAll('button')
    .forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === sv));
}
$('sm').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (b) {
    sv = b.dataset.v;
    simpson();
  }
});
simpson();
// ---- checklist
const CK = [
  'Qual decisão esta análise vai apoiar, e quem decide?',
  'De onde vêm os dados e qual a data de corte?',
  'O que cada linha representa (granularidade)?',
  'Há valores nulos, duplicados ou fora do esperado?',
  'Os totais batem com uma fonte oficial (contabilidade, ERP)?',
  'Com o que estou comparando: orçado, mês anterior, mesmo mês do ano passado?',
  'A amostra é grande o bastante e representa o todo?',
  'Qual outra explicação existe para o que estou vendo?',
];
$('ck').innerHTML = CK.map(
  (c, i) => `<li><label><input type="checkbox" data-i="${i}"><span>${c}</span></label></li>`,
).join('');
$('ck').addEventListener('change', () => {
  const n = $('ck').querySelectorAll('input:checked').length;
  $('pb').style.width = (n / CK.length) * 100 + '%';
  $('pt').textContent =
    n === CK.length ? 'Tudo respondido. Pode começar a análise.' : `${n} de ${CK.length} respondidas.`;
});
$('pt').textContent = '0 de ' + CK.length + ' respondidas.';
const GL = [
  [
    'Valor-p',
    'Probabilidade de ver um resultado tão extremo quanto o observado se não houvesse efeito. Não é a probabilidade de a hipótese ser verdadeira.',
  ],
  [
    'Intervalo de confiança',
    'Faixa de valores plausíveis para a medida na população, dado o método e a amostra.',
  ],
  [
    'Outlier',
    'Valor muito distante dos demais. Pode ser erro de registro ou um evento real. Investigue antes de remover.',
  ],
  ['Overfitting', 'O modelo aprende o ruído do treino e perde desempenho em dados novos.'],
  ['Data leakage', 'Informação do futuro ou do teste que entra no treino e inflaciona o desempenho.'],
  ['Viés de seleção', 'A amostra não representa a população, por causa de como os dados foram coletados.'],
  ['Mediana', 'Valor do meio quando os dados são ordenados. Menos sensível a valores extremos que a média.'],
  ['Granularidade', 'O nível de detalhe de cada linha: por pedido, por cliente, por mês.'],
];
$('gl').innerHTML = GL.map(
  (g) => `<details class="acc"><summary>${g[0]}</summary><p>${g[1]}</p></details>`,
).join('');
$('roles').innerHTML = [
  [
    'Analista de dados',
    'Responde perguntas do negócio com consultas, planilhas e painéis. Forte em SQL, Excel e visualização.',
  ],
  [
    'Analista de BI',
    'Constrói e mantém modelos de dados e painéis para toda a empresa. Forte em modelagem e DAX.',
  ],
  [
    'Cientista de dados',
    'Usa estatística e aprendizado de máquina para prever e explicar. Forte em Python e experimentação.',
  ],
  [
    'Engenheiro de dados',
    'Constrói as rotinas que coletam, tratam e entregam os dados. Forte em SQL, Python e arquitetura de dados.',
  ],
]
  .map((r) => `<div class="card"><h3>${r[0]}</h3><p>${r[1]}</p></div>`)
  .join('');
