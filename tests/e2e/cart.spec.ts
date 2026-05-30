import { test, expect } from '@playwright/test';

test.describe('Cart', () => {
  test('should add product to cart', async ({ page }) => {
    await page.goto('/products');
    await page.locator('[href*="/products/"]').first().click();
    await page.click('text=Add to Cart');
    await expect(page.locator('text=Added to Cart!')).toBeVisible();
  });

  test('should display cart items', async ({ page }) => {
    await page.goto('/products');
    await page.locator('[href*="/products/"]').first().click();
    await page.click('text=Add to Cart');
    await page.goto('/cart');
    await expect(page.locator('text=Shopping Cart')).toBeVisible();
  });

  test('should update quantity', async ({ page }) => {
    await page.goto('/products');
    await page.locator('[href*="/products/"]').first().click();
    await page.click('text=Add to Cart');
    await page.goto('/cart');
    const plusButton = page.locator('button[aria-label="Increase quantity"]').first();
    await plusButton.click();
    await page.waitForTimeout(300);
  });

  test('should remove item from cart', async ({ page }) => {
    await page.goto('/products');
    await page.locator('[href*="/products/"]').first().click();
    await page.click('text=Add to Cart');
    await page.goto('/cart');
    await page.locator('button[aria-label*="Remove"]').first().click();
    await page.waitForTimeout(300);
  });

  test('should navigate to checkout', async ({ page }) => {
    await page.goto('/products');
    await page.locator('[href*="/products/"]').first().click();
    await page.click('text=Add to Cart');
    await page.goto('/cart');
    await page.click('text=Proceed to Checkout');
    await expect(page).toHaveURL(/\/checkout/);
  });
});
