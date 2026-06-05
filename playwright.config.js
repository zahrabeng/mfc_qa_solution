import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  retries: 1,
  reporter: [['html'], ['list']],
  use: {
    baseURL: 'https://www.myfinanceclub.com',
    actionTimeout: 10000,
    screenshot: 'only-on-failure',
    video: 'on-first-retry',
    slowMo: 50000, //for presentation purposes
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
