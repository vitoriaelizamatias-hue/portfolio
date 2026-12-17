/* Conteúdo da página de powerquery: receitas, dicas e atalhos (window.TOOL). */
window.TOOL = {
  id: 'powerquery',
  name: 'Power Query',
  cat: 'Preparação de dados',
  acc: '#117865',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16l-6 7v6l-4 2v-8z"/></svg>',
  tag: 'Limpar, juntar e reorganizar dados por etapas que ficam gravadas e se repetem com um clique em Atualizar. Cada forma de usar mostra as etapas aplicadas e o resultado.',
  mine: 'tratamento, limpeza e organização de dados antes de chegar ao Excel ou ao Power BI, com etapas gravadas que rodam de novo a cada atualização.',
  kind: 'code',
  lang: 'm',
  grid: 'db',
  skin: {
    'a-acc': '#117865',
    'a-bar': '#117865',
    'a-bg': '#ffffff',
    'a-panel': '#f1f4f3',
    'a-side': '#f6f8f7',
    hk: '#0b5cd5',
    hs: '#0b7a4a',
    hc: '#6b7780',
    hn: '#a65a00',
  },
  bar: {
    title: 'Editor do Power Query',
    tabs: ['Arquivo', 'Página Inicial', 'Transformar', 'Adicionar Coluna', 'Exibição'],
    on: 1,
  },
  labels: { side: 'FORMAS DE USAR', ed: 'EDITOR AVANÇADO (LINGUAGEM M)', rs: 'ETAPAS APLICADAS E PRÉVIA' },
  recipes: [
    {
      n: 'Combinar arquivos de uma pasta',
      k: 'Fontes',
      d: 'Lê todos os arquivos de uma pasta e empilha em uma tabela. Coloque o arquivo novo na pasta e atualize.',
      in: `let
  Fonte = Folder.Files("C:\\Planejamento\\Entradas"),
  SoXlsx = Table.SelectRows(Fonte, each [Extension] = ".xlsx"),
  Lidos = Table.AddColumn(SoXlsx, "Dados", each Excel.Workbook([Content], true){0}[Data]),
  Expandido = Table.ExpandTableColumn(Lidos, "Dados", {"Centro","Mês","Valor"})
in
  Expandido`,
      out: [
        {
          type: 'steps',
          title: 'Etapas aplicadas',
          list: ['Fonte', 'Linhas filtradas (.xlsx)', 'Dados adicionados', 'Tabela expandida'],
        },
        {
          type: 'grid',
          rows: [
            ['Name', 'Centro', 'Mês', 'Valor'],
            ['comercial.xlsx', 'Marketing', 'Jan', '446'],
            ['producao.xlsx', 'Manutenção', 'Jan', '1.200'],
            ['producao.xlsx', 'Energia', 'Jan', '900'],
            ['adm.xlsx', 'TI', 'Jan', '400'],
          ],
        },
      ],
    },
    {
      n: 'Remover vazios e duplicatas',
      k: 'Limpeza',
      d: 'Duas etapas deixam a tabela pronta para somar sem contar a mesma linha duas vezes.',
      in: `SemVazios = Table.SelectRows(Fonte, each [Valor] <> null),
SemDuplicatas = Table.Distinct(SemVazios, {"Id"})`,
      out: [
        {
          type: 'steps',
          title: 'Etapas aplicadas',
          list: ['Fonte', ['Linhas filtradas', '4 vazias removidas'], ['Duplicatas removidas', '2 linhas']],
        },
        {
          type: 'grid',
          rows: [
            ['Id', 'Centro', 'Valor'],
            ['101', 'Manutenção', '1.200'],
            ['102', 'Energia', '900'],
            ['103', 'TI', '400'],
          ],
        },
      ],
    },
    {
      n: 'Dividir uma coluna',
      k: 'Transformar',
      d: 'Separa "Manutenção - Jan" em duas colunas, usando o delimitador.',
      in: `Table.SplitColumn(Fonte, "Centro-Mês",
  Splitter.SplitTextByDelimiter(" - "),
  {"Centro", "Mês"})`,
      out: [
        { type: 'steps', list: ['Fonte', 'Coluna dividida por delimitador'] },
        {
          type: 'grid',
          rows: [
            ['Centro', 'Mês', 'Valor'],
            ['Manutenção', 'Jan', '1.200'],
            ['Energia', 'Jan', '900'],
            ['TI', 'Fev', '420'],
          ],
          hi: [
            [0, 0],
            [0, 1],
            [1, 0],
            [1, 1],
            [2, 0],
            [2, 1],
          ],
        },
      ],
    },
    {
      n: 'Meses de colunas para linhas',
      k: 'Transformar',
      d: 'Desfazer dinâmico (unpivot) transforma uma planilha larga em dados prontos para análise.',
      in: `Table.UnpivotOtherColumns(Fonte, {"Centro"}, "Mês", "Valor")`,
      out: [
        {
          type: 'grid',
          w: 'half',
          rows: [
            ['Centro', 'Jan', 'Fev', 'Mar'],
            ['Manutenção', '1.200', '1.500', '1.100'],
            ['Energia', '900', '950', '970'],
          ],
        },
        {
          type: 'grid',
          w: 'half',
          rows: [
            ['Centro', 'Mês', 'Valor'],
            ['Manutenção', 'Jan', '1.200'],
            ['Manutenção', 'Fev', '1.500'],
            ['Manutenção', 'Mar', '1.100'],
            ['Energia', 'Jan', '900'],
            ['Energia', 'Fev', '950'],
            ['Energia', 'Mar', '970'],
          ],
        },
      ],
    },
    {
      n: 'Valores em reais e datas do Brasil',
      k: 'Tipos',
      d: 'Informar a cultura pt-BR evita erros com vírgula decimal e datas no formato dia/mês.',
      in: `Table.TransformColumnTypes(Fonte,
  {{"Valor", type number}, {"Data", type date}},
  "pt-BR")`,
      out: [
        { type: 'steps', list: ['Fonte', ['Tipo alterado com localidade', 'pt-BR']] },
        {
          type: 'grid',
          rows: [
            ['Texto original', 'Valor (número)', 'Data (data)'],
            ['R$ 1.234,56', '1234,56', '05/03/2026'],
            ['R$ 980,00', '980', '12/03/2026'],
          ],
        },
      ],
    },
    {
      n: 'Mesclar duas consultas (PROCV)',
      k: 'Combinar',
      d: 'Une a tabela de lançamentos com a de centros de custo pela chave, como um PROCV que atualiza sozinho.',
      in: `Mesclado = Table.NestedJoin(Fatos, {"Código"},
  Centros, {"Código"}, "Centros", JoinKind.LeftOuter),
Expandido = Table.ExpandTableColumn(Mesclado, "Centros", {"Nome"})`,
      out: [
        { type: 'steps', list: ['Consultas mescladas', 'Tabela expandida'] },
        {
          type: 'grid',
          rows: [
            ['Código', 'Valor', 'Nome'],
            ['101', '1.200', 'Manutenção'],
            ['102', '900', 'Energia'],
            ['103', '400', 'TI'],
          ],
          hi: [
            [0, 2],
            [1, 2],
            [2, 2],
          ],
        },
      ],
    },
    {
      n: 'Coluna condicional',
      k: 'Adicionar coluna',
      d: 'Cria um status com regras se/senão, sem fórmulas em cada linha.',
      in: `Table.AddColumn(Fonte, "Status", each
  if [Desvio] > 0.05 then "Fora"
  else if [Desvio] > 0 then "Atenção"
  else "Dentro")`,
      out: [
        { type: 'steps', list: ['Fonte', 'Coluna condicional adicionada'] },
        {
          type: 'grid',
          rows: [
            ['Centro', 'Desvio', 'Status'],
            ['Manutenção', '7,5%', 'Fora'],
            ['Logística', '1,9%', 'Atenção'],
            ['Marketing', '-10,8%', 'Dentro'],
            ['TI', '-13,3%', 'Dentro'],
          ],
          cf: { c: 2, f: (v) => (v === 'Dentro' ? 'good' : v === 'Atenção' ? 'warn' : 'bad') },
        },
      ],
    },
    {
      n: 'Agrupar e resumir',
      k: 'Transformar',
      d: 'Agrupar por tem o efeito de uma tabela dinâmica dentro da consulta.',
      in: `Table.Group(Fonte, {"Centro"},
  {{"Total", each List.Sum([Valor]), type number},
   {"Lançamentos", each Table.RowCount(_), Int64.Type}})`,
      out: [
        { type: 'steps', list: ['Fonte', ['Linhas agrupadas', 'por Centro']] },
        {
          type: 'grid',
          rows: [
            ['Centro', 'Total', 'Lançamentos'],
            ['Manutenção', '3.800', '3'],
            ['Energia', '1.850', '2'],
            ['TI', '820', '2'],
          ],
        },
      ],
    },
  ],
  tips: [
    [
      'Etapas têm nomes',
      'Renomeie as etapas aplicadas com o que elas fazem. Daqui a um mês, "Removeu duplicatas de Id" ajuda mais que "Linhas filtradas1".',
    ],
    [
      'Filtre cedo',
      'Remova colunas e linhas desnecessárias no começo da consulta. Menos dados em cada etapa significa atualização mais rápida.',
    ],
    [
      'Defina o tipo certo',
      'Texto, número e data de forma explícita, com a cultura pt-BR quando preciso, evitam erro quando o arquivo muda.',
    ],
    [
      'Pasta em vez de cópia',
      'Ligar a uma pasta evita abrir e colar arquivos. O processo vira: salvar o arquivo na pasta e atualizar.',
    ],
    [
      'Consulta de parâmetros',
      'Guarde o caminho da pasta em um parâmetro. Trocar de computador ou de mês passa a ser uma edição só.',
    ],
    [
      'Documente a origem',
      'Comentários na linguagem M e uma aba com a descrição da fonte ajudam quem herdar o arquivo.',
    ],
  ],
};
