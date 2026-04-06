import { test as setup, expect } from '@playwright/test';
import { users } from '@datafactory/users';

setup('Authenticate', async ({ page }) => {
  const email = users.credentials.validEmail;
  const password = users.credentials.validPassword;

  await page.goto('https://storedemo.testdino.com/login');
  await page.getByTestId('login-email-input').fill(email);
  await page.getByTestId('login-password-input').fill(password);
  await page.getByTestId('login-submit-button').click();

  await page.waitForLoadState('networkidle');
  await expect(page).not.toHaveURL(/\/login$/);

  await page.context().storageState({
    path: 'playwright/.auth/user.json',
    indexedDB: true,
  });
});