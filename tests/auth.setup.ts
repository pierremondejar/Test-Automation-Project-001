import { test as setup, expect } from '@playwright/test';

setup('Authenticate', async ({ page }) => {
  const email = process.env.VALID_USER_EMAIL;
  const password = process.env.VALID_USER_PASSWORD;
  const baseURL = process.env.BASE_URL;

  await page.goto(baseURL + '/login');
  await page.getByTestId('login-email-input').fill(email);
  await page.getByTestId('login-password-input').fill(password);
  await page.getByTestId('login-submit-button').click();

  await page.context().storageState({
    path: 'playwright/.auth/user.json',
    indexedDB: true,
  });
});