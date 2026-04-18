import { test } from '@fixtures/pages.fixture';
import { AllProductsPage } from '@pages/AllProductsPage';

test.describe('All Products Page', () => {
     
    test.use({ storageState: { cookies: [], origins: [] } }); 

    test.beforeEach(async ({allProductsPage}) => {
        await allProductsPage.navigateTo('default');
        await allProductsPage.clickNavbarButton('all products');
        
    })

    test('should verify every product details', async ({allProductsPage}) => {
        await allProductsPage.verifyEachProductDetails();
    
    })

    test('should return correct product search results', async({allProductsPage}) => {
        await allProductsPage.verifySearchProduct();

    })    

    test('should be able to add a product to the wishlist', async({allProductsPage}) => {
        await allProductsPage.addAllToWishlist();
        await allProductsPage.clickNavbarButton('wishlist');
        await allProductsPage.verifyAllProductsInWishlist();
    })
})