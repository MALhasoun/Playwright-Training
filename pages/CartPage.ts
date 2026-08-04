import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;

  readonly pageTitle: Locator;
  readonly cartItems: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.pageTitle = page.locator('.title');

    this.cartItems = page.locator('.cart_item');

    this.checkoutButton = page.locator('[data-test="checkout"]');

    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
  }

  async open() {
    await this.page.goto('/cart.html');
  }

  async checkout() {
    await this.checkoutButton.click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }

async removeProduct(index: number) {
  await this.page
    .locator('.cart_item')
    .nth(index)
    .locator('button')
    .click();
}

async removeFirstItem() {
  await this.removeProduct(0);
}
}