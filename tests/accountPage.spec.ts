import { test } from '@fixtures/pages.fixture';
import { addressData, updatedAddressData } from '@datafactory/addresses';

test.describe('User Account', () => {
    test.beforeEach(async ({ accountPage }) => {
        await accountPage.page.goto('/account');
        await accountPage.waitForLoad();
    })

    test.describe('User Profile', () => {

        test.beforeEach(async ({accountPage}) => {
            await accountPage.clickAccountNavigation("My Profile");
        })

        test('should display the full name and email of the user on the user profile card', async ({accountPage}) => { 
            await accountPage.verifyUserFullName();
            await accountPage.verifyUserEmail();
        })

        test('should display the correct personal information on the My Profile card', async ({accountPage}) => {
            await accountPage.verifyPersonalInfo();
        })
    })

    test.describe('Addresses', () => {
        const id = Date.now();

        test.beforeEach('should allow to add new address', async ({accountPage}) => {
            await accountPage.addNewAddressRecord(addressData, id);
            await accountPage.verifyAddressRecord(addressData, id);
            
        })  
        test('should allow users to edit address', async ({accountPage}) => {
            await accountPage.editAddressRecord(addressData,updatedAddressData, id);
            await accountPage.verifyAddressRecord(updatedAddressData, id);
        })
        
        test.afterEach('should allow users to delete address', async ({accountPage}) => {
            await accountPage.deleteAddressRecord(updatedAddressData, id);
            await accountPage.verifyDeletedAllAddresses(updatedAddressData,id);
        })     
    })

    test.describe('Log Out', () => {
        test('should allow users to log out of their account', async ({accountPage}) => {
            await accountPage.clickAccountNavigation("Log Out");
            await accountPage.logOutAccount();
        })    
    })  

    test.afterAll(async({accountPage}) => {
        await accountPage.page.close();
    })

    
 

})     
