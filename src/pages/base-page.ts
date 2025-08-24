import { Page, Locator } from '@playwright/test';

/**
 * Base page class providing common functionality for all page objects
 * Following senior test automation engineer standards
 */
export abstract class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to the page URL
   */
  abstract navigate(): Promise<void>;

  /**
   * Wait for page to be fully loaded
   */
  protected async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Take screenshot for debugging purposes
   */
  protected async takeScreenshot(name: string): Promise<void> {
    await this.page.screenshot({ 
      path: `screenshots/debug-${name}-${Date.now()}.png`,
      fullPage: true 
    });
  }

  /**
   * Wait for element to be visible with retry mechanism
   */
  protected async waitForElementWithRetry(
    locator: Locator, 
    maxAttempts: number = 3
  ): Promise<void> {
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        await locator.waitFor({ state: 'visible', timeout: 10000 });
        return;
      } catch (error) {
        if (attempt === maxAttempts) {
          await this.takeScreenshot(`retry-failure-${attempt}`);
          throw new Error(`Element not found after ${maxAttempts} attempts: ${error}`);
        }
        await this.page.reload();
        await this.waitForPageLoad();
      }
    }
  }

  /**
   * Get current page URL
   */
  protected getCurrentUrl(): string {
    return this.page.url();
  }

  /**
   * Check if element is visible
   */
  protected async isElementVisible(locator: Locator): Promise<boolean> {
    try {
      await locator.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }
}
