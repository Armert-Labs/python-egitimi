import { test, expect } from '@playwright/test';
test('yanlış çözüm ❌, doğru çözüm ✅', async ({ page }) => {
  await page.goto('/test/ex/');
  const ed = page.locator('.cm-content');
  await ed.click(); await page.keyboard.press('Control+A'); await page.keyboard.type('def topla(a, b):\n    return a - b');
  await page.getByRole('button', { name: 'Kontrol Et' }).click();
  await expect(page.locator('[data-pyog-result]')).toContainText('❌', { timeout: 60000 });
  await ed.click(); await page.keyboard.press('Control+A'); await page.keyboard.type('def topla(a, b):\n    return a + b');
  await page.getByRole('button', { name: 'Kontrol Et' }).click();
  await expect(page.locator('[data-pyog-result]')).toContainText('✅', { timeout: 60000 });
});
