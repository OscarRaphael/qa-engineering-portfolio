const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { Builder, Browser, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const { LoginPage } = require('../pages/login.page');

async function createDriver() {
  const options = new chrome.Options();
  if (process.env.SELENIUM_HEADLESS !== 'false') options.addArguments('--headless=new');
  options.addArguments('--window-size=1365,900', '--no-sandbox', '--disable-dev-shm-usage');
  return new Builder().forBrowser(Browser.CHROME).setChromeOptions(options).build();
}

async function runScenario(t, scenario, execute) {
  const driver = await createDriver();
  try {
    await execute(driver);
  } catch (error) {
    const directory = path.join(__dirname, '..', 'reports');
    await fs.mkdir(directory, { recursive: true });
    try {
      const screenshot = await driver.takeScreenshot();
      await fs.writeFile(path.join(directory, scenario + '.png'), screenshot, 'base64');
    } catch (captureError) {
      console.error('Screenshot indisponível:', captureError.message);
    }
    throw error;
  } finally {
    await driver.quit();
  }
}

test('login válido apresenta o inventário', { timeout: 60000 }, async (t) => {
  await runScenario(t, 'login-valido', async (driver) => {
    const login = new LoginPage(driver);
    await login.open();
    await login.signIn('standard_user', 'secret_sauce');
    await driver.wait(until.urlContains('/inventory.html'), 10000);
    const title = await driver.findElement({ css: '[data-test="title"]' }).getText();
    assert.equal(title, 'Products');
  });
});

test('usuário bloqueado apresenta mensagem de erro', { timeout: 60000 }, async (t) => {
  await runScenario(t, 'usuario-bloqueado', async (driver) => {
    const login = new LoginPage(driver);
    await login.open();
    await login.signIn('locked_out_user', 'secret_sauce');
    const message = await login.errorMessage();
    assert.match(message, /locked out/i);
  });
});
