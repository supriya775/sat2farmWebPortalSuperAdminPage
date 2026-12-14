const { test, expect } = require('@playwright/test');

test('Verify Super Admin Details Page', async ({ page }) => {

    await page.goto('https://www.sat2farm.com/index.php');

    await expect(page).toHaveTitle(/Sat2Farm/i);

});
