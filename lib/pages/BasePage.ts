import { Locator, Page } from '@playwright/test';

export class BasePage {
    
    protected page: Page;
    readonly goToProfile: Locator;
    readonly goToAllProducts: Locator;
    readonly goToWishlist: Locator;
    readonly goToCart: Locator;


    constructor(page: Page){
        this.page = page;
        this.goToProfile = page.getByTestId('header-user-icon');
        this.goToAllProducts = page.getByTestId('header-menu-all-products');
        this.goToWishlist = page.getByTestId('header-wishlist-button');
        this.goToCart = page.getByTestId('header-cart-icon');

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
                await this.goToProfile.click();
                break;
            case 'wishlist':
                await this.goToWishlist.click();
                break;
            case 'all products':
                await this.goToAllProducts.click();
                break;
            case 'cart':
                await this.goToCart.click();
                break;
            default:
                throw new Error(`Button '${button}' is not recognized`);
        }
    }





}
