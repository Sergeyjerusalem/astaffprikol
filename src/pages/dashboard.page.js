const BasePage = require('./base.page');
const { expect } = require('@playwright/test');

class DashboardPage extends BasePage {
  constructor(page) {
    super(page);
    this.welcomeMessage = page.locator('[class = "advanced-search__title"]');
    this.userMenu = page.locator('[data-icon="ha:burgerMenu"]');
    this.logoutButton = page.locator('li:nth-child(9)');
  }

  async verifyPageLoaded() {
    await expect(this.welcomeMessage).toBeVisible();
    await expect(this.welcomeMessage).toContainText('Advanced search');
  }

  async getUserWelcomeText() {
    return this.getText(this.welcomeMessage);
  }

  async logout() {
    await this.clickElement(this.userMenu);
    await this.clickElement(this.logoutButton);
  }
}

module.exports = DashboardPage;