import { expect, type Locator, Page } from '@playwright/test';
import { BasePage} from './BasePage';
import testData from '@datafactory/products/products.json'
import fs from 'fs';
import path from 'path';


export class AllProductsPage extends BasePage{

    readonly page: Page;

    readonly productPhoto: Locator;
    readonly productName: Locator;
    readonly productPrice: Locator;
    //readonly productRating: Locator;
    readonly addToWishlist: Locator;
    readonly addToCartButton: Locator;
    readonly productContainer: Locator;


    constructor(page: Page){
        super(page);
        this.page = page;
        this.productPhoto = page.getByRole('img');
        this.productName = page.getByTestId('all-products-header');
        this.productPrice = page.getByTestId('all-products-price');
        this.addToWishlist =  page.getByTestId('all-products-wishlist-button');
        this.addToCartButton = page.getByTestId('all-products-cart-button');
        this.productContainer = page.locator('.border');
    }

    async countProducts(){
        return await this.productName.count();
    }

    async verifyEachProductDetails(){
        const externalFolderPath = path.resolve(__dirname, '../datafactory/products/productPhotos');

        for(const product of testData.products) {
            const basePhotoPath = path.resolve(__dirname, '../datafactory/products/productPhotos/' + product.productPhoto);
            const basePhoto = fs.readFileSync(basePhotoPath);
            const actualPhoto = await this.page.locator('.border').filter({hasText: product.productName}).locator('.object-contain').screenshot();
            const productName = this.productContainer.filter({hasText: product.productName}).getByTestId('all-products-header');
            const productPrice =  this.productContainer.filter({hasText: product.productName}).getByTestId('all-products-price');

            await expect(productName).toBeVisible();
            await expect(productName).toContainText(product.productName);
            await expect(productPrice).toBeVisible();
            await expect(productPrice).toContainText(product.productPrice);
            await expect(actualPhoto).toMatchSnapshot(product.productName, {maxDiffPixels: 100});

           // const test = this.page.locator('.border').filter({hasText: 'nt1'}).getByTestId('all-products-price')


        }
    }
}