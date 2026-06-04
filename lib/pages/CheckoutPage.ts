import { expect, type Locator, Page } from '@playwright/test';
import testData from '@datafactory/products/products.json'
import {users} from '@datafactory/users';
import { LoginPage } from './LoginPage';

export class CheckoutPage extends LoginPage{

    readonly page: Page;
    readonly cartCheckoutButton: Locator;
    readonly checkoutProductName: Locator;
    readonly checkoutProductPrice: Locator;
    readonly checkoutTotal: Locator;
    readonly firstName: Locator;
    readonly email: Locator;
    readonly city: Locator;
    readonly state: Locator;
    readonly streetAddress: Locator;
    readonly zipCode: Locator;
    readonly country: Locator;
    readonly saveAddressButton: Locator;
    readonly savedAddressStreet: Locator;
    readonly savedAddressCity: Locator;
    readonly savedAddressCountry: Locator;

    constructor(page:Page){
        super(page);
        this.page = page;
        this.cartCheckoutButton = page.getByTestId('checkout-button');
        this.checkoutProductName = page.getByTestId('checkout-product-header');
        this.checkoutProductPrice = page.getByTestId('checkout-product-price');
        this.checkoutTotal = page.getByTestId('checkout-total-value');
        this.firstName = page.getByTestId('checkout-first-name-input');
        this.email = page.getByTestId('checkout-email-input');
        this.city = page.getByTestId('checkout-city-input');
        this.state = page.getByTestId('checkout-state-input');
        this.streetAddress = page.getByTestId('checkout-street-input');
        this.zipCode = page.getByTestId('checkout-zip-code-input');
        this.country = page.getByTestId('checkout-country-input');
        this.saveAddressButton = page.getByTestId('checkout-save-address-button');
        this.savedAddressStreet = page.getByTestId('checkout-address-street');
        this.savedAddressCity = page.getByTestId('checkout-address-city');
        this.savedAddressCountry = page.getByTestId('checkout-address-country');
    }

    async verifyCheckoutProducts(){
        let index = 0;
        for(const product of testData.products){
            await expect(this.checkoutProductName.filter({hasText: product.productName})).toBeVisible();
            await expect(this.checkoutProductPrice.nth(index)).toBeVisible();
            await expect(this.checkoutProductName.filter({hasText: product.productName})).toHaveText(product.productName);
            await expect(this.checkoutProductPrice.nth(index)).toHaveText(product.productPrice);
            index++;
        }
    }

    async verifyCheckoutTotal(){
        let total: number = 0;
        for(const product of testData.products){
            let value: number = +product.productPrice.replace(/[\$,]/g, '');
            total += value;            
        }
        await expect(this.checkoutTotal).toHaveText('$' + total.toLocaleString('en-US'));
    }

    async fillupShippingAddress(){
        await this.firstName.fill(users.credentials.userFirstName);
        await this.email.fill(users.credentials.validEmail);
        await this.city.fill(users.credentials.userCity);
        await this.state.fill(users.credentials.userState);
        await this.streetAddress.fill(users.credentials.userStreetAddress);
        await this.zipCode.fill(users.credentials.userZipCode);
        await this.country.fill(users.credentials.userCountry);
        await this.saveAddressButton.click();
    }

    async verifySavedShippingAddress(){
        await expect(this.savedAddressStreet).toHaveText(users.credentials.userStreetAddress);
        await expect(this.savedAddressCity).toHaveText(users.credentials.userCity + ", " + users.credentials.userState + " " + users.credentials.userZipCode );
        await expect(this.savedAddressCountry).toHaveText(users.credentials.userCountry);
    }

    
}