const BasePage = require('./base.page');
const { expect } = require('@playwright/test');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.emailInput = page.locator('#login');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('//button[contains(@class, "auth-button")]//span[text()=" Log In "]');
    this.errorMessage = page.locator('.error-message');
  }

  async navigate() {
    await this.navigateTo('/login');
  }

  async verifyPageLoaded() {
    await expect(this.emailInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }

  async login(email, password) {
    await this.typeText(this.emailInput, email);
    await this.typeText(this.passwordInput, password);
    await this.clickElement(this.loginButton);
  }

  async getErrorMessage() {
    return this.getText(this.errorMessage);
  }

  async isLoginSuccessful() {
    return this.page.url().includes('/advanced-candidate-search');
  }
}

module.exports = LoginPage;