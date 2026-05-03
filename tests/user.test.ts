import { test, expect } from '@playwright/test';

test.describe('User Profile Tests', () => {

    test('user is already logged in — no login needed', async ({ page }) => {
        await page.goto('https://the-internet.herokuapp.com/secure');

        await expect(page).toHaveURL(/secure/);
    });

    test('user sees their own session', async ({ page }) => {
        await page.goto('https://the-internet.herokuapp.com/secure');

        // Confirm page content loads correctly for this profile
        await expect(page.locator('.subheader')).toContainText('Welcome to the Secure Area');
    });

});
