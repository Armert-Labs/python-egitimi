import { test, expect } from '@playwright/test';
test('PyCell kodu çalıştırır ve çıktı gösterir', async ({ page }) => {
  await page.goto('/test/cell/');
  await page.getByRole('button', { name: '▶ Çalıştır' }).click();
  await expect(page.locator('[data-pyog-output]')).toContainText('42', { timeout: 60000 });
});
