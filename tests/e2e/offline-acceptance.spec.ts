import { test, expect } from '@playwright/test';
test('offline: SW kurulduktan sonra ağ kapalıyken hücre çalışır', async ({ page, context }) => {
  await page.goto('/02-temeller/ilk-grafik/');
  // SW + Pyodide precache için ilk çalıştırma (online)
  await page.getByRole('button', { name: '▶ Çalıştır' }).first().click();
  await expect(page.locator('[data-pyog-figures] img').first()).toBeVisible({ timeout: 120000 });
  // Service worker aktif olana kadar bekle
  await page.waitForFunction(() => navigator.serviceWorker?.controller != null, { timeout: 30000 });
  // HTML sayfalar runtime-cache (StaleWhileRevalidate) ile saklanır: sayfa ancak SW
  // KONTROL EDERKEN getirilince cache'lenir. İlk yük SW kurulmadan geldiği için, SW
  // aktifleştikten sonra bir kez online reload edip sayfayı 'pages' cache'ine alıyoruz.
  await page.reload();
  await page.waitForFunction(() => navigator.serviceWorker?.controller != null, { timeout: 30000 });
  // Ağı kapat, yeniden yükle, tekrar çalıştır
  await context.setOffline(true);
  await page.reload();
  await page.getByRole('button', { name: '▶ Çalıştır' }).first().click();
  await expect(page.locator('[data-pyog-figures] img').first()).toBeVisible({ timeout: 120000 });
});
