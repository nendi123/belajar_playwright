import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { testData } from '../data/testData';

test.describe('TC-01 s/d TC-05 | Homepage & Navigasi (POM Version)', () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.goTo();
  });

  test('TC-01 | Homepage berhasil dimuat dan title tampil', async ({ page }) => {
    await homePage.verifyUrl(testData.baseURL + '/');
    await expect(page).toHaveTitle(/Peduli/i);
  });

  test('TC-02 | Banner carousel tampil di homepage', async () => {
    await homePage.verifyBannerVisible();
  });

  test('TC-03 | Navigation bar tampil di homepage', async () => {
    await homePage.verifyNavVisible();
  });

  test('TC-04 | Klik menu Zakat → navigasi ke halaman Zakat', async () => {
    await homePage.clickNavZakat();
    await homePage.verifyUrl(/zakat/i);
  });

  test('TC-05 | Section Program Pilihan tampil di homepage', async () => {
    await expect(homePage.programPilihanSection.first()).toBeVisible();
  });
});
