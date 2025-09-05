
class BasePage {
  constructor(page) {
    this.page = page;
  }

  async navigateTo(url) {
    await this.page.goto(url);
    await this.page.waitForLoadState('networkidle');
  }

  async clickElement(locator) {
    await locator.waitFor({ state: 'visible' });
    await locator.click();
  }

  async typeText(locator, text) {
    await locator.waitFor({ state: 'visible' });
    await locator.fill(text);
  }

  async getText(locator) {
    await locator.waitFor({ state: 'visible' });
    return locator.textContent();
  }

  async isElementVisible(locator) {
    try {
      await locator.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  async waitForElement(locator, timeout = 10000) {
    await locator.waitFor({ state: 'visible', timeout });
  }

  async verifyPageLoaded() {
    throw new Error('verifyPageLoaded() must be implemented by child class');
  }
}

module.exports = BasePage;