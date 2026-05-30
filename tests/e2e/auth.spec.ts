import { test, expect } from '@playwright/test';

test.describe('Authentication', () => {
  test('should display login page', async ({ page }) => {
    await page.goto('/login');
    await expect(page.locator('h1')).toContainText('Login');
    await expect(page.locator('text=Demo credentials')).toBeVisible();
  });

  test('should login with demo credentials', async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[name="email"]', 'demo@phonestore.com');
    await page.fill('input[name="password"]', 'demo1234');
    await page.click('button:has-text("Sign In")');
    await expect(page).toHaveURL('/');
  });

  test('should show error for invalid credentials', async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[name="email"]', 'wrong@example.com');
    await page.fill('input[name="password"]', 'wrongpass');
    await page.click('button:has-text("Sign In")');
    await expect(page.locator('text=Invalid email or password')).toBeVisible();
  });

  test('should display register page', async ({ page }) => {
    await page.goto('/register');
    await expect(page.locator('h1')).toContainText('Create Account');
  });

  test('should register new user', async ({ page }) => {
    await page.goto('/register');
    await page.fill('input[name="name"]', 'Test User');
    await page.fill('input[name="email"]', 'test@example.com');
    await page.fill('input[name="password"]', 'password123');
    await page.fill('input[name="confirmPassword"]', 'password123');
    await page.click('button:has-text("Create Account")');
    await expect(page).toHaveURL('/');
  });

  test('should logout', async ({ page }) => {
    // Login first
    await page.goto('/login');
    await page.fill('input[name="email"]', 'demo@phonestore.com');
    await page.fill('input[name="password"]', 'demo1234');
    await page.click('button:has-text("Sign In")');
    await page.waitForURL('/');

    // Logout
    await page.click('button:has-text("Logout")');
    await page.waitForTimeout(500);
    await expect(page.locator('text=Login')).toBeVisible();
  });
});
