import { test, expect } from '../../fixtures/testFixtures';
import { uniqueEmail, uniqueSuffix } from '../../helpers/utils';

test.describe('End-to-end journeys @ui @e2e', () => {
  test('register → publish article → open it from profile', async ({
    page,
    registerPage,
    editorPage,
    articlePage,
    profilePage,
  }) => {
    const username = uniqueSuffix('e2eauth').slice(0, 20);
    const email = uniqueEmail('e2eauth');
    const password = 'E2ePass123!';
    const title = `E2E Article ${Date.now()}`;

    await registerPage.open();
    await registerPage.register(username, email, password);
    await expect(page.getByRole('link', { name: username })).toBeVisible({ timeout: 15_000 });

    await editorPage.open();
    await editorPage.publish({
      title,
      description: 'Created in an e2e journey',
      body: '## E2E body\n\nPublished through the full UI flow.',
      tags: ['e2e', 'playwright'],
    });

    await expect(page).toHaveURL(/\/article\//, { timeout: 15_000 });
    await articlePage.expectTitle(title);

    await profilePage.open(username);
    await profilePage.expectUsername(username);
    await expect(page.getByRole('heading', { name: title })).toBeVisible({ timeout: 15_000 });
  });

  test('register → logout → login → open settings', async ({
    page,
    registerPage,
    loginPage,
    settingsPage,
  }) => {
    const username = uniqueSuffix('e2elog').slice(0, 20);
    const email = uniqueEmail('e2elog');
    const password = 'E2eLogin123!';

    await registerPage.open();
    await registerPage.register(username, email, password);
    await expect(page.getByRole('link', { name: username })).toBeVisible({ timeout: 15_000 });

    await settingsPage.open();
    await settingsPage.expectLoaded();
    await settingsPage.logoutButton.click();
    await expect(page.getByRole('link', { name: 'Sign in' })).toBeVisible({ timeout: 10_000 });

    await loginPage.open();
    const loginResponse = page.waitForResponse(
      (res) => res.url().includes('/api/users/login') && res.request().method() === 'POST',
    );
    await loginPage.login(email, password);
    expect((await loginResponse).ok()).toBeTruthy();
    await expect(page.getByRole('link', { name: username })).toBeVisible({ timeout: 15_000 });

    await settingsPage.open();
    await settingsPage.expectLoaded();
    await expect(settingsPage.logoutButton).toBeVisible();
  });

  test('browse global feed → open article → open author profile', async ({
    page,
    homePage,
    articlePage,
    profilePage,
  }) => {
    await homePage.open();
    await homePage.expectArticlesVisible();

    const firstPreview = homePage.articlePreviews.first();
    const author = firstPreview.locator('a[href^="/profile/"]').filter({ hasText: /\S+/ }).first();
    await expect(author).toBeVisible();
    const authorName = ((await author.textContent()) ?? '').trim();
    expect(authorName.length).toBeGreaterThan(0);

    const title = firstPreview.locator('h1').first();
    const titleText = ((await title.textContent()) ?? '').trim();
    await title.click();

    await expect(page).toHaveURL(/\/article\//);
    await articlePage.expectTitle(titleText);

    await page.getByRole('link', { name: authorName, exact: true }).first().click();
    await expect(page).toHaveURL(new RegExp(`/profile/${authorName}`, 'i'));
    await profilePage.expectUsername(authorName);
  });

  test('filter by tag → open matching article', async ({ page, homePage }) => {
    await homePage.open();
    await homePage.expectPopularTagsVisible();

    const tag = homePage.tagPills.first();
    const tagName = ((await tag.textContent()) ?? '').trim();
    await tag.click();
    await expect(page).toHaveURL(new RegExp(`/tag/${tagName}`, 'i'));

    await homePage.expectArticlesVisible();
    const firstTitle = page.locator('app-article-preview h1, .article-preview h1').first();
    await expect(firstTitle).toBeVisible();
    const titleText = ((await firstTitle.textContent()) ?? '').trim();
    await firstTitle.click();
    await expect(page).toHaveURL(/\/article\//);
    await expect(page.locator('h1').first()).toContainText(titleText);
  });

  test('authenticated user can favorite an article from the feed', async ({
    page,
    registerPage,
    homePage,
  }) => {
    const username = uniqueSuffix('e2efav').slice(0, 20);
    await registerPage.open();
    await registerPage.register(username, uniqueEmail('e2efav'), 'E2eFav123!');
    await expect(page.getByRole('link', { name: username })).toBeVisible({ timeout: 15_000 });

    await homePage.open();
    await homePage.expectArticlesVisible();

    const favoriteButton = homePage.articlePreviews.first().getByRole('button').first();
    const before = ((await favoriteButton.textContent()) ?? '').replace(/\D/g, '');
    await favoriteButton.click();

    await expect
      .poll(async () => ((await favoriteButton.textContent()) ?? '').replace(/\D/g, ''), {
        timeout: 10_000,
      })
      .not.toBe(before);
  });
});
