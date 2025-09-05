const { defineConfig, devices } = require('@playwright/test');
const config = require('./src/config/test-env.config.js');

module.exports = defineConfig({
  testDir: './tests/specs',
  timeout: 30000,
  expect: {
    timeout: 5000
  },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['html', { outputFolder: 'reports/html' }],
    ['json', { outputFolder: 'reports/json' }],
    ['line']
  ],
  use: {
    baseURL: config.baseUrl, // Use from config
    actionTimeout: 10000,
    navigationTimeout: 30000,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit', 
      use: { ...devices['Desktop Safari'] },
    }
  ],
});