import { Page, Locator } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;

  readonly pageTitle: Locator;
  readonly inventoryItems: Locator;
  readonly shoppingCart: Locator;

  constructor(page: Page) {
    this.page = page;

    this.pageTitle = page.locator('.title');

    this.inventoryItems = page.locator('.inventory_item');

    this.shoppingCart = page.locator('.shopping_cart_link');
  }
}