import { expect, Page, defineConfig } from '@playwright/test';

export class BasePage {
    protected page: Page;

     constructor(page: Page){
    
        this.page = page;
    }

    async navigateTo(path: string): Promise<void> {
        await this.page.goto(path);
    }

    async waitForLoad(): Promise<void> {
        await this.page.waitForLoadState('networkidle');
    }



}
