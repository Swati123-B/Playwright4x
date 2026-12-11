# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 02_Test_Annotations\06_TTA_Annotations.spec.ts >> cart total is wrong, BUG-451
- Location: tests\02_Test_Annotations\06_TTA_Annotations.spec.ts:15:6

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 100
Received: 90
```

# Test source

```ts
  1  | import { test, expect} from '@playwright/test';
  2  | 
  3  | test("Verify", async({page})=>{});
  4  | 
  5  | 
  6  | test.skip('checkout with PayPal', async ({ page }) => {
  7  |   // never executes
  8  | });
  9  | 
  10 | // Use test.only(...) temporarily to focus a test; remove .only before committing.
  11 | test('login as Pramod', async ({ page }) => {
  12 |   // This runs with the rest of the suite, including on CI.
  13 | });
  14 | 
  15 | test.fail('cart total is wrong, BUG-451', async () => {
> 16 |   expect(90).toBe(100);   // actually returns 90
     |              ^ Error: expect(received).toBe(expected) // Object.is equality
  17 | });
  18 | 
  19 | test.fixme('upload 2GB file', async () => {
  20 |   // skipped, but flagged as "needs fixing"
  21 | });
  22 | 
  23 | test('full regression report', async () => {
  24 |   test.slow();
  25 |   console.log(test.info().timeout);   // 90000 instead of 30000
  26 | });
  27 | 
  28 | test('mobile layout', async ({ page, browserName }) => {
  29 |   test.fixme(browserName === 'webkit', 'Safari renders menu wrong');
  30 | 
  31 |   await page.goto("https://sdet.live");
  32 | 
  33 | 
  34 | 
  35 | });
```