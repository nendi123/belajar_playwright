import { test, expect } from '@playwright/test';
import { BasePage } from '../pages/BasePage';

test.describe('TC-21 s/d TC-23 | Profil & Autentikasi (POM Version)', () => {
  let basePage: BasePage;

  test.beforeEach(async ({ page }) => {
    basePage = new BasePage(page);
    await basePage.navigate('/akun');
  });

  test('TC-21 | Halaman Profil berhasil dimuat', async () => {
    await basePage.verifyUrl(/akun/i);
    await expect(basePage.page.locator('body')).toBeVisible();
  });

  test('TC-22 | Tombol Login / Masuk tampil di halaman akun', async () => {
    const loginBtn = basePage.page.getByText(/login|masuk|google/i).first();
    await expect(loginBtn).toBeVisible();
  });
});
