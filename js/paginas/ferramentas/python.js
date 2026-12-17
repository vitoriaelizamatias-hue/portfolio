/* Conteúdo da página de python: receitas, dicas e atalhos (window.TOOL). */
const HD = ['', 'centro', 'mes', 'valor'];
window.TOOL = {
  id: 'python',
  name: 'Python',
  cat: 'Programação e análise',
  acc: '#e8731a',
  icon: 'devicon-python-plain',
  tag: 'Análise de dados com pandas, gráficos e até aplicativos web. Cada forma de usar é uma célula de notebook: o código é digitado e a saída aparece embaixo.',
  mine: 'análise e visualização de dados, automações de rotina e webapps com Flask.',
  kind: 'code',
  lang: 'py',
  grid: 'df',
  skin: {
    'a-acc': '#d9621a',
    'a-bar': '#e8731a',
    'a-bg': '#ffffff',
    'a-panel': '#f5f5f5',
    'a-side': '#fafafa',
    'a-code': '#f7f7f7',
    hk: '#0b5cd5',
    hs: '#0b7a4a',
    hc: '#6b7780',
    hn: '#a65a00',
  },
  bar: {
    title: 'analise.ipynb - Notebook',
    tabs: ['Arquivo', 'Editar', 'Exibir', 'Executar', 'Kernel'],
    on: 3,
  },
  labels: { side: 'FORMAS DE USAR', ed: 'CÉLULA DE CÓDIGO  In [1]', rs: 'SAÍDA  Out [1]' },
  recipes: [
    {
      n: 'Ler e explorar um arquivo',
      k: 'pandas',
      d: 'read_csv carrega a tabela e head mostra as primeiras linhas. O primeiro passo de qualquer análise.',
      in: `import pandas as pd

df = pd.read_csv("despesas.csv")
df.head()`,
      out: {
        type: 'grid',
        rows: [
          ['centro', 'mes', 'valor'],
          ['Manutenção', 'Jan', '1200'],
          ['Energia', 'Jan', '900'],
          ['Manutenção', 'Fev', '1500'],
          ['Energia', 'Fev', '950'],
          ['TI', 'Jan', '400'],
        ],
      },
    },
    {
      n: 'Filtrar e agrupar',
      k: 'pandas',
      d: 'Uma linha filtra os lançamentos acima de 1.000 e soma por centro.',
      in: `(df[df["valor"] > 1000]
   .groupby("centro")["valor"]
   .sum()
   .sort_values(ascending=False))`,
      out: {
        type: 'grid',
        rows: [
          ['centro', 'valor'],
          ['Manutenção', '3800'],
        ],
        bars: { c: 1, max: 3800 },
      },
    },
    {
      n: 'Tabela dinâmica',
      k: 'pandas',
      d: 'pivot_table cruza centros e meses, como a tabela dinâmica do Excel, mas repetível.',
      in: `pd.pivot_table(df,
    index="centro", columns="mes",
    values="valor", aggfunc="sum")`,
      out: {
        type: 'grid',
        rows: [
          ['centro', 'Fev', 'Jan', 'Mar'],
          ['Energia', '950', '900', 'NaN'],
          ['Manutenção', '1500', '1200', '1100'],
          ['TI', '420', '400', 'NaN'],
        ],
      },
    },
    {
      n: 'Juntar tabelas',
      k: 'pandas',
      d: 'merge faz o papel do PROCV: acrescenta o nome do centro usando o código.',
      in: `df.merge(centros, on="codigo", how="left")[["nome", "mes", "valor"]]`,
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
      n: 'Gráfico em poucas linhas',
      k: 'Visualização',
      d: 'O mesmo resumo vira um gráfico de barras com matplotlib.',
      in: `import matplotlib.pyplot as plt

total = df.groupby("centro")["valor"].sum()
total.plot(kind="bar", title="Despesas por centro")
plt.show()`,
      out: {
        type: 'chart',
        kind: 'bar',
        title: 'Despesas por centro',
        labels: ['Energia', 'Manutenção', 'TI'],
        series: [{ n: 'valor', v: [1850, 3800, 820] }],
      },
    },
    {
      n: 'Limpar valores em reais',
      k: 'Limpeza',
      d: 'Texto como "R$ 1.234,56" vira número com algumas operações encadeadas.',
      in: `df["valor"] = (df["valor"]
    .str.replace("R$", "", regex=False)
    .str.replace(".", "", regex=False)
    .str.replace(",", ".", regex=False)
    .astype(float))`,
      out: {
        type: 'grid',
        rows: [
          ['antes', 'depois'],
          ['R$ 1.234,56', '1234.56'],
          ['R$ 980,00', '980.0'],
          ['R$ 15.000,00', '15000.0'],
        ],
        hi: [
          [0, 1],
          [1, 1],
          [2, 1],
        ],
      },
    },
    {
      n: 'Exportar para Excel',
      k: 'Automação',
      d: 'Depois de tratar os dados, grave o resultado em uma planilha pronta para compartilhar.',
      in: `total.to_excel("resumo.xlsx")
print("Arquivo gravado: resumo.xlsx")`,
      out: { type: 'text', lines: ['Arquivo gravado: resumo.xlsx'] },
    },
    {
      n: 'Mini aplicativo web com Flask',
      k: 'Web',
      d: 'Poucas linhas colocam um resultado no navegador. Útil para painéis simples e ferramentas internas.',
      in: `from flask import Flask
app = Flask(__name__)

@app.route("/")
def home():
    return "<h2>Despesas por centro</h2><p>Manutenção: R$ 3.800</p>"

app.run(debug=True)`,
      out: [
        { type: 'text', lines: [' * Serving Flask app "app"', ' * Running on http://127.0.0.1:5000'] },
        {
          type: 'preview',
          title: 'Página em http://127.0.0.1:5000',
          html: '<h2 style="margin:0 0 6px">Despesas por centro</h2><p style="margin:0">Manutenção: R$ 3.800</p>',
        },
      ],
    },
  ],
  tips: [
    [
      'Olhe antes de tratar',
      'df.info(), df.describe() e df.isna().sum() mostram tipos, extremos e vazios antes de qualquer transformação.',
    ],
    [
      'Prefira operações em coluna',
      'Operações vetorizadas do pandas são mais rápidas e curtas que laços linha a linha.',
    ],
    [
      'Notebook para explorar, script para repetir',
      'Explore no notebook e, quando a rotina estabilizar, passe para um script que roda sozinho.',
    ],
    [
      'Ambientes virtuais',
      'Um ambiente por projeto evita conflito de versões de bibliotecas e deixa o projeto reproduzível.',
    ],
    [
      'Nomes e funções pequenas',
      'Funções com um propósito e nomes claros fazem o código servir como documentação.',
    ],
    [
      'Teste com um caso conhecido',
      'Rode a análise em um mês cujo resultado você já conhece. Se não bater, o erro está no processo, não no dado.',
    ],
  ],
  keys: [
    ['Shift + Enter', 'Executar a célula e avançar'],
    ['Esc, depois B', 'Nova célula abaixo'],
    ['Esc, depois A', 'Nova célula acima'],
    ['Esc, depois M', 'Converter para texto (Markdown)'],
    ['Esc, depois D D', 'Apagar a célula'],
    ['Tab', 'Autocompletar nomes'],
  ],
};
