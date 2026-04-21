import { test, expect } from '@playwright/test';
import { SearchPage } from '../pages/SearchPage';
import { testData } from '../data/testData';

test.describe('TC-06 s/d TC-09 | Fitur Search / Pencarian (POM Version)', () => {
  let searchPage: SearchPage;

  test.beforeEach(async ({ page }) => {
    searchPage = new SearchPage(page);
  });

  test('TC-06 | Halaman pencarian dapat dimuat via URL query', async () => {
    await searchPage.goToSearch(testData.searchKeywords.valid);
    await searchPage.verifyResultsShown();
  });

  test('TC-07 | Ketik keyword valid "pendidikan" → hasil pencarian tampil', async () => {
    await searchPage.goToSearch();
    await searchPage.searchFor(testData.searchKeywords.valid);
    await searchPage.verifyResultsShown();
  });

  test('TC-08 | Ketik keyword tidak valid → tampil state kosong', async () => {
    await searchPage.goToSearch(testData.searchKeywords.invalid);
    // Should still load without crash
    await expect(searchPage.page.locator('body')).toBeVisible();
    const content = await searchPage.page.locator('body').innerText();
    expect(content).not.toContain('Error 500');
  });

  test('TC-09 | Search dengan query kosong → halaman tidak crash', async () => {
    await searchPage.goToSearch();
    await expect(searchPage.page.locator('body')).toBeVisible();
  });
});
