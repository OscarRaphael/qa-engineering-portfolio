import { test, expect } from '@playwright/test'; // Importa executor e asserções.
test('handles a stubbed catalog response', async ({ page }) => { // Demonstra isolamento de uma dependência HTTP.
  await page.route('**/portfolio-demo/catalog', route => route.fulfill({ // Intercepta endpoint sintético, não uma API real do SauceDemo.
    status: 200, contentType: 'application/json', body: JSON.stringify({ items: [{ id: 1, name: 'Backpack' }] }), // Define resposta controlada.
  })); // Encerra interceptação.
  await page.goto('https://example.com/portfolio-demo/catalog'); // Solicita recurso interceptado.
  await expect(page.locator('body')).toContainText('Backpack'); // Confirma conteúdo entregue pelo stub.
}); // Encerra cenário.
