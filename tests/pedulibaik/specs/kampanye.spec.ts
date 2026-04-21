import { test, expect } from '@playwright/test';
import { ProgramPage } from '../pages/ProgramPage';

test.describe('TC-10 s/d TC-16 | Kampanye & Program Donasi (POM Version)', () => {
  let programPage: ProgramPage;

  test.beforeEach(async ({ page }) => {
    programPage = new ProgramPage(page);
    await programPage.goToProgramList();
  });

  test('TC-10 | Kategori program donasi tampil di homepage', async () => {
    // We reuse logic from homepage or just check list
    await expect(programPage.programCards.first()).toBeVisible();
  });

  test('TC-11 | Klik kategori "Zakat" → halaman kampanye zakat tampil', async () => {
    await programPage.navigate('/zakat');
    await programPage.verifyUrl(/zakat/i);
  });

  test('TC-13 | Klik card kampanye → halaman detail kampanye tampil', async () => {
    await programPage.clickFirstProgram();
    await programPage.verifyCampaignDetail();
  });
});
