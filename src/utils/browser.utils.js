class BrowserUtils {
  static async takeScreenshot(page, name) {
    await page.screenshot({ 
      path: `screenshots/${name}-${Date.now()}.png`,
      fullPage: true 
    });
  }

  static async waitForNetworkIdle(page, timeout = 5000) {
    await page.waitForLoadState('networkidle', { timeout });
  }

  static async clearCookies(context) {
    await context.clearCookies();
  }

  static async getSessionStorage(page, key) {
    return await page.evaluate((k) => sessionStorage.getItem(k), key);
  }

  static async setViewportSize(page, width, height) {
    await page.setViewportSize({ width, height });
  }
}

module.exports = BrowserUtils;