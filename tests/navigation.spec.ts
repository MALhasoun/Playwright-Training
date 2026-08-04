import { test, expect } from '../fixtures/fixtures';
import { loginData } from '../test-data/loginData';

test.describe('Navigation', () => {

  test.beforeEach(async ({
    loginPage,
  }) => {

    await loginPage.login(
      loginData.standardUser.username,
      loginData.standardUser.password
    );

  });

  test('Navigate To Inventory', async ({ page }) => {

    await expect(page).toHaveURL(/inventory.html/);

  });

  test('Open Product Details', async ({
    inventoryPage,
    page,
  }) => {

    await inventoryPage.openProduct(0);

    await expect(page).toHaveURL(/inventory-item/);

  });

  test('Back To Products', async ({
    inventoryPage,
    productDetailsPage,
    page,
  }) => {

    await inventoryPage.openProduct(0);

    await productDetailsPage.backToProducts();

    await expect(page).toHaveURL(/inventory.html/);

  });

  test('Open Cart', async ({
    inventoryPage,
    page,
  }) => {

    await inventoryPage.openCart();

    await expect(page).toHaveURL(/cart.html/);

  });

  test('Continue Shopping', async ({
    inventoryPage,
    cartPage,
    page,
  }) => {

    await inventoryPage.openCart();

    await cartPage.continueShopping();

    await expect(page).toHaveURL(/inventory.html/);

  });

  test('Open Checkout', async ({
    inventoryPage,
    cartPage,
    page,
  }) => {

    await inventoryPage.addProductToCart(0);

    await inventoryPage.openCart();

    await cartPage.checkout();

    await expect(page).toHaveURL(/checkout-step-one.html/);

  });

  test('Checkout Information To Overview', async ({
    inventoryPage,
    cartPage,
    checkoutPage,
    page,
  }) => {

    await inventoryPage.addProductToCart(0);

    await inventoryPage.openCart();

    await cartPage.checkout();

    await checkoutPage.fillInformation(
      'Mohammed',
      'Alhasoun',
      '00970'
    );

    await checkoutPage.continue();

    await expect(page).toHaveURL(/checkout-step-two.html/);

  });

  test('Finish Order', async ({
    inventoryPage,
    cartPage,
    checkoutPage,
    checkoutOverviewPage,
    page,
  }) => {

    await inventoryPage.addProductToCart(0);

    await inventoryPage.openCart();

    await cartPage.checkout();

    await checkoutPage.fillInformation(
      'Mohammed',
      'Alhasoun',
      '00970'
    );

    await checkoutPage.continue();

    await checkoutOverviewPage.finish();

    await expect(page).toHaveURL(/checkout-complete.html/);

  });

  test('Back Home After Order', async ({
    inventoryPage,
    cartPage,
    checkoutPage,
    checkoutOverviewPage,
    checkoutCompletePage,
    page,
  }) => {

    await inventoryPage.addProductToCart(0);

    await inventoryPage.openCart();

    await cartPage.checkout();

    await checkoutPage.fillInformation(
      'Mohammed',
      'Alhasoun',
      '00970'
    );

    await checkoutPage.continue();

    await checkoutOverviewPage.finish();

    await checkoutCompletePage.backHome();

    await expect(page).toHaveURL(/inventory.html/);

  });

  test('Logout Navigation', async ({
    menuPage,
    page,
  }) => {

    await menuPage.openMenu();

    await menuPage.logout();

    await expect(page).toHaveURL('/');

  });

});