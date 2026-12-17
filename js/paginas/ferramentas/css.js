/* Conteúdo da página de css: receitas, dicas e atalhos (window.TOOL). */
const dark = {
  'a-acc': '#2ea3f2',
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
  hk: '#9cdcfe',
  hs: '#ce9178',
  hc: '#6a9955',
  hn: '#b5cea8',
};
const C1 = `.caixa {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  height: 140px;
  padding: 12px;
  background: #eef4ff;
}
.caixa span {
  background: #2f6bff;
  color: #fff;
  padding: 12px 18px;
  border-radius: 8px;
}`;
const B1 = '<div class="caixa"><span>Receita</span><span>Custo</span><span>Resultado</span></div>';
const C2 = `.grade {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
  gap: 12px;
}
.cartao {
  background: #f4f7ff;
  border: 1px solid #d6e0ff;
  border-radius: 12px;
  padding: 14px;
}`;
const B2 =
  '<div class="grade"><div class="cartao"><b>OTIF</b><br>95%</div><div class="cartao"><b>Rendimento</b><br>96%</div><div class="cartao"><b>Energia</b><br>121</div><div class="cartao"><b>Acidentes</b><br>1,7</div></div>';
const C3 = `:root {
  --cor: #2f6bff;
  --raio: 12px;
}
.botao {
  background: var(--cor);
  color: #fff;
  border: 0;
  border-radius: var(--raio);
  padding: 12px 20px;
  font-size: 15px;
}
.contorno {
  background: transparent;
  color: var(--cor);
  border: 2px solid var(--cor);
  border-radius: var(--raio);
  padding: 10px 20px;
}`;
const B3 = '<button class="botao">Salvar</button> <button class="contorno">Cancelar</button>';
const C4 = `.botao {
  background: #2f6bff;
  color: #fff;
  border: 0;
  border-radius: 12px;
  padding: 14px 26px;
  font-size: 16px;
  transition: transform .2s, box-shadow .2s;
}
.botao:hover {
  transform: translateY(-4px);
  box-shadow: 0 14px 22px -10px #2f6bff;
}`;
const B4 =
  '<p style="margin:0 0 12px">Passe o mouse sobre o botão:</p><button class="botao">Atualizar relatório</button>';
const C5 = `.progresso {
  height: 12px;
  border-radius: 99px;
  background: #dce6ff;
  overflow: hidden;
}
.progresso i {
  display: block;
  height: 100%;
  width: 0;
  background: #2f6bff;
  border-radius: 99px;
  animation: encher 2.4s ease-in-out infinite;
}
@keyframes encher {
  0%   { width: 0; }
  70%  { width: 92%; }
  100% { width: 92%; }
}`;
const B5 = '<p style="margin:0 0 10px">Atualizando dados…</p><div class="progresso"><i></i></div>';
const C6 = `.destaque {
  background: linear-gradient(135deg, #2f6bff, #7aa2ff);
  color: #fff;
  border-radius: 16px;
  padding: 22px;
  box-shadow: 0 22px 30px -16px rgba(47, 107, 255, .7);
}
.destaque b {
  font-size: 34px;
  display: block;
}`;
const B6 = '<div class="destaque"><span>Margem EBITDA</span><b>24,2%</b></div>';
const C7 = `.texto {
  max-width: 38ch;
  font-size: clamp(15px, 2.4vw, 19px);
  line-height: 1.6;
  color: #33414a;
}
.texto h3 {
  font-size: 22px;
  line-height: 1.15;
  margin: 0 0 8px;
  color: #06222e;
}`;
const B7 =
  '<div class="texto"><h3>Leitura confortável</h3><p>Linhas curtas, espaço entre linhas e contraste suficiente deixam relatórios mais fáceis de ler, no papel ou na tela.</p></div>';
