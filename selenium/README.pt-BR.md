# Selenium WebDriver — exemplos de regressão Web

[English](README.md) | [Portfólio](../README.pt-BR.md)

Suíte independente com Selenium 4 e JavaScript para demonstrar **login positivo e negativo** no site público de treinamento [SauceDemo](https://www.saucedemo.com/). Utiliza o executor nativo do Node.js, Page Object Model, esperas explícitas, sessões isoladas no Chrome e screenshots em caso de falha. O escopo é ilustrativo e **não representa cobertura completa** da aplicação.

## Executar localmente

Requer **Node.js 24+**, Google Chrome e acesso ao SauceDemo:

```bash
cd selenium
npm install
npm test
```

O Selenium Manager identifica o driver automaticamente. A execução é headless por padrão; use `SELENIUM_HEADLESS=false npm test` para acompanhar a janela do navegador. A variável `SELENIUM_BASE_URL` permite configurar um ambiente compatível.

## Integração contínua

O job `selenium` no [GitHub Actions](../.github/workflows/quality.yml) executa os dois testes e publica screenshots da pasta `selenium/reports/` caso algum cenário falhe. Como o alvo é um serviço público externo, problemas de rede ou mudanças no site podem causar falhas: consulte os logs e evidências antes de classificá-las como defeitos do produto.

## Cenários

| Cenário | Validação |
|---|---|
| Login válido | A tela de inventário é exibida, com título `Products` |
| Usuário bloqueado | A mensagem esperada contém `locked out` |

Código: [suíte](tests/login.test.js) e [Page Object de login](pages/login.page.js).
