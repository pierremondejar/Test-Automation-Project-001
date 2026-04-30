import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';

// Load local env variables
//dotenv.config();

/**
 * @see https://playwright.dev/docs/test-configuration
 */

export default defineConfig({

  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 3 : 3,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 4 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    ['line'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['allure-playwright', {
      outputFolder: 'allure-results',
      detail: true,
      suiteTitle: false,
    }],
  ],

  use: {
    baseURL: process.env.BASE_URL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'setup',
      testMatch: /.*\.setup\.ts/,
    },
 
    {
      name: 'chromium',
      //grepInvert: /@noauth/, // optional filter
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'playwright/.auth/user.json',
        viewport: { width: 1512, height: 982 },
      },
      dependencies: ['setup'],
    },

    {
      name: 'firefox',
      //grepInvert: /@noauth/, // optional filter
      use: { 
        ...devices['Desktop Firefox'],
        storageState: 'playwright/.auth/user.json',
        viewport: { width: 1512, height: 982 },
      },
      dependencies: ['setup'],
    },

    {
      name: 'webkit',
      //grepInvert: /@noauth/, // optional filter
      use: {
        ...devices['Desktop Safari'],
        storageState: 'playwright/.auth/user.json',
        viewport: { width: 1512, height: 982 },
      },
      dependencies: ['setup'],
      
    },


    // {
    //   name: 'public',
    //   grep: /@noauth/,
    //   use: {
    //     storageState: undefined, // explicitly no auth
    //   },
    //   testMatch: /.*\.spec\.ts/,
      
    // },
    
    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: [
  //   {
  //     command: 'npm run start',
  //     url: 'http://127.0.0.1:3000',
  //     reuseExistingServer: !process.env.CI,
  //   },
  // ],
});
