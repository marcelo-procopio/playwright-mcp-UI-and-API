import { test, expect } from '../../../fixtures/testFixtures';
import { mockArticles } from '../../../data/mocks';

test.describe('Articles API @api @negative', () => {
  test('rejects article creation without auth', async ({ api }) => {
    const response = await api.createArticle('', mockArticles.draft);
    expect([401, 403, 422]).toContain(response.status());
  });

  test('rejects article creation with empty required fields', async ({ api, authToken }) => {
    const response = await api.createArticle(authToken, mockArticles.emptyFields);
    expect([400, 422]).toContain(response.status());
  });

  test('returns not found for unknown article slug', async ({ api }) => {
    const response = await api.getArticle('slug-that-should-not-exist-xyz-999');
    expect([404, 422]).toContain(response.status());
  });

  test('rejects deleting an article without auth', async ({ api }) => {
    const list = await api.parseArticles(await api.listArticles({ limit: 1 }));
    const response = await api.deleteArticle(list.articles[0].slug, '');
    expect([401, 403, 422]).toContain(response.status());
  });
});
