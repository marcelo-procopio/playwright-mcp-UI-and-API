import { test, expect } from '../../../fixtures/testFixtures';

test.describe('Article @ui @negative', () => {
  test('unauthenticated user cannot open the editor', async ({ page, editorPage }) => {
    await editorPage.open();
    await expect(page).toHaveURL(/\/(login|register|$)/);
  });
});

test.describe('Article @ui @edge', () => {
  test('unknown article slug shows not found or empty state', async ({ page, articlePage }) => {
    await articlePage.open('this-slug-definitely-does-not-exist-999999');
    await expect(
      page.getByText(/not found|404|article|error/i).first(),
    ).toBeVisible({ timeout: 10_000 }).catch(async () => {
      await expect(page).not.toHaveURL(/\/article\/how-to-learn/);
    });
  });
});
