import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { users } from '../utils/testData';

test('Checkout with valid info', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  await login.goto();
  await login.login(users.valid.username, users.valid.password);
  await inventory.addFirstItemToCart();
  await cart.goToCart();
  await cart.checkout();
  await checkout.fillDetails('John', 'Doe', '12345');
  await checkout.continue();
  await checkout.finish();

  await expect(page.locator('.complete-header')).toHaveText(/thank you for your order!/i);
});

test('Checkout missing first name shows error', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  await login.goto();
  await login.login(users.valid.username, users.valid.password);
  await inventory.addFirstItemToCart();
  await cart.goToCart();
  await cart.checkout();
  await checkout.fillDetails('', 'Doe', '12345');
  await checkout.continue();

  await expect(page.locator('[data-test="error"]')).toBeVisible();
});

test('Checkout missing postal code shows error', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  await login.goto();
  await login.login(users.valid.username, users.valid.password);
  await inventory.addFirstItemToCart();
  await cart.goToCart();
  await cart.checkout();
  await checkout.fillDetails('John', 'Doe', '');
  await checkout.continue();

  await expect(page.locator('[data-test="error"]')).toBeVisible();
});

test('Cancel checkout returns to cart', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  await login.goto();
  await login.login(users.valid.username, users.valid.password);
  await inventory.addFirstItemToCart();
  await cart.goToCart();
  await cart.checkout();
  await checkout.fillDetails('John', 'Doe', '12345');

  await page.click('#cancel');
  await expect(page).toHaveURL(/cart/);
});

test('Back navigation during checkout', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  await login.goto();
  await login.login(users.valid.username, users.valid.password);
  await inventory.addFirstItemToCart();
  await cart.goToCart();
  await cart.checkout();
  await checkout.fillDetails('John', 'Doe', '12345');
  await checkout.continue();

  await page.goBack();
  await expect(page).toHaveURL(/checkout-step-one/);
});

test('Order confirmation visible after finish', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  await login.goto();
  await login.login(users.valid.username, users.valid.password);
  await inventory.addFirstItemToCart();
  await cart.goToCart();
  await cart.checkout();
  await checkout.fillDetails('John', 'Doe', '12345');
  await checkout.continue();
  await checkout.finish();

  await expect(page.locator('.complete-header')).toBeVisible();
});