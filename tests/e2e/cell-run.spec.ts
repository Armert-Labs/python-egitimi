import { test, expect } from '@playwright/test';
test('PyCell kodu çalıştırır ve stdout gösterir', async ({ page }) => {
  await page.goto('/01-baslangic/ilk-program/');
  await page.getByRole('button', { name: '▶ Çalıştır' }).first().click();
  await expect(page.locator('[data-pyog-output]').first()).toContainText('Merhaba, dünya!', { timeout: 60000 });
});
