/* Fundo animado que muda de cor entre as seções (grade, série e mini-gráficos). */
/* Fundo animado contínuo: a cor muda suavemente entre seções; grade, série e mini-gráficos acompanham */
{
  const cv = document.getElementById('bgfx'),
    cx = cv.getContext('2d');
  let W = 0,
    H = 0,
    mx = -999,
    my = -999,
    smx = -999,
    smy = -999,
    run = true,
    last = 0,
    clock = 0,
    prog = 0;
  const N = 28;
  /* rede de pontos (efeito do fundo original): pontos à deriva, linhas entre vizinhos, repulsão do cursor e rótulos financeiros subindo */
  let net = true;
  try {
    net = localStorage.getItem('vel-net') !== '0';
  } catch (e) {}
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let pts = [];
  const rnd = (a, b) => a + Math.random() * (b - a);
  const tk = document.createElement('div');
  tk.className = 'ftick';
  tk.setAttribute('aria-hidden', 'true');
  tk.innerHTML = [
    '↗ FORECAST / 3M',
    'ROI • ANÁLISE',
    '∑ DADOS &amp; FINANÇAS',
    'FP&amp;A / OPERAÇÕES',
    'CASH FLOW ↗',
  ]
    .map((t) => `<span>${t}</span>`)
    .join('');
  document.body.appendChild(tk);
  const tkl = [...tk.children].map((el, i, a) => ({
    el,
    i,
    n: a.length,
    y: 0,
    vy: -rnd(0.2, 0.4),
    x: 0,
    h: 24,
  }));
  const placeTk = () => {
    const nar = W < 800,
      xs = nar ? [0.04, 0, 0.47, 0, 0.8] : [0.04, 0.19, 0.39, 0.62, 0.81];
    tkl.forEach((t) => {
      t.x = xs[t.i] * W;
      t.h = t.el.offsetHeight || 24;
      t.y = (H * (t.i + 0.5)) / t.n;
      t.el.style.transform = `translate3d(${t.x}px,${t.y}px,0)`;
    });
  };
  const mkPts = () => {
    const n = Math.min(W < 700 ? 28 : 58, Math.max(20, Math.round((W * H) / 30000)));
    pts = Array.from({ length: n }, () => {
      const d = rnd(0, 7),
        sp = rnd(0.36, 0.68);
      return { x: rnd(0, W), y: rnd(0, H), vx: Math.cos(d) * sp, vy: Math.sin(d) * sp, r: rnd(1.2, 2.2) };
    });
  };
  const setNet = (v) => {
    net = v;
    tk.hidden = !net || still;
    document.querySelectorAll('[data-act=net]').forEach((b) => b.setAttribute('aria-pressed', String(net)));
    if (typeof draw === 'function') draw();
  };
  document.addEventListener('netchange', (e) => setNet(e.detail));
  const walk = () => {
    let v = 0.45,
      o = [];
    for (let i = 0; i < N; i++) {
      v += (Math.random() - 0.44) * 0.14;
      v = Math.max(0.12, Math.min(0.9, v));
      o.push(v);
    }
    return o;
  };
  let cur = walk(),
    tgt = walk(),
    next = 10;
  /* paleta por tom: fundo, traço (grade e ícones), série */
  const rgb = (c) =>
    c
      .match(/[\d.]+/g)
      .slice(0, 3)
      .map(Number);
  const probe = (v) => {
    const d = document.createElement('i');
    d.style.color = v;
    document.body.appendChild(d);
    const c = getComputedStyle(d).color;
    d.remove();
    return rgb(c);
  };
  let T = {};
  const tones = () => {
    const bg = probe('var(--bg)'),
      band = probe('var(--band)'),
      ink = probe('var(--ink)'),
      ice = [223, 241, 247],
      blue = [47, 107, 255];
    const lite = band[0] * 0.3 + band[1] * 0.59 + band[2] * 0.11 > 140;
    T = {
      l: { bg, fg: ink, ln: blue },
      d: { bg: band, fg: lite ? ink : ice, ln: lite ? blue : [110, 155, 255] },
      b: { bg: blue, fg: [255, 255, 255], ln: [255, 255, 255] },
    };
  };
  const map = [
    ['#topo', 'l'],
    ['#sobre', 'd'],
    ['#projetos', 'l'],
    ['#ferramentas', 'd'],
    ['#experiencia', 'l'],
    ['#formacao', 'd'],
    ['#habilidades', 'l'],
    ['#certificados', 'd'],
    ['#contato', 'b'],
    ['footer', 'd'],
  ];
  const secs = map.map(([q, t]) => [document.querySelector(q), t]).filter((x) => x[0]);
  const col = (c, a) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
  /* gradiente vertical que acompanha as seções visíveis, com transição suave de 160px em cada fronteira */
  const FE = 140;
  const lin = (c) => {
    c /= 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  const gam = (c) => {
    c = Math.max(0, Math.min(1, c));
    return 255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);
  };
  const toLab = ([r, g, b]) => {
    r = lin(r);
    g = lin(g);
    b = lin(b);
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b),
      m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b),
      s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    return [
      0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
      1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
      0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
    ];
  };
  const fromLab = ([L, a, b]) => {
    const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3,
      m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3,
      s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
    return [
      gam(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
      gam(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
      gam(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
    ];
  };
  /* mistura perceptual (OKLab) que mantém a saturação no meio da transição, em vez de passar por cinza */
  const mixC = (c0, c1, u) => {
    const A = toLab(c0),
      B = toLab(c1),
      k = 1 + 0.9 * Math.sin(Math.PI * u);
    return fromLab([
      A[0] + (B[0] - A[0]) * u,
      (A[1] + (B[1] - A[1]) * u) * k,
      (A[2] + (B[2] - A[2]) * u) * k,
    ]);
  };
  const grad = (key, a) => {
    const g = cx.createLinearGradient(0, 0, 0, H),
      pts = [];
    secs.forEach(([e, t], i) => {
      const r = e.getBoundingClientRect();
      if (i === 0) pts.push([r.top - FE, T[t][key]]);
      if (r.bottom < -FE || r.top > H + FE) {
        if (r.top > H + FE) return;
      }
      const nx = secs[i + 1];
      if (nx) {
        const A = T[t][key],
          B = T[nx[1]][key];
        if (A === B || t === nx[1]) {
          pts.push([r.bottom - FE / 2, A]);
          pts.push([r.bottom + FE / 2, B]);
        } else
          for (let k = 0; k <= 8; k++) {
            const u = k / 8,
              e = u * u * (3 - 2 * u);
            pts.push([r.bottom - FE / 2 + FE * u, mixC(A, B, e)]);
          }
      } else pts.push([r.bottom + FE, T[t][key]]);
    });
    let lastT = -1;
    for (const [y, c] of pts) {
      let u = Math.max(0, Math.min(1, y / H));
      if (u < lastT) u = lastT;
      lastT = u;
      g.addColorStop(u, col(c, a));
    }
    return g;
  };
  const size = () => {
    const d = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth;
    H = innerHeight;
    cv.width = W * d;
    cv.height = H * d;
    cx.setTransform(d, 0, 0, d, 0, 0);
    tones();
    mkPts();
    placeTk();
    tk.hidden = !net || still;
    document.querySelectorAll('[data-act=net]').forEach((b) => b.setAttribute('aria-pressed', String(net)));
  };
  const curve = (p, n) => {
    cx.moveTo(p[0][0], p[0][1]);
    for (let i = 1; i < n; i++) {
      const [x0, y0] = p[i - 1],
        [x1, y1] = p[i],
        m = (x0 + x1) / 2;
      cx.bezierCurveTo(m, y0, m, y1, x1, y1);
    }
  };
  const draw = () => {
    cx.globalAlpha = 1;
    cx.fillStyle = grad('bg', 1);
    cx.fillRect(0, 0, W, H);
    smx += (mx - smx) * 0.06;
    smy += (my - smy) * 0.06;
    const FG = grad('fg', 1),
      LN = grad('ln', 1);
    /* grade de pontos */
    const g = 36,
      oy = -(scrollY * 0.1) % g;
    cx.fillStyle = FG;
    if (net) {
      const reach = W < 700 ? 110 : 155;
      cx.lineWidth = 0.75;
      cx.strokeStyle = LN;
      cx.fillStyle = FG;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j],
            d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d >= reach) continue;
          cx.globalAlpha = (1 - d / reach) * 0.3;
          cx.beginPath();
          cx.moveTo(a.x, a.y);
          cx.lineTo(b.x, b.y);
          cx.stroke();
        }
        cx.globalAlpha = 0.55;
        cx.beginPath();
        cx.arc(a.x, a.y, a.r, 0, 7);
        cx.fill();
      }
      cx.globalAlpha = 1;
    } else
      for (let y = oy; y < H + g; y += g)
        for (let x = g / 2; x < W; x += g) {
          const k = Math.max(0, 1 - Math.hypot(x - smx, y - smy) / 240);
          cx.globalAlpha = 0.045 + k * 0.09;
          cx.fillRect(x - 0.6 - k * 0.3, y - 0.6 - k * 0.3, 1.2 + k * 0.6, 1.2 + k * 0.6);
        }
    /* série: área + linha + média + ponto */
    const top = H * 0.62,
      h = H * 0.3,
      p = cur.map((v, i) => [(i / (N - 1)) * W, top + h * (1 - v)]);
    const n = Math.max(2, Math.ceil(prog * (N - 1)) + 1),
      q = p.slice(0, n),
      f = (prog * (N - 1)) % 1;
    if (prog < 1 && f > 0) {
      const [a0, b0] = p[n - 2],
        [a1, b1] = p[n - 1];
      q[n - 1] = [a0 + (a1 - a0) * f, b0 + (b1 - b0) * f];
    }
    cx.beginPath();
    curve(q, q.length);
    cx.lineTo(q[q.length - 1][0], H);
    cx.lineTo(0, H);
    cx.closePath();
    cx.fillStyle = LN;
    cx.globalAlpha = 0.035;
    cx.fill();
    cx.beginPath();
    curve(q, q.length);
    cx.strokeStyle = LN;
    cx.globalAlpha = 0.22;
    cx.lineWidth = 1.5;
    cx.stroke();
    const [ex, ey] = q[q.length - 1],
      br = (Math.sin(clock * 1.5) + 1) / 2;
    cx.fillStyle = LN;
    cx.globalAlpha = 0.05 + br * 0.04;
    cx.beginPath();
    cx.arc(ex, ey, 7 + br * 5, 0, 7);
    cx.fill();
    cx.globalAlpha = 0.35;
    cx.beginPath();
    cx.arc(ex, ey, 2.5, 0, 7);
    cx.fill();
    cx.globalAlpha = 1;
  };
  const tick = (ts) => {
    if (!run) return;
    const dt = Math.min(0.05, (ts - (last || ts)) / 1000);
    last = ts;
    clock += dt;
    if (net) {
      const st = Math.min(dt * 60, 3);
      for (const p of pts) {
        if (smx > -900) {
          const dx = p.x - mx,
            dy = p.y - my,
            d = Math.hypot(dx, dy);
          if (d > 0 && d < 145) {
            const f = (1 - d / 145) * 0.12 * st;
            p.vx += (dx / d) * f;
            p.vy += (dy / d) * f;
          }
        }
        p.vx = Math.max(-0.85, Math.min(0.85, p.vx * 0.999));
        p.vy = Math.max(-0.85, Math.min(0.85, p.vy * 0.999));
        p.x += p.vx * st * 0.5;
        p.y += p.vy * st * 0.5;
        if (p.x < -10) p.x = W + 10;
        if (p.x > W + 10) p.x = -10;
        if (p.y < -10) p.y = H + 10;
        if (p.y > H + 10) p.y = -10;
      }
      for (const t of tkl) {
        t.y += t.vy * st;
        if (t.y < -t.h - 20) t.y = H + rnd(20, 140);
        t.el.style.transform = `translate3d(${t.x}px,${t.y}px,0)`;
      }
    }
    if (prog < 1) prog = Math.min(1, prog + dt / 7);
    else {
      for (let i = 0; i < N; i++) cur[i] += (tgt[i] - cur[i]) * dt * 0.3;
      if (clock > next) {
        tgt = walk();
        next = clock + 10;
      }
    }
    draw();
    requestAnimationFrame(tick);
  };
  size();
  addEventListener('resize', () => {
    size();
    draw();
  });
  addEventListener(
    'pointermove',
    (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (smx < -900) {
        smx = mx;
        smy = my;
      }
    },
    { passive: true },
  );
  new MutationObserver(() => {
    size();
    draw();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', () => {
    size();
    draw();
  });
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) {
    prog = 1;
    draw();
    addEventListener('scroll', draw, { passive: true });
  } else {
    document.addEventListener('visibilitychange', () => {
      run = !document.hidden;
      last = 0;
      if (run) requestAnimationFrame(tick);
    });
    requestAnimationFrame(tick);
  }
}
