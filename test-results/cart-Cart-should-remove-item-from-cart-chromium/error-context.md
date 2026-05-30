# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cart.spec.ts >> Cart >> should remove item from cart
- Location: tests/e2e/cart.spec.ts:29:7

# Error details

```
Test timeout of 30000ms exceeded.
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
    54 × waiting for element to be visible, enabled and stable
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
  3  | test.describe('Cart', () => {
  4  |   test('should add product to cart', async ({ page }) => {
  5  |     await page.goto('/products');
  6  |     await page.locator('[href*="/products/"]').first().click();
  7  |     await page.click('text=Add to Cart');
  8  |     await expect(page.locator('text=Added to Cart!')).toBeVisible();
  9  |   });
  10 | 
  11 |   test('should display cart items', async ({ page }) => {
  12 |     await page.goto('/products');
  13 |     await page.locator('[href*="/products/"]').first().click();
  14 |     await page.click('text=Add to Cart');
  15 |     await page.goto('/cart');
  16 |     await expect(page.locator('text=Shopping Cart')).toBeVisible();
  17 |   });
  18 | 
  19 |   test('should update quantity', async ({ page }) => {
  20 |     await page.goto('/products');
  21 |     await page.locator('[href*="/products/"]').first().click();
  22 |     await page.click('text=Add to Cart');
  23 |     await page.goto('/cart');
  24 |     const plusButton = page.locator('button[aria-label="Increase quantity"]').first();
  25 |     await plusButton.click();
  26 |     await page.waitForTimeout(300);
  27 |   });
  28 | 
  29 |   test('should remove item from cart', async ({ page }) => {
  30 |     await page.goto('/products');
  31 |     await page.locator('[href*="/products/"]').first().click();
> 32 |     await page.click('text=Add to Cart');
     |                ^ Error: page.click: Test timeout of 30000ms exceeded.
  33 |     await page.goto('/cart');
  34 |     await page.locator('button[aria-label*="Remove"]').first().click();
  35 |     await page.waitForTimeout(300);
  36 |   });
  37 | 
  38 |   test('should navigate to checkout', async ({ page }) => {
  39 |     await page.goto('/products');
  40 |     await page.locator('[href*="/products/"]').first().click();
  41 |     await page.click('text=Add to Cart');
  42 |     await page.goto('/cart');
  43 |     await page.click('text=Proceed to Checkout');
  44 |     await expect(page).toHaveURL(/\/checkout/);
  45 |   });
  46 | });
  47 | 
```