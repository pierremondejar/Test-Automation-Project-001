import { AccountPage } from "@pages/AccountPage";
import { LoginPage } from "@pages/LoginPage";
import {test as baseTest} from "@playwright/test";

type MyPages = {
    loginPage: LoginPage;
    accountPage: AccountPage;
}

export const test = baseTest.extend<MyPages>({
    loginPage: async ({page}, use) => {
        await use(new LoginPage(page));
    },

    accountPage: async ({page}, use) => {
        await use(new AccountPage(page));
    },

})

