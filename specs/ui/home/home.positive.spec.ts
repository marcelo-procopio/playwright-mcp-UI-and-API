import { test, expect } from '../../../fixtures/testFixtures';

test.describe('Home page @ui @positive', () => {
  test('loads Conduit home with global feed and popular tags', async ({ homePage }) => {
    await homePage.open();
    await expect(homePage.globalFeedTab).toBeVisible();
    await homePage.expectArticlesVisible();
    await homePage.expectPopularTagsVisible();
  });

  test('opens an article from the global feed', async ({ homePage, articlePage, page }) => {
    await homePage.open();
    await homePage.expectArticlesVisible();
    const firstTitle = homePage.page.locator('h1').nth(1);
    const titleText = (await firstTitle.textContent())?.trim() ?? '';
    expect(titleText.length).toBeGreaterThan(0);
    await firstTitle.click();
    await expect(page).toHaveURL(/\/article\//);
    await articlePage.expectTitle(titleText);
  });

  test('filters articles by clicking a popular tag', async ({ homePage, page }) => {
    await homePage.open();
    await homePage.expectPopularTagsVisible();
    const firstTag = homePage.tagPills.first();
    const tagName = (await firstTag.textContent())?.trim() ?? '';
    await firstTag.click();
    await expect(page).toHaveURL(new RegExp(`/tag/${tagName}`, 'i'));
  });
});
