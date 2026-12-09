# Portfólio de Engenharia de Qualidade (QA)

[![Quality checks](https://github.com/OscarRaphael/qa-engineering-portfolio/actions/workflows/quality.yml/badge.svg?branch=main)](https://github.com/OscarRaphael/qa-engineering-portfolio/actions/workflows/quality.yml) ![Cypress](https://img.shields.io/badge/API-Cypress-17202C) ![Playwright](https://img.shields.io/badge/Web-Playwright-2EAD33) ![Selenium](https://img.shields.io/badge/Web-Selenium-43B02A) ![k6](https://img.shields.io/badge/Performance-k6-7D64FF)

**Português (BR)** | [English](README.md)

## Sobre mim

Sou QA Engineer com 7 anos de experiência em testes de aplicações Web, Mobile, APIs e microsserviços. Sou formado em Sistemas de Informação e pós-graduado em Testes Ágeis.

## Explore o portfólio

Este é um **portfólio de engenharia de qualidade com testes executáveis**, não apenas uma relação de ferramentas. Comece pelos projetos e depois consulte o catálogo organizado por áreas, inspirado no [Awesome QA](https://github.com/awelist/awesome-qa).

### Índice
- [Projetos](#projetos)
- [Ferramentas e referências de QA](#ferramentas-e-referências-de-qa)
- [Engenharia de qualidade](#engenharia-de-qualidade)
- [Como executar localmente](#como-executar-localmente)
- [Roadmap de evolução](#roadmap-de-evolução)
- [Contato](#contato)

### Ferramentas e referências de QA
Consulte o [catálogo de ferramentas por categorias](docs/qa-toolbox.pt-BR.md), incluindo API, Web, performance, mobile, CI/CD, segurança, acessibilidade, estratégia de testes e IA. Cada tecnologia possui uma classificação clara: **implementada no portfólio**, **experiência profissional / estudo** ou **a explorar**, com links para evidências quando disponíveis.

### Roadmap de evolução
Confira o [roadmap priorizado](docs/roadmap.pt-BR.md), com melhorias de cobertura e experimentos futuros. Itens planejados não são apresentados como concluídos.

## Projetos

| Camada | Ferramenta | Aplicação |
|---|---|---|
| API | Cypress | ServeRest |
| Web | Playwright / TypeScript | SauceDemo |
| Web | Selenium WebDriver / JavaScript | SauceDemo |
| Performance | k6 | ServeRest local |

## Como executar localmente

Utilize Node.js 22 para API e Playwright, Node.js 24+ para Selenium e Docker.

### Testes de API

Instale as dependências com `npm ci`. Inicie uma instância isolada do ServeRest:

```bash
docker run --rm -p 3000:3000 paulogoncalvesbh/serverest:latest
```

Configure a variável de ambiente `CYPRESS_BASE_URL` com o valor `http://localhost:3000` e execute `npm test`.

### Testes Web

```bash
cd playwright
npm install
npx playwright install
npx playwright test
```

### Testes Web com Selenium WebDriver

Requer Node.js 24+ e Chrome. Veja o [guia da suíte Selenium](selenium/README.pt-BR.md).

```bash
cd selenium
npm install
npm test
```

### Testes de performance

Instale o k6 e execute, na raiz do projeto:

```bash
k6 run performance/serverest.js
```

Utilize exclusivamente uma instância local isolada. Configure a variável `SCENARIO` como `load` ou `stress` para executar os respectivos perfis de carga e stress.

## Engenharia de qualidade

- [Referência do contrato da API](docs/serverest.md)
- [Estratégia baseada em riscos, rastreabilidade e testes exploratórios](docs/test-strategy.md)
- [Casos de teste](docs/test-cases.md)
- [Diretrizes para testes assistidos por IA](AGENTS.md)

Consulte as [execuções e relatórios do GitHub Actions](https://github.com/OscarRaphael/qa-engineering-portfolio/actions) para verificar os resultados reais de API, Web, smoke de performance e auditoria. A validação de contrato cobre campos e tipos da listagem de produtos; o stub Web utiliza um endpoint sintético para demonstrar interceptação de rede. Os limites de performance são ilustrativos e não representam SLAs de produção.

## Contato

[GitHub](https://github.com/OscarRaphael)

[LinkedIn](https://www.linkedin.com/in/oscar-raphael/)
