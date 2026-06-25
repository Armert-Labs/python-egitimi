import { test, expect } from '@playwright/test';
test('değişken alıştırması doğru çözümle ✅', async ({ page }) => {
  await page.goto('/02-temeller/degiskenler/');
  const ed = page.locator('.pyog-ex .cm-content').first();
  await ed.click(); await page.keyboard.press('Control+A');
  await page.keyboard.type('yaricap = 5\nalan = 3.14 * yaricap * yaricap');
  await page.getByRole('button', { name: 'Kontrol Et' }).click();
  await expect(page.locator('[data-pyog-result]').first()).toContainText('✅', { timeout: 60000 });
});
test('matplotlib figürü gösterilir', async ({ page }) => {
  await page.goto('/02-temeller/ilk-grafik/');
  await page.getByRole('button', { name: '▶ Çalıştır' }).first().click();
  await expect(page.locator('[data-pyog-figures] img')).toBeVisible({ timeout: 90000 });
});
