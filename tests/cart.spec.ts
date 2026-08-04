import { test, expect } from '../fixtures/fixtures';
import { loginData } from '../test-data/loginData';

test.describe('Shopping Cart', () => {

  test.beforeEach(async ({ loginPage }) => {

    await loginPage.login(
      loginData.standardUser.username,
      loginData.standardUser.password
    );

  });

  test('Cart should be empty initially', async ({
    inventoryPage,
    cartPage,
  }) => {

    await inventoryPage.openCart();

    await expect(cartPage.cartItems).toHaveCount(0);

  });

  test('Add one product to cart', async ({
    inventoryPage,
    cartPage,
  }) => {

    await inventoryPage.addProductToCart(0);

    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.openCart();

    await expect(cartPage.cartItems).toHaveCount(1);

  });

  test('Add two products', async ({
    inventoryPage,
    cartPage,
  }) => {

    await inventoryPage.addProductToCart(0);
    await inventoryPage.addProductToCart(1);

    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.openCart();

    await expect(cartPage.cartItems).toHaveCount(2);

  });

  test('Remove product from Inventory', async ({
    inventoryPage,
  }) => {

    await inventoryPage.addProductToCart(0);

    await inventoryPage.removeProductFromCart(0);

    await expect(inventoryPage.cartBadge).toHaveCount(0);

  });

  test('Continue Shopping button', async ({
    inventoryPage,
    cartPage,
    page,
  }) => {

    await inventoryPage.addProductToCart(0);

    await inventoryPage.openCart();

    await cartPage.continueShopping();

    await expect(page).toHaveURL(/inventory.html/);

  });

  test('Checkout button', async ({
    inventoryPage,
    cartPage,
    page,
  }) => {

    await inventoryPage.addProductToCart(0);

    await inventoryPage.openCart();

    await cartPage.checkout();

    await expect(page).toHaveURL(/checkout-step-one.html/);

  });

  test('Remove item inside Cart', async ({
    inventoryPage,
    cartPage,
  }) => {

    await inventoryPage.addProductToCart(0);

    await inventoryPage.openCart();

    await cartPage.removeFirstItem();

    await expect(cartPage.cartItems).toHaveCount(0);

  });

  test('Cart badge disappears after removing all items', async ({
    inventoryPage,
    cartPage,
  }) => {

    await inventoryPage.addProductToCart(0);

    await inventoryPage.openCart();

    await cartPage.removeFirstItem();

    await expect(inventoryPage.cartBadge).toHaveCount(0);

  });

  test('Cart page title', async ({
    inventoryPage,
    cartPage,
  }) => {

    await inventoryPage.openCart();

    await expect(cartPage.pageTitle).toContainText('Your Cart');

  });

});