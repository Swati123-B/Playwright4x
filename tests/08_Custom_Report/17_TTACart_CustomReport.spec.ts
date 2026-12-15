import { test, expect } from '@playwright/test';

test('TTA Cart locked_out_user', async ({ page }) => {
  await test.step('Open the TTA cart page', async () => {
    await page.goto('https://app.thetestingacademy.com/playwright/ttacart/');
  });

  await test.step('Enter locked out user credentials', async () => {
    const username = page.getByPlaceholder('Username', { exact: true });
    await username.fill('locked_out_user');

    const password = page.getByPlaceholder('Password', { exact: true });
    await password.fill('secret_sauce');
  });

  await test.step('Submit the login form', async () => {
    await page.getByRole('button', { name: 'Login' }).click();
  });

  await test.step('Verify the invalid credentials error', async () => {
    const errorMessage = await page.getByRole('alert').textContent();
    console.log(errorMessage);

    expect(errorMessage).toEqual('Epic sadface: Username and password do not match any user in this service');
  });
});
