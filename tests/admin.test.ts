import { test, expect } from '@playwright/test';

test.describe('Admin Profile Tests', () => {

    test('admin is already logged in — no login needed', async ({ page }) => {
        // Go directly to secure page — session is pre-loaded ✅
        await page.goto('https://the-internet.herokuapp.com/secure');

        // Should NOT be redirected to login
        await expect(page).toHaveURL(/secure/);
    });

    test('admin sees welcome message', async ({ page }) => {
        await page.goto('https://the-internet.herokuapp.com/secure');

        const message = page.locator('h2');
        await expect(message).toHaveText('Secure Area');
    });

    test('admin can log out', async ({ page }) => {
        await page.goto('https://the-internet.herokuapp.com/secure');

        await page.click('a.button');  // Logout button

        // After logout, should redirect to login page
        await expect(page).toHaveURL(/login/);
        await expect(page.locator('#flash')).toContainText('You logged out');
    });

});