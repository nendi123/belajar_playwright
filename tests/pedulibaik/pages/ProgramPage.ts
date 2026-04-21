import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProgramPage extends BasePage {
  readonly programCards = this.page.locator('a[href*="/program/"]');
  readonly donateButton = this.page.getByText(/bantu sekarang|donasi sekarang|checkout/i);

  async goToProgramList() {
    await this.navigate('/program');
  }

  async clickFirstProgram() {
    await this.programCards.first().click();
    await this.page.waitForLoadState('networkidle');
  }

  async verifyCampaignDetail() {
    await expect(this.page.locator('body')).toBeVisible();
    await expect(this.donateButton.first()).toBeVisible();
  }
}
