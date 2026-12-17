/* Conteúdo da página de powerautomate: receitas, dicas e atalhos (window.TOOL). */
window.TOOL = {
  id: 'powerautomate',
  name: 'Power Automate',
  cat: 'Automação de fluxos',
  acc: '#4a5fd0',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="5.5" cy="6" r="2.2"/><circle cx="18.5" cy="12" r="2.2"/><circle cx="5.5" cy="18" r="2.2"/><path d="M7.7 6h4a3 3 0 013 3v.6M7.7 18h4a3 3 0 003-3v-.6M14.5 12h1.8"/></svg>',
  tag: 'Fluxos que ligam aplicativos: um gatilho dispara e as ações acontecem em sequência. Escolha um fluxo e veja cada etapa ser executada.',
  mine: 'rotinas de aprovação, avisos e envio de relatórios ligadas ao Excel, Outlook, Teams e SharePoint, para tirar tarefas repetidas do dia a dia.',
  kind: 'code',
  lang: 'flow',
  grid: 'db',
  skin: {
    'a-acc': '#4a5fd0',
    'a-bar': '#2b3a8c',
    'a-bg': '#ffffff',
    'a-panel': '#f4f5fb',
    'a-side': '#f8f9fd',
    hk: '#0b5cd5',
    hs: '#0b7a4a',
    hc: '#6b7780',
    hn: '#a65a00',
  },
  bar: { title: 'Fluxos da nuvem', tabs: ['Início', 'Meus fluxos', 'Modelos', 'Conectores'], on: 1 },
  labels: { side: 'FLUXOS DE EXEMPLO', ed: 'DEFINIÇÃO', rs: 'EXECUÇÃO DO FLUXO' },
  recipes: [
    {
      n: 'Aprovação de despesas',
      k: 'Aprovações',
      d: 'Quem pede preenche um formulário. Acima do limite, o gestor aprova; o resultado vira registro e aviso.',
      in: `Gatilho: Quando uma resposta do Forms é enviada
Condição: valor > 5000
  Sim -> Iniciar aprovação (gestor + controladoria)
  Não -> Aprovar automaticamente
Se aprovado: Criar item no SharePoint e avisar no Teams`,
      out: {
        type: 'flow',
        nodes: [
          { k: 't', t: 'Resposta do Forms enviada', s: 'Gatilho' },
          { t: 'Obter detalhes da resposta', s: 'Microsoft Forms' },
          { k: 'q', t: 'Valor maior que R$ 5.000?', s: 'Condição: sim' },
          { t: 'Iniciar e aguardar aprovação', s: 'Aprovações · gestor da área' },
          { t: 'Criar item', s: 'SharePoint · Despesas aprovadas' },
          { t: 'Postar mensagem', s: 'Teams · canal Financeiro' },
        ],
        done: 'Concluído em 2 min 14 s: despesa aprovada e registrada.',
      },
    },
    {
      n: 'Relatório semanal automático',
      k: 'Agendado',
      d: 'Toda segunda, lê a tabela do Excel, monta o resumo e envia, sem abrir a planilha.',
      in: `Gatilho: Recorrência, toda segunda-feira, 08:00
1. Listar linhas da tabela tbResumo (Excel Online)
2. Criar tabela HTML
3. Enviar e-mail (V2) para a liderança`,
      out: {
        type: 'flow',
        nodes: [
          { k: 't', t: 'Recorrência', s: 'Segunda-feira, 08:00' },
          { t: 'Listar linhas da tabela', s: 'Excel Online · tbResumo' },
          { t: 'Criar tabela HTML', s: 'Centro, Orçado, Realizado, Desvio' },
          { t: 'Enviar um e-mail (V2)', s: 'Outlook · lideranca@empresa.com' },
        ],
        done: 'Concluído em 6 s: 12 linhas enviadas.',
      },
    },
    {
      n: 'Alerta de orçamento perto do limite',
      k: 'Avisos',
      d: 'Quando o realizado passa de 95% do orçado, avisa o responsável e abre uma tarefa de acompanhamento.',
      in: `Gatilho: Alerta de dados do Power BI disparado
1. Postar cartão adaptável no Teams
2. Criar tarefa no Planner (prazo: 3 dias úteis)
3. Registrar no SharePoint`,
      out: {
        type: 'flow',
        nodes: [
          { k: 't', t: 'Alerta do Power BI', s: 'Realizado ÷ Orçado > 95%' },
          { t: 'Postar cartão adaptável', s: 'Teams · canal do responsável' },
          { t: 'Criar uma tarefa', s: 'Planner · Revisar gastos' },
          { t: 'Atualizar item', s: 'SharePoint · Registro de alertas' },
        ],
        done: 'Concluído em 3 s: responsável avisado.',
      },
    },
    {
      n: 'Anexos do e-mail para o SharePoint',
      k: 'Organização',
      d: 'Salva em pastas por mês os arquivos que chegam de remetentes conhecidos.',
      in: `Gatilho: Novo e-mail com anexo de extratos@banco.com
Para cada anexo:
  Criar arquivo em /Extratos/AAAA-MM
Marcar e-mail como lido`,
      out: {
        type: 'flow',
        nodes: [
          { k: 't', t: 'Chegou um novo e-mail', s: 'Outlook · tem anexo' },
          { k: 'q', t: 'Para cada anexo', s: '2 anexos encontrados' },
          { t: 'Criar arquivo', s: 'SharePoint · /Extratos/2026-12' },
          { t: 'Marcar como lido', s: 'Outlook' },
        ],
        done: 'Concluído em 4 s: 2 arquivos salvos.',
      },
    },
    {
      n: 'Lembrete de prazos do fechamento',
      k: 'Agendado',
      d: 'Avisa a equipe no Teams quando uma etapa do fechamento está para vencer.',
      in: `Gatilho: Recorrência, dias úteis, 09:00
1. Obter itens da lista Fechamento (SharePoint)
2. Filtrar: prazo = amanhã
3. Para cada: postar mensagem no Teams`,
      out: {
        type: 'flow',
        nodes: [
          { k: 't', t: 'Recorrência', s: 'Dias úteis, 09:00' },
          { t: 'Obter itens', s: 'SharePoint · lista Fechamento' },
          { t: 'Filtrar matriz', s: 'prazo é igual a amanhã' },
          { k: 'q', t: 'Para cada item', s: '3 etapas a vencer' },
          { t: 'Postar mensagem', s: 'Teams · Equipe de planejamento' },
        ],
        done: 'Concluído em 5 s: 3 lembretes enviados.',
      },
    },
    {
      n: 'Uma linha do Excel, um e-mail',
      k: 'Excel',
      d: 'Percorre a planilha e envia uma mensagem personalizada para cada responsável.',
      in: `Gatilho: Manual (botão)
1. Listar linhas da tabela tbCentros
2. Para cada linha com Desvio > 5%:
     Enviar e-mail ao responsável com o resumo`,
      out: {
        type: 'flow',
        nodes: [
          { k: 't', t: 'Acionar manualmente', s: 'Gatilho: botão' },
          { t: 'Listar linhas da tabela', s: 'Excel Online · tbCentros' },
          { k: 'q', t: 'Para cada linha', s: 'Desvio > 5%: 4 linhas' },
          { t: 'Enviar um e-mail (V2)', s: 'Outlook · responsável do centro' },
        ],
        done: 'Concluído em 8 s: 4 e-mails enviados.',
      },
    },
    {
      n: 'Formulário direto para a lista',
      k: 'Coleta',
      d: 'Cada resposta do Forms vira uma linha na lista do SharePoint, sem digitação.',
      in: `Gatilho: Resposta do Forms enviada
1. Obter detalhes da resposta
2. Criar item na lista Solicitações
3. Responder ao solicitante por e-mail`,
      out: {
        type: 'flow',
        nodes: [
          { k: 't', t: 'Resposta do Forms enviada', s: 'Gatilho' },
          { t: 'Obter detalhes da resposta', s: 'Microsoft Forms' },
          { t: 'Criar item', s: 'SharePoint · Solicitações' },
          { t: 'Enviar e-mail de confirmação', s: 'Outlook · solicitante' },
        ],
        done: 'Concluído em 3 s: solicitação registrada.',
      },
    },
  ],
  tips: [
    [
      'Comece pelo gatilho certo',
      'Pense no evento que inicia tudo: chegada de e-mail, resposta de formulário, horário. Um bom gatilho evita rodar à toa.',
    ],
    [
      'Use condições para reduzir ruído',
      'Filtre no gatilho (remetente, assunto, valor) para o fluxo só rodar quando importa.',
    ],
    [
      'Trate falhas',
      'Configure o que acontece quando uma ação falha: avisar alguém ou tentar de novo. Fluxo que falha em silêncio é pior que não ter fluxo.',
    ],
    [
      'Nomeie as ações',
      'Troque "Condição 2" por "Valor acima de 5.000". O histórico de execução fica legível.',
    ],
    [
      'Cuidado com limites',
      'Conectores e execuções têm limites de uso. Teste com poucos dados antes de ligar para toda a empresa.',
    ],
    [
      'Segurança de dados',
      'Envie dados sensíveis só para canais e pessoas autorizadas, e siga as regras de dados da empresa.',
    ],
  ],
};
