import { expect, Locator, test } from "playwright/test";

test('Verify the invalid login error message', async ({ page }) => {
  await page.goto("https://wingify.com/free-trial/");
  let emailInput :Locator = await page.locator('#free-trial-step1-email');
  await emailInput.fill('abc@gmail.com');

  let marketingConsentCheckbox: Locator = page.locator('#free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox');
  await marketingConsentCheckbox.check();

  let gdprConsentCheckbox: Locator = page.locator('#free-trial-step1-gdpr-consent-checkboxcu-gdpr-consent-checkbox');
  await gdprConsentCheckbox.check();

  let createAccountButton: Locator = page
    .locator('button[data-qa="page-su-submit"]')
    .filter({ hasText: 'Create a Free Trial Account' });
  await createAccountButton.click();
  
  let errorMessageTest :Locator = await page.locator('//*[@id="free-trial-step1"]/div[1]/div');
  console.log(await errorMessageTest.textContent());
  await expect(errorMessageTest).toContainText(`gmail.com doesn't look like a business domain. Please use your business email.`);
 await page.pause();  
});