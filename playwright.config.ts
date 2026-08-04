import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  // Folder containing test files
  testDir: './tests',

  // Maximum time allowed for each test
  timeout: 30 * 1000,

  // Run tests in parallel
  fullyParallel: true,

  // Prevent accidentally committing test.only()
  forbidOnly: !!process.env.CI,

  // Retry failed tests once
  retries: 1,

  // Use one worker in CI, otherwise use the default
  workers: process.env.CI ? 1 : undefined,  

  // HTML report
  reporter: 'html',

  // Shared settings for all browsers
  use: {
    // Base URL
    baseURL: 'https://www.saucedemo.com',

    // Take screenshot only if the test fails
    screenshot: 'only-on-failure',

    // Keep video only if the test fails
    video: 'retain-on-failure',

    // Collect trace on the first retry
    trace: 'on-first-retry',
  },

  // Browser projects
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },

    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
      },
    },

    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
      },
    },
  ],

  // Run your local dev server before starting tests
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});