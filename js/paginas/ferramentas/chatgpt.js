/* Conteúdo da página de chatgpt: receitas, dicas e atalhos (window.TOOL). */
window.TOOL = {
  id: 'chatgpt',
  name: 'ChatGPT',
  cat: 'Assistente de IA',
  acc: '#10a37f',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/><path d="M9 10.5h.01M12 10.5h.01M15 10.5h.01" stroke-width="2.6"/></svg>',
  tag: 'Um assistente de conversa para explicar, rascunhar, revisar e planejar. Cada conversa ao lado é um jeito de usar, com o pedido digitado e a resposta chegando aos poucos.',
  mine: 'pesquisa, rascunhos e apoio na construção de fórmulas, sempre conferindo números e fatos antes de usar o resultado.',
  kind: 'chat',
  lang: 'txt',
  grid: 'db',
  composer: 'Pergunte alguma coisa',
  skin: {
    'a-acc': '#10a37f',
    'a-bar': '#171717',
    'a-barink': '#ececec',
    'a-bg': '#212121',
    'a-ink': '#ececec',
    'a-soft': '#a3a3a3',
    'a-line': '#3a3a3a',
    'a-panel': '#2f2f2f',
    'a-side': '#171717',
    'a-code': '#212121',
    'a-codeink': '#ececec',
  },
  bar: { title: 'Chat - assistente', tabs: ['Nova conversa', 'Histórico'], on: 0 },
  labels: { side: 'CONVERSAS', ed: '', rs: '' },
  recipes: [
    {
      n: 'Entender uma fórmula do Excel',
      k: 'Planilhas',
      d: 'Cole a fórmula e peça a explicação por partes.',
      in: 'Explique em passos simples o que faz esta fórmula: =SOMASES(C2:C8;A2:A8;E2)',
      out: {
        type: 'chat',
        ai: `Essa fórmula soma valores que atendem a uma condição:\n1. **C2:C8** é a coluna que será somada (os valores).\n2. **A2:A8** é a coluna onde o critério será procurado (os centros de custo).\n3. **E2** é o critério: o texto que está na célula E2.\n\nEm resumo: soma os valores de C2:C8 apenas nas linhas em que A2:A8 é igual ao que está em E2. Se E2 for "Manutenção", ela soma só as despesas de manutenção.`,
      },
    },
    {
      n: 'Montar uma consulta SQL',
      k: 'Dados',
      d: 'Descreva a tabela e a pergunta em português. A IA propõe a consulta.',
      in: 'Tenho a tabela despesas(centro, mes, valor). Quero o total por centro, só dos que passaram de 1.000, do maior para o menor.',
      out: {
        type: 'chat',
        ai: `Aqui está uma consulta para isso:\n\`\`\`\nSELECT centro, SUM(valor) AS total\nFROM despesas\nGROUP BY centro\nHAVING SUM(valor) > 1000\nORDER BY total DESC;\n\`\`\`\n- **GROUP BY** soma por centro.\n- **HAVING** filtra depois da soma (WHERE filtraria antes).\n- Confira o total com a fonte antes de usar o número.`,
      },
    },
    {
      n: 'Resumir uma ata de reunião',
      k: 'Texto',
      d: 'Peça um formato fixo: resumo curto e ações com responsável.',
      in: 'Resuma em 3 tópicos e liste as ações com responsável: "Aprovamos teto de R$ 3,6 mi. Ana revisa viagens até sexta. Bruno apresenta a automação na semana que vem. Falta definir o prazo do fechamento."',
      out: {
        type: 'chat',
        ai: `**Resumo**\n- Teto do orçamento aprovado em R$ 3,6 milhões.\n- Revisão de viagens e apresentação da automação em andamento.\n- Prazo do fechamento ainda indefinido.\n\n**Ações**\n- Ana: revisar viagens, até sexta.\n- Bruno: apresentar a automação, na próxima semana.\n- A definir: responsável pelo prazo do fechamento.`,
      },
    },
    {
      n: 'Revisar um e-mail',
      k: 'Texto',
      d: 'Diga o tom e o objetivo. A IA reescreve e você ajusta.',
      in: 'Reescreva de forma objetiva e cordial: "Oi, preciso do relatório urgente, já pedi várias vezes e ninguém responde."',
      out: {
        type: 'chat',
        ai: `Aqui vai uma versão mais objetiva e cordial:\n\n"Olá! Poderia me enviar o relatório até amanhã às 10h? Ele é necessário para o fechamento. Se houver algum impedimento, me avise para organizarmos o prazo juntos. Obrigada!"\n\nSe quiser, posso fazer uma versão ainda mais curta.`,
      },
    },
    {
      n: 'Entender um erro de código',
      k: 'Programação',
      d: 'Cole a mensagem de erro e o trecho. A IA explica a causa provável.',
      in: `Recebi este erro no pandas: KeyError: 'valor'. A coluna existe na planilha.`,
      out: {
        type: 'chat',
        ai: `Um KeyError indica que o nome da coluna não foi encontrado no DataFrame. Causas comuns:\n1. Espaço ou maiúscula diferente: a coluna pode se chamar "Valor " em vez de "valor".\n2. Cabeçalho na linha errada: o pandas leu outra linha como nome das colunas.\n\nPara investigar, rode:\n\`\`\`\nprint(df.columns.tolist())\n\`\`\`\nE padronize os nomes com \`df.columns.str.strip().str.lower()\`.`,
      },
    },
    {
      n: 'Comparar opções',
      k: 'Decisão',
      d: 'Peça critérios claros em vez de uma opinião genérica.',
      in: 'Compare Excel, Power BI e Python para acompanhar orçamento. Quando usar cada um?',
      out: {
        type: 'chat',
        ai: `**Excel**: ótimo para modelos e conferências rápidas, com pouca gente envolvida.\n**Power BI**: melhor para painéis compartilhados, com atualização automática e filtros.\n**Python**: indicado quando o processo é repetitivo, grande ou precisa de estatística.\n\nUma combinação comum: Python ou Power Query para preparar, Power BI para mostrar e Excel para ajustes pontuais.`,
      },
    },
    {
      n: 'Montar um plano de estudo',
      k: 'Aprendizado',
      d: 'Informe tempo disponível e objetivo. A IA organiza o caminho.',
      in: 'Monte um plano de 4 semanas para aprender SQL, com 3 horas por semana.',
      out: {
        type: 'chat',
        ai: `1. **Semana 1:** SELECT, WHERE e ORDER BY, com uma tabela simples.\n2. **Semana 2:** GROUP BY, HAVING e funções de agregação.\n3. **Semana 3:** JOIN entre duas ou três tabelas.\n4. **Semana 4:** CASE, subconsultas e um mini projeto com dados seus.\n\nDica: pratique com perguntas reais do trabalho em vez de só exercícios.`,
      },
    },
  ],
  tips: [
    [
      'Contexto, objetivo e formato',
      'Diga quem é o público, o que você quer e como quer a resposta (tópicos, tabela, tom). Pedidos claros geram respostas úteis.',
    ],
    [
      'Itere em vez de recomeçar',
      'Peça ajustes na própria conversa: "mais curto", "mais formal", "explique o passo 2". Cada rodada melhora.',
    ],
    ['Dê exemplos', 'Mostre um modelo do resultado esperado. Exemplos valem mais que descrições longas.'],
    [
      'Confira números e fatos',
      'A IA pode errar contas, datas e citações. Verifique em fontes oficiais antes de usar.',
    ],
    [
      'Peça o raciocínio',
      'Para fórmulas e códigos, peça o passo a passo. Você aprende e consegue achar erros mais rápido.',
    ],
    [
      'Cuidado com dados sensíveis',
      'Não cole informações confidenciais da empresa ou de pessoas sem autorização. Anonimize quando possível.',
    ],
  ],
};
