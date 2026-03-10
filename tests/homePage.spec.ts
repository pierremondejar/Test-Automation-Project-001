import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Home Page Tests', () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.navigateTo('https://www.google.com');
  });

  test('should load the home page', async () => {
    const title = await homePage.getTitle();
    expect(title).toContain('Google');
  });

  test('should perform a search', async () => {
    await homePage.searchFor('Playwright');
    // Add assertions for search results
    await homePage.waitForLoad();
    const title = await homePage.getTitle();
    expect(title).toContain('Playwright');
  });
});