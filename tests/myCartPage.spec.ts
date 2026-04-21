import { test } from '@fixtures/pages.fixture';
import { AllProductsPage } from '@pages/AllProductsPage';

test.describe('My Cart Page', async () => {

    test.beforeEach(async({myCartPage, allProductsPage}) => {
        await allProductsPage.navigateTo('default');
        await allProductsPage.clickNavbarButton('all products'); 
        await allProductsPage.addAllToCart();
        await allProductsPage.page.reload();
        await allProductsPage.clickNavbarButton('cart');
        await allProductsPage.goToViewCart();

    })

    test('should be able to confirm that items are correctly added to the My Cart Page', async({myCartPage}) => {
        await myCartPage.verifyMyCartPageItems(); 
    })

    test('should be able to modify the quantity of the items in My Cart Page and verify if the computation is correct', async({myCartPage}) => {
        await myCartPage.modifyCartItemsQty();
        await myCartPage.verifySubtotalAmount();
    })

    test('should be able to remove items from My Cart Page', async({myCartPage}) => {
        await myCartPage.emptyMyCart();
    })


})
