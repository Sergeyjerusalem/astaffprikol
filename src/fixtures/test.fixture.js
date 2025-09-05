const { test: base } = require('@playwright/test');
const LoginPage = require('../pages/login.page');
const DashboardPage = require('../pages/dashboard.page');
const ApiUtils = require('../utils/api.utils');
const config = require('../config/test-env.config.js');

const test = base.extend({
  config: async ({}, use) => {
    await use(config);
  },

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },

  apiUtils: async ({ request, config }, use) => {
    const apiUtils = new ApiUtils(request, config.apiUrl);
    await use(apiUtils);
  },

  authenticatedApiUtils: async ({ apiUtils, config }, use) => {
    try {
      // Use the correct login format that worked
      const authData = await apiUtils.login({
        username: config.user.email, // This will be used as 'login' field
        password: config.user.password
      });
      
      console.log('✅ Login successful!');
      console.log('User:', config.user.email);
      if (apiUtils.getAccessToken()) {
        console.log('Access token obtained');
      }
      
    } catch (error) {
      console.error('❌ Login failed:', error.message);
      throw error;
    }

    await use(apiUtils);

    // Cleanup
    apiUtils.clearAuth();
  },

 

  authenticatedPage: async ({ page, loginPage, config }, use) => {
    await loginPage.navigate();
    await loginPage.login(config.user.email, config.user.password);
    await page.waitForURL('**/advanced-candidate-search');
    await use(page);
  },
});

module.exports = { test, expect: base.expect };