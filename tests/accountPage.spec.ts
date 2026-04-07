import { test } from '@fixtures/pages.fixture';
import { addressData } from '@datafactory/adresses';

test.describe('User Account', () => {
    test.beforeEach(async ({ accountPage }) => {
        await accountPage.page.goto('/account');
        await accountPage.waitForLoad();
    })
    
    test('should display the full name and email of the user on the user profile card', async ({accountPage}) => { 
        await accountPage.verifyUserFullName();
        await accountPage.verifyUserEmail();
    })

    test('should display the correct personal information on the My Profile card', async ({accountPage}) => {
        await accountPage.verifyPersonalInfo();
    })

    test('should allow users to add first address', async ({accountPage}) => {
        await accountPage.clickAccountNavigation("Addresses");
        await accountPage.verifyAddYourFirstAddressButton();
        await accountPage.verifyAddNewAddressForm();
        await accountPage.fillAddNewAddressForm(addressData);
        await accountPage.clickSaveAddressButton();
        await accountPage.verifyAddressRecord(addressData);
    })

    test('should allow users to delete an existing address', async ({accountPage}) => {
        await accountPage.clickAccountNavigation("Addresses");
        await accountPage.deleteAddressRecord();
        await accountPage.verifyDeletedAllAddresses(addressData);
        await accountPage.verifyAddYourFirstAddressButton();
    })


})