# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: home.spec.ts >> Home Page >> should display brand links
- Location: tests/e2e/home.spec.ts:21:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('text=Apple')
Expected: visible
Error: strict mode violation: locator('text=Apple') resolved to 10 elements:
    1) <span class="inline-block rounded-full bg-white/20 px-4 py-1 text-sm font-medium text-white backdrop-blur-sm">Apple</span> aka getByText('Apple').first()
    2) <p class="text-xs font-medium text-slate-500 uppercase">Apple</p> aka getByRole('link', { name: 'iPhone 15 Pro Max Apple iPhone 15 Pro Max $' })
    3) <p class="text-xs font-medium text-slate-500 uppercase">Apple</p> aka getByRole('link', { name: 'iPhone 15 Apple iPhone 15 $' })
    4) <p class="text-xs font-medium text-slate-500 uppercase">Apple</p> aka getByRole('link', { name: 'iPhone 14 Apple iPhone 14 $' })
    5) <p class="text-xs font-medium text-slate-500 uppercase">Apple</p> aka getByRole('link', { name: 'iPhone 15 Pro Max Apple iPhone 15 Pro Max ★4.7 $' })
    6) <p class="text-xs font-medium text-slate-500 uppercase">Apple</p> aka getByRole('link', { name: 'iPhone 15 Apple iPhone 15 ★4.5 $' })
    7) <p class="text-xs font-medium text-slate-500 uppercase">Apple</p> aka getByRole('link', { name: 'iPhone 14 Apple iPhone 14 ★4.4 $' })
    8) <span class="text-xs font-medium text-slate-500 uppercase tracking-wide">Apple</span> aka getByRole('link', { name: 'iPhone 15 Pro Max -8% Apple' })
    9) <span class="text-xs font-medium text-slate-500 uppercase tracking-wide">Apple</span> aka getByRole('link', { name: 'iPhone 15 Apple iPhone 15 4.5' })
    10) <a href="/products?brand=Apple" class="rounded-lg border border-slate-200 bg-white px-8 py-4 text-lg font-semibold text-slate-700 hover:border-indigo-300 hover:text-indigo-600 transition-all">Apple</a> aka getByRole('link', { name: 'Apple', exact: true })

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('text=Apple')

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
              - generic [ref=e55]:
                - img "iPhone 15 Pro Max"
              - paragraph [ref=e56]: Apple
              - heading "iPhone 15 Pro Max" [level=3] [ref=e57]
              - paragraph [ref=e58]: $1200
          - link "iPhone 15 Apple iPhone 15 $800" [ref=e60] [cursor=pointer]:
            - /url: /products/apple-iphone-15
            - generic [ref=e61]:
              - generic [ref=e62]:
                - img "iPhone 15"
              - paragraph [ref=e63]: Apple
              - heading "iPhone 15" [level=3] [ref=e64]
              - paragraph [ref=e65]: $800
          - link "Xiaomi 14 Pro Xiaomi Xiaomi 14 Pro $900" [ref=e67] [cursor=pointer]:
            - /url: /products/xiaomi-14-pro
            - generic [ref=e68]:
              - generic [ref=e69]:
                - img "Xiaomi 14 Pro"
              - paragraph [ref=e70]: Xiaomi
              - heading "Xiaomi 14 Pro" [level=3] [ref=e71]
              - paragraph [ref=e72]: $900
          - link "Samsung Galaxy S24 Ultra Samsung Samsung Galaxy S24 Ultra $1300" [ref=e74] [cursor=pointer]:
            - /url: /products/samsung-galaxy-s24-ultra
            - generic [ref=e75]:
              - generic [ref=e76]:
                - img "Samsung Galaxy S24 Ultra"
              - paragraph [ref=e77]: Samsung
              - heading "Samsung Galaxy S24 Ultra" [level=3] [ref=e78]
              - paragraph [ref=e79]: $1300
          - link "Samsung Galaxy S24 Samsung Samsung Galaxy S24 $800" [ref=e81] [cursor=pointer]:
            - /url: /products/samsung-galaxy-s24
            - generic [ref=e82]:
              - generic [ref=e83]:
                - img "Samsung Galaxy S24"
              - paragraph [ref=e84]: Samsung
              - heading "Samsung Galaxy S24" [level=3] [ref=e85]
              - paragraph [ref=e86]: $800
          - link "OPPO Find X7 Ultra OPPO OPPO Find X7 Ultra $1100" [ref=e88] [cursor=pointer]:
            - /url: /products/oppo-find-x7
            - generic [ref=e89]:
              - generic [ref=e90]:
                - img "OPPO Find X7 Ultra"
              - paragraph [ref=e91]: OPPO
              - heading "OPPO Find X7 Ultra" [level=3] [ref=e92]
              - paragraph [ref=e93]: $1100
          - link "Redmi Note 13 Pro+ Xiaomi Redmi Note 13 Pro+ $450" [ref=e95] [cursor=pointer]:
            - /url: /products/xiaomi-redmi-note-13-pro
            - generic [ref=e96]:
              - generic [ref=e97]:
                - img "Redmi Note 13 Pro+"
              - paragraph [ref=e98]: Xiaomi
              - heading "Redmi Note 13 Pro+" [level=3] [ref=e99]
              - paragraph [ref=e100]: $450
          - link "iPhone 14 Apple iPhone 14 $700" [ref=e102] [cursor=pointer]:
            - /url: /products/apple-iphone-14
            - generic [ref=e103]:
              - generic [ref=e104]:
                - img "iPhone 14"
              - paragraph [ref=e105]: Apple
              - heading "iPhone 14" [level=3] [ref=e106]
              - paragraph [ref=e107]: $700
      - generic [ref=e108]:
        - generic [ref=e109]:
          - heading "Top Rated" [level=2] [ref=e110]
          - link "View All" [ref=e111] [cursor=pointer]:
            - /url: /products?sort=rating
            - text: View All
            - img [ref=e112]
        - generic [ref=e114]:
          - link "iPhone 15 Pro Max Apple iPhone 15 Pro Max ★4.7 $1200" [ref=e116] [cursor=pointer]:
            - /url: /products/apple-iphone-15-pro-max
            - generic [ref=e117]:
              - generic [ref=e118]:
                - img "iPhone 15 Pro Max"
              - paragraph [ref=e119]: Apple
              - heading "iPhone 15 Pro Max" [level=3] [ref=e120]
              - generic [ref=e121]: ★4.7
              - paragraph [ref=e122]: $1200
          - link "Samsung Galaxy S24 Ultra Samsung Samsung Galaxy S24 Ultra ★4.6 $1300" [ref=e124] [cursor=pointer]:
            - /url: /products/samsung-galaxy-s24-ultra
            - generic [ref=e125]:
              - generic [ref=e126]:
                - img "Samsung Galaxy S24 Ultra"
              - paragraph [ref=e127]: Samsung
              - heading "Samsung Galaxy S24 Ultra" [level=3] [ref=e128]
              - generic [ref=e129]: ★4.6
              - paragraph [ref=e130]: $1300
          - link "iPhone 15 Apple iPhone 15 ★4.5 $800" [ref=e132] [cursor=pointer]:
            - /url: /products/apple-iphone-15
            - generic [ref=e133]:
              - generic [ref=e134]:
                - img "iPhone 15"
              - paragraph [ref=e135]: Apple
              - heading "iPhone 15" [level=3] [ref=e136]
              - generic [ref=e137]: ★4.5
              - paragraph [ref=e138]: $800
          - link "iPhone 14 Apple iPhone 14 ★4.4 $700" [ref=e140] [cursor=pointer]:
            - /url: /products/apple-iphone-14
            - generic [ref=e141]:
              - generic [ref=e142]:
                - img "iPhone 14"
              - paragraph [ref=e143]: Apple
              - heading "iPhone 14" [level=3] [ref=e144]
              - generic [ref=e145]: ★4.4
              - paragraph [ref=e146]: $700
          - link "Samsung Galaxy S24 Samsung Samsung Galaxy S24 ★4.4 $800" [ref=e148] [cursor=pointer]:
            - /url: /products/samsung-galaxy-s24
            - generic [ref=e149]:
              - generic [ref=e150]:
                - img "Samsung Galaxy S24"
              - paragraph [ref=e151]: Samsung
              - heading "Samsung Galaxy S24" [level=3] [ref=e152]
              - generic [ref=e153]: ★4.4
              - paragraph [ref=e154]: $800
          - link "OPPO Find X7 Ultra OPPO OPPO Find X7 Ultra ★4.4 $1100" [ref=e156] [cursor=pointer]:
            - /url: /products/oppo-find-x7
            - generic [ref=e157]:
              - generic [ref=e158]:
                - img "OPPO Find X7 Ultra"
              - paragraph [ref=e159]: OPPO
              - heading "OPPO Find X7 Ultra" [level=3] [ref=e160]
              - generic [ref=e161]: ★4.4
              - paragraph [ref=e162]: $1100
          - link "Samsung Galaxy S23 Samsung Samsung Galaxy S23 ★4.3 $600" [ref=e164] [cursor=pointer]:
            - /url: /products/samsung-galaxy-s23
            - generic [ref=e165]:
              - generic [ref=e166]:
                - img "Samsung Galaxy S23"
              - paragraph [ref=e167]: Samsung
              - heading "Samsung Galaxy S23" [level=3] [ref=e168]
              - generic [ref=e169]: ★4.3
              - paragraph [ref=e170]: $600
          - link "Xiaomi 14 Pro Xiaomi Xiaomi 14 Pro ★4.3 $900" [ref=e172] [cursor=pointer]:
            - /url: /products/xiaomi-14-pro
            - generic [ref=e173]:
              - generic [ref=e174]:
                - img "Xiaomi 14 Pro"
              - paragraph [ref=e175]: Xiaomi
              - heading "Xiaomi 14 Pro" [level=3] [ref=e176]
              - generic [ref=e177]: ★4.3
              - paragraph [ref=e178]: $900
      - generic [ref=e179]:
        - heading "Featured Products" [level=2] [ref=e181]
        - generic [ref=e182]:
          - link "iPhone 15 Pro Max -8% Apple iPhone 15 Pro Max 4.7 $1200$1300 Add iPhone 15 Pro Max to cart" [ref=e183] [cursor=pointer]:
            - /url: /products/apple-iphone-15-pro-max
            - generic [ref=e184]:
              - generic [ref=e185]:
                - img "iPhone 15 Pro Max" [ref=e186]
                - generic [ref=e187]: "-8%"
              - generic [ref=e188]:
                - generic [ref=e189]: Apple
                - heading "iPhone 15 Pro Max" [level=3] [ref=e190]
                - generic [ref=e191]:
                  - img [ref=e192]
                  - img [ref=e194]
                  - img [ref=e196]
                  - img [ref=e198]
                  - img [ref=e200]
                  - text: "4.7"
                - generic [ref=e202]:
                  - generic [ref=e203]:
                    - generic [ref=e204]: $1200
                    - generic [ref=e205]: $1300
                  - button "Add iPhone 15 Pro Max to cart" [ref=e206]:
                    - img [ref=e207]
                    - text: Add
          - link "iPhone 15 Apple iPhone 15 4.5 $800 Add iPhone 15 to cart" [ref=e211] [cursor=pointer]:
            - /url: /products/apple-iphone-15
            - generic [ref=e212]:
              - img "iPhone 15" [ref=e213]
              - generic [ref=e214]:
                - generic [ref=e215]: Apple
                - heading "iPhone 15" [level=3] [ref=e216]
                - generic [ref=e217]:
                  - img [ref=e218]
                  - img [ref=e220]
                  - img [ref=e222]
                  - img [ref=e224]
                  - img [ref=e226]
                  - text: "4.5"
                - generic [ref=e228]:
                  - generic [ref=e230]: $800
                  - button "Add iPhone 15 to cart" [ref=e231]:
                    - img [ref=e232]
                    - text: Add
          - link "Samsung Galaxy S24 Ultra -7% Samsung Samsung Galaxy S24 Ultra 4.6 $1300$1400 Add Samsung Galaxy S24 Ultra to cart" [ref=e236] [cursor=pointer]:
            - /url: /products/samsung-galaxy-s24-ultra
            - generic [ref=e237]:
              - generic [ref=e238]:
                - img "Samsung Galaxy S24 Ultra" [ref=e239]
                - generic [ref=e240]: "-7%"
              - generic [ref=e241]:
                - generic [ref=e242]: Samsung
                - heading "Samsung Galaxy S24 Ultra" [level=3] [ref=e243]
                - generic [ref=e244]:
                  - img [ref=e245]
                  - img [ref=e247]
                  - img [ref=e249]
                  - img [ref=e251]
                  - img [ref=e253]
                  - text: "4.6"
                - generic [ref=e255]:
                  - generic [ref=e256]:
                    - generic [ref=e257]: $1300
                    - generic [ref=e258]: $1400
                  - button "Add Samsung Galaxy S24 Ultra to cart" [ref=e259]:
                    - img [ref=e260]
                    - text: Add
          - link "Samsung Galaxy Z Fold 5 Samsung Samsung Galaxy Z Fold 5 4.2 $1800 Add Samsung Galaxy Z Fold 5 to cart" [ref=e264] [cursor=pointer]:
            - /url: /products/samsung-galaxy-z-fold-5
            - generic [ref=e265]:
              - img "Samsung Galaxy Z Fold 5" [ref=e266]
              - generic [ref=e267]:
                - generic [ref=e268]: Samsung
                - heading "Samsung Galaxy Z Fold 5" [level=3] [ref=e269]
                - generic [ref=e270]:
                  - img [ref=e271]
                  - img [ref=e273]
                  - img [ref=e275]
                  - img [ref=e277]
                  - img [ref=e279]
                  - text: "4.2"
                - generic [ref=e281]:
                  - generic [ref=e283]: $1800
                  - button "Add Samsung Galaxy Z Fold 5 to cart" [ref=e284]:
                    - img [ref=e285]
                    - text: Add
          - link "Xiaomi 14 Pro Xiaomi Xiaomi 14 Pro 4.3 $900 Add Xiaomi 14 Pro to cart" [ref=e289] [cursor=pointer]:
            - /url: /products/xiaomi-14-pro
            - generic [ref=e290]:
              - img "Xiaomi 14 Pro" [ref=e291]
              - generic [ref=e292]:
                - generic [ref=e293]: Xiaomi
                - heading "Xiaomi 14 Pro" [level=3] [ref=e294]
                - generic [ref=e295]:
                  - img [ref=e296]
                  - img [ref=e298]
                  - img [ref=e300]
                  - img [ref=e302]
                  - img [ref=e304]
                  - text: "4.3"
                - generic [ref=e306]:
                  - generic [ref=e308]: $900
                  - button "Add Xiaomi 14 Pro to cart" [ref=e309]:
                    - img [ref=e310]
                    - text: Add
          - link "OPPO Find X7 Ultra OPPO OPPO Find X7 Ultra 4.4 $1100 Add OPPO Find X7 Ultra to cart" [ref=e314] [cursor=pointer]:
            - /url: /products/oppo-find-x7
            - generic [ref=e315]:
              - img "OPPO Find X7 Ultra" [ref=e316]
              - generic [ref=e317]:
                - generic [ref=e318]: OPPO
                - heading "OPPO Find X7 Ultra" [level=3] [ref=e319]
                - generic [ref=e320]:
                  - img [ref=e321]
                  - img [ref=e323]
                  - img [ref=e325]
                  - img [ref=e327]
                  - img [ref=e329]
                  - text: "4.4"
                - generic [ref=e331]:
                  - generic [ref=e333]: $1100
                  - button "Add OPPO Find X7 Ultra to cart" [ref=e334]:
                    - img [ref=e335]
                    - text: Add
      - generic [ref=e339]:
        - heading "Shop by Brand" [level=2] [ref=e340]
        - generic [ref=e341]:
          - link "Apple" [ref=e342] [cursor=pointer]:
            - /url: /products?brand=Apple
          - link "Samsung" [ref=e343] [cursor=pointer]:
            - /url: /products?brand=Samsung
          - link "Google" [ref=e344] [cursor=pointer]:
            - /url: /products?brand=Google
          - link "Xiaomi" [ref=e345] [cursor=pointer]:
            - /url: /products?brand=Xiaomi
          - link "OPPO" [ref=e346] [cursor=pointer]:
            - /url: /products?brand=OPPO
          - link "OnePlus" [ref=e347] [cursor=pointer]:
            - /url: /products?brand=OnePlus
      - generic [ref=e349]:
        - heading "Can't Find What You're Looking For?" [level=2] [ref=e350]
        - paragraph [ref=e351]: Browse our full catalog of smartphones and accessories.
        - link "View All Products" [ref=e352] [cursor=pointer]:
          - /url: /products
          - text: View All Products
          - img [ref=e353]
  - contentinfo [ref=e355]:
    - generic [ref=e356]:
      - generic [ref=e357]:
        - generic [ref=e358]:
          - generic [ref=e359]:
            - generic [ref=e360]: PS
            - text: Phone Store
          - paragraph [ref=e361]: Your trusted destination for the latest smartphones and mobile devices.
        - generic [ref=e362]:
          - heading "Quick Links" [level=3] [ref=e363]
          - list [ref=e364]:
            - listitem [ref=e365]:
              - link "Home" [ref=e366] [cursor=pointer]:
                - /url: /
            - listitem [ref=e367]:
              - link "Products" [ref=e368] [cursor=pointer]:
                - /url: /products
            - listitem [ref=e369]:
              - link "Cart" [ref=e370] [cursor=pointer]:
                - /url: /cart
            - listitem [ref=e371]:
              - link "Orders" [ref=e372] [cursor=pointer]:
                - /url: /orders
        - generic [ref=e373]:
          - heading "Customer Service" [level=3] [ref=e374]
          - list [ref=e375]:
            - listitem [ref=e376]:
              - link "Contact Us" [ref=e377] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e378]:
              - link "Shipping Info" [ref=e379] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e380]:
              - link "Returns" [ref=e381] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e382]:
              - link "FAQ" [ref=e383] [cursor=pointer]:
                - /url: "#"
        - generic [ref=e384]:
          - heading "Stay Connected" [level=3] [ref=e385]
          - paragraph [ref=e386]: Subscribe to get special offers and updates.
          - generic [ref=e387]:
            - link [ref=e388] [cursor=pointer]:
              - /url: "#"
              - img [ref=e389]
            - link [ref=e392] [cursor=pointer]:
              - /url: "#"
              - img [ref=e393]
            - link [ref=e395] [cursor=pointer]:
              - /url: "#"
              - img [ref=e396]
            - link [ref=e399] [cursor=pointer]:
              - /url: "#"
              - img [ref=e400]
      - paragraph [ref=e404]: © 2026 Phone Store. All rights reserved.
  - alert [ref=e405]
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
  17 |     await page.click('text=Shop Now');
  18 |     await expect(page).toHaveURL(/\/products/);
  19 |   });
  20 | 
  21 |   test('should display brand links', async ({ page }) => {
  22 |     await page.goto('/');
> 23 |     await expect(page.locator('text=Apple')).toBeVisible();
     |                                              ^ Error: expect(locator).toBeVisible() failed
  24 |     await expect(page.locator('text=Samsung')).toBeVisible();
  25 |   });
  26 | });
  27 | 
```