/* Sobre: manchete revelada, texto que acende na leitura e versão em inglês. */
/* Sobre: manchete revelada e texto que acende com a leitura */
{
  const m = document.getElementById('mast');
  let i = 0;
  const wrap = (n) => {
    for (const c of [...n.childNodes]) {
      if (c.nodeType === 3) {
        const f = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach((t) => {
          if (!t) return;
          if (/^\s+$/.test(t)) f.append(t);
          else {
            const w = document.createElement('span');
            w.className = 'w';
            const x = document.createElement('span');
            x.textContent = t;
            x.style.setProperty('--i', i++);
            w.append(x);
            f.append(w);
          }
        });
        n.replaceChild(f, c);
      } else wrap(c);
    }
  };
  const mastPT = m.innerHTML;
  wrap(m);
  const mq = document.getElementById('mqi'),
    words = [
      'FP&A',
      '<em>desenvolvimento de sistemas</em>',
      'Controladoria',
      '<em>economia</em>',
      'Data Analytics',
      '<em>automação</em>',
      'Data Visualization',
      '<em>matemática</em>',
    ];
  mq.innerHTML = [...words, ...words]
    .map((w) => `<span>${w}</span><span style="color:#2f6bff">/</span>`)
    .join('');
  const body = document.getElementById('abody');
  const ABEN = [
    'I am a Planning and Budgeting Analyst and I work at the intersection of FP&A and systems development. I design and build solutions that turn financial analyses into dashboards, automations and applications, making decisions faster and clearer.',
    'My education is quantitative (Economics, Accounting and Mathematics) and it helps me see the business behind the number. With Python, SQL, Power BI and Power Automate, I take that reasoning into code: models, automated routines and web tools that cut manual work.',
    'When developing solutions, I start from the problem of the people who will use them: I understand the process, structure the data, build the solution and validate the result. I aim for systems that are simple to maintain, well documented and integrated into planning and controllership routines.',
    'I am interested in data: I explore it with statistics and Python and tell its story with clear visualizations, in Power BI and in the interactive charts of the projects below. Economics gives me the context to understand why numbers move, across markets, costs and decisions.',
    'I have also worked as a mathematics teacher and an academic tutor. From that experience come the organization and communication I use to translate numbers for decision makers.',
  ];
  const ps = [...body.querySelectorAll(':scope>p')],
    abPT = ps.map((p) => p.textContent);
  const wrapPs = (en) =>
    ps.forEach((p, i) => {
      p.innerHTML = (en ? ABEN[i] : abPT[i])
        .split(/(\s+)/)
        .map((t) => (/^\s+$/.test(t) ? t : `<span class="wd">${t}</span>`))
        .join('');
    });
  wrapPs(false);
  let wds = [...body.querySelectorAll('.wd')];
  let relit = () => wds.forEach((w) => w.classList.add('lit'));
  const red = matchMedia('(prefers-reduced-motion:reduce)').matches;
  if (red || !('IntersectionObserver' in window)) {
    m.classList.add('in');
    wds.forEach((w) => w.classList.add('lit'));
  } else {
    const io = new IntersectionObserver(
      (es) => {
        if (es[0].isIntersecting) {
          m.classList.add('in');
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(m);
    let lastN = -1;
    const lite = () => {
      const r = body.getBoundingClientRect(),
        k = (innerHeight * 0.78 - r.top) / (r.height * 0.85);
      const n = Math.round(Math.max(0, Math.min(1, k)) * wds.length);
      if (n === lastN) return;
      for (let j = Math.min(n, lastN < 0 ? 0 : lastN); j < Math.max(n, lastN); j++)
        wds[j] && wds[j].classList.toggle('lit', j < n);
      if (lastN < 0) for (let j = 0; j < n; j++) wds[j].classList.add('lit');
      lastN = n;
    };
    addEventListener('scroll', lite, { passive: true });
    addEventListener('resize', lite);
    lite();
    relit = () => {
      lastN = -1;
      lite();
    };
  }
  addEventListener('langchange', () => {
    const en = window.__lang() === 'en';
    wrapPs(en);
    wds = [...body.querySelectorAll('.wd')];
    i = 0;
    m.innerHTML = en ? 'FP&A built with <span class="em">data and code.</span>' : mastPT;
    wrap(m);
    relit();
  });
}
