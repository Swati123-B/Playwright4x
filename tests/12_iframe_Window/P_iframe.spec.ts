import { test, expect, Locator, FrameLocator } from '@playwright/test';

test('Verify Advance Custom DropDowns', async ({ page }) => {
    await page.goto('https://selectorshub.com/iframe-scenario/');
    // The page also has a hidden iframe with the same ID.
    let frame1: FrameLocator = page.frameLocator('iframe#pact1:visible');
    let frame2: FrameLocator = frame1.frameLocator('#pact2');
    let frame3: FrameLocator = frame2.frameLocator('#pact3');


});