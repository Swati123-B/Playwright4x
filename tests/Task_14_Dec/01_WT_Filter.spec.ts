import { test } from '@playwright/test';

test('Verify the Webtable', async ({ page }) => {
   await page.goto("https://app.thetestingacademy.com/playwright/webtable");
 await page.locator("table tr").filter({ hasText : "kabir khan" }).locator("//td[1]/input").check();
 page.pause();

    
});