/* Estudo de caso: orcado-realizado. */
{
  const D = {
    meses: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
    cc: {
      Pessoal: {
        orc: [420, 420, 420, 420, 420, 420, 420, 420, 420, 420, 441, 672],
        rea: [424, 408, 414, 413, 426, 424, 430, 410, 418, 408, 434, 672],
      },
      Manutenção: {
        orc: [180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180, 180],
        rea: [175, 177, 182, 198, 217, 221, 223, 193, 201, 182, 178, 176],
      },
      Energia: {
        orc: [165, 165, 158, 150, 142, 135, 135, 142, 150, 158, 165, 172],
        rea: [184, 178, 154, 146, 145, 136, 137, 144, 150, 162, 179, 188],
      },
      Logística: {
        orc: [130, 130, 130, 130, 130, 130, 130, 130, 130, 130, 130, 130],
        rea: [133, 131, 133, 131, 132, 126, 128, 128, 142, 144, 142, 144],
      },
      'Serviços de terceiros': {
        orc: [95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95],
        rea: [96, 94, 94, 93, 94, 97, 96, 96, 93, 96, 93, 94],
      },
      Marketing: {
        orc: [42, 49, 70, 70, 77, 84, 56, 63, 70, 84, 98, 105],
        rea: [43, 49, 70, 71, 79, 56, 35, 39, 45, 83, 96, 108],
      },
      TI: {
        orc: [60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60],
        rea: [58, 56, 57, 56, 58, 56, 56, 55, 57, 56, 57, 58],
      },
      Administrativo: {
        orc: [55, 55, 55, 55, 55, 55, 55, 55, 55, 55, 55, 55],
        rea: [55, 54, 57, 55, 54, 54, 54, 55, 56, 55, 54, 55],
      },
    },
  };
  const M = D.meses,
    CC = Object.keys(D.cc);
  const $ = (id) => document.getElementById(id);
  const fmt = (n) => Math.round(n).toLocaleString('pt-BR');
  const sgn = (n) => (n > 0 ? '+' : n < 0 ? '−' : '') + fmt(Math.abs(n));
  const pct = (n) =>
    (n > 0 ? '+' : n < 0 ? '−' : '') +
    Math.abs(n * 100).toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) +
    '%';
  const MES = [
    'janeiro',
    'fevereiro',
    'março',
    'abril',
    'maio',
    'junho',
    'julho',
    'agosto',
    'setembro',
    'outubro',
    'novembro',
    'dezembro',
  ];
  let st = { acc: true, m: 11, cc: 'Todos', tol: 5 };
  $('fMes').innerHTML = M.map(
    (m, i) => `<option value="${i}">${MES[i][0].toUpperCase() + MES[i].slice(1)}</option>`,
  ).join('');
  $('fMes').value = 11;
  $('fCC').innerHTML = ['Todos', ...CC].map((c) => `<option>${c}</option>`).join('');
  const rng = () => (st.acc ? [0, st.m] : [st.m, st.m]);
  const sum = (a, [i, j]) => a.slice(i, j + 1).reduce((s, v) => s + v, 0);
  const ccTot = (c) => {
    const r = rng();
    return { o: sum(D.cc[c].orc, r), r: sum(D.cc[c].rea, r) };
  };
  const status = (v) => {
    const t = st.tol / 100;
    return v > t ? ['ex', '▲', 'Estouro'] : v > t / 2 ? ['at', '●', 'Atenção'] : ['ok', '✓', 'Dentro'];
  };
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
  const nice = (v) => {
    const p = 10 ** Math.floor(Math.log10(v || 1)),
      f = v / p;
    return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * p;
  };

  function c1() {
    const svg = $('c1'),
      W = svg.clientWidth,
      H = 260,
      pl = 44,
      pb = 24,
      pt = 8;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.setAttribute('height', H);
    svg.innerHTML = '';
    const sel = st.cc === 'Todos' ? CC : [st.cc];
    const o = M.map((_, i) => sel.reduce((s, c) => s + D.cc[c].orc[i], 0)),
      r = M.map((_, i) => sel.reduce((s, c) => s + D.cc[c].rea[i], 0));
    const mx = nice((Math.max(...o, ...r) * 1.05) / 4) * 4,
      y = (v) => pt + (H - pt - pb) * (1 - v / mx),
      bw = (W - pl) / 12;
    for (let k = 0; k <= 4; k++) {
      const v = (mx * k) / 4;
      el('line', { x1: pl, x2: W, y1: y(v), y2: y(v), stroke: 'var(--grid)' }, svg);
      el('text', { x: pl - 8, y: y(v) + 4, 'text-anchor': 'end' }, svg).textContent = fmt(v);
    }
    const [a, b] = rng();
    M.forEach((m, i) => {
      const x = pl + i * bw,
        w = Math.max(3, (bw - 10) / 2),
        inR = i >= a && i <= b,
        op = inR ? 1 : 0.35;
      const g = el('g', { opacity: op }, svg);
      const rb = (xx, v, f) =>
        el('path', { d: `M${xx},${y(0)} V${y(v) + 4} q0,-4 4,-4 h${w - 8} q4,0 4,4 V${y(0)} Z`, fill: f }, g);
      rb(x + 4, o[i], 'var(--orc)');
      rb(x + 6 + w, r[i], 'var(--blue)');
      el('text', { x: x + bw / 2, y: H - 6, 'text-anchor': 'middle' }, svg).textContent = m;
      const hit = el('rect', { x, y: pt, width: bw, height: H - pt - pb, fill: 'transparent' }, svg);
      hit.addEventListener('pointermove', (e) => {
        const v = r[i] - o[i];
        showTip(
          e,
          `<b>${MES[i]}</b>Orçado: ${fmt(o[i])}<br>Realizado: ${fmt(r[i])}<br>Variação: ${sgn(v)} (${pct(v / o[i])})`,
        );
      });
      hit.addEventListener('pointerleave', hideTip);
    });
    $('c1s').textContent =
      (st.cc === 'Todos' ? 'Todos os centros' : st.cc) + ' · R$ mil · meses fora do período ficam esmaecidos';
  }

  function c2() {
    const svg = $('c2'),
      W = svg.clientWidth,
      rows = CC.map((c) => {
        const t = ccTot(c);
        return { c, v: t.r - t.o, p: (t.r - t.o) / t.o };
      }).sort((a, b) => b.v - a.v);
    const rh = 30,
      H = rows.length * rh + 8,
      lw = Math.min(150, W * 0.38),
      mx = Math.max(...rows.map((r) => Math.abs(r.v))) || 1,
      cx = lw + (W - lw) / 2,
      sc = (W - lw) / 2 - 52;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.setAttribute('height', H);
    svg.innerHTML = '';
    el('line', { x1: cx, x2: cx, y1: 0, y2: H, stroke: 'var(--line)' }, svg);
    rows.forEach((r, i) => {
      const y0 = i * rh + 6,
        len = (Math.abs(r.v) / mx) * sc,
        pos = r.v >= 0,
        x = pos ? cx : cx - len;
      const g = el(
        'g',
        { opacity: st.cc === 'Todos' || st.cc === r.c ? 1 : 0.35, style: 'cursor:pointer' },
        svg,
      );
      el('text', { x: 0, y: y0 + 14, class: 'lbl' }, g).textContent = r.c;
      if (len > 0.5)
        el(
          'rect',
          {
            x,
            y: y0 + 3,
            width: Math.max(2, len),
            height: rh - 12,
            rx: 3,
            fill: pos ? 'var(--bad)' : 'var(--good)',
          },
          g,
        );
      el(
        'text',
        { x: pos ? cx + len + 6 : cx - len - 6, y: y0 + 14, 'text-anchor': pos ? 'start' : 'end' },
        g,
      ).textContent = pct(r.p);
      const hit = el('rect', { x: 0, y: y0, width: W, height: rh, fill: 'transparent' }, g);
      hit.addEventListener('pointermove', (e) =>
        showTip(e, `<b>${r.c}</b>Variação: ${sgn(r.v)} mil (${pct(r.p)})`),
      );
      hit.addEventListener('pointerleave', hideTip);
      hit.addEventListener('click', () => setCC(st.cc === r.c ? 'Todos' : r.c));
    });
    $('c2s').textContent = `${st.acc ? 'Acumulado até' : 'Mês de'} ${MES[st.m]} · % sobre o orçado`;
  }

  function c3() {
    const svg = $('c3'),
      W = svg.clientWidth,
      H = 250,
      pt = 22,
      pb = 40;
    svg.innerHTML = '';
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.setAttribute('height', H);
    const t = CC.map((c) => ({ c, ...ccTot(c) })),
      O = t.reduce((s, x) => s + x.o, 0),
      R = t.reduce((s, x) => s + x.r, 0);
    const steps = t.map((x) => ({ c: x.c, v: x.r - x.o })).sort((a, b) => b.v - a.v);
    let cum = O;
    const pts = [{ l: 'Orçado', a: 0, b: O, tot: 1 }];
    steps.forEach((s) => {
      pts.push({ l: s.c, a: cum, b: cum + s.v, v: s.v });
      cum += s.v;
    });
    pts.push({ l: 'Realizado', a: 0, b: R, tot: 1 });
    const lo = Math.min(...pts.filter((p) => !p.tot).flatMap((p) => [p.a, p.b]), O, R),
      hi = Math.max(...pts.flatMap((p) => [p.a, p.b]));
    const base = Math.max(0, lo - (hi - lo) * 1.2),
      y = (v) => pt + (H - pt - pb) * (1 - (v - base) / (hi - base)),
      bw = W / pts.length;
    pts.forEach((p, i) => {
      const x = i * bw + bw * 0.18,
        w = bw * 0.64,
        y1 = y(Math.max(p.a, p.b)),
        y2 = p.tot ? y(base) : y(Math.min(p.a, p.b));
      const f = p.tot
        ? p.l === 'Orçado'
          ? 'var(--orc)'
          : 'var(--blue)'
        : p.v >= 0
          ? 'var(--bad)'
          : 'var(--good)';
      el('rect', { x, y: y1, width: w, height: Math.max(2, y2 - y1), rx: 3, fill: f }, svg);
      if (i < pts.length - 1) {
        const nx = (i + 1) * bw + bw * 0.18,
          yy = y(p.tot ? p.b : p.b);
        el(
          'line',
          { x1: x + w, x2: nx, y1: yy, y2: yy, stroke: 'var(--line)', 'stroke-dasharray': '3 3' },
          svg,
        );
      }
      el('text', { x: x + w / 2, y: y1 - 6, 'text-anchor': 'middle', class: 'lbl' }, svg).textContent = p.tot
        ? fmt(p.b)
        : sgn(p.v);
      const lab = el('text', { x: x + w / 2, y: H - pb + 16, 'text-anchor': 'middle' }, svg);
      lab.textContent = W < 620 ? p.l.split(' ')[0].slice(0, 6) : p.l.split(' ')[0];
      const hit = el('rect', { x: i * bw, y: 0, width: bw, height: H, fill: 'transparent' }, svg);
      hit.addEventListener('pointermove', (e) =>
        showTip(
          e,
          `<b>${p.l}</b>${p.tot ? 'Total: ' + fmt(p.b) + ' mil' : 'Contribuição: ' + sgn(p.v) + ' mil'}`,
        ),
      );
      hit.addEventListener('pointerleave', hideTip);
    });
    el('text', { x: 0, y: 12 }, svg).textContent = 'Eixo começa em ' + fmt(base) + ' (R$ mil)';
  }

  function kpis() {
    const sel = st.cc === 'Todos' ? CC : [st.cc],
      t = sel.map((c) => ccTot(c)),
      O = t.reduce((s, x) => s + x.o, 0),
      R = t.reduce((s, x) => s + x.r, 0),
      v = R - O;
    const out = CC.filter((c) => {
      const x = ccTot(c);
      return (x.r - x.o) / x.o > st.tol / 100;
    }).length;
    $('kpis').innerHTML = `<div class="kpi"><span>Orçado</span><b>R$ ${fmt(O)} mil</b></div>
  <div class="kpi"><span>Realizado</span><b>R$ ${fmt(R)} mil</b></div>
  <div class="kpi"><span>Variação</span><b>${sgn(v)} mil</b><em class="${v > 0 ? 'up' : 'dn'}">${v > 0 ? '▲' : '▼'} ${pct(v / O)} ${v > 0 ? 'acima' : 'abaixo'} do orçado</em></div>
  <div class="kpi"><span>Centros em estouro</span><b>${out} de ${CC.length}</b><em style="color:var(--soft)">acima da tolerância de ${st.tol}%</em></div>`;
    const rows = CC.map((c) => {
        const x = ccTot(c);
        return { c, v: x.r - x.o, p: (x.r - x.o) / x.o };
      }),
      up = rows.filter((r) => r.v > 0).sort((a, b) => b.v - a.v),
      dn = rows.filter((r) => r.v < 0).sort((a, b) => a.v - b.v);
    const per = st.acc ? `No acumulado até ${MES[st.m]}` : `Em ${MES[st.m]}`;
    let txt =
      st.cc === 'Todos'
        ? `${per}, as despesas ficaram <b>${sgn(v)} mil (${pct(v / O)})</b> ${v >= 0 ? 'acima' : 'abaixo'} do orçado.`
        : `${per}, ${st.cc} ficou <b>${sgn(v)} mil (${pct(v / O)})</b> ${v >= 0 ? 'acima' : 'abaixo'} do orçado.`;
    if (st.cc === 'Todos') {
      if (up[0])
        txt += ` A maior pressão veio de <b>${up[0].c}</b> (${sgn(up[0].v)} mil, ${pct(up[0].p)})${up[1] ? ` e ${up[1].c} (${sgn(up[1].v)} mil)` : ''}.`;
      if (dn[0]) txt += ` Compensou em parte <b>${dn[0].c}</b> (${sgn(dn[0].v)} mil).`;
    }
    $('comment').innerHTML = '<b>Comentário do período:</b> ' + txt;
  }

  function table() {
    const rows = CC.map((c) => ({ c, ...ccTot(c) }))
      .map((x) => ({ ...x, v: x.r - x.o, p: (x.r - x.o) / x.o }))
      .sort((a, b) => b.v - a.v);
    const O = rows.reduce((s, x) => s + x.o, 0),
      R = rows.reduce((s, x) => s + x.r, 0);
    $('tb').innerHTML =
      rows
        .map((x) => {
          const [k, ic, l] = status(x.p);
          return `<tr data-c="${x.c}" class="${st.cc === x.c ? 'sel' : ''}"><td>${x.c}</td><td>${fmt(x.o)}</td><td>${fmt(x.r)}</td><td class="${x.v > 0 ? 'up' : 'dn'}">${sgn(x.v)}</td><td>${pct(x.p)}</td><td><span class="chip ${k}">${ic} ${l}</span></td></tr>`;
        })
        .join('') +
      `<tr style="font-weight:700;cursor:default"><td>Total</td><td>${fmt(O)}</td><td>${fmt(R)}</td><td class="${R > O ? 'up' : 'dn'}">${sgn(R - O)}</td><td>${pct((R - O) / O)}</td><td></td></tr>`;
  }

  const draw = () => {
    kpis();
    c1();
    c2();
    c3();
    table();
  };
  const setCC = (c) => {
    st.cc = c;
    $('fCC').value = c;
    draw();
  };
  $('fMes').onchange = (e) => {
    st.m = +e.target.value;
    draw();
  };
  $('fCC').onchange = (e) => setCC(e.target.value);
  $('fTol').oninput = (e) => {
    st.tol = +e.target.value;
    $('tolv').textContent = st.tol + '%';
    draw();
  };
  const setV = (a) => {
    st.acc = a;
    $('vAcc').setAttribute('aria-pressed', a);
    $('vMes').setAttribute('aria-pressed', !a);
    draw();
  };
  $('vAcc').onclick = () => setV(true);
  $('vMes').onclick = () => setV(false);
  $('tb').addEventListener('click', (e) => {
    const r = e.target.closest('tr[data-c]');
    if (r) setCC(st.cc === r.dataset.c ? 'Todos' : r.dataset.c);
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
    c1();
    c2();
    c3();
  });
  ro.observe($('dash'));
  draw();
}
