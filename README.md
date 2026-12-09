# QA Engineering Portfolio

[![Quality checks](https://github.com/OscarRaphael/qa-engineering-portfolio/actions/workflows/quality.yml/badge.svg?branch=main)](https://github.com/OscarRaphael/qa-engineering-portfolio/actions/workflows/quality.yml) ![Cypress](https://img.shields.io/badge/API-Cypress-17202C) ![Playwright](https://img.shields.io/badge/Web-Playwright-2EAD33) ![Selenium](https://img.shields.io/badge/Web-Selenium-43B02A) ![k6](https://img.shields.io/badge/Performance-k6-7D64FF)

**English** | [Português (BR)](README.pt-BR.md)

QA Engineer with 7 years of experience in Web, Mobile, API and microservices testing. Bachelor's degree in Information Systems and postgraduate specialization in Agile Testing.

## Explore this portfolio

This is an **executable QA engineering portfolio**, not merely a list of tools. Explore the working examples first, then browse the categorized toolbox inspired by [Awesome QA](https://github.com/awelist/awesome-qa).

### Contents
- [Projects](#projects)
- [QA toolbox and learning resources](#qa-toolbox-and-learning-resources)
- [Quality engineering](#quality-engineering)
- [Run locally](#run-locally)
- [Evolution roadmap](#evolution-roadmap)
- [Contact](#contact)

### QA toolbox and learning resources
Browse the [categorized QA toolbox](docs/qa-toolbox.md) for API, Web, performance, mobile, CI/CD, security, accessibility, testing strategy and AI-assisted QA. Each item is explicitly labeled as **implemented here**, **professional experience / study**, or **planned**, with evidence links where available.

### Evolution roadmap
See the [prioritized roadmap](docs/roadmap.md) for planned coverage improvements and future experiments. Planned items are not represented as completed work.

## Projects
| Layer | Tool | Target |
|---|---|---|
| API | Cypress | ServeRest |
| Web | Playwright / TypeScript | SauceDemo |
| Web | Selenium WebDriver / JavaScript | SauceDemo |
| Performance | k6 | Local ServeRest |

## Run locally
Use Node.js 22 for the API and Playwright suites, Node.js 24+ for Selenium, and Docker for the isolated API service. Install API dependencies with `npm ci`. Start an isolated ServeRest instance with `docker run --rm -p 3000:3000 paulogoncalvesbh/serverest:latest`.
Run `npm test` (set `CYPRESS_BASE_URL=http://localhost:3000` to use the local instance).
For Playwright Web tests: `cd playwright && npm install && npx playwright install && npx playwright test`.
For Selenium WebDriver Web tests: `cd selenium && npm install && npm test` (Node.js 24+, Chrome; see the [Selenium guide](selenium/README.md)).
For performance: install k6 and run `k6 run performance/serverest.js` against your own local instance. Set SCENARIO=load or SCENARIO=stress for larger runs.

## Quality engineering
- [API contract reference](docs/serverest.md)
- [Risk-based strategy, traceability and exploratory testing](docs/test-strategy.md)
- [AI-assisted testing guidelines](AGENTS.md)

See [GitHub Actions runs and reports](https://github.com/OscarRaphael/qa-engineering-portfolio/actions) for actual API, Web, performance smoke and audit results. Contract checks cover product-list fields and types; the Web stub uses a synthetic endpoint to demonstrate network interception. Performance thresholds are illustrative, not production SLAs.

## Contact
[GitHub](https://github.com/OscarRaphael)
[Linkedin](https://www.linkedin.com/in/oscar-raphael/)
