import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30000,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  
  reporter: [
    ['html', { outputFolder: 'playwright-report' }],
    ['list']
  ],

  use: {
    trace: 'retain-on-failure',
  },

  projects: [
    {
      name: 'API Tests',
      testMatch: 'api/**/*.spec.js',
      use: {
        baseURL: 'http://localhost:56793/',
        extraHTTPHeaders: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
      },
    },
    {
      name: 'UI Tests - Chromium',
      testMatch: 'ui/**/*.spec.js',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: 'http://localhost:5173/', // Ajusta al puerto de tu frontend
      },
    },
    {
      name: 'UI Tests - Mobile',
      testMatch: 'ui/**/*.spec.js',
      use: {
        ...devices['iPhone 12'],
        baseURL: 'http://localhost:5173/', // Ajusta al puerto de tu frontend
      },
    },
  ],
});
