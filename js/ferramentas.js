/* Ferramentas: cartões de ferramentas e de IA que abrem as páginas interativas. */
const S = (d) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

const tools = [
  {
    n: 'Excel',
    c: '#21a366',
    s: S('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M3 14h18M9 4v16M15 4v16"/>'),
    p: 'Modelos de orçamento, controles e planilhas de acompanhamento',
    k: 2,
  },
  {
    n: 'Power BI',
    c: '#f2c811',
    s: S(
      '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 15l3-4 3 2 4-6"/><circle cx="7" cy="15" r=".6"/><circle cx="17" cy="7" r=".6"/>',
    ),
    p: 'Dashboards e acompanhamento de indicadores',
    k: 4,
  },
  {
    n: 'Power Query',
    c: '#3ddc97',
    s: S('<path d="M4 5h16l-6 7v6l-4 2v-8z"/>'),
    p: 'Tratamento, limpeza e organização de dados',
  },
  {
    n: 'Power Automate',
    c: '#7aa2ff',
    s: S(
      '<circle cx="5.5" cy="6" r="2.2"/><circle cx="18.5" cy="12" r="2.2"/><circle cx="5.5" cy="18" r="2.2"/><path d="M7.7 6h4a3 3 0 013 3v.6M7.7 18h4a3 3 0 003-3v-.6M14.5 12h1.8"/>',
    ),
    p: 'Fluxos de aprovação, avisos e rotinas entre aplicativos',
  },
  {
    n: 'SQL',
    c: '#4fc3f7',
    s: S(
      '<ellipse cx="12" cy="5.5" rx="7" ry="2.5"/><path d="M5 5.5v13c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-13M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5"/>',
    ),
    p: 'Consultas e extração de dados',
  },
  {
    n: 'Python',
    c: '#ffd43b',
    i: 'devicon-python-plain',
    p: 'Análise e visualização de dados, webapps com Flask',
    k: 5,
  },
  { n: 'HTML', c: '#f06529', i: 'devicon-html5-plain', p: 'Estrutura de páginas web' },
  { n: 'CSS', c: '#2ea3f2', i: 'devicon-css3-plain', p: 'Estilo e layout de páginas web' },
  {
    n: 'Pacote Office',
    c: '#e8590c',
    s: S('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>'),
    p: 'Word, PowerPoint, Outlook e Teams no dia a dia de trabalho',
  },
  {
    n: 'VS Code',
    c: '#2f8fe0',
    i: 'devicon-vscode-plain',
    p: 'Editor para scripts, páginas web e automações',
  },
  { n: 'PyCharm', c: '#21d789', i: 'devicon-pycharm-plain', p: 'Ambiente completo para projetos em Python' },
];

const ais = [
  {
    n: 'ChatGPT',
    c: '#19c37d',
    s: S('<path d="M4 5h16v11H9l-5 4z"/><path d="M9 10.5h.01M12 10.5h.01M15 10.5h.01" stroke-width="2.6"/>'),
    p: 'Pesquisa, rascunhos e apoio na construção de fórmulas',
  },
  {
    n: 'Claude',
    c: '#e8875f',
    s: S(
      '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 15.5h5"/><path d="M5 9.5l.7 1.6 1.6.7-1.6.7L5 14.1l-.7-1.6-1.6-.7 1.6-.7z" fill="currentColor"/>',
    ),
    p: 'Análise de documentos, redação e apoio em código',
  },
  {
    n: 'Copilot',
    c: '#9b8cff',
    s: S(
      '<path d="M5 19L15 9"/><path d="M15 9l2-2"/><path d="M18 3l.8 1.8L20.6 5.6l-1.8.8L18 8.2l-.8-1.8L15.4 5.6l1.8-.8zM9 4l.5 1.1 1.1.5-1.1.5L9 7.2l-.5-1.1-1.1-.5 1.1-.5zM19.5 12l.5 1.1 1.1.5-1.1.5-.5 1.1-.5-1.1-1.1-.5 1.1-.5z" fill="currentColor" stroke="none"/>',
    ),
    p: 'Assistente integrado ao Excel e ao Microsoft 365',
  },
  {
    n: 'Gemini',
    c: '#4c8df6',
    s: S('<path d="M12 3c.6 5 4 8.4 9 9-5 .6-8.4 4-9 9-.6-5-4-8.4-9-9 5-.6 8.4-4 9-9z"/>'),
    p: 'Pesquisa, comparação de ideias e explicações rápidas',
  },
];

const tcard = (t, i) =>
  `<a class="tool" href="#tool-${t.n.toLowerCase().replace(/\s/g, '')}" style="--c:${t.c};--d:${i * 90}ms" aria-label="${t.n}: ver formas de usar e dicas"><div class="ring"><div class="ico" style="color:${t.c}">${t.i ? `<i class="${t.i}" aria-hidden="true"></i>` : t.s}</div></div><b>${t.n}</b><p>${t.p}</p>${t.k ? `<span class="cert">${t.k} certificados</span>` : ''}<span class="go">Ver formas de usar →</span></a>`;

document.getElementById('tgrid').innerHTML = tools.map(tcard).join('');

document.getElementById('tgrid2').innerHTML = ais.map((t, i) => tcard(t, i + tools.length)).join('');

const tsec = document.querySelector('.tools');

if ('IntersectionObserver' in window) {
  const tio = new IntersectionObserver(
    (es) => {
      if (es.some((e) => e.isIntersecting)) {
        tsec.classList.add('on');
        tio.disconnect();
      }
    },
    { threshold: 0.2 },
  );
  tio.observe(tsec);
} else tsec.classList.add('on');

if (matchMedia('(prefers-reduced-motion:reduce)').matches) tsec.classList.add('on');
