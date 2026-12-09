import { test, expect } from '@playwright/test';
test('handles a stubbed catalog response', async ({ page }) => {
  await page.route('**/portfolio-demo/catalog', route => route.fulfill({
    status: 200, contentType: 'application/json', body: JSON.stringify({ items: [{ id: 1, name: 'Backpack' }] }),
  }));
  await page.goto('https://example.com/portfolio-demo/catalog');
  await expect(page.locator('body')).toContainText('Backpack');
});
