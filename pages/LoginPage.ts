import { Page, Locator } from '@playwright/test';

export class LoginPage {
  private page: Page;
  private errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    // Selector for the login error message
    this.errorMessage = page.locator('[data-test="error"]');
  }

  async goto() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  async login(username: string, password: string) {
    await this.page.fill('#user-name', username);
    await this.page.fill('#password', password);
    await this.page.click('#login-button');
  }

  // ✅ Add this function to return the error locator
  getError() {
    return this.errorMessage;
  }
}