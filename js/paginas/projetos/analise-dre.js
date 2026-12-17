/* Estudo de caso: analise-dre. */
{
  const D = {
      anos: ['2023', '2024', '2025'],
      dre: [
        ['Receita bruta', [96500, 108200, 117900], 't'],
        ['(−) Deduções', [-15922, -17853, -19454], ''],
        ['Receita líquida', [80578, 90347, 98446], 't'],
        ['(−) Custo dos produtos vendidos', [-49555, -57370, -65762], ''],
        ['Lucro bruto', [31023, 32977, 32684], 't'],
        ['(−) Despesas com vendas', [-4100, -4550, -4990], ''],
        ['(−) Despesas administrativas e gerais', [-8800, -9100, -9379], ''],
        ['EBITDA', [18123, 19327, 18315], 't'],
        ['(−) Depreciação e amortização', [-2100, -2350, -2900], ''],
        ['Lucro operacional (EBIT)', [16023, 16977, 15415], 't'],
        ['(±) Resultado financeiro', [-1450, -2100, -3600], ''],
        ['Lucro antes do IR (LAIR)', [14573, 14877, 11815], 't'],
        ['(−) IR e CSLL', [-4372, -4463, -3544], ''],
        ['Lucro líquido', [10201, 10414, 8271], 'T'],
      ],
      bal: {
        ativo_circ: [30500, 33800, 34900],
        estoques: [11200, 13100, 15400],
        caixa: [6800, 7200, 5100],
        passivo_circ: [21000, 24500, 29800],
        divida: [14000, 22500, 31000],
        pl: [38000, 41500, 43200],
        ativo_total: [78000, 92500, 104800],
      },
    },
    Y = D.anos,
    L = D.dre,
    B = D.bal;
  const $ = (id) => document.getElementById(id);
  const row = (n) => L.find((r) => r[0] === n)[1];
  const fmt = (n) => Math.round(n).toLocaleString('pt-BR');
  const pc = (n, d = 1) =>
    (n * 100).toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d }) + '%';
  const sp = (n) => (n > 0 ? '+' : n < 0 ? '−' : '') + pc(Math.abs(n));
  const xx = (n) => n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  let st = { v: 'val', y: 2 };
  const RL = row('Receita líquida');
  $('yseg').innerHTML = Y.map(
    (y, i) => `<button data-y="${i}" aria-pressed="${i === st.y}">${y}</button>`,
  ).join('');
  const tip = $('tip');
  const showTip = (e, h) => {
    tip.innerHTML = h;
    tip.style.opacity = 1;
    const x = Math.min(innerWidth - tip.offsetWidth - 8, e.clientX + 14),
      y = e.clientY - tip.offsetHeight - 12;
    tip.style.left = x + 'px';
    tip.style.top = (y < 8 ? e.clientY + 16 : y) + 'px';
  };
  const hideTip = () => (tip.style.opacity = 0);
  const NS = 'http://www.w3.org/2000/svg';
  const el = (t, a, p) => {
    const n = document.createElementNS(NS, t);
    for (const k in a) n.setAttribute(k, a[k]);
    p && p.appendChild(n);
    return n;
  };

  function table() {
    $('th').innerHTML =
      `<tr><th>Conta</th>${Y.map((y, i) => `<th class="${i === st.y ? 'sel' : ''}">${y}</th>`).join('')}</tr>`;
    $('tb').innerHTML = L.map(
      ([n, v, k]) =>
        `<tr class="${k}"><td>${n}</td>${v
          .map((x, i) => {
            let s,
              c = '';
            if (st.v === 'val') {
              s = fmt(x).replace('-', '−');
              c = x < 0 ? 'neg' : '';
            } else if (st.v === 'av') {
              s = pc(x / RL[i]).replace('-', '−');
              c = x < 0 ? 'neg' : '';
            } else {
              if (i === 0) s = '—';
              else {
                const g = Math.abs(v[i - 1]) ? (Math.abs(x) - Math.abs(v[i - 1])) / Math.abs(v[i - 1]) : 0;
                s = sp(g);
                const good = n.startsWith('(') ? g < 0 : g > 0;
                c = good ? 'pos' : 'neg';
              }
            }
            return `<td class="${c} ${i === st.y ? 'sel' : ''}">${s}</td>`;
          })
          .join('')}</tr>`,
    ).join('');
    $('tsub').textContent = {
      val: 'R$ mil',
      av: 'Cada linha como % da receita líquida do ano',
      ah: 'Variação de cada linha contra o ano anterior (verde melhora o resultado, vermelho piora)',
    }[st.v];
  }
  function wf() {
    const svg = $('wf'),
      W = svg.clientWidth,
      H = 240,
      pt = 22,
      pb = 46,
      i = st.y;
    svg.innerHTML = '';
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.setAttribute('height', H);
    const steps = [
      ['Receita líquida', RL[i], 1],
      ['CPV', row('(−) Custo dos produtos vendidos')[i]],
      ['Despesas', row('(−) Despesas com vendas')[i] + row('(−) Despesas administrativas e gerais')[i]],
      ['D&A', row('(−) Depreciação e amortização')[i]],
      ['Financeiro', row('(±) Resultado financeiro')[i]],
      ['IR/CSLL', row('(−) IR e CSLL')[i]],
      ['Lucro líquido', row('Lucro líquido')[i], 1],
    ];
    const mx = RL[i],
      y = (v) => pt + (H - pt - pb) * (1 - v / mx),
      bw = W / steps.length;
    let cum = 0;
    steps.forEach(([l, v, tot], k) => {
      let a, b;
      if (tot) {
        a = 0;
        b = v;
        cum = v;
      } else {
        a = cum;
        b = cum + v;
        cum = b;
      }
      const x = k * bw + bw * 0.16,
        w = bw * 0.68,
        y1 = y(Math.max(a, b)),
        y2 = y(Math.min(a, b));
      el(
        'rect',
        {
          x,
          y: y1,
          width: w,
          height: Math.max(2, y2 - y1),
          rx: 3,
          fill: tot ? (k === 0 ? 'var(--orc)' : 'var(--blue)') : 'var(--bad)',
        },
        svg,
      );
      if (k < steps.length - 1)
        el(
          'line',
          {
            x1: x + w,
            x2: (k + 1) * bw + bw * 0.16,
            y1: y(cum),
            y2: y(cum),
            stroke: 'var(--line)',
            'stroke-dasharray': '3 3',
          },
          svg,
        );
      el('text', { x: x + w / 2, y: y1 - 6, 'text-anchor': 'middle', class: 'lbl' }, svg).textContent =
        (tot ? '' : '−') +
        (Math.abs(v) / 1000).toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
      const SH = {
        'Receita líquida': 'Receita',
        Despesas: 'Desp.',
        Financeiro: 'Fin.',
        'IR/CSLL': 'IR',
        'Lucro líquido': 'Lucro',
      };
      const narrow = W < 520;
      const t = el('text', { x: x + w / 2, y: H - pb + 16, 'text-anchor': 'middle' }, svg);
      t.textContent = narrow ? SH[l] || l : l.split(' ')[0];
      if (!narrow && l.includes(' '))
        el('text', { x: x + w / 2, y: H - pb + 30, 'text-anchor': 'middle' }, svg).textContent =
          l.split(' ')[1];
      const hit = el('rect', { x: k * bw, y: 0, width: bw, height: H, fill: 'transparent' }, svg);
      hit.addEventListener('pointermove', (e) =>
        showTip(
          e,
          `<b>${l}</b>R$ ${fmt(v).replace('-', '−')} mil · ${pc(Math.abs(v) / RL[i])} da receita líquida`,
        ),
      );
      hit.addEventListener('pointerleave', hideTip);
    });
    $('wsub').textContent = `${Y[i]} · R$ milhões · cada barra vermelha tira do resultado`;
  }
  function mg() {
    const svg = $('mg'),
      W = svg.clientWidth,
      H = 210,
      pl = 40,
      pr = 96,
      pt = 10,
      pb = 26;
    svg.innerHTML = '';
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.setAttribute('height', H);
    const S = [
      ['Margem bruta', row('Lucro bruto'), '#2f6bff'],
      ['Margem EBITDA', row('EBITDA'), '#f47230'],
      ['Margem líquida', row('Lucro líquido'), '#00b894'],
    ].map(([n, v, c]) => [n, v.map((x, i) => x / RL[i]), c]);
    const mx = 0.45,
      y = (v) => pt + (H - pt - pb) * (1 - v / mx),
      x = (i) => pl + ((W - pl - pr) * i) / 2;
    [0, 0.1, 0.2, 0.3, 0.4].forEach((v) => {
      el('line', { x1: pl, x2: W - pr, y1: y(v), y2: y(v), stroke: 'var(--grid)' }, svg);
      el('text', { x: pl - 8, y: y(v) + 4, 'text-anchor': 'end' }, svg).textContent = pc(v, 0);
    });
    Y.forEach((yy, i) => {
      const t = el('text', { x: x(i), y: H - 6, 'text-anchor': 'middle' }, svg);
      t.textContent = yy;
      if (i === st.y) t.setAttribute('class', 'lbl');
    });
    el(
      'line',
      { x1: x(st.y), x2: x(st.y), y1: pt, y2: H - pb, stroke: 'var(--line)', 'stroke-dasharray': '3 3' },
      svg,
    );
    S.forEach(([n, v, c]) => {
      el(
        'path',
        {
          d: v.map((p, i) => (i ? 'L' : 'M') + x(i) + ',' + y(p)).join(''),
          fill: 'none',
          stroke: c,
          'stroke-width': 2,
        },
        svg,
      );
      v.forEach((p, i) => {
        el('circle', { cx: x(i), cy: y(p), r: 4.5, fill: c, stroke: 'var(--surf)', 'stroke-width': 2 }, svg);
        const h = el('circle', { cx: x(i), cy: y(p), r: 14, fill: 'transparent' }, svg);
        h.addEventListener('pointermove', (e) => showTip(e, `<b>${n} · ${Y[i]}</b>${pc(p)}`));
        h.addEventListener('pointerleave', hideTip);
      });
      const t = el('text', { x: W - pr + 10, y: y(v[2]) + 4, class: 'lbl' }, svg);
      t.textContent = `${n.replace('Margem ', '')} ${pc(v[2])}`;
    });
  }
  const IND = [
    {
      n: 'Margem bruta',
      f: (i) => row('Lucro bruto')[i] / RL[i],
      t: pc,
      good: (v) => v >= 0.35,
      up: 1,
      p: 'Quanto sobra da receita depois do custo de produção.',
    },
    {
      n: 'Margem EBITDA',
      f: (i) => row('EBITDA')[i] / RL[i],
      t: pc,
      good: (v) => v >= 0.2,
      up: 1,
      p: 'Geração de caixa operacional antes de juros, impostos e depreciação.',
    },
    {
      n: 'Margem líquida',
      f: (i) => row('Lucro líquido')[i] / RL[i],
      t: pc,
      good: (v) => v >= 0.1,
      up: 1,
      p: 'Quanto da receita vira lucro no fim.',
    },
    {
      n: 'ROE',
      f: (i) => row('Lucro líquido')[i] / B.pl[i],
      t: pc,
      good: (v) => v >= 0.2,
      up: 1,
      p: 'Retorno sobre o capital dos sócios.',
    },
    {
      n: 'Liquidez corrente',
      f: (i) => B.ativo_circ[i] / B.passivo_circ[i],
      t: xx,
      good: (v) => v >= 1.2,
      up: 1,
      p: 'Ativo circulante para cada R$ 1 de dívida de curto prazo.',
    },
    {
      n: 'Liquidez seca',
      f: (i) => (B.ativo_circ[i] - B.estoques[i]) / B.passivo_circ[i],
      t: xx,
      good: (v) => v >= 1,
      up: 1,
      p: 'O mesmo, sem contar estoques.',
    },
    {
      n: 'Dívida líquida / EBITDA',
      f: (i) => (B.divida[i] - B.caixa[i]) / row('EBITDA')[i],
      t: (v) => xx(v) + 'x',
      good: (v) => v <= 2,
      up: 0,
      p: 'Quantos anos de EBITDA pagariam a dívida líquida.',
    },
  ];
  function inds() {
    const i = st.y;
    $('inds').innerHTML = IND.map((d) => {
      const v = d.f(i),
        ok = d.good(v),
        h = Y.map((y, k) => `${y}: ${d.t(d.f(k))}`).join(' · ');
      const tr = i > 0 ? (d.f(i) > d.f(i - 1) ? '▲' : '▼') : '';
      const better = i > 0 && d.f(i) > d.f(i - 1) === !!d.up;
      return `<div class="ind"><span>${d.n}</span><b>${d.t(v)}</b>${i ? `<em class="${better ? 'pos' : 'neg'}" style="font-style:normal;font-size:13px;font-weight:600">${tr} ${d.t === pc ? ((v - d.f(i - 1)) * 100).toLocaleString('pt-BR', { signDisplay: 'always', maximumFractionDigits: 1, minimumFractionDigits: 1 }) + ' p.p.' : (v - d.f(i - 1)).toLocaleString('pt-BR', { signDisplay: 'always', maximumFractionDigits: 2, minimumFractionDigits: 2 })} vs ${Y[i - 1]}</em>` : ''}<span class="chip ${ok ? 'ok' : 'at'}">${ok ? '✓ Saudável' : '● Atenção'}</span><div class="hist">${h}</div><p>${d.p}</p></div>`;
    }).join('');
    $('isub').textContent = `${Y[i]} · seta compara com o ano anterior (verde melhora, vermelho piora)`;
  }
  const draw = () => {
    table();
    wf();
    mg();
    inds();
  };
  $('vseg').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    st.v = b.dataset.v;
    [...$('vseg').children].forEach((x) => x.setAttribute('aria-pressed', x === b));
    table();
  });
  $('yseg').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    st.y = +b.dataset.y;
    [...$('yseg').children].forEach((x) => x.setAttribute('aria-pressed', x === b));
    draw();
  });
  document.querySelectorAll('.cp').forEach((b) =>
    b.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText($(b.dataset.cp).textContent);
        b.textContent = 'Copiado';
      } catch (e) {
        b.textContent = 'Selecione e copie';
      }
      setTimeout(() => (b.textContent = 'Copiar'), 1600);
    }),
  );
  const ro = new ResizeObserver(() => {
    wf();
    mg();
  });
  ro.observe($('dash'));
  draw();
}
