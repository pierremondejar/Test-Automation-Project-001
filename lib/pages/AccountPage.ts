import { expect, type Locator, Page } from '@playwright/test';
import { users } from "@datafactory/users";
import { BasePage } from '@pages/BasePage';
import { LoginPage } from './LoginPage';


export class AccountPage extends LoginPage{

    readonly page: Page;

    // Locators for user profile card
    readonly fullName: Locator;
    readonly email: Locator;
    readonly navigationMenuItem: Locator

    // Locators for My Profile personal info
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly emailInput: Locator;
    readonly contactInput: Locator;

    constructor(page: Page) {
        super(page);
        this.page = page;
        this.fullName = page.getByTestId('user-profile-name');
        this.email = page.getByTestId('user-profile-email-value');
        this.navigationMenuItem = page.getByTestId('menu-item');
        this.firstNameInput = page.getByRole('textbox', { name: 'Your First Name' });
        this.lastNameInput = page.getByRole('textbox', { name: 'Your Last Name' });
        this.emailInput = page.getByTestId('my-profile-email-input');
        this.contactInput = page.getByRole('textbox', { name: 'Your 10-digit phone number' });
    }

    async verifyUserFullName(){    
        await expect(this.fullName).toHaveText(users.credentials.userFullName);
    }

    async verifyUserEmail(){    
        await expect(this.email).toHaveText(users.credentials.validEmail);
    }

    async verifyPersonalInfo(){
        await expect(this.firstNameInput).toHaveValue(users.credentials.userFirstName);
        await expect(this.lastNameInput).toHaveValue(users.credentials.userLastName);
        await expect(this.emailInput).toHaveValue(users.credentials.validEmail);
        await expect(this.contactInput).toHaveValue(users.credentials.userContact);
    }
}