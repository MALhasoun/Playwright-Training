import { Page, Locator } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;

  // Page Elements
  readonly pageTitle: Locator;
  readonly inventoryItems: Locator;
  readonly shoppingCart: Locator;
  readonly cartBadge: Locator;
  readonly productSort: Locator;
  readonly menuButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.pageTitle = page.locator('.title');
    this.inventoryItems = page.locator('.inventory_item');
    this.shoppingCart = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.productSort = page.locator('[data-test="product-sort-container"]');
    this.menuButton = page.locator('#react-burger-menu-btn');
  }

  // =========================
  // Navigation
  // =========================

  async openCart() {
    await this.shoppingCart.click();
  }

  async openMenu() {
    await this.menuButton.click();
  }

  // =========================
  // Products
  // =========================

  async getProductsCount() {
    return await this.inventoryItems.count();
  }

  async getProductName(index: number) {
    return await this.inventoryItems
      .nth(index)
      .locator('.inventory_item_name')
      .textContent();
  }

  async getProductDescription(index: number) {
    return await this.inventoryItems
      .nth(index)
      .locator('.inventory_item_desc')
      .textContent();
  }

  async getProductPrice(index: number) {
    return await this.inventoryItems
      .nth(index)
      .locator('.inventory_item_price')
      .textContent();
  }

  async openProduct(index: number) {
    await this.inventoryItems
      .nth(index)
      .locator('.inventory_item_name')
      .click();
  }

  // =========================
  // Cart
  // =========================

  async addProductToCart(index: number) {
    await this.inventoryItems
      .nth(index)
      .locator('button')
      .click();
  }

  async removeProductFromCart(index: number) {
    await this.inventoryItems
      .nth(index)
      .locator('button')
      .click();
  }

  async getCartBadgeCount() {
    return await this.cartBadge.textContent();
  }

  // =========================
  // Sorting
  // =========================

  async sortProducts(option: string) {
    await this.productSort.selectOption(option);
  }

  async getAllProductNames() {
    return await this.page
      .locator('.inventory_item_name')
      .allTextContents();
  }

  async getAllProductPrices() {
    const prices = await this.page
      .locator('.inventory_item_price')
      .allTextContents();

    return prices.map(price =>
      Number(price.replace('$', ''))
    );
  }
}