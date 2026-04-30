import { test as setup, expect } from '@playwright/test';
import { users } from '@datafactory/users';

setup('Authenticate', async ({ page }) => {
  // const email = users.credentials.validEmail;
  // const password = users.credentials.validPassword;
  // const baseURL = 'https://storedemo.testdino.com'
  const email = process.env.VALID_USER_EMAIL;
  const password = process.env.VALID_USER_PASSWORD;
  const baseURL = process.env.BASE_URL;

  await page.goto(baseURL + '/login');
  await page.getByTestId('login-email-input').fill(email);
  await page.getByTestId('login-password-input').fill(password);
  await page.getByTestId('login-submit-button').click();

  await page.waitForLoadState('networkidle');
  //await expect(page).not.toHaveURL(/\/login$/);

  await page.context().storageState({
    path: 'playwright/.auth/user.json',
    indexedDB: true,
  });
});