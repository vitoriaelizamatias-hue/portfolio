/* Conteúdo da página de claude: receitas, dicas e atalhos (window.TOOL). */
window.TOOL = {
  id: 'claude',
  name: 'Claude',
  cat: 'Assistente de IA',
  acc: '#c96442',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 15.5h5"/></svg>',
  tag: 'Um assistente que lê documentos longos, revisa código e ajuda a escrever e a pensar. Cada conversa mostra um uso, com o pedido e a resposta.',
  mine: 'análise de documentos, redação e apoio em código, inclusive na construção deste portfólio, com revisão minha em tudo que é publicado.',
  kind: 'chat',
  lang: 'txt',
  grid: 'db',
  composer: 'Como posso ajudar hoje?',
  skin: {
    'a-acc': '#c96442',
    'a-bar': '#ece9df',
    'a-barink': '#3d3a33',
    'a-bg': '#faf9f5',
    'a-ink': '#2b2a26',
    'a-soft': '#6d6a60',
    'a-line': '#e1ddd0',
    'a-panel': '#f1eee5',
    'a-side': '#f0eee6',
    'a-code': '#faf9f5',
    'a-codeink': '#2b2a26',
  },
  bar: { title: 'Nova conversa', tabs: ['Conversas', 'Projetos'], on: 0 },
  labels: { side: 'CONVERSAS RECENTES', ed: '', rs: '' },
  recipes: [
    {
      n: 'Analisar um documento longo',
      k: 'Documentos',
      d: 'Anexe o arquivo e pergunte. Peça para indicar onde está cada informação.',
      in: '[anexo: relatorio_resultados.pdf, 48 páginas] Quais são os três principais riscos citados e em que seção cada um aparece?',
      out: {
        type: 'chat',
        ai: `Com base no relatório anexado (exemplo fictício), os três riscos principais são:\n1. **Aumento do custo de energia**, na seção de Custos Operacionais.\n2. **Concentração de clientes**, na seção de Receita.\n3. **Endividamento em moeda estrangeira**, na seção de Risco Financeiro.\n\nSe quiser, posso resumir cada risco em uma frase e sugerir indicadores para acompanhá-los.`,
      },
    },
    {
      n: 'Revisar um trecho de código',
      k: 'Programação',
      d: 'Cole o código e diga o que espera. Peça problemas e melhorias, em ordem de importância.',
      in: 'Revise este código e diga o que pode dar errado:\nfor i, linha in df.iterrows():\n    if linha["valor"] > 1000:\n        df.drop(i, inplace=True)',
      out: {
        type: 'chat',
        ai: `Dois pontos importantes:\n1. **Alterar o DataFrame durante o laço** pode gerar resultados inesperados.\n2. **iterrows é lento** para tabelas grandes.\n\nUma versão mais segura e curta:\n\`\`\`\ndf = df[df["valor"] <= 1000]\n\`\`\`\nO filtro por condição faz o mesmo sem laço e sem alterar a tabela enquanto ela é percorrida.`,
      },
    },
    {
      n: 'Escrever no seu tom',
      k: 'Texto',
      d: 'Descreva o público e o tom. Compartilhe um texto seu como referência para a voz.',
      in: 'Escreva um comunicado curto sobre a mudança do prazo do fechamento de D+5 para D+4. Tom direto e gentil.',
      out: {
        type: 'chat',
        ai: `**Assunto:** Novo prazo do fechamento\n\nOlá, pessoal! A partir do próximo mês, o fechamento passa a ocorrer em D+4. Para ajudar, vamos antecipar o envio das planilhas para D+2 e deixar o calendário completo na pasta compartilhada.\n\nQualquer dúvida, é só me chamar. Obrigada pela parceria!`,
      },
    },
    {
      n: 'Estruturar um relatório',
      k: 'Planejamento',
      d: 'Peça a estrutura primeiro. Aprove o esqueleto antes de escrever o texto.',
      in: 'Monte a estrutura de um relatório mensal de custos para a diretoria, com uma página.',
      out: {
        type: 'chat',
        ai: `Uma estrutura enxuta:\n1. **Conclusão do mês** em uma frase.\n2. **Números-chave:** custo total, custo por tonelada e desvio vs orçado.\n3. **Por que variou:** volume, eficiência e preço.\n4. **Riscos e oportunidades** para os próximos meses.\n5. **Próximos passos** com responsável e prazo.\n\nQuer que eu escreva o texto com os seus números?`,
      },
    },
    {
      n: 'Dos números ao insight',
      k: 'Dados',
      d: 'Cole uma tabela pequena e pergunte o que chama atenção. Valide as contas.',
      in: 'Centro, Orçado, Realizado: Manutenção 1000 1075; Marketing 500 446; TI 300 260; Logística 700 754. O que chama atenção?',
      out: {
        type: 'chat',
        ai: `O total ficou em 2.535 contra 2.500 orçados, **+1,4%**. O que chama atenção:\n- **Manutenção** (+7,5%) e **Logística** (+7,7%) estouraram.\n- **Marketing** (−10,8%) e **TI** (−13,3%) ficaram abaixo e compensam parte do desvio.\n\nO total esconde pressões em dois centros. Vale investigar as causas antes de concluir que está tudo sob controle.`,
      },
    },
    {
      n: 'Preparar uma reunião',
      k: 'Planejamento',
      d: 'Peça as perguntas que o outro lado provavelmente fará.',
      in: 'Quais perguntas a diretoria deve fazer sobre o orçado x realizado deste mês?',
      out: {
        type: 'chat',
        ai: `Perguntas que ajudam a decidir:\n- O desvio é de volume, de preço ou de eficiência?\n- É pontual ou deve se repetir nos próximos meses?\n- Que ação já está em andamento e quando teremos efeito?\n- O que mudou em relação à previsão do mês passado?\n\nDeixe uma resposta curta preparada para cada uma.`,
      },
    },
    {
      n: 'Pensar uma decisão',
      k: 'Decisão',
      d: 'Peça prós, contras e o que falta saber, em vez de uma resposta única.',
      in: 'Quais são os prós e contras de adotar orçamento base zero na minha área?',
      out: {
        type: 'chat',
        ai: `**Prós**\n- Revisa todos os gastos e tira ineficiências acumuladas.\n- Aproxima o orçamento das prioridades atuais.\n\n**Contras**\n- Exige muito trabalho e tempo no primeiro ciclo.\n- Pode desmotivar equipes se virar só corte.\n\n**O que falta saber:** tamanho da área, apoio da liderança e prazo disponível. Posso ajudar a desenhar um piloto pequeno.`,
      },
    },
  ],
  tips: [
    [
      'Anexe e pergunte onde',
      'Ao analisar documentos, peça o trecho ou a seção de cada informação. Fica mais fácil conferir.',
    ],
    [
      'Dê um papel e um público',
      '"Você é um analista explicando para a diretoria" muda a profundidade e o tom da resposta.',
    ],
    ['Separe tarefas grandes', 'Peça a estrutura, aprove e só então peça o texto. Evita retrabalho.'],
    ['Compartilhe exemplos de voz', 'Um texto seu como referência ajuda a manter o seu jeito de escrever.'],
    [
      'Revise tudo que for publicar',
      'A IA ajuda a produzir, mas a responsabilidade pelo conteúdo é sua. Confira números, nomes e afirmações.',
    ],
    [
      'Proteja dados sensíveis',
      'Evite colar informações confidenciais sem autorização e siga as regras de uso de IA da sua empresa.',
    ],
  ],
};
