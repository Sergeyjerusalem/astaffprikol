const { test, expect } = require('../../src/fixtures/test.fixture');
const { TestUsers } = require('../../src/data/test-data');

test.describe('Login Tests', () => {
  test('Successful login with valid credentials', async ({ loginPage, page }) => {
    await loginPage.navigate();
    await loginPage.verifyPageLoaded();
    
    await loginPage.login(
      TestUsers.standardUser.email,
      TestUsers.standardUser.password
    );

    await expect(page).toHaveURL(/.*advanced-candidate-search/);
    await expect(page.locator('[class = "advanced-search__title"]')).toBeVisible();
  });

  test('Failed login with invalid credentials', async ({ loginPage }) => {
    await loginPage.navigate();
    
    await loginPage.login('invalid@example.com', 'wrongpassword');
    
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain('Invalid credentials');
  });
});