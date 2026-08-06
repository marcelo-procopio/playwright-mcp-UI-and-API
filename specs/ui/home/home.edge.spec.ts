import { test, expect } from '../../../fixtures/testFixtures';
import { mockArticlesFeed, mockTags } from '../../../data/mocks';

test.describe('Home page mocks @ui @edge', () => {
  test('renders mocked feed data via route interception', async ({ page, homePage }) => {
    await page.route('**/api/articles**', async (route) => {
      if (route.request().method() !== 'GET') {
        await route.continue();
        return;
      }
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(mockArticlesFeed),
      });
    });

    await page.route('**/api/tags', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(mockTags),
      });
    });

    await homePage.open();
    await expect(page.getByRole('heading', { name: 'Mocked Playwright Article' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'mock', exact: true }).first()).toBeVisible();
  });
});

test.describe('Home page edge cases @ui @edge', () => {
  test('handles empty articles feed gracefully', async ({ page, homePage }) => {
    await page.route('**/api/articles**', async (route) => {
      if (route.request().method() !== 'GET') {
        await route.continue();
        return;
      }
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ articles: [], articlesCount: 0 }),
      });
    });

    await homePage.open();
    await expect(homePage.globalFeedTab).toBeVisible();
    // RealWorld fronts may show an empty-state message or simply no previews.
    const emptyMessage = page.getByText(/No articles|articles not available|nothing here/i);
    const emptyVisible = await emptyMessage.isVisible().catch(() => false);
    if (!emptyVisible) {
      await expect(homePage.articlePreviews).toHaveCount(0);
    }
  });
});
