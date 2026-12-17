/* Estudo de caso: automacoes. */
{
  const $ = (id) => document.getElementById(id);
  const BANK = `05/03/2025;TED Fornecedor Alfa;-12.450,00
06/03/2025;Recebimento Cliente Beta;38.900,00
07/03/2025;Tarifa bancária;-89,90
10/03/2025;Pagamento energia;-15.320,45
12/03/2025;PIX Cliente Gama;7.250,00
14/03/2025;Pagamento folha;-142.300,00
18/03/2025;Juros de aplicação;1.204,33`;
  const LEDG = `04/03/2025;Fornecedor Alfa NF 1021;-12.450,00
06/03/2025;Cliente Beta NF 887;38.900,00
10/03/2025;Energia março;-15.320,45
11/03/2025;Cliente Gama NF 902;7.250,00
14/03/2025;Folha de março;-142.300,00
20/03/2025;Fornecedor Delta NF 334;-3.870,00`;
  const esc = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
  const money = (n) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const parse = (txt, src) => {
    const out = [],
      bad = [];
    txt
      .split(/\n/)
      .map((l) => l.trim())
      .filter(Boolean)
      .forEach((l, i) => {
        const p = l.split(';');
        const m = (p[0] || '').match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
        const v = parseFloat(
          (p[2] || '')
            .replace(/\./g, '')
            .replace(',', '.')
            .replace(/[^\d.-]/g, ''),
        );
        if (!m || p.length < 3 || isNaN(v)) {
          bad.push(`${src}, linha ${i + 1}`);
          return;
        }
        out.push({ d: new Date(+m[3], +m[2] - 1, +m[1]), ds: p[0], t: p[1], v: Math.round(v * 100) / 100 });
      });
    return { out, bad };
  };
  function conc() {
    const A = parse($('bank').value, 'Extrato'),
      B = parse($('ledg').value, 'Razão');
    if (A.bad.length || B.bad.length) {
      $('cres').innerHTML =
        `<p class="err">Não consegui ler: ${esc([...A.bad, ...B.bad].join(', '))}. Use o formato dd/mm/aaaa;descrição;valor.</p>`;
      return;
    }
    const used = new Set(),
      pairs = [],
      onlyA = [];
    A.out.forEach((a) => {
      let best = -1,
        bd = 99;
      B.out.forEach((b, j) => {
        if (used.has(j) || b.v !== a.v) return;
        const dd = Math.abs(a.d - b.d) / 864e5;
        if (dd <= 3 && dd < bd) {
          bd = dd;
          best = j;
        }
      });
      if (best >= 0) {
        used.add(best);
        pairs.push([a, B.out[best], bd]);
      } else onlyA.push(a);
    });
    const onlyB = B.out.filter((_, j) => !used.has(j));
    const sA = A.out.reduce((s, x) => s + x.v, 0),
      sB = B.out.reduce((s, x) => s + x.v, 0);
    const row = (x, k, lab) =>
      `<tr><td>${esc(x.ds)}</td><td>${esc(x.t)}</td><td class="n">${money(x.v)}</td><td>${lab}</td></tr>`;
    $('cres').innerHTML =
      `<div class="sum"><div><span>Conciliados</span><b>${pairs.length}</b></div><div><span>Só no extrato</span><b>${onlyA.length}</b></div><div><span>Só no razão</span><b>${onlyB.length}</b></div><div><span>Diferença de saldo</span><b>${money(sA - sB)}</b></div></div>
  <div class="scroll"><table><thead><tr><th>Data</th><th>Descrição</th><th class="n">Valor</th><th>Situação</th></tr></thead><tbody>
  ${onlyA.map((x) => row(x, 'ex', '<span class="chip ex">▲ Só no extrato: lançar na contabilidade</span>')).join('')}
  ${onlyB.map((x) => row(x, 'at', '<span class="chip at">● Só no razão: verificar com o banco</span>')).join('')}
  ${pairs.map(([a, b, dd]) => row(a, 'ok', `<span class="chip ok">✓ Conciliado${dd ? ` (${dd} dia${dd > 1 ? 's' : ''} de diferença)` : ''}</span>`)).join('')}
  </tbody></table></div>`;
  }
  $('runc').onclick = conc;
  $('resc').onclick = () => {
    $('bank').value = BANK;
    $('ledg').value = LEDG;
    conc();
  };
  if (!$('bank').value) $('bank').value = BANK;
  if (!$('ledg').value) $('ledg').value = LEDG;

  const VDEF = [
    ['Pessoal', 5313, 5281],
    ['Manutenção', 2160, 2323],
    ['Energia', 1837, 1903],
    ['Logística', 1560, 1614],
    ['Serviços de terceiros', 1140, 1136],
    ['Marketing', 868, 774],
    ['TI', 720, 680],
    ['Administrativo', 660, 658],
  ];
  $('vrows').innerHTML = VDEF.map(
    (r, i) =>
      `<tr><td><input class="nm" id="vn${i}" value="${esc(r[0])}" aria-label="Centro de custo ${i + 1}"></td><td><input id="vo${i}" inputmode="decimal" value="${r[1]}" aria-label="Orçado ${esc(r[0])}"></td><td><input id="vr${i}" inputmode="decimal" value="${r[2]}" aria-label="Realizado ${esc(r[0])}"></td></tr>`,
  ).join('');
  const num = (s) => parseFloat(String(s).replace(/\./g, '').replace(',', '.'));
  const fm = (n) => Math.round(n).toLocaleString('pt-BR');
  const pp = (n) =>
    Math.abs(n * 100).toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + '%';
  let plain = '';
  function vtext() {
    const tol = +$('tol').value / 100;
    $('tolv').textContent = $('tol').value + '%';
    const rows = VDEF.map((_, i) => ({
      c: $('vn' + i).value.trim(),
      o: num($('vo' + i).value),
      r: num($('vr' + i).value),
    }))
      .filter((r) => r.c && r.o > 0 && !isNaN(r.r))
      .map((r) => ({ ...r, v: r.r - r.o, p: (r.r - r.o) / r.o }));
    if (!rows.length) {
      $('vout').innerHTML =
        '<p class="err">Preencha ao menos um centro de custo com orçado maior que zero.</p>';
      plain = '';
      return;
    }
    const O = rows.reduce((s, r) => s + r.o, 0),
      R = rows.reduce((s, r) => s + r.r, 0),
      V = R - O;
    const up = rows.filter((r) => r.v > 0).sort((a, b) => b.v - a.v),
      dn = rows.filter((r) => r.v < 0).sort((a, b) => a.v - b.v),
      fora = rows.filter((r) => r.p > tol).sort((a, b) => b.p - a.p);
    let t = `No período, as despesas somaram R$ ${fm(R)} mil, ${Math.abs(V) < 0.5 ? 'em linha com' : `${pp(V / O)} ${V > 0 ? 'acima' : 'abaixo'}`} do orçado de R$ ${fm(O)} mil (${V >= 0 ? '+' : '−'}R$ ${fm(Math.abs(V))} mil).`;
    if (up.length)
      t += ` A maior pressão veio de ${up[0].c} (+R$ ${fm(up[0].v)} mil, +${pp(up[0].p)})${up[1] ? `, seguida de ${up[1].c} (+R$ ${fm(up[1].v)} mil)` : ''}.`;
    if (dn.length)
      t += ` Em sentido contrário, ${dn[0].c} ficou R$ ${fm(-dn[0].v)} mil abaixo do previsto${dn[1] ? `, assim como ${dn[1].c} (−R$ ${fm(-dn[1].v)} mil)` : ''}.`;
    const f2 = fora.length
      ? `Fora da tolerância de ${pp(tol).replace(',0', '')}: ${fora.map((r) => `${r.c} (+${pp(r.p)})`).join(', ')}. Recomenda-se entender as causas e avaliar se o desvio se repete nos próximos meses.`
      : `Nenhum centro de custo ultrapassou a tolerância de ${pp(tol).replace(',0', '')}.`;
    plain = t + '\n\n' + f2;
    $('vout').innerHTML = `<p style="margin:0">${esc(t)}</p><p style="margin:10px 0 0">${esc(f2)}</p>`;
    $('cpvh').textContent = '';
  }
  $('vrows').addEventListener('input', vtext);
  $('tol').addEventListener('input', vtext);
  $('resv').onclick = () => {
    VDEF.forEach((r, i) => {
      $('vn' + i).value = r[0];
      $('vo' + i).value = r[1];
      $('vr' + i).value = r[2];
    });
    $('tol').value = 5;
    vtext();
  };
  $('cpv').onclick = async () => {
    try {
      await navigator.clipboard.writeText(plain);
      $('cpvh').textContent = 'Comentário copiado.';
    } catch (e) {
      $('cpvh').textContent = 'Não foi possível copiar. Selecione o texto e copie.';
    }
  };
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
  conc();
  vtext();
}
const h = self.claude?.hot,
  $ = (i) => document.getElementById(i),
  v = (e) => (/checkbox|radio/.test(e.type) ? e.checked : e.value),
  was = {},
  t = {},
  L = new Promise((r) => addEventListener('DOMContentLoaded', r)).then(() =>
    document.querySelectorAll('input,textarea,select').forEach((e) => {
      if (
        /^[cr]|-o/.test(e.type) ||
        !/[^a-z](file|select-m.*|pass(wd|words?|code|phrase|port)?|pwd|[a-z]*(secret|token)|(api|private)[\W_]*keys?|cc(n.*)?|(credit|debit)?card(n.*)?|cv[vc]|security[\W_]*(code|num.*)|ssn|iban|pin(code)?|t?otp|(account|routing)[\W_]*n(um(ber)?|o)|one-time)[^a-z]/i.test(
          [
            '',
            e.type,
            e.id,
            e.name,
            e.autocomplete,
            e.ariaLabel,
            e.placeholder,
            e.labels?.[0]?.textContent,
            '',
          ]
            .join()
            .replace(/[A-Z]+/g, (c) => ' ' + c),
        )
      )
        was[e.id] = v(e);
    }),
  );
