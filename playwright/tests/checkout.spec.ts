import { test, expect } from '@playwright/test'; // Importa executor e asserções.
test('standard user completes checkout', async ({ page }) => { // Exercita jornada de compra.
  await page.goto('/'); // Abre a loja.
  await page.getByPlaceholder('Username').fill('standard_user'); // Usa conta pública de demonstração.
  await page.getByPlaceholder('Password').fill('secret_sauce'); // Usa senha pública de demonstração.
  await page.getByRole('button', { name: 'Login' }).click(); // Autentica.
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click(); // Adiciona produto.
  await page.locator('[data-test="shopping-cart-link"]').click(); // Abre carrinho.
  await page.getByRole('button', { name: 'Checkout' }).click(); // Inicia compra.
  await page.getByPlaceholder('First Name').fill('QA'); // Preenche nome fictício.
  await page.getByPlaceholder('Last Name').fill('Demo'); // Preenche sobrenome fictício.
  await page.getByPlaceholder('Zip/Postal Code').fill('12345'); // Preenche CEP fictício.
  await page.getByRole('button', { name: 'Continue' }).click(); // Avança.
  await page.getByRole('button', { name: 'Finish' }).click(); // Conclui compra.
  await expect(page.getByText('Thank you for your order!')).toBeVisible(); // Confirma resultado.
}); // Encerra cenário.
