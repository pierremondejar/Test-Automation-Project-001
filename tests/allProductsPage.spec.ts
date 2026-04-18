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

    test('should be able to remove a product from the wishlist', async({allProductsPage}) => {
        await allProductsPage.addAllToWishlist();
        await allProductsPage.clickNavbarButton('wishlist');
        await allProductsPage.removeAllFromWishlist();
        await allProductsPage.verifyEmptyWishlist();
    });

    test('should be able to add and verify products to the cart', async({allProductsPage}) => {
        await allProductsPage.addAllToCart();
        await allProductsPage.clickNavbarButton('cart');
        await allProductsPage.verifyAllProductInCart();
    });

    test('should be able to verify computation in the cart drawer', async({allProductsPage}) => {
        await allProductsPage.addAllToCart();
        await allProductsPage.clickNavbarButton('cart');
        await allProductsPage.verifyCartItemTotal();
    })
})