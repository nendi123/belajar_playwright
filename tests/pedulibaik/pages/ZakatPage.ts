import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ZakatPage extends BasePage {
  readonly zakatInputs = this.page.locator('input:not([type="checkbox"]):not([type="radio"]):not([type="hidden"])');
  readonly hitungButton = this.page.getByText(/hitung|kalkulasi|submit/i);
  readonly resultArea = this.page.locator('body');

  async goToKalkulator() {
    await this.navigate('/kalkulator-zakat');
  }

  async calculateZakat(amount: string) {
    if (await this.zakatInputs.first().isVisible()) {
        await this.zakatInputs.first().fill(amount);
        if (await this.hitungButton.isVisible()) {
            await this.hitungButton.click();
        }
        await this.page.waitForTimeout(500); // Wait for calculation UI
    }
  }

  async verifyNoError() {
    await expect(this.page.locator('body')).not.toContainText(/error|500/i);
  }
}
