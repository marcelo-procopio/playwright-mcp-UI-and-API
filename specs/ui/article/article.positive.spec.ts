import { test, expect } from '../../../fixtures/testFixtures';
import { uniqueEmail, uniqueSuffix } from '../../../helpers/utils';

test.describe('Article @ui @positive', () => {
  test('authenticated user can create and view an article', async ({
    page,
    registerPage,
    editorPage,
    articlePage,
  }) => {
    const username = uniqueSuffix('uiauth').slice(0, 20);
    const email = uniqueEmail('uiauth');
    const password = 'UiArticle123!';
    const title = `UI Article ${Date.now()}`;

    await registerPage.open();
    await registerPage.register(username, email, password);
    await expect(page.getByRole('link', { name: username })).toBeVisible({ timeout: 15_000 });

    await editorPage.open();
    await editorPage.publish({
      title,
      description: 'Created from Playwright UI tests',
      body: '## Hello from UI automation',
      tags: ['ui', 'automation'],
    });

    await expect(page).toHaveURL(/\/article\//, { timeout: 15_000 });
    await articlePage.expectTitle(title);
  });
});
