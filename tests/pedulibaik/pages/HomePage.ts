import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly carouselBanner = this.page.locator('img').first();
  readonly programPilihanSection = this.page.getByText(/program/i);
  readonly categories = this.page.locator('a[href*="kategori"], a[href*="category"], a[href*="zakat"], a[href*="infaq"]');

  async goTo() {
    await this.navigate('/');
  }

  async verifyBannerVisible() {
    await expect(this.carouselBanner).toBeVisible();
  }

  async clickFirstCategory() {
    await this.categories.first().click();
  }
}
