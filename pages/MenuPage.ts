import { Page, Locator, expect } from '@playwright/test';

export class MenuPage {
  readonly page: Page;

  readonly menuButton: Locator;

  readonly closeButton: Locator;

  readonly allItems: Locator;

  readonly aboutLink: Locator;

  readonly logoutLink: Locator;

  readonly resetAppStateLink: Locator;
  

  constructor(page: Page) {
    this.page = page;

    this.menuButton =
      page.locator('#react-burger-menu-btn');

    this.closeButton =
      page.locator('#react-burger-cross-btn');

    this.allItems =
      page.locator('#inventory_sidebar_link');

    this.aboutLink =
      page.locator('#about_sidebar_link');

    this.logoutLink =
      page.locator('#logout_sidebar_link');

    this.resetAppStateLink =
      page.locator('#reset_sidebar_link');
  }

async openMenu() {

  await this.menuButton.click();

  await this.closeButton.waitFor({
    state: 'visible'
  });

}
 async closeMenu() {

  await this.closeButton.click();

  await this.menuButton.waitFor({
    state: 'visible'
  });

}

  async logout() {
  await this.logoutLink.click();
}

async resetAppState() {
  await this.resetAppStateLink.click();
}
}