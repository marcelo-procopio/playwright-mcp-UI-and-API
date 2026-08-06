import { test, expect } from '../../../fixtures/testFixtures';
import { performanceBudgets } from '../../../data/mocks';
import { measureMs } from '../../../helpers/utils';

test.describe('UI performance @ui @performance', () => {
  test('home page becomes interactive within budget', async ({ page, homePage }) => {
    const { durationMs } = await measureMs(async () => {
      await homePage.open();
      await homePage.expectArticlesVisible();
    });

    expect(durationMs, `Home load took ${durationMs.toFixed(0)}ms`).toBeLessThan(
      performanceBudgets.homePageLoadMs,
    );
  });

  test('articles API response for home feed is within budget', async ({ page }) => {
    const responsePromise = page.waitForResponse(
      (res) => res.url().includes('/api/articles') && res.request().method() === 'GET',
    );
    await page.goto('/');
    const response = await responsePromise;
    expect(response.ok()).toBeTruthy();
    const timing = response.request().timing();
    const total = timing.responseEnd;
    expect(total, `Articles XHR took ${total}ms`).toBeLessThan(performanceBudgets.articlesApiMs);
  });
});
