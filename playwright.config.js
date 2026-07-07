const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 10000,
  reporter: [
    ['list'],
    ['allure-playwright', { outputFolder: 'allure-results' }],
  ],
  use: {
    artifactURL: 'https://claude.ai/public/artifacts/1e02a9a5-4f20-4f19-a7ba-6c3f16c6eab9',
    baseURL: 'http://localhost:3000',
  },
  webServer: {
    command: 'npx serve app -l 3000',
    url: 'http://localhost:3000',
    reuseExistingServer: true,
  },
});
