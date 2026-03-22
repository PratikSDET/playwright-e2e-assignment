import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { users } from '../utils/testData';

test('Clear cookies actually removes session', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login(users.valid.username, users.valid.password);

  // Ensure session cookie exists
  const cookiesBefore = await page.context().cookies();
  expect(cookiesBefore.length).toBeGreaterThan(0);

  // Clear cookies
  await page.context().clearCookies();

  const cookiesAfter = await page.context().cookies();
  expect(cookiesAfter.length).toBe(0); // Cookies cleared successfully
});

test('Browser refresh keeps inventory visible', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);

  await login.goto();
  await login.login(users.valid.username, users.valid.password);
  await inventory.addFirstItemToCart();

  await page.reload();

  // Check that all products are visible
  const items = page.locator('.inventory_item');
  await expect(items).toHaveCount(6);

  // Optionally, check first item is visible
  await expect(items.first()).toBeVisible();
});