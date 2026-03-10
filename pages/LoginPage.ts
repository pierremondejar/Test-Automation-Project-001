/**
 * LoginPage class represents the login page of the application in the Page Object Model.
 * It extends BasePage to inherit common browser interaction methods and provides
 * page-specific functionality for user authentication, such as filling credentials
 * and performing login actions. This encapsulates login-related selectors and logic
 * for better test maintainability.
 */

import { expect, Page } from '@playwright/test';
import { BasePage } from './BasePage';


export class LoginPage extends BasePage {


    locators = {
        loginEmail: 'login-email-input',
        loginPassword: 'login-password-input',
        loginButton: 'login-submit-button',
        loginTitle: 'login-title'
    };

    credentials = {
        validUsername: 'pierremondejar+test@gmail.com',
        validPassword: 'Test@1234!',
        invalidUsername: 'pierremondejar+fail@gmail.com',
        invalidPassword: 'Test@12345!'
     };

    expectedTexts = {
        loginTitleText: 'TestDino Demo Store - Premium Electronics & Gadgets Online',
        loginSuccessTest: 'Logged in successfully',
        loginFailureTest: 'Invalid credentials'
    }

    constructor(page: Page) {
        super(page);
    }

    async login(credentialType: string): Promise<void> {
        if (credentialType === 'valid') {
            await this.fill(this.locators.loginEmail, this.credentials.validUsername);
            await this.fill(this.locators.loginPassword, this.credentials.validPassword);
        } else {
            await this.fill(this.locators.loginEmail, this.credentials.invalidUsername);
            await this.fill(this.locators.loginPassword, this.credentials.invalidPassword);
        }
        await this.click(this.locators.loginButton);
    }

    async verifyLoginPageElements(): Promise<void> {   
        await this.isVisible(this.locators.loginEmail);
        await this.isVisible(this.locators.loginPassword);
        await this.isVisible(this.locators.loginButton);
    }

    async verifyLoginStatus(credentialType: string): Promise<void> {
        const role = this.page.getByRole('status');
        const text = await role.innerText().catch(() => '');
    
        if (credentialType === 'valid') {       
            await expect(text).toBe(this.expectedTexts.loginSuccessTest);

        } else {
            await expect(text).toBe(this.expectedTexts.loginFailureTest);
        }
    }
 
}       