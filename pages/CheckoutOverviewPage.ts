import { Page, Locator } from '@playwright/test';

export class CheckoutOverviewPage {
  readonly page: Page;

  readonly pageTitle: Locator;

  readonly finishButton: Locator;

  readonly cancelButton: Locator;

  readonly summaryInfo: Locator;
  readonly itemTotal;
readonly tax;
readonly total;

  constructor(page: Page) {
    this.page = page;
this.itemTotal = page.locator('.summary_subtotal_label');

this.tax = page.locator('.summary_tax_label');

this.total = page.locator('.summary_total_label');
    this.pageTitle =
      page.locator('.title');

    this.finishButton =
      page.locator('[data-test="finish"]');

    this.cancelButton =
      page.locator('[data-test="cancel"]');

    this.summaryInfo =
      page.locator('.summary_info');
  }

  
  async finish() {
  await this.finishButton.click();
}


}