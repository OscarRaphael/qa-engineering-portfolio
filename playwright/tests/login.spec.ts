import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
test('locked user cannot log in', async ({page}) => {
  await new LoginPage(page).login('locked_out_user','secret_sauce');
  await expect(page.locator('[data-test="error"]')).toContainText('locked out');
});
