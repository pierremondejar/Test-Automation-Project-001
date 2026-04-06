import { users } from "@datafactory/users";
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

    accountPage: async ({page, loginPage}, use) => {
        await use(new AccountPage(page));
        const email = users.credentials.validEmail;
        const password = users.credentials.validPassword;
        await loginPage.navigateTo("default");
        await loginPage.clickNavbarButton('profile');
        await loginPage.logIn(users.credentials.validEmail, users.credentials.validPassword);
    },
})

