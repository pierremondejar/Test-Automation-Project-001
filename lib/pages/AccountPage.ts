import { expect, type Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { LoginPage } from './LoginPage';

export class AccountPage extends LoginPage{

    readonly page: Page;
    readonly fullName: Locator;
    readonly email: Locator;
    readonly navigationMenuItem: Locator


    constructor(page: Page) {
        super(page);
        this.page = page;
        this.fullName = page.getByTestId('user-profile-name');
        this.email = page.getByTestId('user-profile-email-value');
        this.navigationMenuItem = page.getByTestId('menu-item');
    }


    
}