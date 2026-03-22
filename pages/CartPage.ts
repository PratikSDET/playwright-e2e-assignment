import { Page } from '@playwright/test';

export class CartPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async removeItem() {
    await this.page.click('.cart_button');
  }

  async checkout() {
    await this.page.click('#checkout');
  }

  async continueShopping() {
    await this.page.click('#continue-shopping');
  }

  async goToCart() {
    await this.page.click('.shopping_cart_link');
  }
}