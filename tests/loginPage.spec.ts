/**
 * Test suite for the Login Page functionality using Playwright and Page Object Model.
 * This file contains tests that verify the behavior of the login page, including page loading
 * and user authentication with valid credentials. It uses the LoginPage class for maintainable
 * and reusable page interactions.
 */

import { test, expect } from '@playwright/test';
import { LoginPage } from '../lib/pages/LoginPage';

test.describe('Login Page Tests', () => {
    
    let loginPage: LoginPage;

    test.beforeEach(async ({ page }) => {
        
        loginPage = new LoginPage(page);
        await loginPage.navigateTo('login');
    });

    // Test to verify that the login page loads correctly
    test('should load the login page', async () => {      
        await loginPage.waitForLoad();
        await loginPage.verifyPageTitle(loginPage.expectedTexts.loginTitleText);
        await loginPage.verifyLoginPageElements(); 
        await loginPage.getTitle();
    });

    // Test to verify that a user can successfully log in with valid credentials
    test('should allow user to login with valid credentials', async () => {     
        await loginPage.login('valid');
        await loginPage.waitForLoad();
        await loginPage.verifyLoginStatus('valid');       
    });

    test('should not allow user to login with invalid credentials', async () => {   
        await loginPage.login('invalid');
        await loginPage.waitForLoad();
        await loginPage.verifyLoginStatus('invalid');    
    });
    
});

