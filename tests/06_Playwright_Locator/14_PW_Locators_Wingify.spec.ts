import {test, expect} from '@playwright/test';

test('Verify the error message in the Wingify login',async ({page})=>{


await page.goto('https://app.wingify.com/#/login');
let username = page.getByRole('textbox', { name: 'Email address' ,exact: true});
await username.fill('admin@vwo.com');

let password = page.getByRole('textbox', { name: 'Password' });
await password.fill('admin123');
await page.getByRole('button', { name: 'Sign in', exact: true }).click();

await page.getByText('Your email, password, IP')
});