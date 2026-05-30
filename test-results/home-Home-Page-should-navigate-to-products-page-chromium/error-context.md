# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: home.spec.ts >> Home Page >> should navigate to products page
- Location: tests/e2e/home.spec.ts:15:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('text=Shop Now')
    - locator resolved to <button class="inline-flex items-center justify-center rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 focus-visible:ring-indigo-600 h-12 px-6 text-lg bg-white text-indigo-700 hover:bg-indigo-50">…</button>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <img loading="lazy" decoding="async" data-nimg="fill" alt="OPPO Find X7 Ultra" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" class="object-contain p-4 transition-transform group-hover:scale-105" src="/_next/image?url=https%3A%2F%2Fwww.oppo.com%2Fcontent%2Fdam%2Foppo%2Fcommon%2Fmkt%2Fv2-2%2Ffind-x7-ultra%2Fnavigation%2FFind-X7-Ultra-blue-mobile.png&w=3840&q=75" srcset="/_next/image?url=https%3A%2F%2Fwww.oppo.com%2Fcontent%2Fdam%2Foppo%2Fcommon%2Fmkt%2Fv2-2%2Ffind-x7-ultra%2Fnaviga…/> from <section class="container mx-auto px-4 py-8">…</section> subtree intercepts pointer events
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <img loading="lazy" decoding="async" data-nimg="fill" alt="OPPO Find X7 Ultra" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" class="object-contain p-4 transition-transform group-hover:scale-105" src="/_next/image?url=https%3A%2F%2Fwww.oppo.com%2Fcontent%2Fdam%2Foppo%2Fcommon%2Fmkt%2Fv2-2%2Ffind-x7-ultra%2Fnavigation%2FFind-X7-Ultra-blue-mobile.png&w=3840&q=75" srcset="/_next/image?url=https%3A%2F%2Fwww.oppo.com%2Fcontent%2Fdam%2Foppo%2Fcommon%2Fmkt%2Fv2-2%2Ffind-x7-ultra%2Fnaviga…/> from <section class="container mx-auto px-4 py-8">…</section> subtree intercepts pointer events
    - retrying click action
      - waiting 100ms
    57 × waiting for element to be visible, enabled and stable
       - element is visible, enabled and stable
       - scrolling into view if needed
       - done scrolling
       - <img loading="lazy" decoding="async" data-nimg="fill" alt="OPPO Find X7 Ultra" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" class="object-contain p-4 transition-transform group-hover:scale-105" src="/_next/image?url=https%3A%2F%2Fwww.oppo.com%2Fcontent%2Fdam%2Foppo%2Fcommon%2Fmkt%2Fv2-2%2Ffind-x7-ultra%2Fnavigation%2FFind-X7-Ultra-blue-mobile.png&w=3840&q=75" srcset="/_next/image?url=https%3A%2F%2Fwww.oppo.com%2Fcontent%2Fdam%2Foppo%2Fcommon%2Fmkt%2Fv2-2%2Ffind-x7-ultra%2Fnaviga…/> from <section class="container mx-auto px-4 py-8">…</section> subtree intercepts pointer events
     - retrying click action
       - waiting 500ms
    - waiting for element to be visible, enabled and stable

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
      - generic [ref=e33]:
        - text: Apple
        - heading "iPhone 15" [level=1] [ref=e34]
        - paragraph [ref=e35]: Dynamic Island, 48MP camera, A16 Bionic chip. Beautifully designed with a tough glass back and aluminum design....
        - generic [ref=e37]: $800
        - generic [ref=e38]:
          - link "Shop Now" [ref=e39] [cursor=pointer]:
            - /url: /products
            - button "Shop Now" [ref=e40]:
              - text: Shop Now
              - img [ref=e41]
          - link "Learn More" [ref=e43] [cursor=pointer]:
            - /url: /products/apple-iphone-15
            - button "Learn More" [ref=e44]
      - generic [ref=e45]:
        - generic [ref=e46]:
          - heading "Latest Phones" [level=2] [ref=e47]
          - link "View All" [ref=e48] [cursor=pointer]:
            - /url: /products?sort=newest
            - text: View All
            - img [ref=e49]
        - generic [ref=e51]:
          - link "iPhone 15 Pro Max Apple iPhone 15 Pro Max $1200" [ref=e53] [cursor=pointer]:
            - /url: /products/apple-iphone-15-pro-max
            - generic [ref=e54]:
              - img "iPhone 15 Pro Max" [ref=e56]
              - paragraph [ref=e57]: Apple
              - heading "iPhone 15 Pro Max" [level=3] [ref=e58]
              - paragraph [ref=e59]: $1200
          - link "iPhone 15 Apple iPhone 15 $800" [ref=e61] [cursor=pointer]:
            - /url: /products/apple-iphone-15
            - generic [ref=e62]:
              - img "iPhone 15" [ref=e64]
              - paragraph [ref=e65]: Apple
              - heading "iPhone 15" [level=3] [ref=e66]
              - paragraph [ref=e67]: $800
          - link "Xiaomi 14 Pro Xiaomi Xiaomi 14 Pro $900" [ref=e69] [cursor=pointer]:
            - /url: /products/xiaomi-14-pro
            - generic [ref=e70]:
              - img "Xiaomi 14 Pro" [ref=e72]
              - paragraph [ref=e73]: Xiaomi
              - heading "Xiaomi 14 Pro" [level=3] [ref=e74]
              - paragraph [ref=e75]: $900
          - link "Samsung Galaxy S24 Ultra Samsung Samsung Galaxy S24 Ultra $1300" [ref=e77] [cursor=pointer]:
            - /url: /products/samsung-galaxy-s24-ultra
            - generic [ref=e78]:
              - img "Samsung Galaxy S24 Ultra" [ref=e80]
              - paragraph [ref=e81]: Samsung
              - heading "Samsung Galaxy S24 Ultra" [level=3] [ref=e82]
              - paragraph [ref=e83]: $1300
          - link "Samsung Galaxy S24 Samsung Samsung Galaxy S24 $800" [ref=e85] [cursor=pointer]:
            - /url: /products/samsung-galaxy-s24
            - generic [ref=e86]:
              - img "Samsung Galaxy S24" [ref=e88]
              - paragraph [ref=e89]: Samsung
              - heading "Samsung Galaxy S24" [level=3] [ref=e90]
              - paragraph [ref=e91]: $800
          - link "OPPO Find X7 Ultra OPPO OPPO Find X7 Ultra $1100" [ref=e93] [cursor=pointer]:
            - /url: /products/oppo-find-x7
            - generic [ref=e94]:
              - img "OPPO Find X7 Ultra" [ref=e96]
              - paragraph [ref=e97]: OPPO
              - heading "OPPO Find X7 Ultra" [level=3] [ref=e98]
              - paragraph [ref=e99]: $1100
          - link "Redmi Note 13 Pro+ Xiaomi Redmi Note 13 Pro+ $450" [ref=e101] [cursor=pointer]:
            - /url: /products/xiaomi-redmi-note-13-pro
            - generic [ref=e102]:
              - img "Redmi Note 13 Pro+" [ref=e104]
              - paragraph [ref=e105]: Xiaomi
              - heading "Redmi Note 13 Pro+" [level=3] [ref=e106]
              - paragraph [ref=e107]: $450
          - link "iPhone 14 Apple iPhone 14 $700" [ref=e109] [cursor=pointer]:
            - /url: /products/apple-iphone-14
            - generic [ref=e110]:
              - img "iPhone 14" [ref=e112]
              - paragraph [ref=e113]: Apple
              - heading "iPhone 14" [level=3] [ref=e114]
              - paragraph [ref=e115]: $700
      - generic [ref=e116]:
        - generic [ref=e117]:
          - heading "Top Rated" [level=2] [ref=e118]
          - link "View All" [ref=e119] [cursor=pointer]:
            - /url: /products?sort=rating
            - text: View All
            - img [ref=e120]
        - generic [ref=e122]:
          - link "iPhone 15 Pro Max Apple iPhone 15 Pro Max ★4.7 $1200" [ref=e124] [cursor=pointer]:
            - /url: /products/apple-iphone-15-pro-max
            - generic [ref=e125]:
              - img "iPhone 15 Pro Max" [ref=e127]
              - paragraph [ref=e128]: Apple
              - heading "iPhone 15 Pro Max" [level=3] [ref=e129]
              - generic [ref=e130]: ★4.7
              - paragraph [ref=e131]: $1200
          - link "Samsung Galaxy S24 Ultra Samsung Samsung Galaxy S24 Ultra ★4.6 $1300" [ref=e133] [cursor=pointer]:
            - /url: /products/samsung-galaxy-s24-ultra
            - generic [ref=e134]:
              - img "Samsung Galaxy S24 Ultra" [ref=e136]
              - paragraph [ref=e137]: Samsung
              - heading "Samsung Galaxy S24 Ultra" [level=3] [ref=e138]
              - generic [ref=e139]: ★4.6
              - paragraph [ref=e140]: $1300
          - link "iPhone 15 Apple iPhone 15 ★4.5 $800" [ref=e142] [cursor=pointer]:
            - /url: /products/apple-iphone-15
            - generic [ref=e143]:
              - img "iPhone 15" [ref=e145]
              - paragraph [ref=e146]: Apple
              - heading "iPhone 15" [level=3] [ref=e147]
              - generic [ref=e148]: ★4.5
              - paragraph [ref=e149]: $800
          - link "iPhone 14 Apple iPhone 14 ★4.4 $700" [ref=e151] [cursor=pointer]:
            - /url: /products/apple-iphone-14
            - generic [ref=e152]:
              - img "iPhone 14" [ref=e154]
              - paragraph [ref=e155]: Apple
              - heading "iPhone 14" [level=3] [ref=e156]
              - generic [ref=e157]: ★4.4
              - paragraph [ref=e158]: $700
          - link "Samsung Galaxy S24 Samsung Samsung Galaxy S24 ★4.4 $800" [ref=e160] [cursor=pointer]:
            - /url: /products/samsung-galaxy-s24
            - generic [ref=e161]:
              - img "Samsung Galaxy S24" [ref=e163]
              - paragraph [ref=e164]: Samsung
              - heading "Samsung Galaxy S24" [level=3] [ref=e165]
              - generic [ref=e166]: ★4.4
              - paragraph [ref=e167]: $800
          - link "OPPO Find X7 Ultra OPPO OPPO Find X7 Ultra ★4.4 $1100" [ref=e169] [cursor=pointer]:
            - /url: /products/oppo-find-x7
            - generic [ref=e170]:
              - img "OPPO Find X7 Ultra" [ref=e172]
              - paragraph [ref=e173]: OPPO
              - heading "OPPO Find X7 Ultra" [level=3] [ref=e174]
              - generic [ref=e175]: ★4.4
              - paragraph [ref=e176]: $1100
          - link "Samsung Galaxy S23 Samsung Samsung Galaxy S23 ★4.3 $600" [ref=e178] [cursor=pointer]:
            - /url: /products/samsung-galaxy-s23
            - generic [ref=e179]:
              - img "Samsung Galaxy S23" [ref=e181]
              - paragraph [ref=e182]: Samsung
              - heading "Samsung Galaxy S23" [level=3] [ref=e183]
              - generic [ref=e184]: ★4.3
              - paragraph [ref=e185]: $600
          - link "Xiaomi 14 Pro Xiaomi Xiaomi 14 Pro ★4.3 $900" [ref=e187] [cursor=pointer]:
            - /url: /products/xiaomi-14-pro
            - generic [ref=e188]:
              - img "Xiaomi 14 Pro" [ref=e190]
              - paragraph [ref=e191]: Xiaomi
              - heading "Xiaomi 14 Pro" [level=3] [ref=e192]
              - generic [ref=e193]: ★4.3
              - paragraph [ref=e194]: $900
      - generic [ref=e195]:
        - heading "Featured Products" [level=2] [ref=e197]
        - generic [ref=e198]:
          - link "iPhone 15 Pro Max -8% Apple iPhone 15 Pro Max 4.7 $1200$1300 Add iPhone 15 Pro Max to cart" [ref=e199] [cursor=pointer]:
            - /url: /products/apple-iphone-15-pro-max
            - generic [ref=e200]:
              - generic [ref=e201]:
                - img "iPhone 15 Pro Max" [ref=e202]
                - generic [ref=e203]: "-8%"
              - generic [ref=e204]:
                - generic [ref=e205]: Apple
                - heading "iPhone 15 Pro Max" [level=3] [ref=e206]
                - generic [ref=e207]:
                  - img [ref=e208]
                  - img [ref=e210]
                  - img [ref=e212]
                  - img [ref=e214]
                  - img [ref=e216]
                  - text: "4.7"
                - generic [ref=e218]:
                  - generic [ref=e219]:
                    - generic [ref=e220]: $1200
                    - generic [ref=e221]: $1300
                  - button "Add iPhone 15 Pro Max to cart" [ref=e222]:
                    - img [ref=e223]
                    - text: Add
          - link "iPhone 15 Apple iPhone 15 4.5 $800 Add iPhone 15 to cart" [ref=e227] [cursor=pointer]:
            - /url: /products/apple-iphone-15
            - generic [ref=e228]:
              - img "iPhone 15" [ref=e229]
              - generic [ref=e230]:
                - generic [ref=e231]: Apple
                - heading "iPhone 15" [level=3] [ref=e232]
                - generic [ref=e233]:
                  - img [ref=e234]
                  - img [ref=e236]
                  - img [ref=e238]
                  - img [ref=e240]
                  - img [ref=e242]
                  - text: "4.5"
                - generic [ref=e244]:
                  - generic [ref=e246]: $800
                  - button "Add iPhone 15 to cart" [ref=e247]:
                    - img [ref=e248]
                    - text: Add
          - link "Samsung Galaxy S24 Ultra -7% Samsung Samsung Galaxy S24 Ultra 4.6 $1300$1400 Add Samsung Galaxy S24 Ultra to cart" [ref=e252] [cursor=pointer]:
            - /url: /products/samsung-galaxy-s24-ultra
            - generic [ref=e253]:
              - generic [ref=e254]:
                - img "Samsung Galaxy S24 Ultra" [ref=e255]
                - generic [ref=e256]: "-7%"
              - generic [ref=e257]:
                - generic [ref=e258]: Samsung
                - heading "Samsung Galaxy S24 Ultra" [level=3] [ref=e259]
                - generic [ref=e260]:
                  - img [ref=e261]
                  - img [ref=e263]
                  - img [ref=e265]
                  - img [ref=e267]
                  - img [ref=e269]
                  - text: "4.6"
                - generic [ref=e271]:
                  - generic [ref=e272]:
                    - generic [ref=e273]: $1300
                    - generic [ref=e274]: $1400
                  - button "Add Samsung Galaxy S24 Ultra to cart" [ref=e275]:
                    - img [ref=e276]
                    - text: Add
          - link "Samsung Galaxy Z Fold 5 Samsung Samsung Galaxy Z Fold 5 4.2 $1800 Add Samsung Galaxy Z Fold 5 to cart" [ref=e280] [cursor=pointer]:
            - /url: /products/samsung-galaxy-z-fold-5
            - generic [ref=e281]:
              - img "Samsung Galaxy Z Fold 5" [ref=e282]
              - generic [ref=e283]:
                - generic [ref=e284]: Samsung
                - heading "Samsung Galaxy Z Fold 5" [level=3] [ref=e285]
                - generic [ref=e286]:
                  - img [ref=e287]
                  - img [ref=e289]
                  - img [ref=e291]
                  - img [ref=e293]
                  - img [ref=e295]
                  - text: "4.2"
                - generic [ref=e297]:
                  - generic [ref=e299]: $1800
                  - button "Add Samsung Galaxy Z Fold 5 to cart" [ref=e300]:
                    - img [ref=e301]
                    - text: Add
          - link "Xiaomi 14 Pro Xiaomi Xiaomi 14 Pro 4.3 $900 Add Xiaomi 14 Pro to cart" [ref=e305] [cursor=pointer]:
            - /url: /products/xiaomi-14-pro
            - generic [ref=e306]:
              - img "Xiaomi 14 Pro" [ref=e307]
              - generic [ref=e308]:
                - generic [ref=e309]: Xiaomi
                - heading "Xiaomi 14 Pro" [level=3] [ref=e310]
                - generic [ref=e311]:
                  - img [ref=e312]
                  - img [ref=e314]
                  - img [ref=e316]
                  - img [ref=e318]
                  - img [ref=e320]
                  - text: "4.3"
                - generic [ref=e322]:
                  - generic [ref=e324]: $900
                  - button "Add Xiaomi 14 Pro to cart" [ref=e325]:
                    - img [ref=e326]
                    - text: Add
          - link "OPPO Find X7 Ultra OPPO OPPO Find X7 Ultra 4.4 $1100 Add OPPO Find X7 Ultra to cart" [ref=e330] [cursor=pointer]:
            - /url: /products/oppo-find-x7
            - generic [ref=e331]:
              - img "OPPO Find X7 Ultra" [ref=e332]
              - generic [ref=e333]:
                - generic [ref=e334]: OPPO
                - heading "OPPO Find X7 Ultra" [level=3] [ref=e335]
                - generic [ref=e336]:
                  - img [ref=e337]
                  - img [ref=e339]
                  - img [ref=e341]
                  - img [ref=e343]
                  - img [ref=e345]
                  - text: "4.4"
                - generic [ref=e347]:
                  - generic [ref=e349]: $1100
                  - button "Add OPPO Find X7 Ultra to cart" [ref=e350]:
                    - img [ref=e351]
                    - text: Add
      - generic [ref=e355]:
        - heading "Shop by Brand" [level=2] [ref=e356]
        - generic [ref=e357]:
          - link "Apple" [ref=e358] [cursor=pointer]:
            - /url: /products?brand=Apple
          - link "Samsung" [ref=e359] [cursor=pointer]:
            - /url: /products?brand=Samsung
          - link "Google" [ref=e360] [cursor=pointer]:
            - /url: /products?brand=Google
          - link "Xiaomi" [ref=e361] [cursor=pointer]:
            - /url: /products?brand=Xiaomi
          - link "OPPO" [ref=e362] [cursor=pointer]:
            - /url: /products?brand=OPPO
          - link "OnePlus" [ref=e363] [cursor=pointer]:
            - /url: /products?brand=OnePlus
      - generic [ref=e365]:
        - heading "Can't Find What You're Looking For?" [level=2] [ref=e366]
        - paragraph [ref=e367]: Browse our full catalog of smartphones and accessories.
        - link "View All Products" [ref=e368] [cursor=pointer]:
          - /url: /products
          - text: View All Products
          - img [ref=e369]
  - contentinfo [ref=e371]:
    - generic [ref=e372]:
      - generic [ref=e373]:
        - generic [ref=e374]:
          - generic [ref=e375]:
            - generic [ref=e376]: PS
            - text: Phone Store
          - paragraph [ref=e377]: Your trusted destination for the latest smartphones and mobile devices.
        - generic [ref=e378]:
          - heading "Quick Links" [level=3] [ref=e379]
          - list [ref=e380]:
            - listitem [ref=e381]:
              - link "Home" [ref=e382] [cursor=pointer]:
                - /url: /
            - listitem [ref=e383]:
              - link "Products" [ref=e384] [cursor=pointer]:
                - /url: /products
            - listitem [ref=e385]:
              - link "Cart" [ref=e386] [cursor=pointer]:
                - /url: /cart
            - listitem [ref=e387]:
              - link "Orders" [ref=e388] [cursor=pointer]:
                - /url: /orders
        - generic [ref=e389]:
          - heading "Customer Service" [level=3] [ref=e390]
          - list [ref=e391]:
            - listitem [ref=e392]:
              - link "Contact Us" [ref=e393] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e394]:
              - link "Shipping Info" [ref=e395] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e396]:
              - link "Returns" [ref=e397] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e398]:
              - link "FAQ" [ref=e399] [cursor=pointer]:
                - /url: "#"
        - generic [ref=e400]:
          - heading "Stay Connected" [level=3] [ref=e401]
          - paragraph [ref=e402]: Subscribe to get special offers and updates.
          - generic [ref=e403]:
            - link [ref=e404] [cursor=pointer]:
              - /url: "#"
              - img [ref=e405]
            - link [ref=e408] [cursor=pointer]:
              - /url: "#"
              - img [ref=e409]
            - link [ref=e411] [cursor=pointer]:
              - /url: "#"
              - img [ref=e412]
            - link [ref=e415] [cursor=pointer]:
              - /url: "#"
              - img [ref=e416]
      - paragraph [ref=e420]: © 2026 Phone Store. All rights reserved.
  - alert [ref=e421]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('Home Page', () => {
  4  |   test('should load the home page', async ({ page }) => {
  5  |     await page.goto('/');
  6  |     await expect(page).toHaveTitle(/Phone Store/);
  7  |     await expect(page.locator('h1')).toContainText(/Discover Your Next Phone|iPhone/);
  8  |   });
  9  | 
  10 |   test('should display featured products', async ({ page }) => {
  11 |     await page.goto('/');
  12 |     await expect(page.locator('text=Featured Products')).toBeVisible();
  13 |   });
  14 | 
  15 |   test('should navigate to products page', async ({ page }) => {
  16 |     await page.goto('/');
> 17 |     await page.click('text=Shop Now');
     |                ^ Error: page.click: Test timeout of 30000ms exceeded.
  18 |     await expect(page).toHaveURL(/\/products/);
  19 |   });
  20 | 
  21 |   test('should display brand links', async ({ page }) => {
  22 |     await page.goto('/');
  23 |     await expect(page.locator('text=Apple')).toBeVisible();
  24 |     await expect(page.locator('text=Samsung')).toBeVisible();
  25 |   });
  26 | });
  27 | 
```