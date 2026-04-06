import { Locator, Page } from '@playwright/test';

export class BasePage {
    
    protected page: Page;
    readonly profileButton: Locator;


    constructor(page: Page){
    
        this.page = page;
        this.profileButton = page.getByTestId('header-user-icon');

    }

    async navigateTo(path: string): Promise<void> {
        if(path!="default"){
            await this.page.goto("");
        }
        else{
            await this.page.goto(path);
        }
    }

    async waitForLoad(): Promise<void> {
        await this.page.waitForLoadState('networkidle');
    }

    async clickNavbarButton(button: string): Promise<void> {
        switch(button) {
            case 'profile':
                await this.profileButton.click();
                break;
            default:
                throw new Error(`Button '${button}' is not recognized`);
        }
    }





}
