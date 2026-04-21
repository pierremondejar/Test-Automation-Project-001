import { AccountPage } from "@pages/AccountPage";
import { LoginPage } from "@pages/LoginPage";
import { AllProductsPage} from "@pages/AllProductsPage";
import { MyCartPage } from "@pages/MyCartPage";
import {test as baseTest} from "@playwright/test";

type MyPages = {
    loginPage: LoginPage;
    accountPage: AccountPage;
    allProductsPage: AllProductsPage;
    myCartPage: MyCartPage;
}

export const test = baseTest.extend<MyPages>({
    loginPage: async ({page}, use) => {
        await use(new LoginPage(page)); 
    },

    accountPage: async ({page}, use) => {
        await use(new AccountPage(page));
    },

    allProductsPage: async ({page}, use) => {
        await use(new AllProductsPage(page));
    },

    myCartPage: async ({page}, use) => {
        await use(new MyCartPage(page));
    }

})




