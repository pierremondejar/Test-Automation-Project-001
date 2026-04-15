import { test } from '@fixtures/pages.fixture';
import { addressData, updatedAddressData } from '@datafactory/addresses';

test.describe('All Products Page', () => {
     
    test.use({ storageState: { cookies: [], origins: [] } }); 

    test.beforeEach(async ({allProductsPage}) => {
        await allProductsPage.page.goto('/products')
        
    })

    test('should verify every product details', async ({allProductsPage}) => {
        await allProductsPage.verifyEachProductDetails();
    
    })

    test.afterAll(async({allProductsPage}) => {
        await allProductsPage.page.close();
    })

    
})