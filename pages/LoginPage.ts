import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;

  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly swagLabsLogo: Locator;

  constructor(page: Page) {
    this.page = page;

    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.errorMessage = page.getByText('Epic sadface');
    this.swagLabsLogo = page.getByText('Swag Labs');
  }

  async open() {
    await this.page.goto('/');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async loginWithEmptyUsername(password: string) {
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async loginWithEmptyPassword(username: string) {
    await this.usernameInput.fill(username);
    await this.loginButton.click();
  }

  async loginWithEmptyCredentials() {
    await this.loginButton.click();
  }
}