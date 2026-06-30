import { test, expect } from '@playwright/test';
// Mekatronik domain çekirdek vaadi: scipy mühendislik hücreleri tarayıcıda CANLI koşar.
test('scipy.fft hücresi tarayıcıda çalışır ve frekans çıktısı verir', async ({ page }) => {
  await page.goto('/49-scipy-muhendislik/fft-frekans/');
  await page.getByRole('button', { name: '▶ Çalıştır' }).first().click();
  // scipy wheel'i ilk kullanımda yüklenir (büyük) → cömert timeout
  await expect(page.locator('[data-pyog-output]').first()).toContainText('genlik', { timeout: 150000 });
});
