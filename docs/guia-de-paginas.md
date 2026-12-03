# Guia para criar a sua página

Cada integrante faz **uma única página**. Este guia traz o esqueleto que todas as páginas internas devem seguir para que menu, rodapé, metadados e estilo fiquem iguais em todo o site.

## Fluxo no Git

```bash
git clone git@github.com:leonardosf98/mare-alta-logistica.git
cd mare-alta-logistica
git switch -c feature/pagina-NOME
# crie somente o seu arquivo .html (e imagens dele em assets/img/)
git add .
git commit -m "feat: implementa pagina NOME"
git push -u origin feature/pagina-NOME
```

Depois abra um Pull Request para a `main`, cite a sua Issue (`Closes #N`), descreva o que foi feito e anexe prints do desktop e do celular. Outro integrante revisa antes do merge.

## Arquivos de cada página

| Página | Arquivo | Branch | Breadcrumb |
|---|---|---|---|
| Home | `index.html` | `feature/pagina-home` | sem breadcrumb |
| Serviços | `servicos.html` | `feature/pagina-servicos` | Início › Serviços |
| Soluções por Perfil | `solucoes-por-perfil.html` | `feature/pagina-solucoes-por-perfil` | Início › Soluções por Perfil |
| Unidades | `unidades.html` | `feature/pagina-unidades` | Início › Unidades |
| Ajuda e Contato | `ajuda-e-contato.html` | `feature/pagina-ajuda-e-contato` | Início › Ajuda e Contato |

## Regras combinadas

- Use apenas `css/style.css` e `js/main.js`. Se precisar de estilo ou script específico, crie `css/NOME.css` ou `js/NOME.js` em vez de mexer nos arquivos compartilhados sem combinar com a equipe.
- Caminhos **sempre relativos** (`css/style.css`, `assets/img/...`). Nunca comece com `/`: no GitHub Pages o site fica em `/mare-alta-logistica/`.
- URLs absolutas só em `canonical`, `og:url`, `og:image`, `twitter:image` e no JSON-LD, sempre com `https://leonardosf98.github.io/mare-alta-logistica/`.
- `title` e `meta description` próprios. Não copie os da Home.
- Um único `h1`. Os `h2`/`h3` seguem a ordem, sem pular níveis.
- Imagens em `.webp`, com nome descritivo, `width`, `height` e `alt`. Use `alt=""` para imagens decorativas e `loading="lazy"` nas que ficam fora da primeira tela.
- Os nomes de menu e seções seguem o Whimsical (ex.: "Armazenagem Refrigerada (Reefer)", "Para Importadores", "Unidade Santos", "Perguntas Frequentes").
- Seções que ainda não existem como página (terceiro nível, Atendimento Online etc.) **não viram links**. Apresente o conteúdo como texto na sua própria página, nunca como um botão que não faz nada.
- Empresa fictícia: **não invente** endereço, telefone, CNPJ, avaliações, preços, prazos ou certificações, nem no texto nem no JSON-LD.
- Formulário (Ajuda e Contato): valide os campos e mostre que é uma **demonstração**. Nunca diga que a mensagem foi enviada.
- Sem comentários no código explicando o que ele faz.

## Esqueleto da página interna

Troque o que está em `MAIÚSCULAS`. No menu, coloque `aria-current="page"` no link da sua própria página.

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <script>document.documentElement.classList.add("js")</script>
  <title>TÍTULO DA PÁGINA | Maré Alta Logística</title>
  <meta name="description" content="DESCRIÇÃO ÚNICA DA PÁGINA.">
  <link rel="canonical" href="https://leonardosf98.github.io/mare-alta-logistica/ARQUIVO.html">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="pt_BR">
  <meta property="og:site_name" content="Maré Alta Logística">
  <meta property="og:title" content="TÍTULO CURTO | Maré Alta Logística">
  <meta property="og:description" content="DESCRIÇÃO PARA COMPARTILHAMENTO.">
  <meta property="og:url" content="https://leonardosf98.github.io/mare-alta-logistica/ARQUIVO.html">
  <meta property="og:image" content="https://leonardosf98.github.io/mare-alta-logistica/assets/img/card-compartilhamento-mare-alta.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Card da Maré Alta Logística com o logotipo e o texto Armazenagem, transporte e desembaraço aduaneiro na Baixada Santista">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="TÍTULO CURTO | Maré Alta Logística">
  <meta name="twitter:description" content="DESCRIÇÃO PARA COMPARTILHAMENTO.">
  <meta name="twitter:image" content="https://leonardosf98.github.io/mare-alta-logistica/assets/img/card-compartilhamento-mare-alta.jpg">
  <meta name="twitter:image:alt" content="Card da Maré Alta Logística com o logotipo e o texto Armazenagem, transporte e desembaraço aduaneiro na Baixada Santista">

  <meta name="theme-color" content="#0b2545">
  <link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="assets/img/favicon-32.png" sizes="32x32" type="image/png">
  <link rel="apple-touch-icon" href="assets/img/apple-touch-icon.png">
  <link rel="stylesheet" href="css/style.css">
  <script src="js/main.js" defer></script>

  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Início",
        "item": "https://leonardosf98.github.io/mare-alta-logistica/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "NOME DA PÁGINA"
      }
    ]
  }
  </script>
