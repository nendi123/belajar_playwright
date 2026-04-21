import { test } from '@playwright/test';
import { ZakatPage } from '../pages/ZakatPage';
import { testData } from '../data/testData';

test.describe('TC-17 s/d TC-20 | Kalkulator Zakat (POM Version)', () => {
  let zakatPage: ZakatPage;

  test.beforeEach(async ({ page }) => {
    zakatPage = new ZakatPage(page);
    await zakatPage.goToKalkulator();
  });

  test('TC-17 | Halaman Kalkulator Zakat berhasil dimuat', async () => {
    await zakatPage.verifyUrl(/kalkulator/i);
  });

  test('TC-18 | Input penghasilan valid → hasil zakat tampil', async () => {
    await zakatPage.calculateZakat(testData.zakatCalculation.income);
    await zakatPage.verifyNoError();
  });

  test('TC-19 | Input nilai 0 → aplikasi tidak crash', async () => {
    await zakatPage.calculateZakat(testData.zakatCalculation.zero);
    await zakatPage.verifyNoError();
  });
});
