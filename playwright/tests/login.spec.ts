import { test, expect } from '@playwright/test'; // Importa testes.
import { LoginPage } from '../pages/login.page'; // Importa objeto de página.
test('locked user cannot log in', async ({page}) => { // Valida bloqueio.
  await new LoginPage(page).login('locked_out_user','secret_sauce'); // Usa conta de demonstração.
  await expect(page.locator('[data-test="error"]')).toContainText('locked out'); // Confirma mensagem.
}); // Encerra teste.
