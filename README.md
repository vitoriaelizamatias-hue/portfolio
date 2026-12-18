# Portfólio · Vitória Eliza Leonez

Site estático (HTML, CSS e JavaScript puros, sem build nem dependências). Funciona abrindo o `index.html` ou publicado no GitHub Pages.

## Estrutura

```
index.html                 página principal (só a marcação: seções e links para CSS/JS)
css/                       estilos, um arquivo por seção
  base.css                 variáveis de cor/tema, tipografia e componentes comuns
  header.css hero.css about.css projects.css tools.css experience.css
  education.css skills-ide.css certificates.css contact.css case-viewer.css
  background.css           fundo animado
  paginas/                 estilos das páginas internas (ferramentas e estudos de caso)
js/                        scripts, um arquivo por seção
  dados/                   conteúdo editável: projetos, experiência, formação, certificados
  i18n/dicionario-en.js    tradução PT -> EN (dicionário e regras)
  idioma-e-tema.js         troca de idioma e de tema (claro/escuro)
  hero-cascata.js projetos.js experiencia.js formacao.js ferramentas.js
  habilidades-ide.js sobre.js menu.js fundo-animado.js
  certificados.js busca-certificados.js estudos-de-caso.js
  paginas/                 scripts das páginas internas
img/                       imagens (logo do LinkedIn)
certificados/               PDFs dos certificados (abertos pelo botão "Ver certificado" de cada cartão)
ferramentas/               15 páginas interativas (Excel, Power BI, Python, VS Code, Gemini, ...)
projetos/                  7 estudos de caso (dados simulados)
```

## Onde editar

| Quero mudar...                         | Arquivo                                  |
|----------------------------------------|------------------------------------------|
| Textos do Sobre, contato, títulos      | `index.html` (e `js/sobre.js` para o inglês do Sobre) |
| Projetos do player                     | `js/dados/projetos.js`                   |
| Experiência profissional               | `js/dados/experiencia.js`                |
| Cursos e graduações                    | `js/dados/formacao.js`                   |
| Certificados                           | `js/dados/certificados.js`               |
| Cores e tema                           | `css/base.css` (variáveis no topo)       |
| Tradução para inglês                   | `js/i18n/dicionario-en.js`               |

Ao trocar um texto em português, atualize também a chave igual no dicionário inglês, senão a versão em inglês mostra o texto antigo.

## Ordem dos scripts

Os arquivos de `js/` são scripts comuns (não módulos) e compartilham variáveis. A ordem de carregamento no final do `index.html` importa: primeiro `dados/` e o dicionário, depois as seções e, por último, `idioma-e-tema.js`.

## Rodar localmente

```
python3 -m http.server 8000
```

Abra `http://localhost:8000`.

## Publicar no GitHub Pages

1. Crie um repositório público chamado `seu-usuario.github.io`.
2. Envie todo o conteúdo desta pasta, mantendo as pastas.
3. Em **Settings > Pages**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`.

As fontes (Google Fonts) e os ícones de tecnologia (Devicon) são carregados da internet.
