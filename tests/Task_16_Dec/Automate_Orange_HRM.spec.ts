import { test, expect } from '@playwright/test';

test('Automate OrangeHRM', async ({ page }) => {
    test.setTimeout(90000);
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // Login
    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();

    // Navigate to PIM -> Add Employee
    await page.getByRole('link', { name: 'PIM' }).click();
    await page.getByRole('button', { name: 'Add' }).click();

    // Use a unique first name so previous test runs don't cause duplicate matches
    const uniqueFirstName = `Mahuua_${Date.now()}`;
    await page.getByPlaceholder('First Name').fill(uniqueFirstName);
    await page.getByPlaceholder('Last Name').fill('Mukkerji');

    // Enable Create Login Details
    await page.locator('.oxd-switch-input').click();

    const uniqueUsername = `Reikiuser_${Date.now()}`;
    await page.locator("//label[text()='Username']/following::input[1]").fill(uniqueUsername);

    // Password must be at least 8 characters
    await page.locator("//label[text()='Password']/following::input[1]").fill('Sun@1234');
    await page.locator("//label[text()='Confirm Password']/following::input[1]").fill('Sun@1234');

    // Save employee and wait for redirect to Personal Details
    await page.getByRole('button', { name: 'Save' }).click();
    await expect(page.getByRole('heading', { name: 'Personal Details' })).toBeVisible({ timeout: 10000 });
    console.log('Employee created successfully:', uniqueFirstName);

    // Navigate back to Employee List
    await page.getByRole('link', { name: 'PIM' }).click();
    await page.getByRole('link', { name: 'Employee List' }).click();

    // Wait for loading spinner to disappear and table body to appear
    await expect(page.locator('.oxd-loading-spinner')).toHaveCount(0, { timeout: 15000 });
    const rows = page.locator('.oxd-table-body .oxd-table-row');
    await expect(rows.first()).toBeVisible({ timeout: 15000 });

    // Pagination search
    let targetRow;

    while (true) {
        targetRow = rows.filter({ hasText: uniqueFirstName });

        if (await targetRow.count() > 0) {
            console.log('Employee found!');
            break;
        }

        const next = page.locator('.oxd-pagination-page-item--previous-next').filter({
            has: page.locator('.bi-chevron-right')
        });

        if (await next.count() === 0 || await next.isDisabled()) {
            throw new Error('Employee not found!');
        }

        await next.click();
        await expect(page.locator('.oxd-loading-spinner')).toHaveCount(0, { timeout: 15000 });
        await expect(rows.first()).toBeVisible({ timeout: 15000 });
    }

    // Verify employee & log details BEFORE deleting
    await expect(targetRow.first()).toBeVisible();
    console.log('Employee details:', await targetRow.first().innerText());

    // Click the trash icon inside the specific employee's row
    await targetRow.first().locator('.bi-trash').click();

    // Confirm deletion in the popup dialog
    await page.getByRole('button', { name: 'Yes, Delete' }).click();

    // Wait for toast message and spinner to finish
    await expect(page.getByText('Successfully Deleted')).toBeVisible({ timeout: 10000 });
    await expect(page.locator('.oxd-loading-spinner')).toHaveCount(0, { timeout: 15000 });

    // Verify the employee row is removed
    await expect(targetRow).toHaveCount(0, { timeout: 10000 });
    console.log('Employee deleted successfully');

    await page.pause();
});