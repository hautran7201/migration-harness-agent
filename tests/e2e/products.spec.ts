import { test, expect } from '@playwright/test';

test.describe('Products Page', () => {
  test('should display products grid', async ({ page }) => {
    await page.goto('/products');
    await expect(page.locator('h1')).toContainText('Phones & Devices');
    await expect(page.locator('text=Showing').first()).toBeVisible();
  });

  test('should filter by brand', async ({ page }) => {
    await page.goto('/products');
    await page.click('text=Apple');
    await page.waitForTimeout(500);
    const products = page.locator('[href*="/products/"]');
    await expect(products.first()).toBeVisible();
  });

  test('should sort products', async ({ page }) => {
    await page.goto('/products');
    await page.selectOption('select', 'price-asc');
    await page.waitForTimeout(500);
    await expect(page.locator('text=Showing').first()).toBeVisible();
  });

  test('should navigate to product detail', async ({ page }) => {
    await page.goto('/products');
    await page.locator('[href*="/products/"]').first().click();
    await expect(page.locator('text=Add to Cart')).toBeVisible();
  });
});
