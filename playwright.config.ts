import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  projects: [
    // Runs first — saves auth state for both profiles
    {
      name: 'setup',
      testMatch: /auth\.setup\.ts/,
    },

    // Admin tests — uses admin session
    {
      name: 'admin-tests',
      use: {
        storageState: '.auth/admin.json',
      },
      dependencies: ['setup'],
    },

    // User tests — uses user session
    {
      name: 'user-tests',
      use: {
        storageState: '.auth/user.json',
      },
      dependencies: ['setup'],
    },
  ],
});