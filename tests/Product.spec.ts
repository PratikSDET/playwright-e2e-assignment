import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { users } from '../utils/testData';

test('View product list', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  await login.goto();
  await login.login(users.valid.username, users.valid.password);

  // Fixed: check that at least one product exists
  const count = await page.locator('.inventory_item').count();
  expect(count).toBeGreaterThan(0);
});

test('Sort low to high', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  await login.goto();
  await login.login(users.valid.username, users.valid.password);

  await inventory.sortProducts('lohi');
  const prices = await inventory.getProductPrices();
  for (let i = 0; i < prices.length - 1; i++)
    expect(prices[i]).toBeLessThanOrEqual(prices[i + 1]);
});

test('Sort high to low', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  await login.goto();
  await login.login(users.valid.username, users.valid.password);

  await inventory.sortProducts('hilo');
  const prices = await inventory.getProductPrices();
  for (let i = 0; i < prices.length - 1; i++)
    expect(prices[i]).toBeGreaterThanOrEqual(prices[i + 1]);
});

test('Add first product to cart', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  await login.goto();
  await login.login(users.valid.username, users.valid.password);

  await inventory.addFirstItemToCart();
  await inventory.goToCart();
  await expect(page.locator('.cart_item')).toHaveCount(1);
});

test('Remove product from cart', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  await login.goto();
  await login.login(users.valid.username, users.valid.password);

  await inventory.addFirstItemToCart();
  await inventory.removeItem();
  await inventory.goToCart();
  await expect(page.locator('.cart_item')).toHaveCount(0);
});

test('Add all products', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  await login.goto();
  await login.login(users.valid.username, users.valid.password);

  await inventory.addAllItems();
  await inventory.goToCart();

  // Fixed: check count using count() instead of invalid matcher
  const cartCount = await page.locator('.cart_item').count();
  expect(cartCount).toBeGreaterThan(1);
});

test('View first product details', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  await login.goto();
  await login.login(users.valid.username, users.valid.password);

  await inventory.viewFirstProductDetails();
  await expect(page.locator('.inventory_details_name')).toBeVisible();
});

test('First product image visible', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  await login.goto();
  await login.login(users.valid.username, users.valid.password);

  await expect(page.locator('.inventory_item_img img').first()).toBeVisible();
});