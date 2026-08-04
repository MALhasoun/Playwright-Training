import { Page, Locator } from '@playwright/test';

export class CheckoutCompletePage {
  readonly page: Page;

  readonly pageTitle: Locator;

  readonly completeHeader: Locator;

  readonly backHomeButton: Locator;
readonly completeText: Locator;
  constructor(page: Page) {
    this.page = page;
this.completeText =
page.locator('.complete-text');
    this.pageTitle =
      page.locator('.title');

    this.completeHeader =
      page.locator('.complete-header');

    this.backHomeButton =
      page.locator('[data-test="back-to-products"]');
  }

  async backHome() {
    await this.backHomeButton.click();
  }
}