</head>
<body>
  <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>

  <header class="site-header">
    <div class="container">
      <a class="brand" href="index.html">
        <img src="assets/img/logo-mare-alta.svg" alt="" width="40" height="40">
        <span>Maré Alta Logística</span>
      </a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="menu-principal">
        <span class="menu-toggle-icon" aria-hidden="true"></span>
        Menu
      </button>
      <nav class="main-nav" id="menu-principal" aria-label="Navegação principal">
        <ul>
          <li><a href="index.html">Início</a></li>
          <li><a href="servicos.html">Serviços</a></li>
          <li><a href="solucoes-por-perfil.html">Soluções por Perfil</a></li>
          <li><a href="unidades.html">Unidades</a></li>
          <li><a href="ajuda-e-contato.html">Ajuda e Contato</a></li>
        </ul>
      </nav>
    </div>
  </header>

  <nav class="breadcrumb" aria-label="Caminho de navegação">
    <div class="container">
      <ol>
        <li><a href="index.html">Início</a></li>
        <li aria-current="page">NOME DA PÁGINA</li>
      </ol>
    </div>
  </nav>

  <main id="conteudo" tabindex="-1">
    <section class="section">
      <div class="container">
        <h1>TÍTULO PRINCIPAL</h1>
        <p class="section-intro">TEXTO DE ABERTURA.</p>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <h2>Maré Alta Logística</h2>
          <p>Armazenagem, transporte rodoviário, desembaraço aduaneiro e consultoria logística na Baixada Santista.</p>
        </div>
        <nav aria-label="Navegação do rodapé">
          <h2>Navegação</h2>
          <ul>
            <li><a href="index.html">Início</a></li>
            <li><a href="servicos.html">Serviços</a></li>
            <li><a href="solucoes-por-perfil.html">Soluções por Perfil</a></li>
            <li><a href="unidades.html">Unidades</a></li>
            <li><a href="ajuda-e-contato.html">Ajuda e Contato</a></li>
          </ul>
        </nav>
        <div>
          <h2>Sobre este site</h2>
          <p>Projeto acadêmico da disciplina Projeto de Encontrabilidade. A Maré Alta Logística é uma empresa fictícia.</p>
        </div>
      </div>
      <p class="footer-bottom">© <span data-ano-atual>2026</span> Maré Alta Logística · Projeto acadêmico</p>
    </div>
  </footer>
</body>
</html>
```

## Componentes prontos em `css/style.css`

| Classe | Uso |
|---|---|
| `.section`, `.section--alt` | Blocos de conteúdo (o `--alt` tem fundo areia) |
| `.card-grid` + `.card` | Grade de cards responsiva (use em `<ul>` com `<li class="card">`) |
| `.btn--primary`, `.btn--outline` | Botões e links com cara de botão |
| `.tag` | Rótulo pequeno (ex.: categoria) |
| `details.accordion` | Acordeão sem JavaScript (ótimo para Perguntas Frequentes) |
| `.form-field`, `.field-hint`, `.field-error` | Campos de formulário com rótulo, dica e erro |
| `.notice`, `.notice--success`, `.notice--error` | Mensagens de aviso |
| `.visually-hidden` | Texto só para leitor de tela |

## Sugestões de Schema.org por página

| Página | Tipos |
|---|---|
| Serviços | `BreadcrumbList` + um `Service` por categoria (Armazenagem, Transporte Rodoviário, Desembaraço Aduaneiro, Consultoria Logística), com `provider` apontando para a organização |
| Soluções por Perfil | `BreadcrumbList` + `WebPage` com `audience` (`BusinessAudience`) para importadores, exportadores, transportadoras e fornecedores |
| Unidades | `BreadcrumbList` + `ItemList` das unidades. **Sem** `address`/`telephone`, já que a empresa é fictícia |
| Ajuda e Contato | `BreadcrumbList` + `FAQPage` com as perguntas que aparecem na página |

Para validar, use https://validator.schema.org/ e https://search.google.com/test/rich-results (aba "código"), e confira se o JSON-LD bate com o texto visível da página.

## Antes de abrir o PR

- [ ] Abre e navega só pelo teclado (Tab, Shift+Tab, Enter, Esc no menu)
- [ ] Funciona em 360 px de largura sem rolagem horizontal
- [ ] Todos os links funcionam e nenhum botão fica sem ação
- [ ] HTML validado em https://validator.w3.org/nu/
- [ ] JSON-LD validado
- [ ] Rodou o Lighthouse (anote no PR a nota e uma melhoria feita)
