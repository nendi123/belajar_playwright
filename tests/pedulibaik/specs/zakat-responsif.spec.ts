import { test, expect } from '@playwright/test';
import { ZakatPage } from '../pages/ZakatPage';
import { testData } from '../data/testData';

test.describe('TC-24 s/d TC-28 | Halaman Zakat & Responsivitas (POM Version)', () => {
  let zakatPage: ZakatPage;

  test.beforeEach(async ({ page }) => {
    zakatPage = new ZakatPage(page);
  });

  test('TC-24 | Halaman Zakat berhasil dimuat', async () => {
    await zakatPage.navigate('/zakat');
    await zakatPage.verifyUrl(/zakat/i);
  });

  test('TC-26 | Tampilan mobile (375x812) - homepage tidak rusak', async () => {
    await zakatPage.page.setViewportSize(testData.viewports.mobile);
    await zakatPage.navigate('/');
    await expect(zakatPage.page.locator('body')).toBeVisible();
  });

  test('TC-27 | Tampilan tablet (768x1024) - homepage tidak rusak', async () => {
    await zakatPage.page.setViewportSize(testData.viewports.tablet);
    await zakatPage.navigate('/');
    await expect(zakatPage.page.locator('body')).toBeVisible();
  });
});
