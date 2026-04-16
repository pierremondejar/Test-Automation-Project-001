import { Locator, Page } from '@playwright/test';

export class BasePage {
    
    protected page: Page;
    readonly profileButton: Locator;
    readonly allProductsMenu: Locator;


    constructor(page: Page){
    
        this.page = page;
        this.profileButton = page.getByTestId('header-user-icon');
        this.allProductsMenu = page.getByTestId('header-menu-all-products')

    }

    async navigateTo(path: string): Promise<void> {
        if(path == 'default'){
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
            case 'all products':
                await this.allProductsMenu.click();
                break;
            default:
                throw new Error(`Button '${button}' is not recognized`);
        }
    }





}
