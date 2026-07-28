import { test, expect } from '../fixtures/fixtures';
import {
  loginData,
  negativeLoginTests,
} from '../test-data/loginData';

test.describe('Login Page', () => {

  test('Verify Login Page Elements', async ({ loginPage }) => {

    await expect(loginPage.usernameInput).toBeVisible();

    await expect(loginPage.passwordInput).toBeVisible();

    await expect(loginPage.loginButton).toBeVisible();

    await expect(loginPage.swagLabsLogo).toBeVisible();

  });

  test('Successful Login', async ({
    page,
    loginPage,
    inventoryPage,
  }) => {

    await loginPage.login(
      loginData.standardUser.username,
      loginData.standardUser.password
    );

    await expect(page).toHaveURL(/inventory.html/);

    await expect(inventoryPage.pageTitle).toBeVisible();

    await expect(inventoryPage.inventoryItems.first()).toBeVisible();

    await expect(inventoryPage.shoppingCart).toBeVisible();

  });

  

  negativeLoginTests.forEach(({ name, data }) => {

    test(name, async ({ loginPage }) => {

      await loginPage.login(
        data.username,
        data.password
      );

      await expect(loginPage.errorMessage).toBeVisible();

      await expect(loginPage.errorMessage).toContainText(
        data.errorMessage
      );

    });

  });

});