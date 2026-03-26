import { expect } from '@playwright/test';
import { LoginPage } from '@pages/LoginPage';
import { users } from '@datafactory/users';
import { test } from '@fixtures/fixtures';

test.describe('Login Page Tests', () => {
    
    let loginPage: LoginPage;

    test.beforeEach(async ({ loginPage }) => {  
        await loginPage.navigateTo('login');
    })

    test('login with valid credentials', async ({loginPage}) => {    
        const email = users.credentials.validEmail;
        const password = users.credentials.validPassword;

        await loginPage.logIn(email, password);
        await loginPage.verifyLoginConfirmation('valid');

    })

    test('login with invalid credentials', async ({loginPage}) => {   
        const email = users.credentials.invalidEmail;
        const password = users.credentials.invalidPassword;

        await loginPage.logIn(email, password);  
        await loginPage.verifyLoginConfirmation('invalid'); 
    })

 })