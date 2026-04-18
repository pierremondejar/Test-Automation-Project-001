import { expect, type Locator, Page } from '@playwright/test';
import { users } from "@datafactory/users";
import testData from '@datafactory/products/products.json'
import { LoginPage } from './LoginPage';

export class MyCartPage extends LoginPage{

    readonly page: Page;

    constructor(page:Page){
        super(page);
        this.page = page;
    }

}