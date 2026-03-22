import { Page } from '@playwright/test';

export class InventoryPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async addFirstItemToCart() {
    await this.page.click('.inventory_item button');
  }

  async removeItem() {
    await this.page.click('.inventory_item button');
  }

  async addAllItems() {
    const buttons = await this.page.locator('.inventory_item button').elementHandles();
    for (const btn of buttons) await btn.click();
  }

  async goToCart() {
    await this.page.click('.shopping_cart_link');
  }

  async sortProducts(option: 'lohi' | 'hilo') {
    const value = option === 'lohi' ? 'lohi' : 'hilo';
    await this.page.selectOption('.product_sort_container', value);
  }

  async viewFirstProductDetails() {
    await this.page.click('.inventory_item_name');
  }

  // ✅ Add this method to fix your error
  async getProductPrices(): Promise<number[]> {
    const pricesText = await this.page.locator('.inventory_item_price').allTextContents();
    return pricesText.map(p => parseFloat(p.replace('$', '')));
  }
}