import {test, expect} from '@playwright/test';
test('Verify the Webtable', async ({ page }) => {
    await page.goto("https://app.thetestingacademy.com/playwright/webtable");
    await page.locator("tr:has(td:text('Priya.Nair'))").locator('input').first().click();
    await page.locator("tr:has(td:text('Meera.Rao'))").locator('input').first().click();
    await page.locator("tr:has(td:text('Aarav.Sharma'))").locator('input').first().click();

    await page.waitForTimeout(5000);
});