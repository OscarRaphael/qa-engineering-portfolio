const { By, until } = require('selenium-webdriver');

class LoginPage {
  constructor(driver) {
    this.driver = driver;
  }

  async open() {
    await this.driver.get(process.env.SELENIUM_BASE_URL || 'https://www.saucedemo.com/');
  }

  async signIn(username, password) {
    const userField = await this.driver.wait(until.elementLocated(By.id('user-name')), 10000);
    await userField.sendKeys(username);
    await this.driver.findElement(By.id('password')).sendKeys(password);
    await this.driver.findElement(By.id('login-button')).click();
  }

  async errorMessage() {
    const error = await this.driver.wait(until.elementLocated(By.css('[data-test="error"]')), 10000);
    await this.driver.wait(until.elementIsVisible(error), 10000);
    return error.getText();
  }
}

module.exports = { LoginPage };
