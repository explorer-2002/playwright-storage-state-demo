import { chromium, test } from '@playwright/test';
// import fs from 'fs';

test("Setup", async () => {
    // if (!fs.existsSync('.auth')) {
    //     fs.mkdirSync('.auth');
    // }

    const browser = await chromium.launch();

    console.log('🔐 Logging in as Admin...');
    const adminContext = await browser.newContext();
    const adminPage = await adminContext.newPage();

    await adminPage.goto('https://the-internet.herokuapp.com/login');
    await adminPage.fill('#username', 'tomsmith');
    await adminPage.fill('#password', 'SuperSecretPassword!');
    await adminPage.click("button[type='submit']");
    await adminPage.waitForURL('**/secure');

    await adminContext.storageState({ path: '.auth/admin.json' });
    console.log('✅ Admin session saved to .auth/admin.json');
    await adminContext.close();

    console.log('🔐 Logging in as User...');
    const userContext = await browser.newContext();
    const userPage = await userContext.newPage();

    await userPage.goto('https://the-internet.herokuapp.com/login');
    await userPage.fill('#username', 'tomsmith');
    await userPage.fill('#password', 'SuperSecretPassword!');
    await userPage.click("button[type='submit']");
    await userPage.waitForURL('**/secure');

    await userContext.storageState({ path: '.auth/user.json' });
    console.log('✅ User session saved to .auth/user.json');
    await userContext.close();

    await browser.close();
});

