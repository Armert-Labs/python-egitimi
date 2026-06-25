import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 90000,
  webServer: { command: 'npm run build && npm run serve', url: 'http://localhost:4321', timeout: 180000, reuseExistingServer: !process.env.CI },
  use: { baseURL: 'http://localhost:4321' },
});
