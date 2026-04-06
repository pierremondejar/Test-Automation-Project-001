import { expect } from '@playwright/test';
import { users } from '@datafactory/users';
import { test } from '@fixtures/pages.fixture';

test.describe('Login Page Tests', () => {

    test.beforeEach(async ({ loginPage }) => {  
        await loginPage.navigateTo("default");
        await loginPage.clickNavbarButton('profile');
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