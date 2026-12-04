# Maré Alta Logística

Site institucional de uma operadora logística **fictícia** da Baixada Santista, desenvolvido na disciplina **Projeto de Encontrabilidade** (Tecnologia em Sistemas para Internet).

## Objetivo e escopo

O site apresenta os serviços da Maré Alta Logística (armazenagem, transporte rodoviário, desembaraço aduaneiro e consultoria logística) a importadores, exportadores, transportadoras e fornecedores, aplicando conceitos de arquitetura da informação, acessibilidade e SEO.

**Este não é o site completo.** A arquitetura prevê 57 páginas em 4 níveis; nesta atividade cada integrante implementa **uma única página**: a Home e quatro páginas do segundo nível. As demais ficam apenas planejadas (veja a seção "Páginas do Whimsical não incluídas").

## Arquitetura da Informação (Whimsical)

[Visualizar arquitetura no Whimsical](https://whimsical.com/atividade-2-arquitetura-da-informacao-mare-alta-logistica-U6BYCFTpku49DtGsWDdEvc)

## Protótipos e Mockups (Figma)

[Visualizar mockups no Figma](https://www.figma.com/design/fxJXnlbAr0U6MsyAgSlGS7)

## Equipe e responsabilidades

| Integrante | Função | Página/feature | Branch/PR |
|---|---|---|---|
| Leonardo Souza ([@leonardosf98](https://github.com/leonardosf98)) | Gerente + desenvolvedor | Home (`index.html`) | [`feature/pagina-home` · PR #7](https://github.com/leonardosf98/mare-alta-logistica/pull/7) |
| Guilherme Oliveira Ferreira ([@GuilhermeOliveirx](https://github.com/GuilhermeOliveirx)) | Desenvolvedor | Serviços (`servicos.html`) | `feature/pagina-servicos` |
| Henrique Mendes ([@hennixfer99](https://github.com/hennixfer99)) | Desenvolvedor | Soluções por Perfil (`solucoes-por-perfil.html`) | `feature/pagina-solucoes-por-perfil` |
| Ricardo Panighel ([@ricardopanighel](https://github.com/ricardopanighel)) | Desenvolvedor | Unidades (`unidades.html`) | `feature/pagina-unidades` |
| Lucas Fagundes ([@LucasSdevi](https://github.com/LucasSdevi)) | Desenvolvedor | Ajuda e Contato (`ajuda-e-contato.html`) | `feature/pagina-ajuda-e-contato` |

Integrantes da equipe: Leonardo Souza, Guilherme Oliveira Ferreira, Henrique Mendes, Ricardo Panighel e Lucas Fagundes.
Cliente da arquitetura: Murilo Pereira e Oliveira.

Cada página tem uma Issue própria. O passo a passo, o esqueleto HTML comum e as regras combinadas estão em [docs/guia-de-paginas.md](docs/guia-de-paginas.md).

## Tecnologias

HTML5, CSS3 e JavaScript puro. Sem frameworks, sem backend.

## Requisitos implementados

- Arquitetura da informação e navegação: menu principal com as páginas implementadas, nomes iguais aos do Whimsical, breadcrumbs nas páginas internas
- SEO on-page: `title`, `meta description` e `canonical` únicos por página, um `h1` por página, links internos descritivos
- Schema.org em JSON-LD: `Organization` + `WebSite` na Home, `BreadcrumbList` nas páginas internas, além de outros tipos por página (veja a tabela abaixo)
- Open Graph e Twitter Cards com imagem de compartilhamento de 1200 × 630 px
- Responsividade (Grid/Flexbox, menu mobile) e acessibilidade (link "Pular para o conteúdo", foco visível, navegação por teclado, `lang="pt-BR"`)
- Imagens otimizadas em WebP com `width`/`height` e `loading="lazy"` fora da primeira tela
- `sitemap.xml` apenas com as páginas publicadas

## Páginas selecionadas e desenvolvidas

| Página (nível) | Responsável | URL publicada | SEO/Schema aplicados |
|---|---|---|---|
| Página Inicial (1º) | Leonardo Souza | https://leonardosouza.dev/mare-alta-logistica/ | `Organization`, `WebSite`, OG/Twitter |
| Serviços (2º) | Guilherme Oliveira Ferreira | https://leonardosouza.dev/mare-alta-logistica/servicos.html | `BreadcrumbList`, `Service` |
| Soluções por Perfil (2º) | Henrique Mendes | https://leonardosouza.dev/mare-alta-logistica/solucoes-por-perfil.html | `BreadcrumbList`, `WebPage` |
| Unidades (2º) | Ricardo Panighel | https://leonardosouza.dev/mare-alta-logistica/unidades.html | `BreadcrumbList`, `ItemList` |
| Ajuda e Contato (2º) | Lucas Fagundes | https://leonardosouza.dev/mare-alta-logistica/ajuda-e-contato.html | `BreadcrumbList`, `FAQPage` |

## Páginas do Whimsical não incluídas nesta atividade

- **Institucional:** Quem Somos, Missão, Visão e Valores, Nossa História, Certificações e Qualidade, Sustentabilidade, Trabalhe Conosco (Vagas Abertas, Programa Jovem Aprendiz)
- **Serviços (3º e 4º níveis):** Armazenagem (Carga Seca, Refrigerada/Reefer), Transporte Rodoviário (Contêineres, Carga Fracionada), Desembaraço Aduaneiro (Importação, Exportação), Consultoria Logística (Comércio Exterior, Cadeia de Suprimentos)
- **Soluções por Perfil (3º nível):** Para Importadores, Para Exportadores, Para Transportadoras, Para Fornecedores
- **Unidades (3º nível):** Unidade Santos, Unidade Guarujá, Unidade Cubatão, Mapa das Unidades
- **Atendimento Online:** Solicitar Cotação (Formulário, Confirmação de Envio), Rastrear Carga (Resultado), Agendar Entrega ou Retirada (Escolher Data e Unidade, Comprovante), Cadastrar-se como Fornecedor, Acompanhar Solicitação
- **Notícias e Conteúdos:** Notícias da Empresa, Blog de Comércio Exterior, Sala de Imprensa
- **Ajuda e Contato (3º nível):** Perguntas Frequentes, Fale Conosco, Ouvidoria
- **Páginas de utilidade:** Resultados da Busca Interna, Área do Cliente (Login), Painel do Cliente, Política de Privacidade, Termos de Uso

Essas seções não aparecem como links ativos no menu para não gerar links quebrados.

## Validações realizadas

_A preencher conforme as páginas forem integradas._

- Links internos: 
- Navegação por teclado: 
- Celular (360 px) e desktop: 
- Lighthouse (nota e melhoria documentada): 
- Schema.org Validator / Teste de Resultados Enriquecidos: 
- Validador HTML do W3C: 

### Sobre o `robots.txt`

O arquivo `robots.txt` está no repositório apenas como exemplo didático. No GitHub Pages de projeto o site fica em `/mare-alta-logistica/`, e os buscadores só leem o `robots.txt` da raiz do domínio (`leonardosouza.dev/robots.txt`). Por isso, ele não controla o rastreamento deste site.

## Link de demonstração

[Visualizar no GitHub Pages](https://leonardosouza.dev/mare-alta-logistica/)

O GitHub Pages desta conta usa domínio próprio: o endereço `https://leonardosf98.github.io/mare-alta-logistica/` redireciona para `https://leonardosouza.dev/mare-alta-logistica/`. Por isso as URLs canônicas, o Open Graph e o sitemap usam o domínio próprio.

## Repositório

[GitHub](https://github.com/leonardosf98/mare-alta-logistica)
