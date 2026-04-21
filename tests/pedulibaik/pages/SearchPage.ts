import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class SearchPage extends BasePage {
  readonly searchIcon = this.page.locator('[href*="search"], [data-testid*="search"], button[aria-label*="search"]').first();
  readonly searchInput = this.page.locator('input[type="search"], input#searchbox, input[placeholder*="Cari"]');

  async goToSearch(query: string = '') {
    await this.navigate(`/search?q=${query}`);
  }

  async searchFor(keyword: string) {
    // Handling the case where icon needs to be clicked
    if (await this.searchIcon.isVisible()) {
      await this.searchIcon.click();
    }
    await this.searchInput.fill(keyword);
    await this.page.keyboard.press('Enter');
    await this.page.waitForLoadState('networkidle');
  }

  async verifyResultsShown() {
    await expect(this.page.locator('body')).toContainText(/program|donasi|pendidikan|hasil/i);
  }
}
