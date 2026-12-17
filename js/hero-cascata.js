/* Hero: gráfico de cascata da trajetória e mascote que sobe e desce as colunas. */
const steps = [
  ['Informática', '2016', 12],
  ['Matemática', '2017', 14],
  ['Economia', '2020', 18],
  ['Contábeis', '2021', 16],
  ['Dados', '2024', 18],
  ['Orçamento', '2024', 22],
];

let acc = 0,
  cols = '',
  labs = '';

for (const [n, y, h] of steps) {
  cols += `<div class="col"><span class="y" style="bottom:calc(${acc + h}% + 4px)">${y}</span><div class="bar" style="height:${h}%;bottom:${acc}%;animation-delay:${acc * 8}ms"></div></div>`;
  labs += `<div>${n}</div>`;
  acc += h;
}

cols += `<div class="col"><span class="y" style="bottom:calc(100% + 4px);color:var(--pink)">hoje</span><div class="bar t" style="height:100%;bottom:0;animation-delay:900ms"></div></div>`;

labs += `<div>FP&amp;A + Dados</div>`;

document.getElementById('cols').innerHTML = cols;

document.getElementById('labs').innerHTML = labs;

/* Mascote que sobe e desce a cascata */
{
  const cols = document.getElementById('cols'),
    labs = [...document.getElementById('labs').children],
    colEls = [...cols.querySelectorAll('.col')];
  const tops = [...steps.map((_, i) => steps.slice(0, i + 1).reduce((a, x) => a + x[2], 0) / 100), 1];
  const m = document.createElement('div');
  m.className = 'mas';
  m.setAttribute('role', 'button');
  m.tabIndex = 0;
  m.setAttribute('aria-label', 'Mascote: clique para uma curiosidade');
  m.innerHTML = `<svg viewBox="0 0 32 42"><line x1="16" y1="8" x2="16" y2="3" stroke="#0a2a38" stroke-width="1.6" stroke-linecap="round"/><circle class="tip" cx="16" cy="3" r="2.4" fill="#f47230"/><rect class="leg l" x="9.5" y="35" width="4.4" height="6" rx="2.2" fill="#0a2a38"/><rect class="leg r" x="18.1" y="35" width="4.4" height="6" rx="2.2" fill="#0a2a38"/><rect x="8" y="28" width="16" height="9" rx="4" fill="#2f6bff"/><rect x="3" y="8" width="26" height="22" rx="8" fill="#dff1f7" stroke="#0a2a38" stroke-width="1.6"/><rect x="7" y="13" width="18" height="10.5" rx="5" fill="#0b2e3c"/><g class="eyes"><circle class="eye" cx="12.8" cy="18.2" r="2" fill="#7fe3ff"/><circle class="eye" cx="19.2" cy="18.2" r="2" fill="#7fe3ff"/></g><circle cx="5.6" cy="26.4" r="1.2" fill="#2f6bff" opacity=".6"/><circle cx="26.4" cy="26.4" r="1.2" fill="#2f6bff" opacity=".6"/></svg>`;
  cols.appendChild(m);
  const eyes = m.querySelector('.eyes');
  let P = [],
    mw = 30,
    mh = 40,
    lastX = 0,
    lastY = 0,
    hold = 0,
    clicks = 0,
    fi = 0,
    wt = 0,
    bt = 0;
  const bub = document.createElement('div');
  bub.className = 'mb';
  bub.setAttribute('role', 'status');
  cols.appendChild(bub);
  const FACTS = {
    pt: [
      'Sabia? Comecei na Salinor em 2021, como aprendiz de contabilidade.',
      'São três graduações: Economia, Ciências Contábeis e Matemática.',
      'Já são 54 certificados de 21 instituições. E sigo estudando!',
      'Curiosidade: FP&A vem de Financial Planning & Analysis, a área que planeja e analisa o desempenho financeiro da empresa.',
      'Dica de dados: olhe o gráfico antes de confiar só na média. Veja os quartetos de Anscombe nos projetos.',
      'Fui professora de matemática. Explicar número com clareza virou parte do meu trabalho.',
      'Dica de Excel: F4 alterna entre referência relativa e absoluta.',
    ],
    en: [
      'Did you know? I started at Salinor in 2021, as an accounting apprentice.',
      'I hold three degrees: Economics, Accounting and Mathematics.',
      "That's 54 certificates from 21 institutions. And I keep studying!",
      "Fun fact: FP&A stands for Financial Planning & Analysis, the area that plans and analyzes a company's financial performance.",
      "Data tip: look at the chart before trusting the average alone. See Anscombe's quartet in the projects.",
      'I used to teach math. Explaining numbers clearly became part of my job.',
      'Excel tip: F4 toggles between relative and absolute references.',
    ],
  };
  const lg = () => (window.__lang ? window.__lang() : 'pt');
  const placeBub = () => {
    if (!bub.classList.contains('on')) return;
    const W = cols.clientWidth,
      bw = bub.offsetWidth,
      bh = bub.offsetHeight,
      cx = Math.max(bw / 2 + 2, Math.min(W - bw / 2 - 2, lastX + mw / 2)),
      dn = lastY < bh + 16;
    bub.classList.toggle('dn', dn);
    bub.style.setProperty('--tx', lastX + mw / 2 - cx + 'px');
    bub.style.transform = dn
      ? `translate(${cx - bw / 2}px,${lastY + mh + 10}px)`
      : `translate(${cx - bw / 2}px,${lastY - bh - 10}px)`;
  };
  const say = (t, ms) => {
    bub.textContent = t;
    bub.classList.add('on');
    placeBub();
    clearTimeout(bt);
    bt = setTimeout(() => bub.classList.remove('on'), ms);
  };
  const burst = () => {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    const cs = ['#2f6bff', '#f47230', '#00b894', '#f4c430', '#7a5cff'];
    for (let i = 0; i < 16; i++) {
      const d = document.createElement('i');
      d.className = 'cf';
      d.style.background = cs[i % 5];
      d.style.transform = `translate(${lastX + mw / 2}px,${lastY + mh / 2}px)`;
      cols.appendChild(d);
      const a = Math.random() * Math.PI * 2,
        r = 50 + Math.random() * 70;
      d.animate(
        [
          { transform: `translate(${lastX + mw / 2}px,${lastY + mh / 2}px) rotate(0)`, opacity: 1 },
          {
            transform: `translate(${lastX + mw / 2 + Math.cos(a) * r}px,${lastY + mh / 2 + Math.sin(a) * r + 40}px) rotate(${Math.random() * 540}deg)`,
            opacity: 0,
          },
        ],
        { duration: 900 + Math.random() * 400, easing: 'cubic-bezier(.2,.7,.3,1)' },
      ).onfinish = () => d.remove();
    }
  };
  const poke = () => {
    clicks++;
    m.classList.remove('wow');
    void m.offsetWidth;
    m.classList.add('wow');
    clearTimeout(wt);
    wt = setTimeout(() => m.classList.remove('wow'), 1000);
    hold = performance.now() + 3800;
    const L = lg(),
      F = FACTS[L];
    if (clicks % 5 === 0) {
      burst();
      say(
        L === 'en'
          ? 'Easter egg unlocked! Curiosity is a great analyst skill.'
          : 'Easter egg desbloqueado! Curiosidade é uma ótima habilidade de analista.',
        3800,
      );
    } else say(F[fi++ % F.length], 4400);
  };
  m.addEventListener('click', poke);
  m.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      poke();
    }
  });
  const geo = () => {
    const H = cols.clientHeight;
    mw = Math.max(22, Math.min(36, colEls[0].offsetWidth * 0.78));
    mh = (mw * 42) / 32;
    m.style.width = mw + 'px';
    P = colEls.map((c, i) => ({
      x: c.offsetLeft + c.offsetWidth / 2 - mw / 2,
      y: H * (1 - tops[i]) - mh + 1,
    }));
  };
  const put = (x, y, sx, sy) => {
    lastX = x;
    lastY = y;
    if (bub.classList.contains('on')) placeBub();
    m.style.transform = `translate(${x}px,${y}px) scale(${sx || 1},${sy || 1})`;
    m.style.transformOrigin = '50% 100%';
  };
  const here = (i) => {
    colEls.forEach((c, j) => c.classList.toggle('here', j === i));
    labs.forEach((l, j) => l.classList.toggle('here', j === i));
  };
  geo();
  addEventListener('resize', () => {
    geo();
  });
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  if (reduce) {
    put(P[6].x, P[6].y);
    here(6);
    addEventListener('langchange', () => {});
  } else {
    const seq = [0, 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1],
      N = seq.length;
    let k = 0,
      ph = 'dwell',
      t0 = 0,
      vis = true,
      started = false,
      dir = 1;
    put(P[0].x, P[0].y);
    const frame = (t) => {
      if (vis && started) {
        const a = seq[k],
          b = seq[(k + 1) % N];
        if (ph === 'dwell') {
          if (t < hold) t0 = t;
          const d = a === 0 || a === 6 ? 1100 : 750,
            u = (t - t0) / d;
          const bob = Math.sin((t - t0) / 90) * 0.6;
          put(P[a].x, P[a].y, 1, 1 + Math.max(0, 0.03 * Math.sin((t - t0) / 220)));
          if (u >= 1) {
            ph = 'hop';
            t0 = t;
            dir = b > a ? 1 : -1;
            eyes.style.transform = `translateX(${dir * 1.6}px)`;
            m.classList.add('air');
            here(-1);
          }
        } else {
          const dur = b > a ? 620 : 520,
            u = Math.min(1, (t - t0) / dur),
            e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
          const hgt = b > a ? Math.max(34, mh * 1.1) : 26;
          const x = P[a].x + (P[b].x - P[a].x) * e,
            y = P[a].y + (P[b].y - P[a].y) * e - hgt * 4 * u * (1 - u);
          const st = 1 + 0.12 * Math.sin(u * Math.PI);
          put(x, y, (1 / st) * 1.0 + 0.0, st);
          if (u >= 1) {
            k = (k + 1) % N;
            ph = 'dwell';
            t0 = t;
            m.classList.remove('air');
            here(seq[k]);
          }
        }
      }
      requestAnimationFrame(frame);
    };
    here(0);
    new IntersectionObserver(
      (es) => {
        vis = es[0].isIntersecting;
        if (vis && !started) {
          started = true;
          t0 = performance.now() + 1400;
          ph = 'dwell';
          setTimeout(() => {
            if (!clicks) say(lg() === 'en' ? 'Click me!' : 'Clique em mim!', 3000);
          }, 3200);
        }
      },
      { threshold: 0.35 },
    ).observe(cols);
    requestAnimationFrame(frame);
  }
}
