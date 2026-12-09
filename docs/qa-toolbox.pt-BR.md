# Caixa de ferramentas de QA — tecnologias, práticas e evidências

[English](qa-toolbox.md) | **Português (BR)** | [Voltar ao portfólio](../README.pt-BR.md)

Inspirada no **índice por categorias** do [Awesome QA](https://github.com/awelist/awesome-qa), esta página organiza tecnologias, referências e possibilidades de evolução do meu portfólio. **Listar uma ferramenta não significa que ela esteja implementada neste projeto.**

**Legenda:** **Implementado** = exemplo verificável no repositório; **Experiência profissional / estudo** = faz parte da minha trajetória, mas não possui exemplo aqui; **Explorar** = possibilidade futura, ainda não implementada.

## Índice
- [API e contratos](#api-e-contratos)
- [Automação Web](#automação-web)
- [Performance](#performance)
- [Testes mobile](#testes-mobile)
- [CI/CD e ambientes](#cicd-e-ambientes)
- [Segurança e acessibilidade](#segurança-e-acessibilidade)
- [Estratégia e gestão de testes](#estratégia-e-gestão-de-testes)
- [IA aplicada a QA](#ia-aplicada-a-qa)

## API e contratos

| Ferramenta / prática | Situação | Evidência ou referência |
|---|---|---|
| [Cypress](https://www.cypress.io/) para APIs REST | **Implementado** | [Suítes de API](../cypress/api/) e [ciclo de usuários](../cypress/api/lifecycle.cy.js) |
| Validação estrutural de respostas | **Implementado (contrato parcial)** | [Campos e tipos de produtos](../cypress/api/contract.cy.js) |
| [Postman](https://www.postman.com/) e [Swagger](https://swagger.io/) | Experiência profissional / estudo | [Referência ServeRest](serverest.md) |
| [Pact](https://pact.io/) | Experiência profissional / estudo | Contract testing consumer-driven **não implementado** aqui |
| OpenAPI / JSON Schema | Explorar | Validar schemas completos conforme contrato oficial |

## Automação Web

| Ferramenta / prática | Situação | Evidência ou referência |
|---|---|---|
| [Playwright](https://playwright.dev/) e TypeScript | **Implementado** | [Testes Web](../playwright/tests/) |
| [Selenium WebDriver](https://www.selenium.dev/) e JavaScript | **Implementado** | [Cenários de regressão de login](../selenium/tests/login.test.js) e [guia de execução](../selenium/README.pt-BR.md) |
| Page Object Model | **Implementado no login** | [Page Object](../playwright/pages/login.page.ts) |
| Cross-browser | **Implementado** | [Chromium e Firefox](../playwright/playwright.config.ts) |
| Stub e interceptação de rede | **Exemplo isolado** | [Endpoint sintético](../playwright/tests/network.spec.ts) |
| Cypress para testes de interface | Explorar | Neste projeto Cypress cobre **API**, não interface |

## Performance

| Ferramenta / prática | Situação | Evidência ou referência |
|---|---|---|
| [k6](https://grafana.com/oss/k6/) | **Implementado** | [Perfis smoke, load e stress](../performance/serverest.js); apenas **smoke** executado no CI |
| [JMeter](https://jmeter.apache.org/) | Experiência profissional / estudo | Sem script no repositório |
| [Locust](https://locust.io/) | Experiência profissional / estudo | Sem script no repositório |

Os thresholds são ilustrativos, e a carga é aplicada somente sobre uma instância local isolada do ServeRest.

## Testes mobile

| Ferramenta / prática | Situação | Evidência ou referência |
|---|---|---|
| Testes manuais Android e iOS | Experiência profissional / estudo | Sem projeto executável aqui |
| [Appium](https://appium.io/) | Explorar | Futuro exemplo de automação mobile |
| [Espresso](https://developer.android.com/training/testing/espresso) / [XCUITest](https://developer.apple.com/documentation/xctest) | Explorar | Referências específicas das plataformas |

## CI/CD e ambientes

| Ferramenta / prática | Situação | Evidência ou referência |
|---|---|---|
| [GitHub Actions](https://github.com/features/actions) | **Implementado** | [Workflow](../.github/workflows/quality.yml) e [execuções reais](https://github.com/OscarRaphael/qa-engineering-portfolio/actions) |
| [Docker](https://www.docker.com/) | **Implementado** | Container isolado do ServeRest no workflow |
| [npm audit](https://docs.npmjs.com/cli/commands/npm-audit) | **Implementado** | Auditoria de dependências no CI |
| [Jenkins](https://www.jenkins.io/) / [Tekton](https://tekton.dev/) | Experiência profissional / estudo | Não configurados no projeto |

## Segurança e acessibilidade

| Ferramenta / prática | Situação | Evidência ou referência |
|---|---|---|
| Auditoria de dependências | **Implementado** | [Workflow](../.github/workflows/quality.yml) |
| [OWASP ZAP](https://www.zaproxy.org/) | Explorar | Sem automação DAST |
| [axe-core](https://github.com/dequelabs/axe-core) / [Pa11y](https://pa11y.org/) | Explorar | Sem automação de acessibilidade |
| [WCAG](https://www.w3.org/WAI/standards-guidelines/wcag/) | Referência | Requisitos de acessibilidade |

Auditoria de dependências não equivale a pentest; asserções parciais de JSON não equivalem a uma suíte completa de contratos.

## Estratégia e gestão de testes

| Ferramenta / prática | Situação | Evidência ou referência |
|---|---|---|
| Testes baseados em riscos e rastreabilidade | **Documentado** | [Estratégia](test-strategy.md) |
| Modelagem de casos de teste | **Documentado** | [Casos de teste](test-cases.md) |
| Testes exploratórios | **Planejados** | [Charters](test-strategy.md); sessões ainda não reportadas como executadas |
| [Jira](https://www.atlassian.com/software/jira) | Experiência profissional / estudo | Sem integração aqui |
| [Ministry of Testing](https://www.ministryoftesting.com/) | Referência | Comunidade e materiais |

## IA aplicada a QA

| Prática | Situação | Evidência ou referência |
|---|---|---|
| Diretrizes de IA com revisão humana | **Documentado** | [Guia de IA](ai-assisted-testing.md) e [AGENTS.md](../AGENTS.md) |
| Agentes autônomos em CI | Explorar | Não implementado |

Veja o [roadmap](roadmap.pt-BR.md) para as evoluções pretendidas.

**Créditos:** O índice por categorias foi inspirado no [awelist/awesome-qa](https://github.com/awelist/awesome-qa). Esta página descreve o status do meu próprio portfólio e não é uma cópia ou um fork da lista externa.
