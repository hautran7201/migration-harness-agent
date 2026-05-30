# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: checkout.spec.ts >> Checkout >> should validate shipping form
- Location: tests/e2e/checkout.spec.ts:17:7

# Error details

```
Test timeout of 30000ms exceeded while running "beforeEach" hook.
```

```
Error: page.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('text=Add to Cart')
    - locator resolved to <button class="inline-flex items-center justify-center rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-indigo-600 text-white hover:bg-indigo-700 focus-visible:ring-indigo-600 h-12 px-6 text-lg w-full sm:w-auto">…</button>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <img sizes="64px" loading="lazy" decoding="async" data-nimg="fill" alt="iPhone 15 Pro Max 2" class="object-contain p-1" src="/_next/image?url=https%3A%2F%2Fstore.storeimages.cdn-apple.com%2F4982%2Fas-images.apple.com%2Fis%2Fiphone-15-pro-max-blue-titanium-select%3Fwid%3D940%26hei%3D1112%26fmt%3Dpng-alpha%26.v%3D1693330037000&w=3840&q=75" srcset="/_next/image?url=https%3A%2F%2Fstore.storeimages.cdn-apple.com%2F4982%2Fas-images.apple.com%2Fis%2Fiphone-15-pro-max-blue-titanium-select%3Fwid%3D940%26hei…/> from <div>…</div> subtree intercepts pointer events
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <img sizes="64px" loading="lazy" decoding="async" data-nimg="fill" alt="iPhone 15 Pro Max 2" class="object-contain p-1" src="/_next/image?url=https%3A%2F%2Fstore.storeimages.cdn-apple.com%2F4982%2Fas-images.apple.com%2Fis%2Fiphone-15-pro-max-blue-titanium-select%3Fwid%3D940%26hei%3D1112%26fmt%3Dpng-alpha%26.v%3D1693330037000&w=3840&q=75" srcset="/_next/image?url=https%3A%2F%2Fstore.storeimages.cdn-apple.com%2F4982%2Fas-images.apple.com%2Fis%2Fiphone-15-pro-max-blue-titanium-select%3Fwid%3D940%26hei…/> from <div>…</div> subtree intercepts pointer events
    - retrying click action
      - waiting 100ms
    55 × waiting for element to be visible, enabled and stable
       - element is visible, enabled and stable
       - scrolling into view if needed
       - done scrolling
       - <img sizes="64px" loading="lazy" decoding="async" data-nimg="fill" alt="iPhone 15 Pro Max 2" class="object-contain p-1" src="/_next/image?url=https%3A%2F%2Fstore.storeimages.cdn-apple.com%2F4982%2Fas-images.apple.com%2Fis%2Fiphone-15-pro-max-blue-titanium-select%3Fwid%3D940%26hei%3D1112%26fmt%3Dpng-alpha%26.v%3D1693330037000&w=3840&q=75" srcset="/_next/image?url=https%3A%2F%2Fstore.storeimages.cdn-apple.com%2F4982%2Fas-images.apple.com%2Fis%2Fiphone-15-pro-max-blue-titanium-select%3Fwid%3D940%26hei…/> from <div>…</div> subtree intercepts pointer events
     - retrying click action
       - waiting 500ms

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e4]:
      - link "PS Phone Store" [ref=e5] [cursor=pointer]:
        - /url: /
        - generic [ref=e6]: PS
        - text: Phone Store
      - navigation [ref=e7]:
        - link "Home" [ref=e8] [cursor=pointer]:
          - /url: /
        - link "Products" [ref=e9] [cursor=pointer]:
          - /url: /products
      - generic [ref=e11]:
        - img [ref=e12]
        - textbox "Search phones..." [ref=e15]
      - generic [ref=e16]:
        - link "Login" [ref=e17] [cursor=pointer]:
          - /url: /login
          - img [ref=e18]
          - text: Login
        - link [ref=e21] [cursor=pointer]:
          - /url: /cart
          - img [ref=e22]
        - button "Toggle menu" [ref=e26]:
          - img [ref=e27]
  - main [ref=e28]:
    - generic [ref=e29]:
      - navigation [ref=e30]:
        - link [ref=e31] [cursor=pointer]:
          - /url: /
          - img [ref=e32]
        - img [ref=e35]
        - link "Products" [ref=e37] [cursor=pointer]:
          - /url: /products
        - img [ref=e38]
        - text: iPhone 15 Pro Max
      - generic [ref=e40]:
        - generic [ref=e41]:
          - generic [ref=e42]:
            - img "iPhone 15 Pro Max" [ref=e43]
            - generic [ref=e44]: "-8%"
            - button [ref=e45]:
              - img [ref=e46]
            - button [ref=e48]:
              - img [ref=e49]
          - generic [ref=e51]:
            - button "iPhone 15 Pro Max 1" [ref=e52]:
              - img "iPhone 15 Pro Max 1" [ref=e53]
            - button "iPhone 15 Pro Max 2" [ref=e54]:
              - img "iPhone 15 Pro Max 2" [ref=e55]
        - generic [ref=e56]:
          - text: Apple
          - heading "iPhone 15 Pro Max" [level=1] [ref=e57]
          - generic [ref=e58]:
            - generic [ref=e59]:
              - img [ref=e60]
              - img [ref=e62]
              - img [ref=e64]
              - img [ref=e66]
              - img [ref=e68]
              - text: "4.7"
            - generic [ref=e70]: 3241 reviews
          - generic [ref=e71]:
            - generic [ref=e72]: $1199.99
            - generic [ref=e73]: $1299.99
          - paragraph [ref=e74]: The most powerful iPhone ever. A17 Pro chip, 48MP camera system with 5x optical zoom, titanium design, and all-day battery life.
          - generic [ref=e75]:
            - img [ref=e76]
            - generic [ref=e78]: In Stock (45 available)
          - generic [ref=e79]:
            - heading "Color" [level=3] [ref=e80]
            - generic [ref=e81]:
              - button "Black Titanium" [ref=e82]
              - button "White Titanium" [ref=e83]
              - button "Blue Titanium" [ref=e84]
              - button "Natural Titanium" [ref=e85]
          - generic [ref=e86]:
            - heading "Quantity" [level=3] [ref=e87]
            - generic [ref=e88]:
              - button [ref=e89]:
                - img [ref=e90]
              - text: "1"
              - button [ref=e92]:
                - img [ref=e93]
          - button "Add to Cart" [ref=e96]:
            - img [ref=e97]
            - text: Add to Cart
      - generic [ref=e101]:
        - heading "Specifications" [level=2] [ref=e102]
        - generic [ref=e104]:
          - generic [ref=e105]: display6.7" Super Retina XDR OLED
          - generic [ref=e106]: processorA17 Pro Chip
          - generic [ref=e107]: ram8 GB
          - generic [ref=e108]: storage256 GB
          - generic [ref=e109]: camera48MP Main + 12MP Ultra Wide + 12MP Telephoto (5x)
          - generic [ref=e110]: battery29 hours video playback
          - generic [ref=e111]: osiOS 17
          - generic [ref=e112]: weight221g
  - contentinfo [ref=e113]:
    - generic [ref=e114]:
      - generic [ref=e115]:
        - generic [ref=e116]:
          - generic [ref=e117]:
            - generic [ref=e118]: PS
            - text: Phone Store
          - paragraph [ref=e119]: Your trusted destination for the latest smartphones and mobile devices.
        - generic [ref=e120]:
          - heading "Quick Links" [level=3] [ref=e121]
          - list [ref=e122]:
            - listitem [ref=e123]:
              - link "Home" [ref=e124] [cursor=pointer]:
                - /url: /
            - listitem [ref=e125]:
              - link "Products" [ref=e126] [cursor=pointer]:
                - /url: /products
            - listitem [ref=e127]:
              - link "Cart" [ref=e128] [cursor=pointer]:
                - /url: /cart
            - listitem [ref=e129]:
              - link "Orders" [ref=e130] [cursor=pointer]:
                - /url: /orders
        - generic [ref=e131]:
          - heading "Customer Service" [level=3] [ref=e132]
          - list [ref=e133]:
            - listitem [ref=e134]:
              - link "Contact Us" [ref=e135] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e136]:
              - link "Shipping Info" [ref=e137] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e138]:
              - link "Returns" [ref=e139] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e140]:
              - link "FAQ" [ref=e141] [cursor=pointer]:
                - /url: "#"
        - generic [ref=e142]:
          - heading "Stay Connected" [level=3] [ref=e143]
          - paragraph [ref=e144]: Subscribe to get special offers and updates.
          - generic [ref=e145]:
            - link [ref=e146] [cursor=pointer]:
              - /url: "#"
              - img [ref=e147]
            - link [ref=e150] [cursor=pointer]:
              - /url: "#"
              - img [ref=e151]
            - link [ref=e153] [cursor=pointer]:
              - /url: "#"
              - img [ref=e154]
            - link [ref=e157] [cursor=pointer]:
              - /url: "#"
              - img [ref=e158]
      - paragraph [ref=e162]: © 2026 Phone Store. All rights reserved.
  - alert [ref=e163]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('Checkout', () => {
  4  |   test.beforeEach(async ({ page }) => {
  5  |     // Add item to cart before each test
  6  |     await page.goto('/products');
  7  |     await page.locator('[href*="/products/"]').first().click();
> 8  |     await page.click('text=Add to Cart');
     |                ^ Error: page.click: Test timeout of 30000ms exceeded.
  9  |     await page.goto('/checkout');
  10 |   });
  11 | 
  12 |   test('should display checkout form', async ({ page }) => {
  13 |     await expect(page.locator('text=Checkout')).toBeVisible();
  14 |     await expect(page.locator('text=Shipping Information')).toBeVisible();
  15 |   });
  16 | 
  17 |   test('should validate shipping form', async ({ page }) => {
  18 |     await page.click('button:has-text("Continue to Payment")');
  19 |     await expect(page.locator('text=Name is required')).toBeVisible();
  20 |   });
  21 | 
  22 |   test('should complete checkout flow', async ({ page }) => {
  23 |     // Fill shipping
  24 |     await page.fill('input[name="name"]', 'John Doe');
  25 |     await page.fill('input[name="email"]', 'john@example.com');
  26 |     await page.fill('input[name="phone"]', '555-0100');
  27 |     await page.fill('input[name="street"]', '123 Main St');
  28 |     await page.fill('input[name="city"]', 'New York');
  29 |     await page.fill('input[name="state"]', 'NY');
  30 |     await page.fill('input[name="postalCode"]', '10001');
  31 |     await page.click('button:has-text("Continue to Payment")');
  32 | 
  33 |     // Fill payment
  34 |     await page.fill('input[name="cardName"]', 'John Doe');
  35 |     await page.fill('input[name="cardNumber"]', '4242424242424242');
  36 |     await page.fill('input[name="expiryDate"]', '12/25');
  37 |     await page.fill('input[name="cvv"]', '123');
  38 |     await page.click('button:has-text("Review Order")');
  39 | 
  40 |     // Place order
  41 |     await page.click('button:has-text("Place Order")');
  42 |     await expect(page.locator('text=Order Placed Successfully!')).toBeVisible({ timeout: 10000 });
  43 |   });
  44 | });
  45 | 
```