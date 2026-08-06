import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '.env') });

const baseURL = process.env.BASE_URL ?? 'https://demo.realworld.show';
const apiBaseURL = process.env.API_BASE_URL ?? 'https://api.realworld.show/api';

export default defineConfig({
  testDir: './specs',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1,
  // Keep concurrency modest — the public demo API can rate-limit aggressive parallel traffic.
  workers: process.env.CI ? 2 : 4,
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
  ],
  timeout: 45_000,
  expect: {
    timeout: 10_000,
  },
  use: {
    baseURL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    extraHTTPHeaders: {
      Accept: 'application/json',
    },
  },
  projects: [
    {
      name: 'ui-chromium',
      testMatch: /specs[\\/]ui[\\/].*\.spec\.ts/,
      use: {
        ...devices['Desktop Chrome'],
        baseURL,
      },
    },
    {
      name: 'api',
      testMatch: /specs[\\/]api[\\/].*\.spec\.ts/,
      use: {
        baseURL: apiBaseURL,
      },
    },
  ],
});
