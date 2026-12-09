# QA Toolbox — Tools, practices and evidence

**English** | [Português (BR)](qa-toolbox.pt-BR.md) | [Back to portfolio](../README.md)

Inspired by the [Awesome QA](https://github.com/awelist/awesome-qa) **categorised index**, this page is a curated view of the QA tools and practices relevant to my career and this evolving repository. It is **not** a claim that every listed technology is implemented here.

**Status:** **Implemented** = verifiable in this repository; **Professional experience / study** = part of my background, without a project example here; **Explore** = future direction, not an existing implementation.

## Contents
- [API and contract testing](#api-and-contract-testing)
- [Web automation](#web-automation)
- [Performance](#performance)
- [Mobile testing](#mobile-testing)
- [CI/CD and environments](#cicd-and-environments)
- [Security and accessibility](#security-and-accessibility)
- [Test strategy and management](#test-strategy-and-management)
- [AI-assisted QA](#ai-assisted-qa)

## API and contract testing

| Tool / practice | Status | Demonstration or resource |
|---|---|---|
| [Cypress](https://www.cypress.io/) for REST APIs | **Implemented** | [API suites](../cypress/api/) and [user lifecycle](../cypress/api/lifecycle.cy.js) |
| HTTP response structure assertions | **Implemented (partial contract validation)** | [Product types and values](../cypress/api/contract.cy.js) |
| [Postman](https://www.postman.com/) and [Swagger](https://swagger.io/) | Professional experience / study | [ServeRest API reference](serverest.md) |
| [Pact](https://pact.io/) | Professional experience / study | Consumer-driven contracts are **not implemented** here |
| OpenAPI / JSON Schema validation | Explore | Future schema-level assertions using the official contract |

## Web automation

| Tool / practice | Status | Demonstration or resource |
|---|---|---|
| [Playwright](https://playwright.dev/) + TypeScript | **Implemented** | [Web suites](../playwright/tests/) |
| [Selenium WebDriver](https://www.selenium.dev/) + JavaScript | **Implemented** | [Login regression scenarios](../selenium/tests/login.test.js) and [execution guide](../selenium/README.md) |
| Page Object Model | **Implemented for login** | [Login page object](../playwright/pages/login.page.ts) |
| Cross-browser testing | **Implemented** | [Chromium and Firefox config](../playwright/playwright.config.ts) |
| Network stubbing | **Implemented as isolated demo** | [Synthetic endpoint example](../playwright/tests/network.spec.ts) |
| Cypress UI testing | Explore | The Cypress examples in this repository cover APIs, not the UI |

## Performance

| Tool / practice | Status | Demonstration or resource |
|---|---|---|
| [k6](https://grafana.com/oss/k6/) | **Implemented** | [Smoke / load / stress profiles](../performance/serverest.js) — **smoke** runs in CI |
| [JMeter](https://jmeter.apache.org/) | Professional experience / study | No script in this repository |
| [Locust](https://locust.io/) | Professional experience / study | No script in this repository |

k6 example thresholds are illustrative, not production SLAs; performance runs target an isolated local ServeRest instance.

## Mobile testing

| Tool / practice | Status | Demonstration or resource |
|---|---|---|
| Android and iOS manual testing | Professional experience / study | Not covered by executable examples |
| [Appium](https://appium.io/) | Explore | Potential mobile test project |
| [Espresso](https://developer.android.com/training/testing/espresso) / [XCUITest](https://developer.apple.com/documentation/xctest) | Explore | Platform-specific references |

## CI/CD and environments

| Tool / practice | Status | Demonstration or resource |
|---|---|---|
| [GitHub Actions](https://github.com/features/actions) | **Implemented** | [Workflow](../.github/workflows/quality.yml) and [actual runs](https://github.com/OscarRaphael/qa-engineering-portfolio/actions) |
| [Docker](https://www.docker.com/) | **Implemented** | Isolated ServeRest container started in the CI workflow |
| [npm audit](https://docs.npmjs.com/cli/commands/npm-audit) | **Implemented** | Dependency audit job in CI |
| [Jenkins](https://www.jenkins.io/) / [Tekton](https://tekton.dev/) | Professional experience / study | Not configured in this repository |

## Security and accessibility

| Tool / practice | Status | Demonstration or resource |
|---|---|---|
| Dependency security auditing | **Implemented** | [GitHub Actions workflow](../.github/workflows/quality.yml) |
| [OWASP ZAP](https://www.zaproxy.org/) | Explore | No DAST suite yet |
| [axe-core](https://github.com/dequelabs/axe-core) / [Pa11y](https://pa11y.org/) | Explore | No accessibility automation yet |
| [WCAG](https://www.w3.org/WAI/standards-guidelines/wcag/) | Reference | Accessibility requirements |

Dependency auditing is not penetration testing; partial JSON structure assertions are not a full consumer-driven contract suite.

## Test strategy and management

| Tool / practice | Status | Demonstration or resource |
|---|---|---|
| Risk-based testing and traceability | **Documented** | [Test strategy](test-strategy.md) |
| Test-case design | **Documented** | [Test cases](test-cases.md) |
| Exploratory sessions | **Planned** | [Exploratory charters](test-strategy.md); not presented as executed |
| [Jira](https://www.atlassian.com/software/jira) | Professional experience / study | No integration here |
| [Ministry of Testing](https://www.ministryoftesting.com/) | Reference | Learning resources and QA community |

## AI-assisted QA

| Practice | Status | Demonstration or resource |
|---|---|---|
| Human-reviewed AI testing guidelines | **Documented** | [AI guidelines](ai-assisted-testing.md) and [AGENTS.md](../AGENTS.md) |
| Autonomous test agents in CI | Explore | Not implemented |

See the [roadmap](roadmap.md) for proposed next steps.

**Attribution:** The navigable category structure was inspired by [awelist/awesome-qa](https://github.com/awelist/awesome-qa). This page describes this portfolio's own implementation status; it is not a fork or a copy of the external list.
