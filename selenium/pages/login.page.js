const { By, until } = require('selenium-webdriver'); // Importa seletores e esperas explícitas do Selenium.

class LoginPage { // Encapsula elementos e ações da página de login.
  constructor(driver) { // Recebe a instância do navegador utilizada pelo teste.
    this.driver = driver; // Mantém a referência do WebDriver.
  } // Encerra o construtor.

  async open() { // Abre a página inicial configurável da aplicação.
    await this.driver.get(process.env.SELENIUM_BASE_URL || 'https://www.saucedemo.com/'); // Acessa o ambiente de demonstração.
  } // Encerra a navegação.

  async signIn(username, password) { // Preenche as credenciais e realiza a tentativa de login.
    const userField = await this.driver.wait(until.elementLocated(By.id('user-name')), 10000); // Aguarda o campo de usuário existir.
    await userField.sendKeys(username); // Informa o usuário do cenário.
    await this.driver.findElement(By.id('password')).sendKeys(password); // Informa a senha do cenário.
    await this.driver.findElement(By.id('login-button')).click(); // Aciona o botão de entrada.
  } // Encerra a operação de login.

  async errorMessage() { // Retorna a mensagem visível de erro de autenticação.
    const error = await this.driver.wait(until.elementLocated(By.css('[data-test="error"]')), 10000); // Aguarda o alerta aparecer.
    await this.driver.wait(until.elementIsVisible(error), 10000); // Confirma que o alerta está visível.
    return error.getText(); // Lê a mensagem apresentada ao usuário.
  } // Encerra a consulta ao alerta.
} // Encerra a classe da página.

module.exports = { LoginPage }; // Disponibiliza o Page Object aos testes.
