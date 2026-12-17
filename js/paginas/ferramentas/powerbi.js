/* Conteúdo da página de powerbi: receitas, dicas e atalhos (window.TOOL). */
const CT = ['Manut.', 'Energia', 'TI', 'Logíst.', 'Marketing'];
window.TOOL = {
  id: 'powerbi',
  name: 'Power BI',
  cat: 'Dashboards e BI',
  acc: '#c99700',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 15l3-4 3 2 4-6"/></svg>',
  tag: 'Modelo de dados, medidas em DAX e visuais interativos. Escolha uma forma de usar e acompanhe o relatório sendo construído. Os filtros funcionam: clique neles.',
  mine: 'dashboards e acompanhamento de indicadores, com modelo de dados organizado e medidas DAX escritas uma vez e reaproveitadas em todos os visuais.',
  kind: 'code',
  lang: 'dax',
  grid: 'db',
  skin: {
    'a-acc': '#9a7400',
    'a-bar': '#f2c811',
    'a-barink': '#1f1f1f',
    'a-bg': '#ffffff',
    'a-panel': '#f3f2f1',
    'a-side': '#faf9f8',
    'a-code': '#ffffff',
    hk: '#0b5cd5',
    hs: '#0b7a4a',
    hc: '#6b7780',
    hn: '#a65a00',
  },
  bar: {
    title: 'Relatório - Power BI Desktop',
    tabs: ['Arquivo', 'Página Inicial', 'Inserir', 'Modelagem', 'Exibição'],
    on: 1,
  },
  labels: { side: 'FORMAS DE USAR', ed: 'CAMPOS E MEDIDAS', rs: 'TELA DO RELATÓRIO' },
  recipes: [
    {
      n: 'Do dado ao gráfico',
      k: 'Visuais',
      d: 'Arrastar campos para o visual é a forma mais rápida de transformar uma tabela em uma resposta.',
      in: `Eixo X:  Centro de custo
Valores: Soma de Valor
Visual:  Colunas agrupadas`,
      out: {
        type: 'chart',
        kind: 'bar',
        title: 'Despesas por centro de custo (R$ mil)',
        labels: CT,
        series: [{ n: 'Realizado', v: [3800, 1850, 820, 754, 446] }],
      },
    },
    {
      n: 'Segmentação que filtra tudo',
      k: 'Interação',
      d: 'Uma segmentação de ano filtra todos os visuais da página. Clique nos botões para ver o gráfico responder.',
      in: `Segmentação > Ano
Clique em um ano para filtrar o relatório`,
      out: {
        type: 'chart',
        kind: 'bar',
        title: 'Despesas por centro de custo (R$ mil)',
        labels: CT,
        vlabel: 'Ano',
        variants: { 2025: [3500, 1700, 780, 700, 520], 2026: [3800, 1850, 820, 754, 446] },
        series: [{ n: 'Realizado' }],
      },
    },
    {
      n: 'Medidas em DAX',
      k: 'DAX',
      d: 'Medidas calculam na hora, respeitam os filtros da tela e podem ser usadas em qualquer visual.',
      in: `Realizado = SUM ( Fato[Valor] )
Orçado = SUM ( Orcamento[Valor] )
Var % = DIVIDE ( [Realizado] - [Orçado], [Orçado] )`,
      out: {
        type: 'kpi',
        items: [
          { l: 'Realizado', v: 'R$ 14,4 mi' },
          { l: 'Orçado', v: 'R$ 14,3 mi' },
          { l: 'Variação', v: '+0,8%', s: 'w', d: '! Atenção' },
        ],
      },
    },
    {
      n: 'Ponte do orçado ao realizado',
      k: 'Visuais',
      d: 'O gráfico de cascata mostra o que explica a diferença: volume, eficiência e preço.',
      in: `Visual:    Gráfico de cascata
Categoria: Efeito
Valores:   Valor (R$ mil)`,
      out: {
        type: 'chart',
        kind: 'wf',
        title: 'Energia, 2º semestre (R$ mil)',
        labels: ['Orçado', 'Volume', 'Eficiência', 'Preço', 'Realizado'],
        series: [{ n: 'Valor', v: [4713, 171, 294, 557, 5735] }],
        note: 'Eixo cortado para os efeitos aparecerem.',
      },
    },
    {
      n: 'Detalhar por hierarquia',
      k: 'Interação',
      d: 'Com uma hierarquia de datas, um clique desce de ano para trimestre e mês.',
      in: `Hierarquia:  Ano > Trimestre > Mês
Use o seletor de nível acima do visual`,
      out: {
        type: 'chart',
        kind: 'bar',
        title: 'Despesas (R$ mil)',
        labels: [],
        vlabel: 'Nível',
        variants: {
          Ano: { labels: ['2025', '2026'], v: [13900, 14400] },
          Trimestre: { labels: ['T1', 'T2', 'T3', 'T4'], v: [3400, 3500, 3700, 3800] },
          Mês: {
            labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
            v: [1130, 1120, 1150, 1160, 1190, 1150],
          },
        },
        series: [{ n: 'Realizado' }],
      },
    },
    {
      n: 'Acumulado no ano (YTD)',
      k: 'DAX',
      d: 'Funções de inteligência de tempo calculam o acumulado sem fórmulas de planilha.',
      in: `Realizado YTD =
CALCULATE ( [Realizado],
            DATESYTD ( Calendario[Data] ) )`,
      out: {
        type: 'chart',
        kind: 'line',
        title: 'Realizado acumulado (R$ mil)',
        labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago'],
        series: [
          { n: 'Orçado', v: [1100, 2200, 3350, 4500, 5650, 6800, 7950, 9100], c: 'var(--orc)' },
          { n: 'Realizado', v: [1130, 2250, 3400, 4560, 5750, 6900, 8100, 9300] },
        ],
      },
    },
    {
      n: 'Semáforo de indicadores',
      k: 'Visuais',
      d: 'Formatação condicional por regra transforma cartões em um painel de status.',
      in: `Cartão > Formatação condicional
Regra: Atingimento >= 100% verde, >= 95% amarelo`,
      out: {
        type: 'kpi',
        items: [
          { l: 'OTIF', v: '95%', s: 'g', d: '✓ Dentro' },
          { l: 'Rendimento', v: '96,1%', s: 'g', d: '✓ Dentro' },
          { l: 'Energia (kWh/t)', v: '121', s: 'w', d: '! Atenção' },
          { l: 'Disponibilidade', v: '90%', s: 'b', d: '✕ Fora' },
        ],
      },
    },
    {
      n: 'Modelo estrela',
      k: 'Modelo',
      d: 'Uma tabela fato no centro e dimensões ao redor deixam os filtros previsíveis e o relatório rápido.',
      in: `Fato Despesas (1 linha por lançamento)
Dimensões: Calendário, Centro, Conta, Cenário
Relacionamento: um para muitos (1 → *)`,
      out: {
        type: 'star',
        center: 'Fato Despesas',
        dims: ['Calendário', 'Centro de custo', 'Conta', 'Cenário'],
      },
    },
  ],
  tips: [
    [
      'Medidas, não colunas calculadas',
      'Prefira medidas para cálculos que mudam com o filtro. Colunas calculadas aumentam o arquivo e não reagem à seleção da tela.',
    ],
    [
      'Modelo estrela primeiro',
      'Organize fatos e dimensões antes de desenhar visuais. Um bom modelo resolve metade dos problemas de DAX.',
    ],
    [
      'Uma tabela Calendário',
      'Crie uma tabela de datas completa e marque como tabela de datas. Funções de tempo dependem dela.',
    ],
    [
      'Poucos visuais por página',
      'Cada página responde a uma pergunta. Mais de seis ou sete visuais costumam virar ruído.',
    ],
    [
      'Nomeie com cuidado',
      'Medidas com nomes claros (Realizado, Orçado, Var %) e uma pasta de exibição para organizar poupam tempo de quem usa.',
    ],
    [
      'Teste com números conhecidos',
      'Compare um total do relatório com a contabilidade antes de divulgar. Confiança no número vem antes do design.',
    ],
  ],
};
