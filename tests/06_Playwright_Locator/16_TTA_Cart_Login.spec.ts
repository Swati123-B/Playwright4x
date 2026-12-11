import { test, expect } from '@playwright/test';

test('TTA Cart locked_out_user', async ({ page }) => {

  await page.goto('https://app.thetestingacademy.com/playwright/ttacart/');
 // let username = page.getByRole("textbox", { name: "Username" });
 let username = page.getByPlaceholder("Username", { exact: true });
  await username.fill("locked_out_user");

  let password = page.getByPlaceholder("Password", { exact: true });
  await password.fill("secret_sauce");

  await page.getByRole("button", { name: "Login" }).click();
  
  let errorMessage = await page.getByRole("alert", ).textContent();
  console.log(errorMessage);

expect(errorMessage).toEqual("Epic sadface: Username and password do not match any user in this service");
  //await page.pause();
});
