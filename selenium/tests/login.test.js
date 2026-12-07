const test = require('node:test'); // Utiliza o executor de testes nativo do Node.js.
const assert = require('node:assert/strict'); // Fornece asserções estritas de resultados.
const fs = require('node:fs/promises'); // Permite salvar evidências de falhas.
const path = require('node:path'); // Manipula caminhos de arquivos com portabilidade.
const { Builder, Browser, until } = require('selenium-webdriver'); // Carrega WebDriver, navegador e esperas.
const chrome = require('selenium-webdriver/chrome'); // Configura a instância do Chrome.
const { LoginPage } = require('../pages/login.page'); // Reutiliza ações da página de login.

async function createDriver() { // Inicializa um navegador isolado para cada cenário.
  const options = new chrome.Options(); // Prepara as opções de execução do Chrome.
  if (process.env.SELENIUM_HEADLESS !== 'false') options.addArguments('--headless=new'); // Executa sem interface por padrão.
  options.addArguments('--window-size=1365,900', '--no-sandbox', '--disable-dev-shm-usage'); // Ajusta o navegador para ambientes de CI.
  return new Builder().forBrowser(Browser.CHROME).setChromeOptions(options).build(); // Usa o Selenium Manager para localizar o driver.
} // Encerra a criação do navegador.

async function runScenario(t, scenario, execute) { // Centraliza a preparação e limpeza dos cenários.
  const driver = await createDriver(); // Cria uma sessão isolada de navegador.
  try { // Inicia a execução protegida do cenário.
    await execute(driver); // Realiza os passos e as verificações solicitadas.
  } catch (error) { // Trata falhas para preservar evidências.
    const directory = path.join(__dirname, '..', 'reports'); // Define a pasta de screenshots.
    await fs.mkdir(directory, { recursive: true }); // Garante a existência da pasta.
    try { // Evita substituir a falha original se a captura falhar.
      const screenshot = await driver.takeScreenshot(); // Captura a tela no momento do erro.
      await fs.writeFile(path.join(directory, scenario + '.png'), screenshot, 'base64'); // Salva o screenshot em PNG.
    } catch (captureError) { // Reconhece problemas na coleta de evidências.
      console.error('Screenshot indisponível:', captureError.message); // Registra a falha secundária.
    } // Encerra o tratamento da captura.
    throw error; // Preserva a falha original do teste.
  } finally { // Garante limpeza mesmo quando uma asserção falha.
    await driver.quit(); // Fecha a sessão de navegador.
  } // Encerra o bloco de execução.
} // Encerra o executor de cenários.

test('login válido apresenta o inventário', { timeout: 60000 }, async (t) => { // Verifica o fluxo crítico de autenticação positiva.
  await runScenario(t, 'login-valido', async (driver) => { // Executa o cenário com isolamento.
    const login = new LoginPage(driver); // Inicializa o Page Object de login.
    await login.open(); // Acessa a aplicação.
    await login.signIn('standard_user', 'secret_sauce'); // Entra com a conta pública de demonstração.
    await driver.wait(until.urlContains('/inventory.html'), 10000); // Aguarda a navegação após autenticação.
    const title = await driver.findElement({ css: '[data-test="title"]' }).getText(); // Lê o título do inventário.
    assert.equal(title, 'Products'); // Confirma que a tela esperada foi carregada.
  }); // Encerra os passos do cenário positivo.
}); // Encerra o teste positivo.

test('usuário bloqueado apresenta mensagem de erro', { timeout: 60000 }, async (t) => { // Verifica a regra negativa de autenticação.
  await runScenario(t, 'usuario-bloqueado', async (driver) => { // Executa o cenário com uma nova sessão.
    const login = new LoginPage(driver); // Inicializa o Page Object.
    await login.open(); // Acessa a tela de login.
    await login.signIn('locked_out_user', 'secret_sauce'); // Informa a conta pública bloqueada.
    const message = await login.errorMessage(); // Aguarda e lê a mensagem de bloqueio.
    assert.match(message, /locked out/i); // Confirma que o bloqueio é comunicado ao usuário.
  }); // Encerra os passos do cenário negativo.
}); // Encerra o teste negativo.
