/* Habilidades: seção em formato de editor de código (IDE). */
/* Habilidades em estilo IDE */
{
  const F = [
    {
      f: 'financas.py',
      t: 'Finanças e negócio',
      lang: 'Python',
      c: '#ffd43b',
      items: [
        ['FP&A', 'planejamento e análise financeira'],
        ['Planejamento orçamentário', 'elaboração e acompanhamento do orçamento'],
        ['Análise de variações', 'orçado x realizado, todo mês'],
        ['Controladoria', ''],
        ['Indicadores de performance', 'acompanhamento e reports'],
        ['Custos', 'reports de consumo e custos'],
        ['Valuation', 'precificação de empresas (CEFIS)'],
      ],
    },
    {
      f: 'dados.sql',
      t: 'Dados e BI',
      lang: 'SQL',
      c: '#4fc3f7',
      items: [
        ['Power BI', 'dashboards e indicadores'],
        ['Python', 'análise, visualização e Flask'],
        ['Excel avançado', 'modelos e controles'],
        ['R', 'análise de dados (Enap)'],
        ['Estatística', ''],
        ['Storytelling com dados', 'relatórios gerenciais'],
        ['Machine learning', 'formação Alura'],
        ['Desenvolvimento de sistemas', 'Python, Flask, SQL, HTML e CSS'],
        ['Automação de rotinas', 'Power Automate e Python'],
      ],
    },
    {
      f: 'operacoes.yaml',
      t: 'Operações',
      lang: 'YAML',
      c: '#4db6ac',
      items: [
        ['Inteligência operacional', 'indicadores e análise de divergências'],
        ['Utilidades e consumíveis', 'consumo, custos e automação dos dados'],
        ['Padronização de processos', 'instruções de trabalho'],
      ],
    },
    {
      f: 'gestao.yaml',
      t: 'Gestão',
      lang: 'YAML',
      c: '#ff8a65',
      items: [
        ['Lean Seis Sigma', 'White Belt'],
        ['Métodos ágeis', 'Business Agility'],
        ['Gestão de projetos', ''],
      ],
    },
    {
      f: 'comunicacao.md',
      t: 'Comunicação',
      lang: 'Markdown',
      c: '#9fe0b4',
      items: [
        ['Apresentações gerenciais', 'storytelling para a liderança'],
        ['Didática', 'professora de matemática e monitora'],
      ],
    },
  ];
  const pad = (x, n) => x + ' '.repeat(Math.max(1, n - x.length));
  const L = {
    py: (o) => {
      const w = Math.max(...o.items.map((i) => i[0].length)) + 4;
      return [
        `<span class="c"># ${o.f} — ${o.t}</span>`,
        `<span class="k">from</span> <span class="v">vitoria</span> <span class="k">import</span> <span class="v">experiencia</span>`,
        ``,
        `<span class="v">habilidades</span> <span class="p">= [</span>`,
        ...o.items.map(
          ([n, c]) =>
            `    <span class="s">"${n}"</span><span class="p">,</span>${c ? ' '.repeat(w - n.length) + `<span class="c"># ${c}</span>` : ''}`,
        ),
        `<span class="p">]</span>`,
      ];
    },
    sql: (o) => {
      const w = Math.max(...o.items.map((i) => i[0].length)) + 5;
      return [
        `<span class="c">-- ${o.f} — ${o.t}</span>`,
        `<span class="k">SELECT</span> <span class="v">habilidade</span><span class="p">,</span> <span class="v">contexto</span>`,
        `<span class="k">FROM</span>   <span class="v">vitoria.ferramentas</span>`,
        `<span class="k">WHERE</span>  <span class="v">habilidade</span> <span class="k">IN</span> <span class="p">(</span>`,
        ...o.items.map(
          ([n, c], i) =>
            `    <span class="s">'${n}'</span><span class="p">${i < o.items.length - 1 ? ',' : ''}</span>${c ? ' '.repeat(w - n.length + (i < o.items.length - 1 ? 0 : 1)) + `<span class="c">-- ${c}</span>` : ''}`,
        ),
        `<span class="p">);</span>`,
      ];
    },
    yaml: (o) => {
      const w = Math.max(...o.items.map((i) => i[0].length)) + 3;
      return [
        `<span class="c"># ${o.f} — ${o.t}</span>`,
        `<span class="k">gestao</span><span class="p">:</span>`,
        ...o.items.map(
          ([n, c]) =>
            `  <span class="p">-</span> <span class="s">${n}</span>${c ? ' '.repeat(w - n.length) + `<span class="c"># ${c}</span>` : ''}`,
        ),
      ];
    },
    md: (o) => [
      `<span class="h"># ${o.t}</span>`,
      ``,
      ...o.items.map(
        ([n, c]) =>
          `<span class="p">-</span> <span class="h">**${n}**</span>${c ? ` <span class="p">—</span> <span class="v">${c}</span>` : ''}`,
      ),
    ],
  };
  const ext = (f) => ({ py: 'py', sql: 'sql', yaml: 'yaml', md: 'md' })[f.split('.').pop()];
  const $ = (id) => document.getElementById(id);
  const total = F.reduce((s, o) => s + o.items.length, 0);
  $('files').innerHTML = F.map(
    (o, i) =>
      `<button class="file" data-f="${i}"><span class="fi" style="background:${o.c}"></span>${o.f}<em>${o.items.length}</em></button>`,
  ).join('');
  $('tabs').innerHTML = F.map(
    (o, i) =>
      `<button class="tab" data-f="${i}"><span class="fi" style="background:${o.c}"></span>${o.f}</button>`,
  ).join('');
  let cur = -1;
  const open = (i, hl) => {
    const o = F[i];
    cur = i;
    document.querySelectorAll('#ide [data-f]').forEach((b) => b.classList.toggle('act', +b.dataset.f === i));
    const lines = L[ext(o.f)](o);
    $('code').innerHTML = lines
      .map(
        (l, j) =>
          `<div class="ln${hl && l.includes(hl) ? ' hl' : ''}" style="--i:${j}"><b>${j + 1}</b><code>${l || ' '}${j === lines.length - 1 ? '<span class="caret"></span>' : ''}</code></div>`,
      )
      .join('');
    $('crumb').textContent = `vitoria › habilidades › ${o.f}`;
    $('sbar').innerHTML =
      `<span>● main</span><span>${F.length} arquivos · ${total} habilidades</span><span>${o.lang} · UTF-8</span>`;
  };
  document.querySelector('#ide .ibody').addEventListener('click', (e) => {
    const b = e.target.closest('[data-f]');
    if (b) open(+b.dataset.f);
  });
  open(0);
  /* paleta de busca */
  const q = $('pq'),
    res = $('res');
  let hits = [],
    sel = 0;
  const norm = (t) =>
    t
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  const render = () => {
    if (!q.value.trim()) {
      res.classList.remove('on');
      return;
    }
    const v = norm(q.value);
    hits = [];
    F.forEach((o, i) =>
      o.items.forEach(([n, c]) => {
        if (
          norm(n + ' ' + c + ' ' + (window.__trEn ? window.__trEn(n) + ' ' + window.__trEn(c) : '')).includes(
            v,
          )
        )
          hits.push([i, n]);
      }),
    );
    sel = Math.min(sel, Math.max(0, hits.length - 1));
    res.innerHTML = hits.length
      ? hits
          .map(
            ([i, n], j) =>
              `<button role="option" class="${j === sel ? 'sel' : ''}" data-h="${j}">${n}<span>${F[i].f}</span></button>`,
          )
          .join('')
      : '<p>Nenhuma habilidade encontrada.</p>';
    res.classList.add('on');
  };
  const pick = (j) => {
    const h = hits[j];
    if (!h) return;
    open(h[0], h[1]);
    res.classList.remove('on');
    q.value = '';
    q.blur();
  };
  q.addEventListener('input', () => {
    sel = 0;
    render();
  });
  q.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      sel = Math.min(hits.length - 1, sel + 1);
      render();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      sel = Math.max(0, sel - 1);
      render();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      pick(sel);
    } else if (e.key === 'Escape') {
      q.value = '';
      render();
      q.blur();
    }
  });
  res.addEventListener('click', (e) => {
    const b = e.target.closest('[data-h]');
    if (b) pick(+b.dataset.h);
  });
  addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      $('ide').scrollIntoView({ block: 'center' });
      q.focus();
    }
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.pal') && !e.target.closest('#res')) res.classList.remove('on');
  });
}
