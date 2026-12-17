/* Páginas internas: utilitários compartilhados. */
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
