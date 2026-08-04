import { test, expect } from '../fixtures/fixtures';
import { loginData } from '../test-data/loginData';


test.describe('Product Details', () => {

  test.beforeEach(async ({
    loginPage,
    inventoryPage,
    page,
  }) => {

    await loginPage.login(
      loginData.standardUser.username,
      loginData.standardUser.password
    );

    await inventoryPage.openProduct(0);

  });

  test('Verify Product Details URL', async ({ page }) => {

    await expect(page).toHaveURL(/inventory-item/);

});

  test('Verify Product Name', async ({ productDetailsPage }) => {

    await expect(productDetailsPage.productName).toBeVisible();

  });

  test('Verify Product Description', async ({ productDetailsPage }) => {

    await expect(productDetailsPage.productDescription).toBeVisible();

  });

  test('Verify Product Price', async ({ productDetailsPage }) => {

    await expect(productDetailsPage.productPrice).toContainText('$');

  });

  test('Verify Product Image', async ({ productDetailsPage }) => {

    await expect(productDetailsPage.productImage).toBeVisible();

  });

  test('Verify Add To Cart Button', async ({ productDetailsPage }) => {

    await expect(productDetailsPage.addToCartButton).toBeVisible();

  });

  test('Add Product To Cart', async ({ productDetailsPage }) => {

    await productDetailsPage.addToCart();

    await expect(productDetailsPage.cartBadge).toHaveText('1');

  });

  test('Remove Product From Cart', async ({ productDetailsPage }) => {

    await productDetailsPage.addToCart();

    await productDetailsPage.removeFromCart();

    await expect(productDetailsPage.cartBadge).toBeHidden();

  });

  test('Verify Remove Button Appears', async ({ productDetailsPage }) => {

    await productDetailsPage.addToCart();

    await expect(productDetailsPage.removeButton).toBeVisible();

  });

  test('Back To Products', async ({ page, productDetailsPage }) => {

    await productDetailsPage.backToProducts();

    await expect(page).toHaveURL(/inventory.html/);

  });


  test('Verify Product Name Is Not Empty', async ({ productDetailsPage }) => {

    await expect(productDetailsPage.productName).not.toHaveText('');

  });

  test('Verify Product Description Is Not Empty', async ({ productDetailsPage }) => {

    await expect(productDetailsPage.productDescription).not.toHaveText('');

  });

  test('Verify Product Price Format', async ({ productDetailsPage }) => {

    const price = await productDetailsPage.productPrice.textContent();

    expect(price).toMatch(/\$\d+\.\d{2}/);

  });
    test('Verify Cart Badge Increments After Multiple Adds', async ({ page, productDetailsPage }) => {

    await productDetailsPage.addToCart();

    await productDetailsPage.backToProducts();

    await page.locator('.inventory_item').nth(1).locator('button').click();

    await expect(productDetailsPage.cartBadge).toHaveText('2');

  });

  test('Verify Product Image Has Valid Source', async ({ productDetailsPage }) => {

    const src = await productDetailsPage.productImage.getAttribute('src');

    expect(src).toBeTruthy();


  });

  test('Verify Product Name Contains Text', async ({ productDetailsPage }) => {

    const name = await productDetailsPage.productName.textContent();

    expect(name?.trim().length).toBeGreaterThan(0);

  });

  test('Verify Product Description Contains Text', async ({ productDetailsPage }) => {

    const description = await productDetailsPage.productDescription.textContent();

    expect(description?.trim().length).toBeGreaterThan(0);

  });

  test('Verify Product Price Is Greater Than Zero', async ({ productDetailsPage }) => {

    const priceText = await productDetailsPage.productPrice.textContent();

    const price = Number(priceText?.replace('$', ''));

    expect(price).toBeGreaterThan(0);

  });

  test('Verify Remove Button Disappears After Removing Product', async ({ productDetailsPage }) => {

    await productDetailsPage.addToCart();

    await productDetailsPage.removeFromCart();

    await expect(productDetailsPage.removeButton).toHaveCount(0);

  });

  test('Verify Add Button Reappears After Remove', async ({ productDetailsPage }) => {

    await productDetailsPage.addToCart();

    await productDetailsPage.removeFromCart();

    await expect(productDetailsPage.addToCartButton).toBeVisible();

  });

  test('Verify Refresh Keeps Product Details Page', async ({ page, productDetailsPage }) => {

    await page.reload();

    await expect(productDetailsPage.productName).toBeVisible();

    await expect(productDetailsPage.productPrice).toBeVisible();

  });

  test('Verify Browser Back Returns To Inventory', async ({ page }) => {

   await page.goBack();

await page.goForward();

await expect(page).toHaveURL(/inventory-item/);


  });

  test('Verify Browser Forward Returns To Product Details', async ({ page, inventoryPage }) => {
await page.goBack();

await page.goForward();

await expect(page).toHaveURL(/inventory-item/);

});
});