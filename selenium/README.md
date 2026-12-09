# Selenium WebDriver — Web regression examples

[Português (BR)](README.pt-BR.md) | [Portfolio](../README.md)

A separate Selenium 4 + JavaScript suite demonstrating **positive and negative login scenarios** against the public [SauceDemo](https://www.saucedemo.com/) practice site. Uses the native Node.js test runner, Page Object Model, explicit waits, isolated Chrome sessions and failure screenshots. This is a small illustrative smoke/regression subset, **not full application coverage**.

## Run locally

Requires **Node.js 24+**, Google Chrome and access to SauceDemo:

```bash
cd selenium
npm install
npm test
```

Selenium Manager handles browser-driver discovery automatically. The suite is headless by default. Use `SELENIUM_HEADLESS=false npm test` to observe Chrome locally. Set `SELENIUM_BASE_URL` to target a compatible test environment.

## Automated checks

The `selenium` job in [GitHub Actions](../.github/workflows/quality.yml) executes both tests and uploads screenshots from `selenium/reports/` if a scenario fails. These tests depend on an external public demo service, so failures can be caused by connectivity or service changes; examine logs and screenshots before classifying a product defect.

## Scenarios

| Scenario | Validation |
|---|---|
| Valid login | Inventory page appears and title is `Products` |
| Locked-out user | Appropriate `locked out` message appears |

Implementation: [test suite](tests/login.test.js) and [Login Page Object](pages/login.page.js).
