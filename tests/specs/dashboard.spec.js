const { test, expect } = require('../../src/fixtures/test.fixture');

test.describe('Dashboard Tests', () => {
  test('User can access dashboard after login', async ({ authenticatedPage, dashboardPage }) => {
    await dashboardPage.verifyPageLoaded();
    
    const welcomeText = await dashboardPage.getUserWelcomeText();
    expect(welcomeText).toContain('Advanced search');
  });

  test('User can logout from dashboard', async ({ authenticatedPage, dashboardPage, page }) => {
    await dashboardPage.verifyPageLoaded();
    await dashboardPage.logout();
    
    await expect(page).toHaveURL(/.*login/);
    await expect(page.locator('#login')).toBeVisible();
  });
});