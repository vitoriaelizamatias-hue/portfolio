/* Conteúdo da página de copilot: receitas, dicas e atalhos (window.TOOL). */
window.TOOL = {
  id: 'copilot',
  name: 'Copilot',
  cat: 'Assistente integrado ao Microsoft 365',
  acc: '#5b5fc7',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L15 9"/><path d="M15 9l2-2"/><path d="M18 3l.8 1.8L20.6 5.6l-1.8.8L18 8.2l-.8-1.8L15.4 5.6l1.8-.8z" fill="currentColor" stroke="none"/></svg>',
  tag: 'Um assistente dentro do Excel, Word, PowerPoint, Outlook e Teams, que trabalha com os arquivos e mensagens do dia a dia. As demonstrações são ilustrativas: os recursos dependem da licença e da versão.',
  mine: 'assistente integrado ao Excel e ao Microsoft 365, para acelerar fórmulas, resumos e rascunhos dentro das ferramentas que já uso.',
  kind: 'chat',
  lang: 'txt',
  grid: 'db',
  composer: 'Peça ao Copilot para trabalhar com seus arquivos',
  skin: {
    'a-acc': '#5b5fc7',
    'a-bar': 'linear-gradient(90deg,#464eb8,#8a4fd0)',
    'a-barink': '#ffffff',
    'a-bg': '#ffffff',
    'a-ink': '#242424',
    'a-soft': '#616161',
    'a-line': '#e0e0e0',
    'a-panel': '#f5f5fb',
    'a-side': '#f7f7fb',
    'a-code': '#ffffff',
    'a-codeink': '#242424',
  },
  bar: { title: 'Copilot', tabs: ['Conversa', 'Arquivos', 'Reuniões'], on: 0 },
  labels: { side: 'ONDE USAR', ed: '', rs: '' },
  recipes: [
    {
      n: 'No Excel: destacar dados',
      k: 'Excel',
      d: 'Descreva a regra em português e o Copilot aplica a formatação.',
      in: 'Destaque em vermelho as linhas em que o realizado passou do orçado.',
      out: {
        type: 'chat',
        ai: `Pronto. Apliquei uma formatação condicional nas linhas em que **Realizado > Orçado**:\n- Manutenção (+7,5%)\n- Logística (+7,7%)\n\nQuer que eu adicione uma coluna com a variação percentual?`,
      },
    },
    {
      n: 'No Excel: criar uma fórmula',
      k: 'Excel',
      d: 'Peça a coluna pelo resultado que você quer e confira a fórmula sugerida.',
      in: 'Crie uma coluna com a variação percentual entre realizado e orçado.',
      out: {
        type: 'chat',
        ai: `Adicionei a coluna **Variação %** com a fórmula:\n\`\`\`\n=C2/B2-1\n\`\`\`\nFormatada como porcentagem e preenchida para todas as linhas da tabela. Confira se a coluna C é o realizado e a B o orçado.`,
      },
    },
    {
      n: 'No Word: resumir um documento',
      k: 'Word',
      d: 'Peça o formato e o tamanho do resumo para o público certo.',
      in: 'Resuma este documento em cinco tópicos para a diretoria.',
      out: {
        type: 'chat',
        ai: `Resumo do documento (exemplo):\n- Despesas 0,8% acima do orçado no ano.\n- Pressão em manutenção e logística.\n- Economias em marketing e TI.\n- Energia é o principal risco do segundo semestre.\n- Próximo passo: plano de ação por centro de custo.`,
      },
    },
    {
      n: 'No PowerPoint: rascunho de apresentação',
      k: 'PowerPoint',
      d: 'Comece de um documento existente e ajuste os slides depois.',
      in: 'Crie uma apresentação de 5 slides a partir do relatório mensal de custos.',
      out: {
        type: 'chat',
        ai: `Sugeri esta estrutura de slides:\n1. **Conclusão do mês**\n2. **Números-chave**\n3. **Por que variou** (volume, eficiência e preço)\n4. **Riscos e oportunidades**\n5. **Próximos passos**\n\nGerei o rascunho com os dados do relatório. Revise os números e o design antes de apresentar.`,
      },
    },
    {
      n: 'No Outlook: resumir e responder',
      k: 'Outlook',
      d: 'Resuma uma conversa longa e peça um rascunho de resposta no tom certo.',
      in: 'Resuma esta conversa e sugira uma resposta curta confirmando o prazo de sexta.',
      out: {
        type: 'chat',
        ai: `**Resumo:** a equipe discute a entrega do relatório; falta apenas validar os números de energia.\n\n**Resposta sugerida:**\n"Olá! Confirmo a entrega para sexta. Envio os números de energia validados até quinta à tarde. Obrigada!"\n\nRevise antes de enviar.`,
      },
    },
    {
      n: 'No Teams: resumo da reunião',
      k: 'Teams',
      d: 'Depois de uma reunião com transcrição, peça decisões e ações.',
      in: 'O que foi decidido e quem faz o quê?',
      out: {
        type: 'chat',
        ai: `**Decisões**\n- Teto de R$ 3,6 mi aprovado.\n- Fechamento passa a D+4.\n\n**Ações**\n- Ana: revisar viagens, até sexta.\n- Bruno: apresentar a automação na próxima semana.\n\nOs itens vieram da transcrição da reunião (exemplo fictício).`,
      },
    },
    {
      n: 'Perguntar aos seus arquivos',
      k: 'Conversa',
      d: 'No chat, pergunte sobre documentos, e-mails e reuniões aos quais você tem acesso.',
      in: 'Quais arquivos sobre o orçamento de 2027 mudaram esta semana?',
      out: {
        type: 'chat',
        ai: `Encontrei 3 arquivos (exemplo fictício):\n- **orcamento_2027_v4.xlsx**, atualizado ontem.\n- **premissas_2027.docx**, atualizado na segunda.\n- **apresentacao_obz.pptx**, atualizado hoje.\n\nQuer um resumo do que mudou em cada um?`,
      },
    },
  ],
  tips: [
    [
      'Funciona com o que você tem acesso',
      'O Copilot usa arquivos, e-mails e reuniões que você já pode ver. Organizar e nomear bem os arquivos melhora as respostas.',
    ],
    [
      'Seja específico no pedido',
      'Diga o público, o tamanho e o tom. "Cinco tópicos para a diretoria" funciona melhor que "resuma".',
    ],
    [
      'Revise antes de enviar',
      'Rascunhos de e-mail, slides e resumos são pontos de partida. Confira fatos, números e tom.',
    ],
    [
      'Confira fórmulas e totais',
      'Valide as fórmulas sugeridas no Excel com um caso conhecido antes de espalhar pela planilha.',
    ],
    [
      'Recursos variam',
      'Disponibilidade depende da licença, da versão e das configurações da empresa. Em caso de dúvida, fale com a TI.',
    ],
    [
      'Respeite as regras de dados',
      'O Copilot segue as permissões da sua conta. Ainda assim, siga as políticas da empresa para dados sensíveis.',
    ],
  ],
};
