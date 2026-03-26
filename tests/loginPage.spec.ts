import { test, expect } from '@playwright/test';
import { LoginPage } from '@pages/LoginPage';
import { users } from '@datafactory/users';

test.describe('Login Page Tests', () => {
    
    let loginPage: LoginPage;

    test.beforeEach(async ({ page }) => {
        
        loginPage = new LoginPage(page);
        await loginPage.navigateTo('login');
    })

    test('should allow user to login with valid credentials', async () => {    
        const email = users.credentials.validEmail;
        const password = users.credentials.validPassword;

        await loginPage.logIn(email, password);
        await loginPage.verifyLoginConfirmation('valid');

    })

    test('should not allow user to login with invalid credentials', async () => {   
        const email = users.credentials.invalidEmail;
        const password = users.credentials.invalidPassword;

        await loginPage.logIn(email, password);  
        await loginPage.verifyLoginConfirmation('invalid'); 
    })

 })