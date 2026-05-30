import { test, expect } from '@playwright/test';

test.describe('Checkout', () => {
  test.beforeEach(async ({ page }) => {
    // Add item to cart before each test
    await page.goto('/products');
    await page.locator('[href*="/products/"]').first().click();
    await page.click('text=Add to Cart');
    await page.goto('/checkout');
  });

  test('should display checkout form', async ({ page }) => {
    await expect(page.locator('text=Checkout')).toBeVisible();
    await expect(page.locator('text=Shipping Information')).toBeVisible();
  });

  test('should validate shipping form', async ({ page }) => {
    await page.click('button:has-text("Continue to Payment")');
    await expect(page.locator('text=Name is required')).toBeVisible();
  });

  test('should complete checkout flow', async ({ page }) => {
    // Fill shipping
    await page.fill('input[name="name"]', 'John Doe');
    await page.fill('input[name="email"]', 'john@example.com');
    await page.fill('input[name="phone"]', '555-0100');
    await page.fill('input[name="street"]', '123 Main St');
    await page.fill('input[name="city"]', 'New York');
    await page.fill('input[name="state"]', 'NY');
    await page.fill('input[name="postalCode"]', '10001');
    await page.click('button:has-text("Continue to Payment")');

    // Fill payment
    await page.fill('input[name="cardName"]', 'John Doe');
    await page.fill('input[name="cardNumber"]', '4242424242424242');
    await page.fill('input[name="expiryDate"]', '12/25');
    await page.fill('input[name="cvv"]', '123');
    await page.click('button:has-text("Review Order")');

    // Place order
    await page.click('button:has-text("Place Order")');
    await expect(page.locator('text=Order Placed Successfully!')).toBeVisible({ timeout: 10000 });
  });
});
