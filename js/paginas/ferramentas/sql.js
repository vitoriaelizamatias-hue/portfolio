/* Conteúdo da página de sql: receitas, dicas e atalhos (window.TOOL). */
const dark = {
  'a-acc': '#3794ff',
  'a-bar': '#323233',
  'a-barink': '#cccccc',
  'a-bg': '#1e1e1e',
  'a-ink': '#d4d4d4',
  'a-soft': '#9da5ad',
  'a-line': '#3c3c3c',
  'a-panel': '#252526',
  'a-side': '#252526',
  'a-code': '#1e1e1e',
  'a-codeink': '#d4d4d4',
  hk: '#569cd6',
  hs: '#ce9178',
  hc: '#6a9955',
  hn: '#b5cea8',
};
window.TOOL = {
  id: 'sql',
  name: 'SQL',
  cat: 'Banco de dados',
  acc: '#2b7fd6',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5.5" rx="7" ry="2.5"/><path d="M5 5.5v13c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-13M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5"/></svg>',
  tag: 'Consultas que perguntam ao banco de dados exatamente o que você precisa. Cada forma de usar digita a consulta e mostra o resultado, sobre uma tabela de despesas fictícia.',
  mine: 'consultas e extração de dados para análises, sempre conferindo o total da consulta com a fonte antes de levar o número adiante.',
  kind: 'code',
  lang: 'sql',
  grid: 'db',
  skin: dark,
  bar: {
    title: 'Editor de consultas - despesas.db',
    tabs: ['Arquivo', 'Editar', 'Consulta', 'Exibir'],
    on: 2,
  },
  labels: { side: 'FORMAS DE USAR', ed: 'CONSULTA SQL', rs: 'RESULTADOS' },
  recipes: [
    {
      n: 'Filtrar e ordenar',
      k: 'Básico',
      d: 'SELECT escolhe as colunas, WHERE filtra as linhas e ORDER BY ordena o resultado.',
      in: `SELECT centro, mes, valor
FROM despesas
WHERE centro = 'Manutenção'
  AND valor > 1000
ORDER BY valor DESC;`,
      out: {
        type: 'grid',
        rows: [
          ['centro', 'mes', 'valor'],
          ['Manutenção', 'Fev', '1500'],
          ['Manutenção', 'Jan', '1200'],
          ['Manutenção', 'Mar', '1100'],
        ],
      },
    },
    {
      n: 'Somar por grupo',
      k: 'Agregação',
      d: 'GROUP BY resume as linhas: total e quantidade por centro, como uma tabela dinâmica.',
      in: `SELECT centro,
       SUM(valor) AS total,
       COUNT(*)   AS lancamentos
FROM despesas
GROUP BY centro
ORDER BY total DESC;`,
      out: {
        type: 'grid',
        rows: [
          ['centro', 'total', 'lancamentos'],
          ['Manutenção', '3800', '3'],
          ['Energia', '1850', '2'],
          ['TI', '820', '2'],
        ],
        bars: { c: 1, max: 3800 },
      },
    },
    {
      n: 'Juntar duas tabelas',
      k: 'JOIN',
      d: 'JOIN traz o nome do centro da tabela de cadastro usando o código em comum.',
      in: `SELECT c.nome, d.mes, d.valor
FROM despesas d
JOIN centros c ON c.codigo = d.codigo
WHERE d.mes = 'Jan';`,
      out: {
        type: 'grid',
        rows: [
          ['nome', 'mes', 'valor'],
          ['Manutenção', 'Jan', '1200'],
          ['Energia', 'Jan', '900'],
          ['TI', 'Jan', '400'],
        ],
      },
    },
    {
      n: 'Classificar com CASE',
      k: 'Lógica',
      d: 'CASE WHEN cria categorias a partir de regras, como um SE da planilha.',
      in: `SELECT centro, desvio_pct,
  CASE WHEN desvio_pct > 5 THEN 'Fora'
       WHEN desvio_pct > 0 THEN 'Atenção'
       ELSE 'Dentro' END AS status
FROM variacao;`,
      out: {
        type: 'grid',
        rows: [
          ['centro', 'desvio_pct', 'status'],
          ['Manutenção', '7.5', 'Fora'],
          ['Logística', '1.9', 'Atenção'],
          ['Marketing', '-10.8', 'Dentro'],
        ],
        cf: { c: 2, f: (v) => (v === 'Dentro' ? 'good' : v === 'Atenção' ? 'warn' : 'bad') },
      },
    },
    {
      n: 'Acumulado com função de janela',
      k: 'Avançado',
      d: 'SUM OVER calcula o acumulado mês a mês dentro de cada centro, sem agrupar as linhas.',
      in: `SELECT centro, mes, valor,
  SUM(valor) OVER (
    PARTITION BY centro
    ORDER BY mes_num) AS acumulado
FROM despesas;`,
      out: {
        type: 'grid',
        rows: [
          ['centro', 'mes', 'valor', 'acumulado'],
          ['Energia', 'Jan', '900', '900'],
          ['Energia', 'Fev', '950', '1850'],
          ['Manutenção', 'Jan', '1200', '1200'],
          ['Manutenção', 'Fev', '1500', '2700'],
          ['Manutenção', 'Mar', '1100', '3800'],
        ],
        bars: { c: 3, max: 3800 },
      },
    },
    {
      n: 'Consulta em etapas (CTE)',
      k: 'Avançado',
      d: 'WITH nomeia uma etapa intermediária. A consulta final lê como uma receita, passo a passo.',
      in: `WITH totais AS (
  SELECT centro, SUM(valor) AS total
  FROM despesas GROUP BY centro
)
SELECT centro, total
FROM totais
WHERE total > (SELECT AVG(total) FROM totais);`,
      out: {
        type: 'grid',
        rows: [
          ['centro', 'total'],
          ['Manutenção', '3800'],
        ],
      },
    },
    {
      n: 'Filtrar grupos com HAVING',
      k: 'Agregação',
      d: 'WHERE filtra linhas antes de agrupar. HAVING filtra os grupos depois da soma.',
      in: `SELECT centro, SUM(valor) AS total
FROM despesas
GROUP BY centro
HAVING SUM(valor) > 1000;`,
      out: {
        type: 'grid',
        rows: [
          ['centro', 'total'],
          ['Manutenção', '3800'],
          ['Energia', '1850'],
        ],
      },
    },
    {
      n: 'Total por mês',
      k: 'Datas',
      d: 'date_trunc agrupa datas por mês, ideal para séries históricas e gráficos.',
      in: `SELECT date_trunc('month', data) AS mes,
       SUM(valor) AS total
FROM despesas
GROUP BY 1
ORDER BY 1;`,
      out: {
        type: 'grid',
        rows: [
          ['mes', 'total'],
          ['2026-01-01', '2500'],
          ['2026-02-01', '2870'],
          ['2026-03-01', '1100'],
        ],
        bars: { c: 1, max: 3000 },
      },
    },
  ],
  tips: [
    [
      'Escreva SELECT com colunas',
      'Evite SELECT * em consultas que vão para relatórios. Colunas explícitas são mais rápidas e não quebram quando a tabela muda.',
    ],
    [
      'Confira o total',
      'Compare a soma da consulta com o total oficial. JOIN que duplica linhas é o erro mais comum e passa despercebido.',
    ],
    [
      'Filtre cedo',
      'Coloque o WHERE o mais perto possível da leitura da tabela. Menos linhas em cada etapa deixa tudo mais rápido.',
    ],
    [
      'Conheça os tipos de JOIN',
      'INNER mantém só quem existe nas duas tabelas. LEFT mantém todas as linhas da esquerda, mesmo sem par.',
    ],
    [
      'Formate para leitura',
      'Uma cláusula por linha, apelidos curtos e comentários nos trechos de regra de negócio facilitam a revisão.',
    ],
    [
      'Cuidado com NULL',
      'Comparar com NULL exige IS NULL. Somas ignoram NULL, mas médias e contagens podem se comportar de forma diferente do esperado.',
    ],
  ],
};
