/* Páginas de ferramentas: motor que executa as demonstrações animadas a partir de window.TOOL. */
(() => {
  const T = window.TOOL,
    REDUCE = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const sleep = (ms) => (REDUCE ? Promise.resolve() : new Promise((r) => setTimeout(r, ms)));
  const raf = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  function hl2(src, rules) {
    const re = new RegExp(rules.map((r) => '(' + r[0] + ')').join('|'), 'g');
    let o = '',
      i = 0,
      m;
    while ((m = re.exec(src))) {
      if (!m[0]) {
        re.lastIndex++;
        continue;
      }
      o += esc(src.slice(i, m.index));
      let k = 0;
      for (let j = 1; j <= rules.length; j++)
        if (m[j] !== undefined) {
          k = j - 1;
          break;
        }
      o += `<span class="${rules[k][1]}">${esc(m[0])}</span>`;
      i = m.index + m[0].length;
    }
    return o + esc(src.slice(i));
  }
  const RU = {
    xl: [
      ['"[^"]*"?', 's'],
      ['[A-Za-zÀ-ú.]+(?=\\()', 'k'],
      ['\\$?[A-Z]{1,2}\\$?\\d+(?::\\$?[A-Z]{1,2}\\$?\\d+)?', 'n'],
    ],
    html: [
      ['<!--[\\s\\S]*?(?:-->|$)', 'c'],
      ['"[^"]*"?', 's'],
      ['</?[a-zA-Z][\\w-]*', 'k'],
      ['/?>', 'k'],
      ['[\\w-]+(?==)', 'n'],
    ],
    css: [
      ['/\\*[\\s\\S]*?(?:\\*/|$)', 'c'],
      ['"[^"]*"?|\'[^\']*\'?', 's'],
      ['@[\\w-]+', 'k'],
      ['[\\w-]+(?=\\s*:(?!:))', 'k'],
      ['#[0-9a-fA-F]{3,8}\\b|(?<![\\w-])-?\\d*\\.?\\d+(?:px|rem|em|%|vh|vw|ms|s|fr|deg)?', 'n'],
    ],
  };
  const hlx = (s) => (T.lang === 'txt' || !T.lang ? esc(s) : RU[T.lang] ? hl2(s, RU[T.lang]) : hl(s, T.lang));
  const A = T.acc,
    SK = T.skin || {};
  const app = Object.assign(document.createElement('div'), {
    className: 'app ' + (T.kind === 'chat' ? 'chatk' : T.kind === 'sheet' ? 'sheetk' : 'codek'),
  });
  for (const k in SK) app.style.setProperty('--' + k, SK[k]);
  const root = $('root');
  const bar = T.bar,
    ic = T.icon.startsWith('<') ? T.icon : `<i class="${T.icon}" aria-hidden="true"></i>`;
  root.innerHTML = `<section class="wrap hero2"><div class="ic" aria-hidden="true">${ic}</div><div><div class="kick" style="margin-bottom:8px"><b>${T.cat}</b><i>Formas de usar e dicas</i></div><h1>${T.name}</h1><p>${T.tag}</p></div></section>
<section class="wrap secT"><div class="mine"><b>Como eu uso:</b> ${T.mine}</div>
<div id="appHost"></div></section>
<section class="wrap secT"><div class="shead"><span>Dicas</span><h2>O que vale lembrar</h2></div><div class="tips" id="tips"></div></section>
${T.keys ? `<section class="wrap secT"><div class="shead"><span>Atalhos</span><h2>Para ganhar tempo</h2></div><div class="keys" id="keys"></div></section>` : ''}`;
  document.documentElement.style.setProperty('--acc', A);
  const sheet = T.kind === 'sheet';
  app.innerHTML = `<div class="abar"><span class="dots"><i></i><i></i><i></i></span><b>${bar.title}</b><span class="rt">${(bar.tabs || []).map((t, i) => `<span${i === (bar.on || 0) ? ' class="on"' : ''}>${t}</span>`).join('')}</span></div>
${sheet ? `<div class="atool"><span class="nb" id="nb">${T.nb || 'A1'}</span><span class="fxl">fx</span><span class="fx" id="fx"></span></div>` : ''}
<div class="abody"><nav class="side" aria-label="Formas de usar"><h4>${T.labels.side}</h4><div id="list" style="display:contents"></div></nav>
<div class="main"><div class="cap2" id="cap2"></div><div class="pane"><div class="ed"><div class="eh"><span>${T.labels.ed}</span></div><pre id="code" aria-label="Código digitado" tabindex="0"></pre></div><div class="rs"><div class="rh"><span>${T.labels.rs}</span></div><div class="rsb" id="res" aria-live="polite"></div></div></div>
${T.kind === 'chat' ? `<div class="composer">${T.composer || 'Pergunte alguma coisa'}</div>` : ''}</div></div>
<div class="ast"><span id="stt"></span><button id="rep">↻ Repetir</button><button id="aut" aria-pressed="false">▶ Reproduzir todas</button></div>`;
  $('appHost').appendChild(app);
  const list = $('list'),
    code = sheet ? $('fx') : $('code'),
    res = $('res'),
    cap2 = $('cap2');
  list.innerHTML = T.recipes
    .map(
      (r, i) =>
        `<button data-i="${i}"><span class="n">${i + 1}</span><span>${r.n}<small>${r.k || ''}</small></span></button>`,
    )
    .join('');
  $('tips').innerHTML = T.tips.map((t) => `<div class="card"><h3>${t[0]}</h3><p>${t[1]}</p></div>`).join('');
  if (T.keys) $('keys').innerHTML = T.keys.map((k) => `<div><kbd>${k[0]}</kbd>${k[1]}</div>`).join('');
  let cur = 0,
    rid = 0,
    auto = false;
  const isNum = (v) => /^[-+−]?[\dR$ .,]+%?$/.test(String(v).trim()) && /\d/.test(v);
  async function typeIn(s, id) {
    code.innerHTML = '';
    if (REDUCE) {
      code.innerHTML = hlx(s);
      return;
    }
    const dur = Math.min(2400, Math.max(500, s.length * 18)),
      per = Math.max(1, Math.ceil(s.length / (dur / 16)));
    for (let i = per; ; i += per) {
      if (id !== rid) return;
      code.innerHTML = hlx(s.slice(0, Math.min(i, s.length)));
      if (T.kind !== 'sheet') code.scrollTop = code.scrollHeight;
      if (i >= s.length) break;
      await sleep(16);
    }
  }
  function block(o) {
    const h = document.createElement('div');
    h.className = 'rb' + (o.w === 'half' ? ' half' : '');
    res.appendChild(h);
    return h;
  }
  async function rGrid(h, s, id) {
    const df = T.grid === 'df',
      db = T.grid === 'db',
      sh = T.grid === 'sheet',
      L = 'ABCDEFGHIJ';
    const hdr = !sh;
    let t = `<table class="gt ${T.grid}"><thead><tr>${sh || df ? '<th class="rn"></th>' : ''}${hdr ? s.rows[0].map((c) => `<th>${esc(c)}</th>`).join('') : s.rows[0].map((_, c) => `<th>${L[c]}</th>`).join('')}</tr></thead><tbody>`;
    const body = hdr ? s.rows.slice(1) : s.rows;
    body.forEach((r, ri) => {
      const rr = ri + (hdr ? 1 : 0);
      t += `<tr>${sh ? `<td class="rn hd">${ri + 1}</td>` : df ? `<td class="ix">${ri}</td>` : ''}${r
        .map((c, ci) => {
          let cl = [];
          if (isNum(c)) cl.push('num');
          if (sh && ri === 0 && s.hdrRow !== false) cl.push('hd');
          const hi = (s.hi || []).some((x) => x[0] === ri && x[1] === ci),
            ot = s.out && s.out.r === ri && s.out.c === ci;
          if (hi) cl.push('hi');
          let cf = '';
          if (s.cf && s.cf.c === ci && !(sh && ri === 0)) {
            cf = s.cf.f(c);
            if (cf) cl.push(cf);
          }
          return `<td class="${cl.join(' ')}" data-r="${ri}" data-c="${ci}">${ot ? '' : esc(c)}${s.bars && s.bars.c === ci && !(sh && ri === 0) ? `<span class="bb" data-w="${Math.min(100, (parseFloat(String(c).replace(/\./g, '').replace(',', '.')) / s.bars.max) * 100)}"></span>` : ''}</td>`;
        })
        .join('')}</tr>`;
    });
    h.innerHTML =
      t +
      '</tbody></table>' +
      (s.dd
        ? `<div class="dd" id="dd" style="display:none">${s.dd.map((x) => `<div>${esc(x)}</div>`).join('')}</div>`
        : '');
    const rows = [...h.querySelectorAll('tbody tr')];
    for (const r of rows) {
      if (id !== rid) return;
      r.classList.add('in');
      await sleep(s.stagger || 70);
    }
    h.querySelectorAll('.bb').forEach((b) => (b.style.width = b.dataset.w + '%'));
    if (s.out) {
      await sleep(250);
      if (id !== rid) return;
      const td = h.querySelector(`td[data-r="${s.out.r}"][data-c="${s.out.c}"]`);
      td.textContent = s.out.v;
      td.classList.add('out');
    }
    if (s.dd) {
      await sleep(300);
      const d = h.querySelector('#dd');
      d.style.display = 'inline-block';
    }
  }
  const PAL = ['var(--c1)', 'var(--c2)', 'var(--c3)', '#8b6cf0', '#d6a400'];
  async function rChart(h, s, id) {
    const draw = (lab, ser) => {
      const W = 520,
        H = 230,
        L = 50,
        B = 26,
        Tt = 12,
        R = 12,
        n = lab.length;
      let html = '';
      const all = ser.flatMap((x) => x.v),
        mx = Math.max(...all, 0) * 1.12,
        mn = s.kind === 'wf' ? Math.min(ser[0].v[0], ser[0].v[n - 1]) * 0.85 : Math.min(0, ...all);
      const y = (v) => Tt + (H - Tt - B) * (1 - (v - mn) / (mx - mn || 1)),
        x = (i) => L + ((W - L - R) * (i + 0.5)) / n,
        bw = (((W - L - R) / n) * (ser.length > 1 ? 0.8 : 0.55)) / ser.length;
      if (s.kind === 'donut') {
        const tot = ser[0].v.reduce((a, b) => a + b, 0);
        let off = 0;
        html =
          `<g transform="translate(130 115)"><circle r="70" fill="none" stroke="var(--a-line)" stroke-width="26"/>` +
          ser[0].v
            .map((v, i) => {
              const l = (v / tot) * 100,
                o = `<circle r="70" fill="none" stroke="${PAL[i % 5]}" stroke-width="26" class="dn" pathLength="100" style="--l:${l - 0.8}" stroke-dashoffset="${-off}" transform="rotate(-90)"/>`;
              off += l;
              return o;
            })
            .join('') +
          `</g>` +
          lab
            .map(
              (l, i) =>
                `<g transform="translate(260 ${60 + i * 26})"><rect width="12" height="12" rx="3" fill="${PAL[i % 5]}"/><text x="20" y="11">${esc(l)}: ${nf((ser[0].v[i] / tot) * 100, 0)}%</text></g>`,
            )
            .join('');
        return `<svg class="ch" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(s.title || 'Gráfico')}">${html}</svg>`;
      }
      for (let i = 0; i <= 4; i++) {
        const v = mn + ((mx - mn) * i) / 4;
        html += `<line class="ax" x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}"/><text x="${L - 6}" y="${y(v) + 4}" text-anchor="end">${nf(v, mx < 10 ? 1 : 0)}</text>`;
      }
      lab.forEach((l, i) => (html += `<text x="${x(i)}" y="${H - 8}" text-anchor="middle">${esc(l)}</text>`));
      if (s.kind === 'line') {
        ser.forEach((se, k) => {
          html +=
            `<path class="ln" pathLength="1" d="${se.v.map((v, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1)).join(' ')}" fill="none" stroke="${se.c || PAL[k]}" stroke-width="2.6" stroke-linejoin="round"/>` +
            se.v
              .map(
                (v, i) =>
                  `<circle class="pt" cx="${x(i)}" cy="${y(v)}" r="4" fill="${se.c || PAL[k]}" stroke="var(--a-bg)" stroke-width="2"/>`,
              )
              .join('');
        });
      } else if (s.kind === 'wf') {
        let run = 0;
        ser[0].v.forEach((v, i) => {
          const tot = i === 0 || i === n - 1;
          let a, b, c;
          if (tot) {
            a = v;
            b = mn;
            run = v;
            c = PAL[0];
          } else {
            a = Math.max(run, run + v);
            b = Math.min(run, run + v);
            run += v;
            c = v > 0 ? PAL[1] : PAL[2];
          }
          html += `<rect class="bar" style="transition-delay:${i * 130}ms" x="${x(i) - bw * 1.5}" y="${y(a)}" width="${bw * 3}" height="${Math.max(2, y(b) - y(a))}" rx="4" fill="${c}"/><text x="${x(i)}" y="${y(a) - 5}" text-anchor="middle" style="font-weight:700;fill:var(--a-ink)">${tot ? nf(v) : (v > 0 ? '+' : '−') + nf(Math.abs(v))}</text>`;
        });
      } else
        ser.forEach((se, k) =>
          se.v.forEach((v, i) => {
            const bx = x(i) - (bw * ser.length) / 2 + k * bw;
            html +=
              `<rect class="bar" style="transition-delay:${i * 90}ms" x="${bx}" y="${y(Math.max(v, 0))}" width="${bw}" height="${Math.max(2, Math.abs(y(v) - y(0)))}" rx="4" fill="${se.c || PAL[k]}"/>` +
              (ser.length === 1
                ? `<text x="${bx + bw / 2}" y="${y(v) - 5}" text-anchor="middle" style="font-weight:700;fill:var(--a-ink)">${nf(v, mx < 10 ? 1 : 0)}</text>`
                : '');
          }),
        );
      return `<svg class="ch" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(s.title || 'Gráfico')}">${html}</svg>`;
    };
    const vs = s.variants ? Object.keys(s.variants) : null;
    let vi = 0;
    const get = () => {
      if (!vs) return [s.labels, s.series];
      const v = s.variants[vs[vi]];
      return Array.isArray(v)
        ? [s.labels, [{ n: s.series[0].n, v, c: s.series[0].c }]]
        : [v.labels, [{ n: s.series[0].n, v: v.v, c: s.series[0].c }]];
    };
    const paint = async () => {
      const [lab, ser] = get();
      const box = h.querySelector('.cbox');
      box.innerHTML = draw(lab, ser);
      const svgEl = box.firstChild;
      await raf();
      svgEl.classList.add('go');
    };
    h.innerHTML = `${s.title ? `<p class="cht">${esc(s.title)}</p>` : ''}${vs ? `<div class="slc">${s.vlabel || 'Filtro'}: ${vs.map((v, i) => `<button aria-pressed="${i === 0}" data-v="${i}">${esc(v)}</button>`).join('')}</div>` : ''}<div class="cbox"></div>${s.series.length > 1 ? `<div class="leg">${s.series.map((x, i) => `<span><i style="background:${x.c || PAL[i]}"></i>${esc(x.n)}</span>`).join('')}</div>` : ''}${s.note ? `<p class="cap" style="color:var(--a-soft)">${esc(s.note)}</p>` : ''}`;
    h.querySelectorAll('.slc button').forEach(
      (b) =>
        (b.onclick = () => {
          vi = +b.dataset.v;
          h.querySelectorAll('.slc button').forEach((x) => x.setAttribute('aria-pressed', x === b));
          paint();
        }),
    );
    await paint();
    await sleep(900);
  }
  async function rKpi(h, s, id) {
    h.innerHTML =
      '<div class="kp2">' +
      s.items
        .map(
          (k) =>
            `<div class="${k.s || ''}"><span>${esc(k.l)}</span><b>${esc(k.v)}</b>${k.d ? `<em>${esc(k.d)}</em>` : ''}</div>`,
        )
        .join('') +
      '</div>';
    for (const d of h.querySelectorAll('.kp2 div')) {
      if (id !== rid) return;
      await sleep(160);
      d.classList.add('in');
    }
  }
  async function rSteps(h, s, id) {
    h.innerHTML = `${s.title ? `<p class="cht">${esc(s.title)}</p>` : ''}<ul class="stp">${s.list
      .map((x) => {
        const a = Array.isArray(x) ? x : [x];
        return `<li>${esc(a[0])}${a[1] ? `<code>${esc(a[1])}</code>` : ''}</li>`;
      })
      .join('')}</ul>`;
    for (const li of h.querySelectorAll('li')) {
      if (id !== rid) return;
      await sleep(330);
      li.classList.add('in');
    }
  }
  async function rText(h, s, id) {
    const p = document.createElement('pre');
    p.className = 'txo';
    h.appendChild(p);
    for (const l of s.lines) {
      if (id !== rid) return;
      p.textContent += (p.textContent ? '\n' : '') + l;
      await sleep(260);
    }
  }
  async function rFlow(h, s, id) {
    const ic = { t: '⚡', a: '▣', q: '◇' };
    h.innerHTML =
      '<div class="flw">' +
      s.nodes
        .map(
          (n, i) =>
            `${i ? '<div class="fc"></div>' : ''}<div class="fn ${n.k || 'a'}"><span class="ik">${n.i || ic[n.k || 'a']}</span><b>${esc(n.t)}</b><span class="ok">✓</span><small>${esc(n.s || '')}</small></div>`,
        )
        .join('') +
      `</div><p class="fsum">${esc(s.done || 'Fluxo concluído com sucesso.')}</p>`;
    const ns = [...h.querySelectorAll('.fn')],
      cs = [...h.querySelectorAll('.fc')];
    for (let i = 0; i < ns.length; i++) {
      if (id !== rid) return;
      if (i) {
        cs[i - 1].classList.add('run');
        await sleep(520);
      }
      ns[i].classList.add('on');
      await sleep(420);
    }
    h.querySelector('.fsum').classList.add('on');
  }
  function md(s) {
    const L = s.split('\n');
    let o = '',
      lst = '';
    const close = () => {
      if (lst) {
        o += `</${lst}>`;
        lst = '';
      }
    };
    const inl = (x) =>
      esc(x)
        .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
        .replace(/`([^`]+)`/g, '<code>$1</code>');
    let pre = false;
    for (const l of L) {
      if (l.startsWith('```')) {
        if (pre) {
          o += '</pre>';
          pre = false;
        } else {
          close();
          o += '<pre>';
          pre = true;
        }
        continue;
      }
      if (pre) {
        o += esc(l) + '\n';
        continue;
      }
      if (/^- /.test(l)) {
        if (lst !== 'ul') {
          close();
          o += '<ul>';
          lst = 'ul';
        }
        o += `<li>${inl(l.slice(2))}</li>`;
      } else if (/^\d+\. /.test(l)) {
        if (lst !== 'ol') {
          close();
          o += '<ol>';
          lst = 'ol';
        }
        o += `<li>${inl(l.replace(/^\d+\. /, ''))}</li>`;
      } else if (l.trim()) {
        close();
        o += `<p>${inl(l)}</p>`;
      } else close();
    }
    close();
    if (pre) o += '</pre>';
    return o;
  }
  async function rChat(h, s, id) {
    h.innerHTML =
      '<div class="chat"><div class="bub ai cur"><span class="thk"><i></i><i></i><i></i></span></div></div>';
    const b = h.querySelector('.bub');
    await sleep(900);
    if (id !== rid) return;
    const w = s.ai.split(/(\s+)/);
    let acc = '';
    for (let i = 0; i < w.length; i++) {
      if (id !== rid) return;
      acc += w[i];
      if (i % 3 === 0 || i === w.length - 1) {
        b.innerHTML = md(acc);
        await sleep(34);
      }
    }
    b.classList.remove('cur');
    b.innerHTML = md(s.ai);
  }
  async function rPrev(h, s, id) {
    h.innerHTML = `${s.title ? `<p class="cht">${esc(s.title)}</p>` : '<p class="cht">Resultado no navegador</p>'}<div class="pvw" style="${s.h ? `min-height:${s.h}px` : ''}"></div>`;
    const host = h.querySelector('.pvw'),
      sr = host.attachShadow({ mode: 'open' });
    sr.innerHTML = `<style>:host{display:block}*{box-sizing:border-box}.root{font:15px/1.5 system-ui,sans-serif;padding:14px;color:#222}${(s.css || '').replace(/:root/g, ':host').replace(/(^|[}\s,])body(?=[\s,{])/g, '$1.root')}</style><div class="root">${s.html || ''}</div>`;
    await sleep(900);
  }
  async function rStar(h, s, id) {
    const W = 520,
      H = 250,
      cx = 260,
      cy = 125,
      D = s.dims,
      P = D.map((d, i) => {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / D.length;
        return [cx + Math.cos(a) * 170, cy + Math.sin(a) * 90];
      });
    h.innerHTML = `<svg class="star" viewBox="0 0 ${W} ${H}" role="img" aria-label="Modelo estrela">${P.map((p) => `<line class="ln2" pathLength="1" x1="${cx}" y1="${cy}" x2="${p[0]}" y2="${p[1]}"/>`).join('')}<g class="bx"><rect x="${cx - 62}" y="${cy - 20}" width="124" height="40" rx="8" fill="var(--a-acc)"/><text x="${cx}" y="${cy + 5}" text-anchor="middle" style="fill:#fff">${esc(s.center)}</text>${P.map((p, i) => `<rect x="${p[0] - 62}" y="${p[1] - 16}" width="124" height="32" rx="8" fill="var(--a-panel)" stroke="var(--a-line)"/><text x="${p[0]}" y="${p[1] + 4}" text-anchor="middle">${esc(D[i])}</text>`).join('')}</g></svg>`;
    await raf();
    h.firstChild.classList.add('go');
    await sleep(1000);
  }
  const R = {
    grid: rGrid,
    chart: rChart,
    kpi: rKpi,
    steps: rSteps,
    text: rText,
    flow: rFlow,
    chat: rChat,
    preview: rPrev,
    star: rStar,
  };
  async function render(r, id) {
    res.innerHTML = '';
    const outs = Array.isArray(r.out) ? r.out : [r.out];
    for (const o of outs) {
      if (id !== rid) return;
      const h = block(o);
      await R[o.type](h, o, id);
    }
  }
  function paint() {
    list.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-current', i === cur));
  }
  async function run(i) {
    cur = i;
    const id = ++rid;
    paint();
    const r = T.recipes[i];
    cap2.innerHTML = `<b>${esc(r.n)}</b><span>${esc(r.d)}</span>`;
    res.innerHTML = '';
    code.innerHTML = '';
    if (sheet && r.cell) $('nb').textContent = r.cell;
    $('stt').textContent = `Forma ${i + 1} de ${T.recipes.length}`;
    await typeIn(r.in, id);
    if (id !== rid) return;
    await sleep(250);
    await render(r, id);
    if (id !== rid) return;
    if (auto) {
      await sleep(2400);
      if (id === rid && auto) run((i + 1) % T.recipes.length);
    }
  }
  list.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b) {
      auto = false;
      $('aut').setAttribute('aria-pressed', false);
      run(+b.dataset.i);
    }
  });
  $('rep').onclick = () => run(cur);
  $('aut').onclick = () => {
    auto = !auto;
    $('aut').setAttribute('aria-pressed', auto);
    $('aut').textContent = auto ? '❚❚ Pausar' : '▶ Reproduzir todas';
    if (auto) run(cur);
  };
  run(0);
})();
