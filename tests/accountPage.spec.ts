import { expect } from '@playwright/test';
import { users } from '@datafactory/users';
import { test } from '@fixtures/pages.fixture';

test.describe('User Account', () => {

    test.beforeEach(async ({ accountPage }) => {
        await accountPage.page.goto('/account');
    })
    
    test('should display the full name and email of the user on the user profile card', async ({accountPage}) => { 
        await accountPage.verifyUserFullName();
        await accountPage.verifyUserEmail();
    })

    test('should display the correct personal information on the My Profile card', async ({accountPage}) => {
        await accountPage.verifyPersonalInfo();
    })
})