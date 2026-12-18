/* Estudos de caso e ferramentas abertos dentro do portfólio (#case-... / #tool-...). */
/* Estudos de caso abertos dentro do portfólio, com endereço próprio (#case-...) */
{
  const CASES = [
    'orcado-realizado',
    'analise-dre',
    'automacoes',
    'base-zero',
    'reports-custos',
    'kpis',
    'ciencia-de-dados',
  ];
  const v = document.getElementById('casev'),
    f = document.getElementById('casef'),
    ld = document.getElementById('caseld');
  let cur = '',
    back = null;
  const syncTheme = () => {
    try {
      const t = document.documentElement.dataset.theme,
        d = f.contentDocument?.documentElement;
      if (d) {
        t ? d.setAttribute('data-theme', t) : d.removeAttribute('data-theme');
      }
    } catch (e) {}
  };
  f.addEventListener('load', () => {
    ld.style.display = 'none';
    syncTheme();
  });
  new MutationObserver(syncTheme).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });
  const open = (id, dir) => {
    if (cur === id) return;
    cur = id;
    back = document.activeElement;
    ld.style.display = 'grid';
    f.src = (dir || 'projetos') + '/' + id + '.html';
    v.classList.add('on');
    document.documentElement.classList.add('lock');
    setTimeout(() => f.focus(), 50);
  };
  const shut = () => {
    if (!cur) return;
    cur = '';
    v.classList.remove('on');
    document.documentElement.classList.remove('lock');
    setTimeout(() => {
      if (!cur) f.removeAttribute('src');
    }, 350);
    back?.focus?.();
  };
  const TOOLS = [
    'excel',
    'powerbi',
    'powerquery',
    'powerautomate',
    'sql',
    'python',
    'html',
    'css',
    'chatgpt',
    'claude',
    'copilot',
    'pacoteoffice',
    'vscode',
    'pycharm',
    'gemini',
  ];
  const route = () => {
    const h = location.hash.slice(1);
    if (h.startsWith('case-') && CASES.includes(h.slice(5))) open(h.slice(5));
    else if (h.startsWith('tool-') && TOOLS.includes(h.slice(5))) open(h.slice(5), 'ferramentas');
    else shut();
  };
  const close = () => {
    if (location.hash.startsWith('#case-')) location.hash = 'projetos';
    else if (location.hash.startsWith('#tool-')) location.hash = 'ferramentas';
    else shut();
  };
  v.addEventListener('click', (e) => {
    if (e.target === v) close();
  });
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && cur) close();
  });
  addEventListener('message', (e) => {
    if (e.source === f.contentWindow && e.data?.t === 'closeCase') close();
  });
  addEventListener('hashchange', route);
  route();
}
