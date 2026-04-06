import { users } from '@datafactory/users';
import { test } from '@fixtures/pages.fixture';

test.describe('Login', () => {

    test.beforeEach(async ({ loginPage }) => {  
        await loginPage.navigateTo("default");
        await loginPage.clickNavbarButton('profile');
    })

    test('should allow users to log in with valid account credentials @noauth', async ({loginPage}) => {    
        const email = users.credentials.validEmail;
        const password = users.credentials.validPassword;

        await loginPage.logIn(email, password);
        await loginPage.verifyLoginConfirmation('valid');

    })

    test('should not allow users to log in with invalid account credentials @noauth', async ({loginPage}) => {   
        const email = users.credentials.invalidEmail;
        const password = users.credentials.invalidPassword;

        await loginPage.logIn(email, password);  
        await loginPage.verifyLoginConfirmation('invalid'); 
    })

 })