# Portfólio de Engenharia de Qualidade (QA)

**Português (BR)** | [English](README.md)

## Sobre mim

Sou QA Engineer com 7 anos de experiência em testes de aplicações Web, Mobile, APIs e microsserviços. Sou formado em Sistemas de Informação e pós-graduado em Testes Ágeis.

## Projetos

| Camada | Ferramenta | Aplicação |
|---|---|---|
| API | Cypress | ServeRest |
| Web | Playwright / TypeScript | SauceDemo |
| Performance | k6 | ServeRest local |

## Como executar localmente

Utilize Node.js 22 e Docker.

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

A configuração de CI e os resultados dos testes ainda precisam ser validados antes de declarar uma execução bem-sucedida. Os limites de performance são ilustrativos e não representam SLAs de produção.

## Contato

[GitHub](https://github.com/OscarRaphael)
