/**
 * LoginPage class represents the login page of the application in the Page Object Model.
 * It extends BasePage to inherit common browser interaction methods and provides
 * page-specific functionality for user authentication, such as filling credentials
 * and performing login actions. This encapsulates login-related selectors and logic
 * for better test maintainability.
 */

import { expect, type Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {

  
    credentials = {
        validEmail: 'pierremondejar+test@gmail.com',
        validPassword: 'Test@1234!',
        invalidEmail: 'pierremondejar+fail@gmail.com',
        invalidPassword: 'Test@12345!'
     };

    readonly page: Page;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly loginTitle: Locator;
    readonly loginConfirmation: Locator;

    constructor(page: Page) {
        super(page);
        this.page = page;
        this.emailInput = page.getByTestId('login-email-input');
        this.passwordInput = page.getByTestId('login-password-input');
        this.loginButton = page.getByTestId('login-submit-button');
        this.loginTitle = page.getByTestId('login-title');
        this.loginConfirmation = page.getByRole('status');
    }

    async logIn(userEmail: string, userPassword: string): Promise<void>{
        await this.emailInput.fill(userEmail);
        await this.passwordInput.fill(userPassword);
        await this.loginButton.click();
    } 

    async verifyLoginConfirmation(loginType: string): Promise<void>{

        if(loginType == "valid"){
            await expect(this.loginConfirmation).toHaveText('Logged in successfully')
        }
        else{

            await expect(this.loginConfirmation).toHaveText('Invalid credentials')
        }
    }
}       