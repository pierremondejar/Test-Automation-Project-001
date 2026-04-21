import { expect, type Locator, Page } from '@playwright/test';
import { BasePage} from './BasePage';
import testData from '@datafactory/products/products.json'
import searchData from '@datafactory/searchData.json'
import * as fs from 'fs';
import path from 'path';

export class AllProductsPage extends BasePage {

    readonly page: Page;
    readonly productPhoto: Locator;
    readonly productName: Locator;
    readonly productPrice: Locator;
    readonly addToWishlistButton: Locator;
    readonly addToCartButton: Locator;
    readonly productContainer: Locator;
    readonly searchProduct: Locator;
    readonly searchResultCount: Locator;
    readonly wishedProductName: Locator;
    readonly wishedProductPrice: Locator;
    readonly deleteWishedProduct: Locator;
    readonly emptyWishlist: Locator;
    readonly cartItemCard: Locator;
    readonly cartItemName: Locator;
    readonly cartItemPrice: Locator;
    readonly cartItemPhoto: Locator;
    readonly increaseItemQty: Locator;
    readonly cartTotal: Locator;
    readonly viewCart: Locator;

    constructor(page: Page){
        super(page);
        this.page = page;
        this.productPhoto = page.getByRole('img');
        this.productName = page.getByTestId('all-products-header');
        this.productPrice = page.getByTestId('all-products-price');
        this.addToWishlistButton =  page.getByTestId('all-products-wishlist-button');
        this.addToCartButton = page.getByTestId('all-products-cart-button');
        this.productContainer = page.locator('.border');
        this.searchProduct = page.getByTestId('all-products-search-input');
        this.searchResultCount = page.getByTestId('all-products-results-count');
        this.wishedProductName = page.getByTestId('wishlist-product-name');
        this.wishedProductPrice = page.getByTestId('wishlist-product-price');
        this.deleteWishedProduct = page.getByTestId('wishlist-add-to-cart-button');
        this.emptyWishlist = page.getByTestId('wishlist-empty-title');
        this.cartItemCard = page.getByTestId('cart-item');
        this.cartItemName = page.getByTestId('cart-item-header');
        this.cartItemPrice = page.getByTestId('item-price');
        this.cartItemPhoto = page.getByTestId('cart-item-image');
        this.increaseItemQty = page.getByTestId('increase-quantity');
        this.cartTotal = page.getByTestId('total-value');
        this.viewCart = page.getByTestId('view-cart-button');
    }

    async verifyEachProductDetails(){
        for(const product of testData.products) {
            const actualPhoto = this.page.locator('.border').filter({hasText: product.productName}).locator('.object-contain')
            const productName = this.productContainer.filter({hasText: product.productName}).getByTestId('all-products-header');
            const productPrice = this.productContainer.filter({hasText: product.productName}).getByTestId('all-products-price');

            await expect(productName).toBeVisible();
            await expect(productName).toContainText(product.productName);
            await expect(productPrice).toBeVisible();
            await expect(productPrice).toContainText(product.productPrice);
            await expect(actualPhoto).toHaveScreenshot(product.productName+'.png', {maxDiffPixelRatio: 0.01});
    
        }    
    }

    async verifySearchProduct(){
        for(const entry of searchData.searchTests) {
            
            await this.searchProduct.fill(entry.query,);
            
            if (entry.expectedCount > 0){
                await expect(this.searchResultCount).toContainText('Showing ' + entry.expectedCount + ' products')
            }
            else{
                await expect(this.searchResultCount).toContainText('No products found')
            }  
            for(const result of entry.expectedResults) {
                const productName = this.productContainer.filter({hasText: result}).getByTestId('all-products-header'); 

                await expect(productName).toBeVisible({timeout: 3000});
                await expect(productName).toContainText(result);
            }
        }
    }

    async addToWishlist(productName: string){
        const addToWishlistButton = this.productContainer.filter({hasText: productName}).getByTestId('all-products-wishlist-button');
        await addToWishlistButton.click();
    }

    async addAllToWishlist(){
        for(const product of testData.products){
            await this.addToWishlist(product.productName);
        }
    }

    async verifyProductInWishlist(productName: string, price: string){
        const wishedProductName = this.wishedProductName.filter({hasText: productName});
        const wishedProductPrice = this.productContainer.filter({hasText: productName}).getByTestId('wishlist-product-price');
        const wishedProductPhoto = this.productContainer.filter({hasText: productName}).getByTestId('wishlist-product-image')

        await expect(wishedProductName).toBeVisible();
        await expect(wishedProductPrice).toBeVisible();
        await expect(wishedProductPhoto).toBeVisible();

        await expect(wishedProductName).toHaveText(productName);
        await expect(wishedProductPrice).toHaveText(price);
        await expect(wishedProductPhoto).toHaveScreenshot('wished'+productName+'.png', {maxDiffPixelRatio: 0.01});
    }

    async verifyAllProductsInWishlist(){
        await this.page.reload();
        for(const product of testData.products){
            await this.verifyProductInWishlist(product.productName, product.productPrice);
        }
    }

    async removeFromWishlist(productName: string){
        const removeItem = this.productContainer.filter({hasText: productName}).getByTestId('wishlist-remove-button');
        await expect(removeItem).toBeVisible();
        await removeItem.click();
        await this.page.waitForTimeout(1000);
        
    }

    async removeAllFromWishlist(){
        for(const product of testData.products){
            await this.removeFromWishlist(product.productName);
        }
    }

    async verifyEmptyWishlist(){
        await expect(this.emptyWishlist).toBeVisible();
    }

    async addToCart(productName: string){
        const addToCartButton = this.productContainer.filter({hasText: productName}).getByTestId('all-products-cart-button');
        await expect(addToCartButton).toBeVisible();
        await addToCartButton.click();
    }

    async addAllToCart(){
        for(const product of testData.products){
            await this.addToCart(product.productName);
            
        }
    }

    async verifyProductInCart(productName: string, price: string){
        const itemName = this.cartItemCard.filter({hasText: productName}).locator(this.cartItemName)
        const itemPrice = this.cartItemCard.filter({hasText: productName}).locator(this.cartItemPrice)
        const itemPhoto = this.cartItemCard.filter({hasText: productName}).locator(this.cartItemPhoto);
        
        await expect(itemName).toBeVisible();
        await expect(itemPrice).toBeVisible();
        await expect(itemPhoto).toBeVisible();

        await expect(itemName).toHaveText(productName);
        await expect(itemPrice).toHaveText(price);
        await expect(itemPhoto).toHaveScreenshot('cart'+productName+'.png', {maxDiffPixelRatio: 0.01});       
    }

    async verifyAllProductInCart(){
        for(const product of testData.products){
            await this.verifyProductInCart(product.productName, product.productPrice);
        }
    }

    async verifyCartItemTotal(){
        let total: number = 0;

        for(const product of testData.products){
            const randomNumber = Math.floor(Math.random() * 9) + 1;
            let count = randomNumber;
            while(count > 1){
                await this.cartItemCard.filter({hasText: product.productName}).locator(this.increaseItemQty).first().click();
                count--;
            }
            
            const itemPrice = this.cartItemCard.filter({hasText: product.productName}).locator(this.cartItemPrice);
            const itemQuantity = randomNumber; 
            const itemTotal = Number((await itemPrice.textContent())?.replace(/\D/g, '')) * itemQuantity;
            total += itemTotal;
        }

        await expect(this.cartTotal).toHaveText('$'+total.toLocaleString('en-US'));
    
    }

    async goToViewCart(){
        await this.viewCart.click();
        await this.page.reload();
    }
    
}