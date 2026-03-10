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

    async getTitle(): Promise<string> {
        const title = await this.page.title();
        return title;
    }

    async click(selector: string): Promise<void> {
        await this.page.getByTestId(selector).click();
    }

    async fill(selector: string, text: string): Promise<void> {
        await this.page.getByTestId(selector).fill(text);
    }

    async getText(selector: string): Promise<string> {
        const locator = this.page.getByTestId(selector);
        const text = await locator.innerText().catch(() => ''); 
        return text.trim();
        
        }

    async isVisible(selector: string): Promise<void> {
        const locator = this.page.getByTestId(selector);
        await expect(locator).toBeVisible();
    }

    async urlContains(substring: string): Promise<boolean> {
        const url = this.page.url();
        return url.includes(substring);
    }

    async verifyPageTitle(expectedTitle: string): Promise<boolean> {            
        const title = await this.getTitle();
        return title.includes(expectedTitle);
    }

}