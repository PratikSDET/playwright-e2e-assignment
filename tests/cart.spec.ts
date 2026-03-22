import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { users } from '../utils/testData';

test('Go to cart after adding product', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);

  await login.goto();
  await login.login(users.valid.username, users.valid.password);

  await inventory.addFirstItemToCart();
  await cart.goToCart();

  const count = await page.locator('.cart_item').count();
  expect(count).toBe(1);
});

test('Remove item from cart', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);

  await login.goto();
  await login.login(users.valid.username, users.valid.password);

  await inventory.addFirstItemToCart();
  await cart.goToCart();
  await cart.removeItem();

  const count = await page.locator('.cart_item').count();
  expect(count).toBe(0);
});

test('Continue shopping returns to inventory', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);

  await login.goto();
  await login.login(users.valid.username, users.valid.password);

  await inventory.addFirstItemToCart();
  await cart.goToCart();
  await cart.continueShopping();

  await expect(page).toHaveURL(/inventory/);
});

test('Add two products to cart', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);

  await login.goto();
  await login.login(users.valid.username, users.valid.password);

  // Add first two distinct items
  await page.locator('.inventory_item button').nth(0).click();
  await page.locator('.inventory_item button').nth(1).click();

  await cart.goToCart();

  const count = await page.locator('.cart_item').count();
  expect(count).toBe(2);
});

test('Cart badge shows correct number', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);

  await login.goto();
  await login.login(users.valid.username, users.valid.password);

  // Add first two items
  await page.locator('.inventory_item button').nth(0).click();
  await page.locator('.inventory_item button').nth(1).click();

  const badgeText = await page.locator('.shopping_cart_badge').textContent();
  expect(badgeText).toBe('2');
});

test('Empty cart shows 0 items', async ({ page }) => {
  const login = new LoginPage(page);
  const cart = new CartPage(page);

  await login.goto();
  await login.login(users.valid.username, users.valid.password);
  await cart.goToCart();

  const count = await page.locator('.cart_item').count();
  expect(count).toBe(0);
});