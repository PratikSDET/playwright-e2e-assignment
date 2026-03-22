import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { users } from '../utils/testData';

test('Valid Login', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login(users.valid.username, users.valid.password);
  await expect(page).toHaveURL(/inventory/);
});

test('Invalid Password', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login(users.valid.username, 'wrongpass');
  await expect(login.getError()).toBeVisible();
});

test('Invalid Username', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('wronguser', users.valid.password);
  await expect(login.getError()).toBeVisible();
});

test('Empty Fields', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('', '');
  await expect(login.getError()).toBeVisible();
});

test('Locked User', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('locked_out_user', users.valid.password);
  await expect(login.getError()).toBeVisible();
});

test('SQL Injection Attempt', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login("' OR '1'='1", "' OR '1'='1");
  await expect(login.getError()).toBeVisible();
});

test('Special Characters', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('!@#$%', '^&*()');
  await expect(login.getError()).toBeVisible();
});

test('Case Sensitivity', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('STANDARD_USER', users.valid.password);
  await expect(login.getError()).toBeVisible();
});