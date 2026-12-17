/* Certificados: barra de busca com sugestões, filtros e atalhos. */
/* Busca */
{
  const norm = (t) =>
    t
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  const tiles = [...document.querySelectorAll('#rows .tile')],
    rowsEl = [...document.querySelectorAll('#rows .row')];
  const E = (x) => (window.__trEn ? window.__trEn(x) : x);
  const hay = all.map((c, i) =>
    norm(
      [
        c[0],
        c[1],
        fd(c[2]),
        E(fd(c[2])),
        c[2].slice(0, 4),
        catOf[i],
        E(catOf[i]),
        c[3] || '',
        c[4] || '',
        E(c[4] || ''),
      ].join(' '),
    ),
  );
  const counts = {};
  all.forEach((c) => (counts[c[1]] = (counts[c[1]] || 0) + 1));
  const topInst = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);
  const ic =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>';
  const sx = document.createElement('div');
  sx.className = 'sx';
  sx.innerHTML = `<div class="fbar"><div class="sin" id="sin">${ic}<span class="sph" id="sph" aria-hidden="true"></span><input id="sq" type="search" role="combobox" aria-expanded="false" aria-controls="sug" aria-label="Pesquisar certificados" autocomplete="off" spellcheck="false" placeholder="Pesquisar certificados"><button class="sclr" id="sclr" type="button" aria-label="Limpar busca">×</button><kbd class="skbd">/</kbd><div class="sug" id="sug" role="listbox"></div></div></div><div class="schips" id="schips"></div><div class="vtw"><div class="vtog" id="vtog" data-v="cat" role="group" aria-label="Linha do tempo de certificados"><i></i><button type="button" class="on" data-v="cat" aria-pressed="true">Por categoria</button><button type="button" data-v="year" aria-pressed="false">Por ano</button></div></div><p class="onlyen" data-only="en" hidden>Os nomes dos certificados ficam no idioma original.</p><p class="sres" id="sres" aria-live="polite"></p>`;
  document.getElementById('count').after(sx);
  const q = document.getElementById('sq'),
    sin = document.getElementById('sin'),
    sug = document.getElementById('sug'),
    sres = document.getElementById('sres'),
    sph = document.getElementById('sph'),
    chips = document.getElementById('schips');
  const heads = rowsEl.map((r) => r.querySelector('h3 span'));
  const tot = rowsEl.map((r) => r.querySelectorAll('.tile').length);
  const empty = document.createElement('div');
  empty.className = 'sempty';
  empty.hidden = true;
  empty.innerHTML =
    '<b>Nenhum certificado encontrado</b>Tente outra palavra, como uma ferramenta, instituição ou ano.';
  document.getElementById('rows').appendChild(empty);
  const esc = (t) =>
    t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const hl = (t, toks) => {
    const n = norm(t);
    let m = new Array(t.length).fill(0);
    toks.forEach((k) => {
      if (!k) return;
      let i = n.indexOf(k);
      while (i >= 0) {
        for (let j = i; j < i + k.length; j++) m[j] = 1;
        i = n.indexOf(k, i + k.length);
      }
    });
    let o = '',
      on = 0;
    for (let i = 0; i < t.length; i++) {
      if (m[i] && !on) {
        o += '<mark>';
        on = 1;
      }
      if (!m[i] && on) {
        o += '</mark>';
        on = 0;
      }
      o += esc(t[i]);
    }
    return o + (on ? '</mark>' : '');
  };
  const match = (v) => {
    const toks = norm(v).split(/\s+/).filter(Boolean);
    return { toks, ok: hay.map((h) => toks.every((k) => h.includes(k))) };
  };
  const apply = () => {
    const v = q.value.trim(),
      { ok } = match(v);
    let n = 0;
    tiles.forEach((t) => {
      t.hidden = !ok[+t.dataset.open];
    });
    n = ok.filter(Boolean).length;
    rowsEl.forEach((r, ri) => {
      const vis = r.querySelectorAll('.tile:not([hidden])').length;
      r.hidden = !vis;
      heads[ri].textContent = v ? vis + ' de ' + tot[ri] : tot[ri];
      const rl = r.querySelector('.rail');
      if (v) rl.scrollLeft = 0;
    });
    empty.hidden = n > 0;
    sres.innerHTML = v
      ? n
        ? `<b>${n}</b> ${n === 1 ? 'certificado encontrado' : 'certificados encontrados'} para “${esc(v)}”`
        : ''
      : '';
    sin.classList.toggle('has', !!v);
    chips
      .querySelectorAll('button')
      .forEach((b) => b.classList.toggle('on', norm(b.dataset.q) === norm(v) && !!v));
  };
  chips.innerHTML =
    topInst
      .map(
        ([n, c]) =>
          `<button type="button" data-q="${n}">${n} <small style="opacity:.7">${c}</small></button>`,
      )
      .join('') + '<button type="button" data-q="2025">Mais recentes</button>';
  let act = -1,
    items = [];
  const build = () => {
    const v = q.value.trim();
    let h = '';
    items = [];
    if (!v) {
      h = '<h4>Instituições</h4>';
      topInst.forEach(([n, c]) => {
        items.push(n);
        h += `<button type="button" role="option" data-v="${esc(n)}">${ic}<span>${esc(n)}</span><small>${c} certificados</small></button>`;
      });
      h += '<h4>Experimente</h4>';
      ['Excel', 'Power BI', 'SQL', 'Python', 'Liderança', 'ESG'].forEach((n) => {
        items.push(n);
        h += `<button type="button" role="option" data-v="${n}">${ic}<span>${n}</span></button>`;
      });
    } else {
      const { toks, ok } = match(v);
      const ms = all
        .map((c, i) => i)
        .filter((i) => ok[i])
        .slice(0, 6);
      if (!ms.length) h = '<h4>Sem sugestões</h4>';
      else {
        h = '<h4>Certificados</h4>';
        ms.forEach((i) => {
          const c = all[i];
          items.push(c[0]);
          h += `<button type="button" role="option" data-v="${esc(c[0])}">${ic}<span>${hl(c[0], toks)}</span><small>${esc(c[1])}</small></button>`;
        });
      }
    }
    sug.innerHTML = h;
    sug.classList.add('on');
    q.setAttribute('aria-expanded', 'true');
    act = -1;
  };
  const setAct = (i) => {
    const bs = [...sug.querySelectorAll('button')];
    if (!bs.length) return;
    act = (i + bs.length) % bs.length;
    bs.forEach((b, j) => b.classList.toggle('act', j === act));
    bs[act].scrollIntoView({ block: 'nearest' });
  };
  const pick = (v) => {
    q.value = v;
    apply();
    sug.classList.remove('on');
    q.setAttribute('aria-expanded', 'false');
    q.blur();
  };
  q.addEventListener('input', () => {
    apply();
    build();
  });
  q.addEventListener('focus', build);
  q.addEventListener('blur', () =>
    setTimeout(() => {
      sug.classList.remove('on');
      q.setAttribute('aria-expanded', 'false');
    }, 150),
  );
  q.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setAct(act + 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setAct(act - 1);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const b = sug.querySelectorAll('button')[act];
      if (b) pick(b.dataset.v);
      else {
        sug.classList.remove('on');
        q.blur();
      }
    } else if (e.key === 'Escape') {
      if (q.value) {
        q.value = '';
        apply();
        build();
      } else q.blur();
    }
  });
  sug.addEventListener('mousedown', (e) => {
    const b = e.target.closest('button');
    if (b) {
      e.preventDefault();
      pick(b.dataset.v);
    }
  });
  document.getElementById('sclr').addEventListener('click', () => {
    q.value = '';
    apply();
    q.focus();
  });
  chips.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    q.value = norm(b.dataset.q) === norm(q.value) ? '' : b.dataset.q;
    apply();
    document
      .getElementById('rows')
      .querySelector('.row:not([hidden])')
      ?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName) && !dlg.open) {
      e.preventDefault();
      q.focus();
      sx.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
  });
  const vtog = document.getElementById('vtog'),
    vcat = document.getElementById('vcat'),
    vyear = document.getElementById('vyear'),
    ybEl = document.getElementById('ybars');
  vtog.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const y = b.dataset.v === 'year';
    vtog.dataset.v = b.dataset.v;
    vtog.querySelectorAll('button').forEach((x) => {
      const on = x === b;
      x.classList.toggle('on', on);
      x.setAttribute('aria-pressed', on);
    });
    vcat.hidden = y;
    vyear.hidden = !y;
    if (y) {
      ybEl.classList.remove('on');
      requestAnimationFrame(() => requestAnimationFrame(() => ybEl.classList.add('on')));
    }
  });
  ybEl.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b)
      document.getElementById('yr-' + b.dataset.y)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  /* placeholder animado */
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const ph = [
    'Pesquisar certificados',
    'Excel avançado',
    'Alura',
    'Power BI',
    'Liderança e gestão',
    '2024',
    'Indústria 4.0',
    'Python para dados',
  ];
  if (reduce) {
    sph.textContent = 'Pesquisar certificados';
    addEventListener('langchange', () => {
      sph.textContent = window.__t('Pesquisar certificados');
    });
  } else {
    let i = 0,
      j = 0,
      del = false,
      t;
    const tick = () => {
      if (q.value || document.hidden) {
        t = setTimeout(tick, 600);
        return;
      }
      const w = window.__t ? window.__t(ph[i]) : ph[i];
      sph.innerHTML = esc(w.slice(0, j)) + '<i></i>';
      if (!del) {
        j++;
        if (j > w.length) {
          del = true;
          t = setTimeout(tick, 1500);
          return;
        }
        t = setTimeout(tick, 70 + Math.random() * 50);
      } else {
        j -= 2;
        if (j <= 0) {
          j = 0;
          del = false;
          i = (i + 1) % ph.length;
          t = setTimeout(tick, 350);
          return;
        }
        t = setTimeout(tick, 28);
      }
    };
    tick();
  }
}
