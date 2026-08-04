import { test, expect } from '../fixtures/fixtures';
import { loginData } from '../test-data/loginData';

test.describe('Inventory Page', () => {

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.login(
      loginData.standardUser.username,
      loginData.standardUser.password
    );
  });

  test('Verify Inventory Page Title', async ({ inventoryPage }) => {
    await expect(inventoryPage.pageTitle).toBeVisible();
    await expect(inventoryPage.pageTitle).toHaveText('Products');
  });

  test('Verify Products Are Displayed', async ({ inventoryPage }) => {
    await expect(inventoryPage.inventoryItems.first()).toBeVisible();
  });

  test('Verify Products Count', async ({ inventoryPage }) => {
    expect(await inventoryPage.getProductsCount()).toBe(6);
  });

  test('Verify First Product Name', async ({ inventoryPage }) => {
    expect(await inventoryPage.getProductName(0))
      .not.toBeNull();
  });

  test('Verify First Product Price', async ({ inventoryPage }) => {
    expect(await inventoryPage.getProductPrice(0))
      .toContain('$');
  });

  test('Verify First Product Description', async ({ inventoryPage }) => {
    expect(await inventoryPage.getProductDescription(0))
      .not.toBeNull();
  });

  test('Open First Product Details', async ({ page, inventoryPage }) => {

    await inventoryPage.openProduct(0);

    await expect(page).toHaveURL(/inventory-item/);

  });

  test('Add First Product To Cart', async ({ inventoryPage }) => {

    await inventoryPage.addProductToCart(0);

    await expect(inventoryPage.cartBadge).toHaveText('1');

  });

  test('Add Two Products To Cart', async ({ inventoryPage }) => {

    await inventoryPage.addProductToCart(0);
    await inventoryPage.addProductToCart(1);

    await expect(inventoryPage.cartBadge).toHaveText('2');

  });

  test('Remove Product From Cart', async ({ inventoryPage }) => {

    await inventoryPage.addProductToCart(0);

    await inventoryPage.removeProductFromCart(0);

    await expect(inventoryPage.cartBadge).toBeHidden();

  });

  test('Open Shopping Cart', async ({ page, inventoryPage }) => {

    await inventoryPage.openCart();

    await expect(page).toHaveURL(/cart.html/);

  });

  test('Sort Products A-Z', async ({ inventoryPage }) => {

    await inventoryPage.sortProducts('az');

    const names = await inventoryPage.getAllProductNames();

    expect(names[0]).toBe('Sauce Labs Backpack');

  });

  test('Sort Products Z-A', async ({ inventoryPage }) => {

    await inventoryPage.sortProducts('za');

    const names = await inventoryPage.getAllProductNames();

    expect(names[0]).toBe('Test.allTheThings() T-Shirt (Red)');

  });

  test('Sort Products Low To High', async ({ inventoryPage }) => {

    await inventoryPage.sortProducts('lohi');

    const prices = await inventoryPage.getAllProductPrices();

    expect(prices[0]).toBeLessThan(prices[5]);

  });

  test('Sort Products High To Low', async ({ inventoryPage }) => {

    await inventoryPage.sortProducts('hilo');

    const prices = await inventoryPage.getAllProductPrices();

    expect(prices[0]).toBeGreaterThan(prices[5]);

  });

  test('Verify Menu Button Is Visible', async ({ inventoryPage }) => {

    await expect(inventoryPage.menuButton).toBeVisible();

  });

  test('Verify Shopping Cart Icon Is Visible', async ({ inventoryPage }) => {

    await expect(inventoryPage.shoppingCart).toBeVisible();

  });

});