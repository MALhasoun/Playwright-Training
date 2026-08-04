import { test, expect } from '../fixtures/fixtures';
import { loginData } from '../test-data/loginData';

test.describe('Checkout Flow', () => {

  test.beforeEach(async ({
    loginPage,
    inventoryPage,
    cartPage,
  }) => {

    await loginPage.login(
      loginData.standardUser.username,
      loginData.standardUser.password
    );

    await inventoryPage.addProductToCart(0);
    await inventoryPage.openCart();

    await cartPage.checkout();

  });

  test('Verify Checkout Information Page', async ({
    page,
    checkoutPage,
  }) => {

    await expect(page).toHaveURL(/checkout-step-one/);

    await expect(checkoutPage.firstNameInput).toBeVisible();
    await expect(checkoutPage.lastNameInput).toBeVisible();
    await expect(checkoutPage.postalCodeInput).toBeVisible();

  });

  test('Successful Checkout Information', async ({
    page,
    checkoutPage,
  }) => {

    await checkoutPage.fillInformation(
      'Mohammed',
      'Alhasoun',
      '12345'
    );

    await checkoutPage.continue();

    await expect(page).toHaveURL(/checkout-step-two/);

  });

  test('First Name Required', async ({
    checkoutPage,
  }) => {

    await checkoutPage.fillInformation(
      '',
      'Test',
      '12345'
    );

    await checkoutPage.continue();

    await expect(checkoutPage.errorMessage)
      .toContainText('First Name is required');

  });

  test('Last Name Required', async ({
    checkoutPage,
  }) => {

    await checkoutPage.fillInformation(
      'Mohammed',
      '',
      '12345'
    );

    await checkoutPage.continue();

    await expect(checkoutPage.errorMessage)
      .toContainText('Last Name is required');

  });

  test('Postal Code Required', async ({
    checkoutPage,
  }) => {

    await checkoutPage.fillInformation(
      'Mohammed',
      'Test',
      ''
    );

    await checkoutPage.continue();

    await expect(checkoutPage.errorMessage)
      .toContainText('Postal Code is required');

  });

  test('Empty Checkout Form', async ({
    checkoutPage,
  }) => {

    await checkoutPage.continue();

    await expect(checkoutPage.errorMessage)
      .toContainText('First Name is required');

  });

  test('Cancel Checkout', async ({
    page,
    checkoutPage,
  }) => {

    await checkoutPage.cancel();

    await expect(page).toHaveURL(/cart.html/);

  });

  test('Overview Page Title', async ({
    checkoutPage,
    checkoutOverviewPage,
  }) => {

    await checkoutPage.fillInformation(
      'Mohammed',
      'Test',
      '12345'
    );

    await checkoutPage.continue();

    await expect(checkoutOverviewPage.pageTitle)
      .toContainText('Checkout: Overview');

  });

  test('Verify Item Total', async ({
    checkoutPage,
    checkoutOverviewPage,
  }) => {

    await checkoutPage.fillInformation(
      'Mohammed',
      'Test',
      '12345'
    );

    await checkoutPage.continue();

    await expect(checkoutOverviewPage.itemTotal)
      .toContainText('Item total');

  });

  test('Verify Tax', async ({
    checkoutPage,
    checkoutOverviewPage,
  }) => {

    await checkoutPage.fillInformation(
      'Mohammed',
      'Test',
      '12345'
    );

    await checkoutPage.continue();

    await expect(checkoutOverviewPage.tax)
      .toContainText('Tax');

  });

  test('Verify Total', async ({
    checkoutPage,
    checkoutOverviewPage,
  }) => {

    await checkoutPage.fillInformation(
      'Mohammed',
      'Test',
      '12345'
    );

    await checkoutPage.continue();

    await expect(checkoutOverviewPage.total)
      .toContainText('Total');

  });

  test('Finish Order', async ({
    page,
    checkoutPage,
    checkoutOverviewPage,
  }) => {

    await checkoutPage.fillInformation(
      'Mohammed',
      'Test',
      '12345'
    );

    await checkoutPage.continue();

    await checkoutOverviewPage.finish();

    await expect(page).toHaveURL(/checkout-complete/);

  });

  test('Verify Thank You Message', async ({
    checkoutPage,
    checkoutOverviewPage,
    checkoutCompletePage,
  }) => {

    await checkoutPage.fillInformation(
      'Mohammed',
      'Test',
      '12345'
    );

    await checkoutPage.continue();

    await checkoutOverviewPage.finish();

    await expect(checkoutCompletePage.completeHeader)
      .toContainText('Thank you');

  });

  test('Verify Complete Text', async ({
    checkoutPage,
    checkoutOverviewPage,
    checkoutCompletePage,
  }) => {

    await checkoutPage.fillInformation(
      'Mohammed',
      'Test',
      '12345'
    );

    await checkoutPage.continue();

    await checkoutOverviewPage.finish();

    await expect(checkoutCompletePage.completeText)
      .toBeVisible();

  });

  test('Back Home', async ({
    page,
    checkoutPage,
    checkoutOverviewPage,
    checkoutCompletePage,
  }) => {

    await checkoutPage.fillInformation(
      'Mohammed',
      'Test',
      '12345'
    );

    await checkoutPage.continue();

    await checkoutOverviewPage.finish();

    await checkoutCompletePage.backHome();

    await expect(page).toHaveURL(/inventory.html/);

  });

});