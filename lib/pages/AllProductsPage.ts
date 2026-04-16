import { expect, type Locator, Page } from '@playwright/test';
import { BasePage} from './BasePage';
import testData from '@datafactory/products/products.json'
import searchData from '@datafactory/searchData.json'
import fs from 'fs';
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
    }

    async verifyEachProductDetails(){
        for(const product of testData.products) {
            // const basePhotoPath = path.resolve(__dirname, '../datafactory/products/productPhotos/' + product.productPhoto);
            // const basePhoto = fs.readFileSync(basePhotoPath);
            const actualPhoto = await this.page.locator('.border').filter({hasText: product.productName}).locator('.object-contain')
            const productName = this.productContainer.filter({hasText: product.productName}).getByTestId('all-products-header');
            const productPrice =  this.productContainer.filter({hasText: product.productName}).getByTestId('all-products-price');

            await expect(productName).toBeVisible();
            await expect(productName).toContainText(product.productName);
            await expect(productPrice).toBeVisible();
            await expect(productPrice).toContainText(product.productPrice);
            await expect(actualPhoto).toHaveScreenshot(product.productName+'.png');
    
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

    async addToWishlist(){

    }
}