let n = 0;
for (const x of ['keydown', 'pointerdown']) addEventListener(x, (e) => e.isTrusted && (n = 0), true);
addEventListener(
  'input',
  (e) => {
    t[e.target.id] = 1;
    h?.snapshot(() => ({
      _: Object.keys(t)
        .filter((i) => i in was && $(i))
        .map((i) => [i, was[i], v($(i))]),
      n: n + 1,
    }));
  },
  true,
);
h?.ready(async (d) => {
  await L;
  if ((n = d.n | 0) < 9)
    d._?.forEach(([i, a, b]) => {
      const e = $(i),
        c = e && v(e);
      if (e && was[i] === a && c !== b)
        if (b === !!b) e.click();
        else if (((e.value = b), e.value !== b)) e.value = c;
        else for (const x of ['input', 'change']) e.dispatchEvent(new Event(x, { bubbles: true }));
    });
});
(() => {
  const g = (id) => document.getElementById(id);
  const E = (s) =>
    String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const KWS = {
    py: 'def|return|import|from|as|if|elif|else|for|in|while|with|try|except|and|or|not|None|True|False|print|lambda',
    sql: 'SELECT|FROM|WHERE|GROUP BY|ORDER BY|JOIN|ON|AS|AND|OR|CASE|WHEN|THEN|ELSE|END|SUM|COUNT|AVG|ROUND|BETWEEN|DESC|ASC|CURRENT_DATE|date_trunc',
    m: 'let|in|each|type|number|date|null|true|false',
    ps: 'Get-ChildItem|ForEach-Object|Rename-Item|Write-Host|Filter',
    flow: 'Gatilho|Condição|Sim|Não|Para cada|Ações|Recorrência|Fim',
  };
  const CMT = { py: '#', sql: '--', m: '//', ps: '#', flow: '#' };
  const LG = {
    py: ['PY', '#ffd43b'],
    sql: ['SQL', '#ff9a4d'],
    m: ['M', '#f2c811'],
    ps: ['PS', '#7fa6ff'],
    flow: ['PA', '#b08cff'],
  };
  function hl(src, l) {
    const cm = CMT[l].replace(/[/\-]/g, '\\$&'),
      kw = KWS[l];
    const re = new RegExp(
      `(${cm}.*$)|("(?:[^"\\\\\\n]|\\\\.)*"|'(?:[^'\\\\\\n]|\\\\.)*')|\\b(\\d+(?:[.,]\\d+)?)\\b|((?<![\\wÀ-ÿ])(?:${kw})(?![\\wÀ-ÿ]))`,
      'gm',
    );
    let o = '',
      i = 0,
      m;
    while ((m = re.exec(src))) {
      o += E(src.slice(i, m.index));
      const t = E(m[0]);
      o += m[1]
        ? `<span class="c">${t}</span>`
        : m[2]
          ? `<span class="s">${t}</span>`
          : m[3]
            ? `<span class="n">${t}</span>`
            : `<span class="k">${t}</span>`;
      i = m.index + m[0].length;
    }
    return (o + E(src.slice(i)))
      .split('\n')
      .map((x) => `<span class="ln">${x || ' '}</span>`)
      .join('');
  }
  const R = String.raw;
  const F = [
    {
      p: 'financas/conciliacao_bancaria.py',
      l: 'py',
      t: 'Conciliação bancária',
      d: 'Cruza o extrato do banco com o razão contábil e lista o que não bateu, no lugar de procurar lançamento por lançamento.',
      io: 'extrato.csv + razao.csv → lista de pendências',
      g: ['Python', 'pandas', 'Fechamento'],
      cmd: 'python conciliacao_bancaria.py',
      o: [
        'Lendo extrato.csv ... 184 lançamentos',
        'Lendo razao.csv ... 191 lançamentos',
        '✓ 176 de 184 conciliados (tolerância de 3 dias)',
        '! 8 lançamentos do extrato sem par no razão',
        '! 15 lançamentos do razão sem par no extrato',
        'Gravado: pendencias.xlsx',
      ],
      c: R`import pandas as pd

ext = pd.read_csv("extrato.csv", parse_dates=["data"])
raz = pd.read_csv("razao.csv", parse_dates=["data"])

def conciliar(ext, raz, dias=3):
    achados, usados = [], set()
    for _, e in ext.iterrows():
        cand = raz[(raz["valor"] == e["valor"])
                   & ((raz["data"] - e["data"]).abs().dt.days <= dias)
                   & (~raz["id_raz"].isin(usados))]
        if len(cand):
            usados.add(cand.iloc[0]["id_raz"])
            achados.append((e["id_ext"], cand.iloc[0]["id_raz"]))
    return achados

ok = conciliar(ext, raz)
print(f"{len(ok)} de {len(ext)} lançamentos conciliados")`,
    },
    {
      p: 'financas/rateio_custos.py',
      l: 'py',
      t: 'Rateio de custos indiretos',
      d: 'Distribui um custo comum (aluguel, TI, administrativo) entre as áreas por um direcionador, como número de pessoas, sempre com a mesma regra.',
      io: 'indiretos.xlsx + drivers.xlsx → rateio_mensal.xlsx',
      g: ['Python', 'Custos'],
      cmd: 'python rateio_custos.py',
      o: [
        'Pool de custos indiretos: R$ 420.000,00',
        'area         peso   rateio',
        'Produção    0.52   218.400,00',
        'Comercial   0.18    75.600,00',
        'Administr.  0.30   126.000,00',
        '✓ Gravado: rateio_mensal.xlsx',
      ],
      c: R`import pandas as pd

custos  = pd.read_excel("indiretos.xlsx")   # centro, valor
drivers = pd.read_excel("drivers.xlsx")     # area, headcount

pool = custos["valor"].sum()
drivers["peso"] = drivers["headcount"] / drivers["headcount"].sum()
drivers["rateio"] = (drivers["peso"] * pool).round(2)

drivers.to_excel("rateio_mensal.xlsx", index=False)
print(f"Pool de custos indiretos: R$ {pool:,.2f}")
print(drivers[["area", "peso", "rateio"]])`,
    },
    {
      p: 'financas/aging_recebiveis.sql',
      l: 'sql',
      t: 'Aging de recebíveis',
      d: 'Agrupa os títulos em aberto por faixa de atraso e mostra quais clientes concentram o risco de inadimplência.',
      io: 'titulos_abertos → saldo por cliente e faixa',
      g: ['SQL', 'Contas a receber'],
      cmd: 'psql -f aging_recebiveis.sql',
      o: [
        'cliente          a_vencer   ate_30   de_31_a_60  acima_60',
        'Cliente Alfa      120.000   18.000        9.500    41.200',
        'Cliente Beta        85.000        0       22.000    12.800',
        'Cliente Gama       210.000    6.300            0         0',
        '(3 linhas)',
      ],
      c: R`SELECT cliente,
  SUM(CASE WHEN dias_atraso <= 0 THEN saldo END)             AS a_vencer,
  SUM(CASE WHEN dias_atraso BETWEEN 1 AND 30 THEN saldo END)  AS ate_30,
  SUM(CASE WHEN dias_atraso BETWEEN 31 AND 60 THEN saldo END) AS de_31_a_60,
  SUM(CASE WHEN dias_atraso > 60 THEN saldo END)              AS acima_60
FROM (
  SELECT cliente, saldo, CURRENT_DATE - vencimento AS dias_atraso
  FROM titulos_abertos
) t
GROUP BY cliente
ORDER BY acima_60 DESC;`,
    },
    {
      p: 'financas/indices_bcb.py',
      l: 'py',
      t: 'Índices econômicos do Banco Central',
      d: 'Baixa a inflação mensal (IPCA) direto da API pública do Banco Central e calcula o fator acumulado para corrigir valores no orçamento.',
      io: 'API do Banco Central → série mensal e fator acumulado',
      g: ['Python', 'API', 'Orçamento'],
      cmd: 'python indices_bcb.py',
      o: [
        'Consultando série 433 (IPCA, variação mensal) ...',
        '✓ 12 meses carregados',
        'mes        valor   acumulado',
        '2026-10     0.30      1.0412',
        '2026-11     0.25      1.0438',
        '2026-12     0.40      1.0480',
        '(valores ilustrativos)',
      ],
      c: R`import requests
import pandas as pd

URL = "https://api.bcb.gov.br/dados/serie/bcdata.sgs.433/dados/ultimos/12?formato=json"
ipca = pd.DataFrame(requests.get(URL, timeout=30).json())

ipca["data"]   = pd.to_datetime(ipca["data"], dayfirst=True)
ipca["fator"]  = 1 + ipca["valor"].astype(float) / 100
ipca["acumulado"] = ipca["fator"].cumprod()

print(ipca[["data", "valor", "acumulado"]].tail(3))`,
    },
    {
      p: 'operacoes/alerta_consumo.py',
      l: 'py',
      t: 'Alerta de consumo fora do padrão',
      d: 'Compara o consumo específico de cada dia com a média das duas últimas semanas e avisa quando passa de dois desvios, antes do fechamento do mês.',
      io: 'consumo_diario.csv → dias em alerta',
      g: ['Python', 'Energia', 'Operações'],
      cmd: 'python alerta_consumo.py',
      o: [
        'Janela móvel: 14 dias, limite: 2 desvios',
        '! 12/11  kwh/t = 134.2  (média 121.5)',
        '! 13/11  kwh/t = 136.8  (média 122.0)',
        '✓ Demais 28 dias dentro do padrão',
        'Dica: confira o turno e o equipamento dos dias em alerta',
      ],
      c: R`import pandas as pd

df = pd.read_csv("consumo_diario.csv", parse_dates=["dia"]).sort_values("dia")

df["media"]  = df["kwh_por_t"].rolling(14).mean()
df["desvio"] = df["kwh_por_t"].rolling(14).std()
df["alerta"] = (df["kwh_por_t"] - df["media"]) > 2 * df["desvio"]

print(df.loc[df["alerta"], ["dia", "kwh_por_t", "media"]].tail())`,
    },
    {
      p: 'operacoes/estoque_ponto_pedido.py',
      l: 'py',
      t: 'Estoque de segurança e ponto de pedido',
      d: 'Calcula quando pedir cada item para não faltar nem sobrar, com base na demanda, na variação dela e no prazo de entrega do fornecedor.',
      io: 'itens.csv → estoque de segurança e ponto de pedido',
      g: ['Python', 'Estoque', 'Compras'],
      cmd: 'python estoque_ponto_pedido.py',
      o: [
        'Nível de serviço: 95% (z = 1,65)',
        'item            estoque_seguranca  ponto_pedido',
        'Rolamento 6205                 14            94',
        'Correia A-42                    9            61',
        'Filtro de óleo                 22           148',
      ],
      c: R`import math
import pandas as pd

itens = pd.read_csv("itens.csv")  # item, demanda_dia, desvio_dia, lead_time_dias
z = 1.65                          # nível de serviço de 95%

itens["estoque_seguranca"] = (
    z * itens["desvio_dia"] * itens["lead_time_dias"].pow(0.5)
).apply(math.ceil)

itens["ponto_pedido"] = (
    itens["demanda_dia"] * itens["lead_time_dias"] + itens["estoque_seguranca"]
).apply(math.ceil)

print(itens[["item", "estoque_seguranca", "ponto_pedido"]])`,
    },
    {
      p: 'operacoes/manutencao_mtbf.py',
      l: 'py',
      t: 'Disponibilidade e MTBF dos equipamentos',
      d: 'Transforma as ordens de manutenção corretiva em indicadores de confiabilidade: tempo médio entre falhas, tempo de reparo e disponibilidade.',
      io: 'ordens_corretivas.csv → ranking de equipamentos',
      g: ['Python', 'Manutenção', 'KPIs'],
      cmd: 'python manutencao_mtbf.py',
      o: [
        'equipamento   falhas  mttr_h  parada_h  mtbf_h  disponibilidade_%',
        'Moinho 2           4     6.5      26.0   173.5              96.4',
        'Esteira 1          7     3.1      21.7    99.8              97.0',
        'Bomba 3            2    11.0      22.0   349.0              96.9',
      ],
      c: R`import pandas as pd

os_ = pd.read_csv("ordens_corretivas.csv", parse_dates=["inicio", "fim"])
os_["horas_parada"] = (os_["fim"] - os_["inicio"]).dt.total_seconds() / 3600

res = os_.groupby("equipamento").agg(
    falhas=("inicio", "count"),
    mttr_h=("horas_parada", "mean"),
    parada_h=("horas_parada", "sum"),
)

horas_periodo = 30 * 24
res["mtbf_h"] = (horas_periodo - res["parada_h"]) / res["falhas"]
res["disponibilidade_%"] = (1 - res["parada_h"] / horas_periodo) * 100

print(res.round(1).sort_values("disponibilidade_%"))`,
    },
    {
      p: 'operacoes/otif_entregas.sql',
      l: 'sql',
      t: 'OTIF das entregas',
      d: 'Mede quantos pedidos chegaram no prazo e completos, mês a mês. É o indicador que o cliente sente.',
      io: 'entregas → OTIF mensal',
      g: ['SQL', 'Logística', 'KPIs'],
      cmd: 'psql -f otif_entregas.sql',
      o: [
        'mes         pedidos   otif_pct',
        '2026-10        412       92.5',
        '2026-11        438       94.1',
        '2026-12        455       95.2',
      ],
      c: R`SELECT date_trunc('month', data_prometida) AS mes,
       COUNT(*)                              AS pedidos,
       ROUND(100.0 * AVG(CASE
             WHEN data_entrega <= data_prometida
              AND qtd_entregue >= qtd_pedida THEN 1 ELSE 0 END), 1) AS otif_pct
FROM entregas
GROUP BY 1
ORDER BY 1;`,
    },
    {
      p: 'dados/consolidar_pastas.py',
      l: 'py',
      t: 'Consolidar planilhas de uma pasta',
      d: 'Junta dezenas de arquivos Excel com o mesmo formato em uma única base, guardando de qual arquivo veio cada linha.',
      io: 'entradas/*.xlsx → base_consolidada.csv',
      g: ['Python', 'Excel', 'Consolidação'],
      cmd: 'python consolidar_pastas.py',
      o: [
        'Lendo entradas/ ...',
        '  area_comercial.xlsx  (312 linhas)',
        '  area_producao.xlsx   (898 linhas)',
        '  area_adm.xlsx        (145 linhas)',
        '✓ 3 arquivos, 1.355 linhas → base_consolidada.csv',
      ],
      c: R`from pathlib import Path
import pandas as pd

frames = []
for arq in Path("entradas").glob("*.xlsx"):
    df = pd.read_excel(arq)
    df["origem"] = arq.stem
    frames.append(df)

base = pd.concat(frames, ignore_index=True)
base.to_csv("base_consolidada.csv", index=False)
print(f"{len(frames)} arquivos, {len(base)} linhas")`,
    },
    {
      p: 'dados/limpeza_planilha.py',
      l: 'py',
      t: 'Limpeza de planilha bruta',
      d: 'Padroniza nomes de coluna, converte valores em reais e datas no formato brasileiro e remove duplicatas, com um resumo do que foi removido.',
      io: 'bruto.xlsx → limpo.csv',
      g: ['Python', 'pandas', 'Qualidade'],
      cmd: 'python limpeza_planilha.py',
      o: [
        'Colunas: Data, Valor (R$), Centro de Custo → data, valor, centro_de_custo',
        '! 14 datas inválidas',
        '! 9 linhas duplicadas',
        '✓ 23 linhas removidas, 1.332 mantidas',
        'Gravado: limpo.csv',
      ],
      c: R`import pandas as pd

df = pd.read_excel("bruto.xlsx")
df.columns = (df.columns.str.strip().str.lower()
              .str.replace(" ", "_")
              .str.normalize("NFKD").str.encode("ascii", "ignore").str.decode("ascii"))

df["valor"] = (df["valor"].astype(str)
               .str.replace("R$", "", regex=False)
               .str.replace(".", "", regex=False)
               .str.replace(",", ".", regex=False)
               .astype(float))
df["data"] = pd.to_datetime(df["data"], dayfirst=True, errors="coerce")

antes = len(df)
df = df.drop_duplicates().dropna(subset=["data", "valor"])
print(f"{antes - len(df)} linhas removidas")
df.to_csv("limpo.csv", index=False)`,
    },
    {
      p: 'dados/qualidade_dados.py',
      l: 'py',
      t: 'Relatório de qualidade dos dados',
      d: 'Mostra, antes de qualquer análise, quanto há de nulo, duplicado e valor fora do padrão em cada coluna.',
      io: 'limpo.csv → resumo de qualidade',
      g: ['Python', 'Estatística', 'Qualidade'],
      cmd: 'python qualidade_dados.py',
      o: [
        'coluna            nulos_%   unicos',
        'data                 0.0      365',
        'valor                0.2    1.201',
        'centro_de_custo      1.4       22',
        'duplicados: 0 | outliers: 17 (1,3% das linhas)',
      ],
      c: R`import pandas as pd

df = pd.read_csv("limpo.csv")
rel = pd.DataFrame({"nulos_%": df.isna().mean() * 100,
                    "unicos": df.nunique()})

q1, q3 = df["valor"].quantile([.25, .75])
iqr = q3 - q1
outliers = df[(df["valor"] < q1 - 1.5 * iqr) | (df["valor"] > q3 + 1.5 * iqr)]

print(rel.round(1))
print(f"duplicados: {df.duplicated().sum()} | outliers: {len(outliers)}")`,
    },
    {
      p: 'dados/consulta_power_query.pq',
      l: 'm',
      t: 'Pasta de planilhas no Power Query',
      d: 'Faz no Power Query o que o script de consolidação faz em Python: lê todos os arquivos da pasta, tipa as colunas e atualiza com um clique.',
      io: 'Pasta de arquivos → tabela única no Excel ou Power BI',
      g: ['Power Query', 'Excel', 'Power BI'],
      cmd: 'Dados > Atualizar tudo',
      o: [
        'Atualizando consulta "Entradas" ...',
        '✓ 3 arquivos lidos',
        '✓ 1.355 linhas carregadas na tabela',
        'Última atualização: hoje, 08:12',
      ],
      c: R`let
    Fonte     = Folder.Files("C:\Planejamento\Entradas"),
    SoXlsx    = Table.SelectRows(Fonte, each [Extension] = ".xlsx"),
    Lidos     = Table.AddColumn(SoXlsx, "Dados", each Excel.Workbook([Content], true){0}[Data]),
    Expandido = Table.ExpandTableColumn(Lidos, "Dados", {"Centro", "Mes", "Valor"}),
    Tipado    = Table.TransformColumnTypes(Expandido, {{"Valor", type number}, {"Mes", type date}})
in
    Tipado`,
    },
    {
      p: 'rotina/organizar_downloads.py',
      l: 'py',
      t: 'Organizar a pasta Downloads',
      d: 'Move PDFs, planilhas e imagens para subpastas por tipo. Uma tarefa chata resolvida uma vez.',
      io: 'Downloads → subpastas por tipo',
      g: ['Python', 'Rotina'],
      cmd: 'python organizar_downloads.py',
      o: [
        'relatorio_nov.pdf -> PDFs/',
        'extrato.csv -> Planilhas/',
        'orcamento_2027.xlsx -> Planilhas/',
        'foto_reuniao.png -> Imagens/',
        '✓ 4 arquivos organizados',
      ],
      c: R`from pathlib import Path
import shutil

pasta = Path.home() / "Downloads"
destinos = {".pdf": "PDFs", ".xlsx": "Planilhas", ".csv": "Planilhas",
            ".png": "Imagens", ".jpg": "Imagens"}

for arq in pasta.iterdir():
    if arq.is_file() and arq.suffix.lower() in destinos:
        alvo = pasta / destinos[arq.suffix.lower()]
        alvo.mkdir(exist_ok=True)
        shutil.move(str(arq), alvo / arq.name)
        print(f"{arq.name} -> {alvo.name}/")`,
    },
    {
      p: 'rotina/renomear_arquivos.ps1',
      l: 'ps',
      t: 'Renomear arquivos com a data',
      d: 'Acrescenta ano e mês no início do nome de todos os relatórios de uma pasta, para que fiquem ordenados.',
      io: 'Relatórios → mesmos arquivos com prefixo AAAA-MM',
      g: ['PowerShell', 'Rotina'],
      cmd: '.\\renomear_arquivos.ps1',
      o: [
        'dre_gerencial.xlsx -> 2026-12_dre_gerencial.xlsx',
        'orcado_realizado.xlsx -> 2026-12_orcado_realizado.xlsx',
        '✓ 2 arquivos renomeados',
      ],
      c: R`$pasta = "C:\Planejamento\Relatorios"

Get-ChildItem $pasta -Filter *.xlsx | ForEach-Object {
    $novo = "{0:yyyy-MM}_{1}" -f $_.LastWriteTime, $_.Name
    Rename-Item $_.FullName -NewName $novo
    Write-Host "$($_.Name) -> $novo"
}`,
    },
    {
      p: 'rotina/enviar_relatorio_email.py',
      l: 'py',
      t: 'Enviar o relatório por e-mail',
      d: 'Anexa o PDF da semana e envia à liderança. A senha fica numa variável de ambiente, nunca no código.',
      io: 'relatorio_semanal.pdf → e-mail enviado',
      g: ['Python', 'E-mail', 'Rotina'],
      cmd: 'python enviar_relatorio_email.py',
      o: [
        'Anexando relatorio_semanal.pdf (284 KB)',
        'Conectando a smtp.empresa.com:587 ...',
        '✓ e-mail enviado',
      ],
      c: R`import os, smtplib
from email.message import EmailMessage

msg = EmailMessage()
msg["Subject"] = "Relatório semanal de planejamento"
msg["From"], msg["To"] = "voce@empresa.com", "lideranca@empresa.com"
msg.set_content("Olá! Segue em anexo o relatório da semana.")

with open("relatorio_semanal.pdf", "rb") as f:
    msg.add_attachment(f.read(), maintype="application",
                       subtype="pdf", filename="relatorio_semanal.pdf")

with smtplib.SMTP("smtp.empresa.com", 587) as s:
    s.starttls()
    s.login("voce@empresa.com", os.environ["SMTP_SENHA"])
    s.send_message(msg)
print("e-mail enviado")`,
    },
    {
      p: 'rotina/calendario_fechamento.py',
      l: 'py',
      t: 'Calendário do fechamento em dias úteis',
      d: 'Calcula a data de cada etapa do fechamento mensal contando só dias úteis e respeitando feriados.',
      io: 'Etapas e feriados → datas de entrega',
      g: ['Python', 'Fechamento', 'Rotina'],
      cmd: 'python calendario_fechamento.py',
      o: [
        'D+2: 02/12 - Lançamentos contábeis',
        'D+3: 03/12 - Conciliações',
        'D+5: 07/12 - Fechamento do orçado x realizado',
        'D+7: 09/12 - Apresentação à liderança',
      ],
      c: R`import numpy as np
import pandas as pd

feriados = ["2026-12-25", "2027-01-01"]
inicio = np.datetime64("2026-12-01")
etapas = {"Lançamentos contábeis": 2, "Conciliações": 3,
          "Fechamento do orçado x realizado": 5,
          "Apresentação à liderança": 7}

for nome, du in etapas.items():
    dia = np.busday_offset(inicio, du - 1, roll="forward", holidays=feriados)
    print(f"D+{du}: {pd.Timestamp(dia):%d/%m} - {nome}")`,
    },
    {
      p: 'power-automate/aprovacao_despesas.flow',
      l: 'flow',
      t: 'Fluxo de aprovação de despesas',
      d: 'Quem pede uma despesa preenche um formulário. Acima do limite, o gestor aprova pelo Teams ou e-mail; o resultado é registrado numa lista e avisado ao solicitante.',
      io: 'Microsoft Forms → Aprovações → SharePoint e Teams',
      g: ['Power Automate', 'Forms', 'SharePoint', 'Teams'],
      cmd: 'Histórico de execuções',
      o: [
        'Fluxo: Aprovação de despesas',
        '✓ 09:12  Bem-sucedido  (aprovado por gestor, 2 min)',
        '✓ 10:47  Bem-sucedido  (aprovado automaticamente, valor < R$ 5.000)',
        '✓ 14:03  Bem-sucedido  (rejeitado, solicitante avisado)',
      ],
      c: R`Gatilho: Quando uma resposta do Microsoft Forms é enviada

Ações:
  1. Obter detalhes da resposta (Forms)
  2. Condição: valor > 5000 ?
     Sim -> Iniciar e aguardar uma aprovação (Aprovações)
            aprovador: gestor da área + controladoria
     Não -> Considerar aprovado automaticamente
  3. Condição: resultado = "Aprovar" ?
     Sim -> Criar item (SharePoint: Despesas aprovadas)
            Postar mensagem (Teams: canal Financeiro)
     Não -> Enviar e-mail ao solicitante com o comentário do aprovador
Fim`,
    },
    {
      p: 'power-automate/relatorio_semanal.flow',
      l: 'flow',
      t: 'Relatório semanal automático',
      d: 'Toda segunda cedo, o fluxo lê a tabela do Excel no OneDrive, monta um resumo em HTML e envia para a liderança, sem ninguém abrir a planilha.',
      io: 'Excel Online → e-mail com tabela',
      g: ['Power Automate', 'Excel Online', 'Outlook'],
      cmd: 'Histórico de execuções',
      o: [
        'Fluxo: Relatório semanal',
        '✓ seg 08:00  Bem-sucedido  (12 linhas lidas, e-mail enviado)',
        '✓ seg 08:00  Bem-sucedido  (11 linhas lidas, e-mail enviado)',
      ],
      c: R`Gatilho: Recorrência - toda segunda-feira, 08:00 (fuso de Brasília)

Ações:
  1. Listar linhas presentes em uma tabela (Excel Online)
     arquivo: Planejamento/orcado_realizado.xlsx, tabela: tbResumo
  2. Criar tabela HTML (colunas: Centro, Orçado, Realizado, Desvio)
  3. Condição: alguma linha com desvio > 5% ?
     Sim -> assunto = "Atenção: desvios acima da tolerância"
     Não -> assunto = "Resumo semanal: dentro do orçado"
  4. Enviar um e-mail (V2) - Outlook
     para: lideranca@empresa.com, corpo: tabela HTML
Fim`,
    },
    {
      p: 'power-automate/alerta_orcamento.flow',
      l: 'flow',
      t: 'Alerta de orçamento perto do limite',
      d: 'Quando o realizado de um centro de custo passa de 95% do orçado, o fluxo avisa o responsável no Teams e abre uma tarefa de acompanhamento.',
      io: 'Alerta do Power BI → Teams e Planner',
      g: ['Power Automate', 'Power BI', 'Teams', 'Planner'],
      cmd: 'Histórico de execuções',
      o: [
        'Fluxo: Alerta de orçamento',
        '✓ 05/12  Bem-sucedido  (Manutenção: 96,2% do orçado)',
        '✓ 19/12  Bem-sucedido  (Energia: 97,8% do orçado)',
      ],
      c: R`Gatilho: Quando um alerta de dados do Power BI é disparado
          (cartão "Realizado ÷ Orçado" acima de 95%)

Ações:
  1. Postar cartão adaptável no Teams (canal do responsável)
     título: "Orçamento perto do limite", texto: centro e percentual
  2. Criar uma tarefa (Planner)
     título: "Revisar gastos de <centro de custo>", prazo: 3 dias úteis
  3. Atualizar item (SharePoint: Registro de alertas)
Fim`,
    },
    {
      p: 'power-automate/anexos_para_sharepoint.flow',
      l: 'flow',
      t: 'Anexos de e-mail para o SharePoint',
      d: 'Salva automaticamente em pastas por mês os arquivos que chegam por e-mail de remetentes conhecidos, como extratos e relatórios de fornecedores.',
      io: 'Outlook → pasta organizada no SharePoint',
      g: ['Power Automate', 'Outlook', 'SharePoint'],
      cmd: 'Histórico de execuções',
      o: [
        'Fluxo: Anexos para SharePoint',
        '✓ 08:31  Bem-sucedido  (2 anexos salvos em 2026-12/)',
        '✓ 11:05  Bem-sucedido  (1 anexo salvo em 2026-12/)',
      ],
      c: R`Gatilho: Quando chega um novo e-mail (V3) - Outlook
          filtro: tem anexo = Sim, de = extratos@banco.com

Ações:
  Para cada anexo:
    1. Criar arquivo (SharePoint)
       pasta: /Extratos/ + formatDateTime(utcNow(), 'yyyy-MM')
       nome: nome do anexo
  2. Marcar como lido (Outlook)
Fim`,
    },
  ];
  const grp = [...new Set(F.map((f) => f.p.split('/')[0]))];
  const GN = {
    financas: 'finanças',
    operacoes: 'operações',
    dados: 'dados',
    rotina: 'rotina',
    'power-automate': 'power-automate',
  };
  let open = [F[0].p],
    cur = F[0].p,
    filt = '',
    dir = null,
    busy = 0;
  const out = g('vo');
  const find = (n) => {
    n = n.trim().toLowerCase();
    return (
      F.find(
        (f) => f.p === n || f.p.split('/')[1] === n || f.p.split('/')[1].replace(/\.[^.]+$/, '') === n,
      ) || F.find((f) => f.p.includes(n))
    );
  };
  function tree() {
    const q = filt.toLowerCase();
    g('vtree').innerHTML =
      grp
        .map((d) => {
          const fs = F.filter(
            (f) => f.p.startsWith(d + '/') && (!q || (f.p + f.t + f.g.join()).toLowerCase().includes(q)),
          );
          if (!fs.length) return '';
          return `<div role="group" aria-label="${d}"><button class="fd" tabindex="-1">▾ ${d}/</button>${fs.map((f) => `<button class="fl" data-p="${f.p}" aria-current="${f.p === cur}"><span class="lg" style="background:${LG[f.l][1]}">${LG[f.l][0]}</span>${E(f.p.split('/')[1])}</button>`).join('')}</div>`;
        })
        .join('') ||
      '<p style="padding:10px 14px;font-size:13px;color:#9fc3d1">Nenhuma ideia encontrada. Tente outro termo.</p>';
  }
  function show() {
    const f = F.find((x) => x.p === cur);
    g('vtabs').innerHTML = open
      .map((p) => {
        const x = F.find((a) => a.p === p);
        return `<button role="tab" aria-selected="${p === cur}" data-p="${p}"><span class="lg" style="background:${LG[x.l][1]}">${LG[x.l][0]}</span>${E(p.split('/')[1])}<em data-x="${p}" aria-label="Fechar aba" role="button">×</em></button>`;
      })
      .join('');
    g('vcr').textContent = f.p.replace(/\//g, '  ›  ');
    g('vdoc').innerHTML =
      `<b>${E(f.t)}</b><p>${E(f.d)}</p><div class="io">Entrada e saída: ${E(f.io)}</div><div class="tg">${f.g.map((x) => `<span>${E(x)}</span>`).join('')}</div>`;
    g('vcode').innerHTML = hl(f.c, f.l);
    g('vtt').textContent = f.p.split('/')[1] + ' — automacoes';
    g('vcwd').textContent = '~/automacoes/' + f.p.split('/')[0];
    g('vs1').textContent =
      LG[f.l][0] === 'PA'
        ? 'Power Automate'
        : { py: 'Python', sql: 'SQL', m: 'Power Query M', ps: 'PowerShell' }[f.l];
    g('vs2').textContent = f.c.split('\n').length + ' linhas';
    g('vrun').textContent = f.l === 'flow' || f.l === 'm' ? '▶ Ver execução' : '▶ Executar arquivo';
    tree();
  }
  function openF(p) {
    if (!open.includes(p)) open.push(p);
    cur = p;
    show();
  }
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms)),
    reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function line(t, c = '') {
    const d = document.createElement('div');
    if (c) d.className = c;
    d.textContent = t;
    out.appendChild(d);
    out.scrollTop = out.scrollHeight;
  }
  const cls = (s) => (s.startsWith('✓') ? 'ok' : s.startsWith('!') ? 'wr' : s.startsWith('✕') ? 'er' : '');
  async function run(f) {
    const my = ++busy;
    line('$ ' + f.cmd, 'c');
    for (const s of f.o) {
      if (!reduce) await sleep(260);
      if (my !== busy) return;
      line(s, cls(s));
    }
  }
  function cmd(s) {
    const [a, ...r] = s.trim().split(/\s+/),
      arg = r.join(' ');
    line('$ ' + s, 'c');
    if (!a) return;
    if (a === 'help')
      [
        'Comandos:',
        '  ls [pasta]     lista as automações',
        '  tree           mostra a árvore de pastas',
        '  cat <arquivo>  abre o arquivo no editor',
        '  run <arquivo>  executa (saída ilustrativa)',
        '  clear          limpa o terminal',
        '  about          sobre este banco de ideias',
      ].forEach((x) => line(x, 'dm'));
    else if (a === 'ls') {
      const d = arg.replace(/\/$/, '');
      if (!d) grp.forEach((x) => line(x + '/', 'ok'));
      else {
        const fs = F.filter((f) => f.p.startsWith(d + '/'));
        fs.length
          ? fs.forEach((f) => line(f.p.split('/')[1]))
          : line('ls: pasta "' + d + '" não encontrada. Digite ls para ver as pastas.', 'er');
      }
    } else if (a === 'tree')
      grp.forEach((d) => {
        line(d + '/', 'ok');
        F.filter((f) => f.p.startsWith(d + '/')).forEach((f) => line('  └ ' + f.p.split('/')[1]));
      });
    else if (a === 'cat' || a === 'run') {
      const f = arg && find(arg);
      if (!f) line(a + ': informe um arquivo existente, por exemplo: ' + a + ' conciliacao_bancaria', 'er');
      else if (a === 'cat') {
        openF(f.p);
        line('Aberto no editor: ' + f.p, 'dm');
      } else {
        openF(f.p);
        run(f);
      }
    } else if (a === 'clear') out.textContent = '';
    else if (a === 'about')
      [
        '20 ideias de automação para finanças, operações, dados e rotina.',
        'Os códigos são exemplos reais de estrutura; as saídas são ilustrativas.',
        'Para usar com dados seus, ajuste nomes de arquivos e colunas.',
      ].forEach((x) => line(x, 'dm'));
    else line(a + ': comando não encontrado. Digite help para ver as opções.', 'er');
  }
  g('vtree').addEventListener('click', (e) => {
    const b = e.target.closest('.fl');
    if (b) openF(b.dataset.p);
  });
  g('vtabs').addEventListener('click', (e) => {
    const x = e.target.closest('[data-x]');
    if (x) {
      e.stopPropagation();
      const p = x.dataset.x;
      if (open.length > 1) {
        open = open.filter((o) => o !== p);
        if (cur === p) cur = open[open.length - 1];
        show();
      }
      return;
    }
    const b = e.target.closest('[data-p]');
    if (b) {
      cur = b.dataset.p;
      show();
    }
  });
  g('vq').addEventListener('input', (e) => {
    filt = e.target.value;
    tree();
  });
  g('vrun').onclick = () => {
    const f = F.find((x) => x.p === cur);
    run(f);
  };
  g('vclr').onclick = () => {
    busy++;
    out.textContent = '';
  };
  g('vf').addEventListener('submit', (e) => {
    e.preventDefault();
    const i = g('vi');
    busy++;
    cmd(i.value);
    i.value = '';
  });
  g('vcp').onclick = async () => {
    const b = g('vcp');
    try {
      await navigator.clipboard.writeText(F.find((x) => x.p === cur).c);
      b.textContent = 'Copiado';
    } catch (x) {
      b.textContent = 'Selecione e copie';
    }
    setTimeout(() => (b.textContent = 'Copiar'), 1600);
  };
  show();
  line('Banco de ideias de automação. Digite help ou clique em Executar.', 'dm');
})();
