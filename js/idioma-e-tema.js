/* Idioma (PT/EN) e tema (claro/escuro): tradução do conteúdo, botões do cabeçalho e preferências salvas. */
(() => {
  const monRe = new RegExp('\\b(' + Object.keys(MON).join('|') + ')\\b(?= \\d{4})', 'g');
  const conv = (c) => {
    if (EN[c] != null) return EN[c];
    const w = c.match(/^((?:#|--|\*\*|["'])\s*)([\s\S]*?)((?:\*\*|["'])?[,;]?)$/);
    if (w && w[2] && EN[w[2]] != null) return w[1] + EN[w[2]] + w[3];
    for (const [re, f] of rules) if (re.test(c)) return c.replace(re, f);
    if (c.startsWith('· ') && c.length > 2) return '· ' + conv(c.slice(2));
    if (c.includes(' · ')) return c.split(' · ').map(conv).join(' · ');
    if (c.includes(' › ')) return c.split(' › ').map(conv).join(' › ');
    if (/\d/.test(c)) return c.replace(monRe, (m) => MON[m]).replace(/– atual\b/, '– present');
    return c;
  };
  const trEn = (s) => {
    if (typeof s !== 'string') return s;
    const m = s.match(/^(\s*)([\s\S]*?)(\s*)$/);
    if (!m[2]) return s;
    const r = conv(m[2]);
    return r === m[2] ? s : m[1] + r + m[3];
  };
  let LANG = 'pt';
  const tr = (s) => (LANG === 'en' ? trEn(s) : s);
  window.__t = tr;
  window.__trEn = trEn;
  window.__lang = () => LANG;
  /* DOM */
  const skipEl = (el) => !el || el.closest('script,style,#mast,.wd,.tile b,#dtop h3,svg') !== null;
  const doText = (n) => {
    if (n.__en !== undefined && n.nodeValue === n.__en) return;
    const p = n.parentElement;
    if (skipEl(p)) return;
    n.__pt = n.nodeValue;
    if (LANG === 'en') {
      const e = trEn(n.__pt);
      n.__en = e;
      if (e !== n.nodeValue) n.nodeValue = e;
    } else n.__en = undefined;
  };
  const ATTR = ['aria-label', 'placeholder', 'title'];
  const doAttr = (el, a) => {
    const st = el.__ap || (el.__ap = {}),
      v = el.getAttribute(a);
    if (v == null) return;
    if (st[a] && st[a].en === v) return;
    st[a] = { pt: v, en: undefined };
    if (LANG === 'en') {
      const e = trEn(v);
      st[a].en = e;
      if (e !== v) el.setAttribute(a, e);
    }
  };
  const walk = (root) => {
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = tw.nextNode())) doText(n);
    if (root.nodeType === 1) {
      const els = [root, ...root.querySelectorAll('[aria-label],[placeholder],[title]')];
      els.forEach((el) => ATTR.forEach((a) => el.hasAttribute && el.hasAttribute(a) && doAttr(el, a)));
    }
  };
  const mo = new MutationObserver((ms) => {
    for (const m of ms) {
      if (m.type === 'characterData') doText(m.target);
      else if (m.type === 'attributes') doAttr(m.target, m.attributeName);
      else
        m.addedNodes.forEach((n) => {
          if (n.nodeType === 3) doText(n);
          else if (n.nodeType === 1) walk(n);
        });
    }
  });
  const restoreAll = () => {
    const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = tw.nextNode())) {
      if (n.__pt !== undefined && n.__en !== undefined && n.nodeValue === n.__en) {
        n.nodeValue = n.__pt;
        n.__en = undefined;
      }
    }
    document.querySelectorAll('[aria-label],[placeholder],[title]').forEach((el) => {
      const st = el.__ap;
      if (!st) return;
      for (const a in st) {
        if (st[a].en !== undefined && el.getAttribute(a) === st[a].en) {
          el.setAttribute(a, st[a].pt);
          st[a].en = undefined;
        }
      }
    });
  };
  const root = document.documentElement;
  const setLang = (l, save) => {
    const prev = LANG;
    LANG = l;
    if (save)
      try {
        localStorage.setItem('vel-lang', l);
      } catch (e) {}
    root.lang = l === 'en' ? 'en' : 'pt-BR';
    if (l === 'pt') restoreAll();
    else walk(document.body);
    document.title = l === 'en' ? 'Vitória Eliza Leonez · Portfolio' : 'Vitória Eliza Leonez · Portfólio';
    document.querySelectorAll('[data-act=lang]').forEach((b) => {
      b.setAttribute('aria-label', l === 'en' ? 'Mudar para português' : 'Switch to English');
      b.querySelectorAll('span').forEach((s) => s.classList.toggle('on', s.dataset.l === l));
    });
    document.querySelectorAll('[data-only=en]').forEach((e) => (e.hidden = l !== 'en'));
    if (prev !== l) dispatchEvent(new Event('langchange'));
  };
  /* Tema */
  const eff = () =>
    root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const paintTheme = () =>
    document.querySelectorAll('[data-act=theme]').forEach((b) => {
      b.dataset.t = eff();
      b.setAttribute('aria-pressed', eff() === 'dark');
    });
  try {
    const t = localStorage.getItem('vel-theme');
    if (t === 'dark' || t === 'light') root.dataset.theme = t;
  } catch (e) {}
  /* Botões */
  const sun =
    '<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const moon =
    '<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z"/></svg>';
  const btns = `<button class="hb" type="button" data-act="theme" aria-label="Alternar tema claro e escuro">${sun}${moon}</button><button class="hb nb" type="button" data-act="net" aria-pressed="true" aria-label="Fundo animado" title="Fundo animado"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 2.3 6.7L21 12l-6.7 2.3L12 21l-2.3-6.7L3 12l6.7-2.3L12 3Z"/></svg></button><button class="lg" type="button" data-act="lang" aria-label="Switch to English"><span data-l="pt" class="on">PT</span><span data-l="en">EN</span></button>`;
  document
    .querySelector('#hdr .hbar .cta')
    .insertAdjacentHTML('beforebegin', `<div class="tools-h">${btns}</div>`);
  document.getElementById('mpanel').insertAdjacentHTML('beforeend', `<div class="mtools">${btns}</div>`);
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]');
    if (!b) return;
    if (b.dataset.act === 'theme') {
      const n = eff() === 'dark' ? 'light' : 'dark';
      root.dataset.theme = n;
      try {
        localStorage.setItem('vel-theme', n);
      } catch (e) {}
      paintTheme();
    } else if (b.dataset.act === 'lang') setLang(LANG === 'en' ? 'pt' : 'en', true);
    else if (b.dataset.act === 'net') {
      const v = b.getAttribute('aria-pressed') !== 'true';
      try {
        localStorage.setItem('vel-net', v ? '1' : '0');
      } catch (e) {}
      document.dispatchEvent(new CustomEvent('netchange', { detail: v }));
    }
  });
  matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', paintTheme);
  paintTheme();
  mo.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ATTR,
  });
  let saved = null;
  try {
    saved = localStorage.getItem('vel-lang');
  } catch (e) {}
  setLang(saved === 'en' ? 'en' : 'pt', false);
  if (location.search.includes('lang=en')) setLang('en', false);
})();