window.TOOL = {
  id: 'css',
  name: 'CSS',
  cat: 'Estilo e layout',
  acc: '#1f86c8',
  icon: 'devicon-css3-plain',
  tag: 'Cores, layout, transições e animações. Cada forma de usar digita o estilo e aplica na prévia ao lado. Passe o mouse sobre a prévia: algumas respondem.',
  mine: 'estilo e layout de páginas web, com variáveis de cor, grid e flexbox, e atenção ao contraste e ao movimento reduzido.',
  kind: 'code',
  lang: 'css',
  grid: 'db',
  skin: dark,
  bar: { title: 'estilo.css - Editor de código', tabs: ['Arquivo', 'Editar', 'Seleção', 'Exibir'], on: 3 },
  labels: { side: 'FORMAS DE USAR', ed: 'ESTILO.CSS', rs: 'PRÉVIA NO NAVEGADOR' },
  recipes: [
    {
      n: 'Flexbox: alinhar e distribuir',
      k: 'Layout',
      d: 'display: flex coloca os itens em linha, e justify-content e align-items controlam o espaço.',
      in: C1,
      out: { type: 'preview', html: B1, css: C1, h: 150 },
    },
    {
      n: 'Grid: cartões que se ajustam',
      k: 'Layout',
      d: 'repeat(auto-fit, minmax()) cria colunas que aumentam ou diminuem conforme a largura disponível.',
      in: C2,
      out: { type: 'preview', html: B2, css: C2, h: 140 },
    },
    {
      n: 'Variáveis para um tema',
      k: 'Organização',
      d: 'Custom properties guardam cor e raio em um só lugar. Trocar o tema vira editar duas linhas.',
      in: C3,
      out: { type: 'preview', html: B3, css: C3, h: 90 },
    },
    {
      n: 'Transição no hover',
      k: 'Interação',
      d: 'transition suaviza a mudança entre dois estados. Passe o mouse no botão da prévia.',
      in: C4,
      out: { type: 'preview', html: B4, css: C4, h: 130 },
    },
    {
      n: 'Animação com keyframes',
      k: 'Animação',
      d: '@keyframes descreve o movimento e animation o aplica. Barras de progresso e carregamentos são exemplos.',
      in: C5,
      out: { type: 'preview', html: B5, css: C5, h: 90 },
    },
    {
      n: 'Gradiente e sombra',
      k: 'Visual',
      d: 'Um gradiente diagonal e uma sombra suave dão profundidade a um indicador de destaque.',
      in: C6,
      out: { type: 'preview', html: B6, css: C6, h: 140 },
    },
    {
      n: 'Tipografia legível',
      k: 'Texto',
      d: 'max-width em ch, clamp() no tamanho e line-height generoso deixam o texto confortável.',
      in: C7,
      out: { type: 'preview', html: B7, css: C7, h: 170 },
    },
  ],
  tips: [
    [
      'Pense em componentes',
      'Classes com um propósito (.cartao, .botao) são reaproveitadas e mantêm o CSS pequeno.',
    ],
    [
      'Use variáveis para cores',
      'Variáveis facilitam o tema claro e escuro e garantem consistência de cor em todo o projeto.',
    ],
    [
      'Respeite o movimento reduzido',
      'Use prefers-reduced-motion para desligar animações de quem pede menos movimento no sistema.',
    ],
    [
      'Contraste importa',
      'Texto e fundo precisam de contraste suficiente. Teste com uma ferramenta de contraste, não só no olho.',
    ],
    ['Mobile primeiro', 'Comece pelo layout estreito e acrescente regras com @media quando a tela crescer.'],
    [
      'Evite valores fixos demais',
      'rem, ch, % e clamp() deixam o layout se ajustar. Larguras em pixels quebram em telas diferentes.',
    ],
  ],
  keys: [
    ['F12', 'Abrir as ferramentas do navegador'],
    ['Ctrl + Shift + C', 'Inspecionar um elemento'],
    ['Ctrl + /', 'Comentar a linha'],
    ['Alt + Shift + ↓', 'Duplicar a linha'],
    ['Ctrl + Espaço', 'Sugestões de propriedades'],
  ],
};
