import { test, expect } from '../fixtures/fixtures';
import { loginData } from '../test-data/loginData';

test.describe('Side Menu', () => {

  test.beforeEach(async ({
    loginPage,
  }) => {

    await loginPage.login(
      loginData.standardUser.username,
      loginData.standardUser.password
    );

  });

  test('Open Menu', async ({ menuPage }) => {

    await menuPage.openMenu();

    await expect(menuPage.logoutLink).toBeVisible();

  });

  test('Close Menu', async ({ menuPage }) => {

    await menuPage.openMenu();

    await menuPage.closeMenu();

    await expect(menuPage.closeButton).toBeHidden();

  });

  test('Verify About Link', async ({ page, menuPage }) => {

    await menuPage.openMenu();

    await menuPage.aboutLink.click();

    await expect(page).toHaveURL(/saucelabs/);

  });

  test('Logout', async ({ page, menuPage }) => {

    await menuPage.openMenu();

    await menuPage.logout();

    await expect(page).toHaveURL('/');

  });

  test('Reset App State', async ({
    inventoryPage,
    menuPage,
  }) => {

    await inventoryPage.addProductToCart(0);

    await menuPage.openMenu();

    await menuPage.resetAppState();

    await expect(inventoryPage.cartBadge).toBeHidden();

  });

  test('Menu Contains Logout', async ({ menuPage }) => {

    await menuPage.openMenu();

    await expect(menuPage.logoutLink).toBeVisible();

  });

  test('Menu Contains About', async ({ menuPage }) => {

    await menuPage.openMenu();

    await expect(menuPage.aboutLink).toBeVisible();

  });

  test('Menu Contains Reset App State', async ({ menuPage }) => {

    await menuPage.openMenu();

    await expect(menuPage.resetAppStateLink).toBeVisible();

  });

});