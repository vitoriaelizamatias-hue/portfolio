/* Conteúdo da página de html: receitas, dicas e atalhos (window.TOOL). */
const dark = {
  'a-acc': '#f06529',
  'a-bar': '#2b2b2b',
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
  hn: '#9cdcfe',
};
const H1 = `<header>
  <h1>Relatório de custos</h1>
  <nav><a href="#resumo">Resumo</a> | <a href="#detalhes">Detalhes</a></nav>
</header>
<main>
  <section id="resumo">
    <h2>Resumo</h2>
    <p>As despesas fecharam <strong>0,8% acima</strong> do orçado.</p>
  </section>
</main>
<footer><small>Dados fictícios</small></footer>`;
const H2 = `<form>
  <label for="centro">Centro de custo</label><br>
  <select id="centro" name="centro">
    <option>Manutenção</option>
    <option>Energia</option>
  </select><br><br>
  <label for="valor">Valor (R$)</label><br>
  <input id="valor" type="number" placeholder="0,00"><br><br>
  <button type="submit">Registrar despesa</button>
</form>`;
const H3 = `<table border="1" cellpadding="6" style="border-collapse:collapse">
  <caption>Despesas por centro (R$ mil)</caption>
  <thead>
    <tr><th>Centro</th><th>Orçado</th><th>Realizado</th></tr>
  </thead>
  <tbody>
    <tr><td>Manutenção</td><td>1.000</td><td>1.075</td></tr>
    <tr><td>Energia</td><td>800</td><td>866</td></tr>
  </tbody>
</table>`;
const H4 = `<h3>Etapas do fechamento</h3>
<ol>
  <li>Lançamentos contábeis</li>
  <li>Conciliações</li>
  <li>Orçado x realizado</li>
</ol>
<p>Veja também o <a href="#" >calendário do fechamento</a>.</p>`;
const H5 = `<figure>
  <svg width="220" height="90" role="img" aria-label="Gráfico com três barras crescentes">
    <rect x="10" y="50" width="40" height="40" fill="#2f6bff"/>
    <rect x="70" y="30" width="40" height="60" fill="#2f6bff"/>
    <rect x="130" y="10" width="40" height="80" fill="#2f6bff"/>
  </svg>
  <figcaption>Despesas crescem ao longo do trimestre.</figcaption>
</figure>`;
const H6 = `<button type="button" aria-label="Fechar aviso">×</button>
<a href="#">Baixar relatório (PDF, 2 MB)</a>
<h3>Use títulos em ordem</h3>
<p>Leitores de tela usam h1, h2 e h3 para navegar.</p>`;
const H7 = `<details>
  <summary>O que é orçamento base zero?</summary>
  <p>Um método em que cada gasto precisa ser justificado do zero.</p>
</details>
<details open>
  <summary>E o acompanhamento?</summary>
  <p>Mensal, comparando o realizado com cada pacote.</p>
</details>`;
window.TOOL = {
  id: 'html',
  name: 'HTML',
  cat: 'Estrutura de páginas web',
  acc: '#e0541f',
  icon: 'devicon-html5-plain',
  tag: 'A estrutura de uma página: títulos, textos, listas, tabelas e formulários. Cada forma de usar digita o código no editor e renderiza o resultado como um navegador faria.',
  mine: 'estrutura de páginas web, como a deste portfólio, escrita com marcação semântica e pensada para quem usa leitor de tela.',
  kind: 'code',
  lang: 'html',
  grid: 'db',
  skin: dark,
  bar: { title: 'index.html - Editor de código', tabs: ['Arquivo', 'Editar', 'Seleção', 'Exibir'], on: 3 },
  labels: { side: 'FORMAS DE USAR', ed: 'INDEX.HTML', rs: 'PRÉVIA NO NAVEGADOR' },
  recipes: [
    {
      n: 'Estrutura semântica da página',
      k: 'Estrutura',
      d: 'header, nav, main, section e footer dizem o que cada parte é, para pessoas, buscadores e leitores de tela.',
      in: H1,
      out: { type: 'preview', html: H1, h: 200 },
    },
    {
      n: 'Formulário com rótulos',
      k: 'Formulários',
      d: 'Cada campo tem um label ligado pelo id. Clicar no rótulo foca o campo, e leitores de tela anunciam o nome.',
      in: H2,
      out: { type: 'preview', html: H2, h: 220 },
    },
    {
      n: 'Tabela de dados',
      k: 'Tabelas',
      d: 'thead e tbody separam cabeçalho e dados, e caption descreve a tabela.',
      in: H3,
      out: { type: 'preview', html: H3, h: 150 },
    },
    {
      n: 'Listas e links',
      k: 'Texto',
      d: 'ol para sequências, ul para itens sem ordem e a para links com texto que faça sentido fora de contexto.',
      in: H4,
      out: { type: 'preview', html: H4, h: 170 },
    },
    {
      n: 'Gráfico em SVG com legenda',
      k: 'Imagens',
      d: 'SVG inline escala sem perder qualidade. figure e figcaption ligam a imagem ao texto.',
      in: H5,
      out: { type: 'preview', html: H5, h: 170 },
    },
    {
      n: 'Boas práticas de acessibilidade',
      k: 'Acessibilidade',
      d: 'Botão para ações, link para navegação, nome acessível para ícones e títulos em ordem.',
      in: H6,
      out: { type: 'preview', html: H6, h: 170 },
    },
    {
      n: 'Perguntas e respostas sem JavaScript',
      k: 'Interação',
      d: 'details e summary criam um acordeão acessível, que abre e fecha sozinho. Clique na prévia.',
      in: H7,
      out: { type: 'preview', html: H7, h: 150 },
    },
  ],
  tips: [
    [
      'Semântica antes de estilo',
      'Escolha o elemento pelo significado: button para ação, a para navegação, h2 para título. O visual se resolve no CSS.',
    ],
    [
      'Um h1 por página',
      'Os títulos formam um índice da página. Não pule níveis, como de h1 direto para h3.',
    ],
    ['Texto alternativo útil', 'Descreva o que a imagem comunica. Se for só decoração, deixe alt vazio.'],
    [
      'Rótulo em todo campo',
      'Placeholder não substitui label. Quando o texto some ao digitar, a pessoa perde a referência.',
    ],
    [
      'Teste só com o teclado',
      'Navegue com Tab e Enter. Se não consegue usar a página sem o mouse, ela não está acessível.',
    ],
    [
      'Valide o HTML',
      'Um validador aponta tags sem fechar e atributos errados antes que virem bugs de layout.',
    ],
  ],
  keys: [
    ['F12', 'Abrir as ferramentas do navegador'],
    ['Ctrl + /', 'Comentar a linha no editor'],
    ['Alt + Shift + ↓', 'Duplicar a linha'],
    ['Ctrl + D', 'Selecionar a próxima ocorrência'],
    ['Tab', 'Expandir abreviações do Emmet'],
  ],
};
