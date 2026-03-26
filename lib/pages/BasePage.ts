/**
 * BasePage class provides common functionality for all page objects in the Page Object Model.
 * It encapsulates the Playwright Page instance and offers reusable methods for browser interactions
 * such as navigation, clicking, filling forms, and waiting for page loads.
 * Specific page classes should extend this base class to inherit shared behavior.
 */

import { expect, Page } from '@playwright/test';

export class BasePage {
    protected page: Page;

     constructor(page: Page){
    
        this.page = page;
    }

    async navigateTo(path: string): Promise<void> {
        const envBaseURL = 'https://storedemo.testdino.com/';
        await this.page.goto(envBaseURL + path);
    }

    async waitForLoad(): Promise<void> {
        await this.page.waitForLoadState('networkidle');
    }

    

}
