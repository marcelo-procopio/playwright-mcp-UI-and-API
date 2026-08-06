import { test, expect } from '../../fixtures/testFixtures';
import {
  mockArticleDetail,
  mockArticlesFeed,
  mockAuthErrors,
  mockEmptyTags,
  mockLoginSuccess,
  mockTags,
} from '../../data/mocks';
import {
  abortRoute,
  mockArticlesListRoute,
  mockCreateArticleRoute,
  mockLoginRoute,
  mockSingleArticleRoute,
  mockTagsRoute,
} from '../../helpers/routeMocks';
import { uniqueEmail, uniqueSuffix } from '../../helpers/utils';

test.describe('UI route intercepts @ui @intercept', () => {
  test('shows loading state while articles response is delayed', async ({ page, homePage }) => {
    await mockArticlesListRoute(page, { body: mockArticlesFeed, delayMs: 2_500 });
    await mockTagsRoute(page, { body: mockTags });

    const navigation = homePage.open();
    await expect(homePage.loadingArticles).toBeVisible({ timeout: 5_000 });
    await navigation;
    await expect(homePage.loadingArticles).toBeHidden({ timeout: 10_000 });
    await expect(page.getByRole('heading', { name: 'Mocked Playwright Article' })).toBeVisible();
  });

  test('simulates 401 on login and shows auth errors', async ({ page, loginPage }) => {
    await mockLoginRoute(page, {
      status: 401,
      body: mockAuthErrors.unauthorized,
    });

    await loginPage.open();
    await loginPage.login('anyone@example.com', 'wrong-pass');
    await loginPage.expectErrorVisible();
    await expect(page.getByText(/email or password|is invalid/i).first()).toBeVisible();
    await expect(page).toHaveURL(/\/login/);
  });

  test('simulates 500 on login and keeps the user on the form', async ({ page, loginPage }) => {
    await mockLoginRoute(page, {
      status: 500,
      body: mockAuthErrors.server,
    });

    await loginPage.open();
    await loginPage.login('anyone@example.com', 'whatever');
    await expect(page).toHaveURL(/\/login/);
    await expect(loginPage.heading).toBeVisible();
  });

  test('simulates 404 for a single article and keeps an empty article shell', async ({
    page,
    articlePage,
  }) => {
    await mockSingleArticleRoute(page, {
      status: 404,
      body: mockAuthErrors.notFound,
    });

    await articlePage.open('missing-article-slug');
    await expect(page).toHaveURL(/\/article\/missing-article-slug/);
    await expect(page.getByRole('link', { name: 'Home' })).toBeVisible();
    // Demo UI keeps the shell but does not render a real article title on 404.
    await expect(page.locator('.banner h1, .article-page h1')).toHaveCount(0);
  });

  test('simulates 500 on articles list and never renders feed cards', async ({ page, homePage }) => {
    await mockArticlesListRoute(page, {
      status: 500,
      body: mockAuthErrors.server,
    });
    await mockTagsRoute(page, { body: mockTags });

    await homePage.open();
    // Angular list leaves loading state when the request errors (no error handler).
    await expect(homePage.loadingArticles).toBeVisible({ timeout: 8_000 });
    await expect(page.getByRole('heading', { name: 'Mocked Playwright Article' })).toHaveCount(0);
  });

  test('simulates 401 on articles list and does not expose private mocked content', async ({
    page,
    homePage,
  }) => {
    await mockArticlesListRoute(page, {
      status: 401,
      body: mockAuthErrors.unauthorized,
    });
    await mockTagsRoute(page, { body: mockTags });

    await homePage.open();
    await expect(page.getByRole('link', { name: 'Sign in' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Mocked Playwright Article' })).toHaveCount(0);
  });

  test('aborts articles request to simulate network failure', async ({ page, homePage }) => {
    await abortRoute(page, '**/api/articles**');
    await mockTagsRoute(page, { body: mockTags });

    await homePage.open();
    await expect(homePage.globalFeedTab).toBeVisible();
    // Feed should not populate with real or mocked titles.
    await expect(page.getByRole('heading', { name: 'Mocked Playwright Article' })).toHaveCount(0);
  });

  test('renders empty tags sidebar when tags API returns an empty list', async ({
    page,
    homePage,
  }) => {
    await mockArticlesListRoute(page, { body: mockArticlesFeed });
    await mockTagsRoute(page, { body: mockEmptyTags });

    await homePage.open();
    await expect(page.getByRole('heading', { name: 'Mocked Playwright Article' })).toBeVisible();
    await expect(homePage.popularTagsHeading).toBeVisible();
    await expect(homePage.tagPills).toHaveCount(0);
  });

  test('simulates 500 on tags without breaking the articles feed', async ({ page, homePage }) => {
    await mockArticlesListRoute(page, { body: mockArticlesFeed });
    await mockTagsRoute(page, {
      status: 500,
      body: mockAuthErrors.server,
    });

    await homePage.open();
    await expect(page.getByRole('heading', { name: 'Mocked Playwright Article' })).toBeVisible();
  });

  test('fulfills login with mocked token and lands on home as that user', async ({
    page,
    loginPage,
  }) => {
    await mockLoginRoute(page, {
      status: 200,
      body: mockLoginSuccess,
    });
    await mockArticlesListRoute(page, { body: mockArticlesFeed });
    await mockTagsRoute(page, { body: mockTags });

    await loginPage.open();
    await loginPage.login('intercepted@example.com', 'any-password');
    await expect(page).not.toHaveURL(/\/login/);
    await expect(page.getByRole('link', { name: mockLoginSuccess.user.username })).toBeVisible({
      timeout: 10_000,
    });
  });

  test('simulates 500 when publishing an article and stays on the editor', async ({
    page,
    registerPage,
    editorPage,
  }) => {
    const username = uniqueSuffix('pub500').slice(0, 20);
    await registerPage.open();
    await registerPage.register(username, uniqueEmail('pub500'), 'PublishFail123!');
    await expect(page.getByRole('link', { name: username })).toBeVisible({ timeout: 15_000 });

    await mockCreateArticleRoute(page, {
      status: 500,
      body: mockAuthErrors.server,
    });

    await editorPage.open();
    await editorPage.publish({
      title: 'Should not publish',
      description: 'Intercepted 500',
      body: 'This create call is forced to fail.',
      tags: ['intercept'],
    });

    await expect(page).toHaveURL(/\/editor/);
    await expect(editorPage.publishButton).toBeVisible();
  });

  test('serves a mocked article detail page via intercept', async ({ page, articlePage }) => {
    const slug = mockArticleDetail.article.slug;
    await page.route(`**/api/articles/${slug}`, async (route) => {
      if (route.request().method() !== 'GET') {
        await route.continue();
        return;
      }
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(mockArticleDetail),
      });
    });
    // Article page also loads comments; keep that quiet with an empty list.
    await page.route(`**/api/articles/${slug}/comments**`, async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ comments: [] }),
      });
    });

    await articlePage.open(slug);
    await articlePage.expectTitle(mockArticleDetail.article.title);
    await expect(page.getByText(/Mocked detail|Intercepted single-article/i).first()).toBeVisible();
  });

  test('returns malformed JSON for articles and keeps the feed from crashing the shell', async ({
    page,
    homePage,
  }) => {
    await page.route('**/api/articles**', async (route) => {
      if (route.request().method() !== 'GET') {
        await route.continue();
        return;
      }
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: '{not-valid-json',
      });
    });
    await mockTagsRoute(page, { body: mockTags });

    await homePage.open();
    await expect(page.getByRole('link', { name: 'Home' })).toBeVisible();
    await expect(homePage.globalFeedTab).toBeVisible();
  });
});
