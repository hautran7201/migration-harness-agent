import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
  test('should load the home page', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Phone Store/);
    await expect(page.locator('h1')).toContainText(/Discover Your Next Phone|iPhone/);
  });

  test('should display featured products', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('text=Featured Products')).toBeVisible();
  });

  test('should navigate to products page', async ({ page }) => {
    await page.goto('/');
    await page.click('text=Shop Now');
    await expect(page).toHaveURL(/\/products/);
  });

  test('should display brand links', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('text=Apple')).toBeVisible();
    await expect(page.locator('text=Samsung')).toBeVisible();
  });
});
