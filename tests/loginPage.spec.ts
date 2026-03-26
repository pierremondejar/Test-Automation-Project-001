
import { test, expect } from '@playwright/test';
import { LoginPage } from '../lib/pages/LoginPage';

test.describe('Login Page Tests', () => {
    
    let loginPage: LoginPage;

    test.beforeEach(async ({ page }) => {
        
        loginPage = new LoginPage(page);
        await loginPage.navigateTo('login');
    })

    // Test to verify that a user can successfully log in with valid credentials
    test('should allow user to login with valid credentials', async () => {    
        const email = loginPage.credentials.validEmail;
        const password = loginPage.credentials.validPassword;

        await loginPage.logIn(email, password);
        await loginPage.verifyLoginConfirmation('valid');

    })

    test('should not allow user to login with invalid credentials', async () => {   
        const email = loginPage.credentials.invalidEmail;
        const password = loginPage.credentials.invalidPassword;

        await loginPage.logIn(email, password);  
        await loginPage.verifyLoginConfirmation('invalid'); 
    })

 })