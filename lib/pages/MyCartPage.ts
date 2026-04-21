import { expect, type Locator, Page } from '@playwright/test';
import testData from '@datafactory/products/products.json'
import { LoginPage } from './LoginPage';

export class MyCartPage extends LoginPage{

    readonly page: Page;
    readonly itemName: Locator;
    readonly itemPrice: Locator;
    readonly itemQty: Locator;
    readonly increaseQty: Locator;
    readonly decreaseQty: Locator;
    readonly itemSubtotal: Locator;
    readonly cartSubtotal: Locator;
    readonly cartTotal: Locator;
    readonly deleteItem: Locator;
    readonly itemContainer: Locator;
    readonly itemPhoto: Locator;
    readonly emptyCart: Locator;

    constructor(page:Page){
        super(page);
        this.page = page;
        this.itemName = page.getByTestId('cart-product-header');
        this.itemPrice = page.getByTestId('cart-price');
        this.itemQty = page.getByTestId('cart-quantity');
        this.increaseQty = page.getByTestId('cart-increment-button');
        this.decreaseQty = page.getByTestId('cart-decrement-button');
        this.itemSubtotal = page.getByTestId('cart-subtotal');
        this.cartSubtotal = page.getByTestId('cart-order-summary-subtotal-value');
        this.cartTotal = page.getByTestId('cart-order-summary-total-value');
        this.deleteItem = page.getByTestId('cart-delete-button');
        this.itemContainer = page.locator('div .items-center');
        this.itemPhoto = page.getByTestId('cart-product-image');
        this.emptyCart = page.getByTestId('cart-empty-title');

    }

    async verifyMyCartPageItems(){
        for(const product of testData.products){
            const itemName = this.itemContainer.locator(this.itemName).filter({hasText: product.productName});
            const itemPrice = this.itemContainer.filter({hasText: product.productName}).locator(this.itemPrice);
            const itemPhoto = this.itemContainer.filter({hasText: product.productName}).locator(this.itemPhoto);

            await expect(itemName).toBeVisible();
            await expect(itemPrice).toBeVisible();
            await expect(itemPhoto).toBeVisible();
            await expect(itemName).toHaveText(product.productName);
            await expect(itemPrice).toHaveText(product.productPrice);
            await expect(itemPhoto).toHaveScreenshot('my-cart-'+product.productName+'.png', {maxDiffPixelRatio: 0.01})
        } 
    }

    async increaseItemQty(productName: string){
        await this.itemContainer.filter({hasText: productName}).locator(this.increaseQty).click()
    }

    async modifyCartItemsQty(){
        for(const product of testData.products){
            const randomNumber = Math.floor(Math.random() * 9) + 1;
            let counter = randomNumber;
            while (counter > 1){
                counter--;
                await this.increaseItemQty(product.productName);
            }

        }
    }

    async verifySubtotalAmount(){
        let expectedSubtotal = 0;
    
        for(const product of testData.products){
            const itemPrice = await this.itemContainer.filter({hasText: product.productName}).locator(this.itemPrice).textContent();
            const itemQuantity = await this.itemContainer.filter({hasText: product.productName}).locator(this.itemQty).textContent();
            const itemSubtotal = this.itemContainer.filter({hasText: product.productName}).locator(this.itemSubtotal);
            const expectedItemSubtotal = Number(itemPrice?.replace(/\D/g, '')) * Number(itemQuantity);
            expectedSubtotal += expectedItemSubtotal

            await expect(itemSubtotal).toHaveText('$'+ expectedItemSubtotal.toLocaleString('en-US'))
        }

        await expect(this.cartSubtotal).toHaveText('$'+ expectedSubtotal.toLocaleString('en-US'))
    }

    async removeItemFromMyCart(productName: string){
        await this.itemContainer.filter({hasText: productName}).locator(this.deleteItem).click();
    }

    async emptyMyCart(){
        for(const product of testData.products){
            await this.removeItemFromMyCart(product.productName);
        }
        await this.page.reload();
        await expect(this.emptyCart).toBeVisible();
    }

}