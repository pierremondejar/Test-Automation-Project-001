import { test } from '@fixtures/pages.fixture';

test.describe('Checkout Page', async () => {

    test.beforeEach(async ({checkoutPage, allProductsPage}) => {
        await checkoutPage.navigateTo('default');
        await checkoutPage.clickNavbarButton('all products');     
        await allProductsPage.addAllToCart();
        await allProductsPage.clickNavbarButton('cart');
        await checkoutPage.cartCheckoutButton.click();
    })

    /* test('should be able to verify all ordered products and total in the checkout page', async({checkoutPage, allProductsPage}) => {
        await checkoutPage.verifyCheckoutProducts();
        await checkoutPage.verifyCheckoutTotal();
    })

    test('should be able to fill up the checkout form', async({checkoutPage, allProductsPage}) => {                

    }) */
})