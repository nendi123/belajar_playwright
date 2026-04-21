import { Page, expect } from '@playwright/test';
import { testData } from '../data/testData';

export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigate(path: string = '') {
    const url = path.startsWith('http') ? path : `${testData.baseURL}${path}`;
    await this.page.goto(url);
    await this.page.waitForLoadState('networkidle');
  }

  async verifyUrl(regex: RegExp | string) {
    await expect(this.page).toHaveURL(regex);
  }

  // Common elements like bottom navigation
  async clickNavHome() {
    // Check for "Beranda" or Logo link
    const homeBtn = this.page.locator('a[href="/"], a[href*="home"], .logo').first();
    await homeBtn.click();
  }

  async clickNavZakat() {
    const zakatBtn = this.page.locator('a[href*="zakat"], [title*="Zakat"]').first();
    await zakatBtn.click();
  }

  async clickNavDonasi() {
    const donasiBtn = this.page.locator('a[href*="donasi"], a[href*="program"], a[href*="campaign"]').first();
    await donasiBtn.click();
  }

  async verifyNavVisible() {
    // Verify any of the main nav links are visible
    const nav = this.page.locator('nav, .bottom-nav, .menu, a[href="/"]').first();
    await expect(nav).toBeVisible();
  }
}
