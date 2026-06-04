import { users } from '@datafactory/users';
import { test } from '@fixtures/pages.fixture';
import { test as setup, expect } from '@playwright/test';

test.describe('Login', () => {

    test.use({ storageState: { cookies: [], origins: [] } }); 

    test.beforeEach(async ({ loginPage }) => {  
        await loginPage.navigateTo('');
        await loginPage.clickNavbarButton('profile');
    })

    test('should allow users to log in with valid account credentials', async ({loginPage}) => {    
        const email = users.credentials.validEmail;
        const password = users.credentials.validPassword;
        // const email = process.env.VALID_USER_EMAIL;
        // const password = process.env.VALID_USER_PASSWORD; 

        await loginPage.logIn(email, password);
        await loginPage.verifyLoginConfirmation('valid');

    })

    test('should not allow users to log in with invalid account credentials', async ({loginPage}) => {   
        const email = users.credentials.invalidEmail;
        const password = users.credentials.invalidPassword;
        // const email = process.env.INVALID_USER_EMAIL;
        // const password = process.env.INVALID_USER_PASSWORD;

        await loginPage.logIn(email, password);  
        await loginPage.verifyLoginConfirmation('invalid'); 
    })
 })