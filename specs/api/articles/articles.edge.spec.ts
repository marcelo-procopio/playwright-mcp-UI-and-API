import { test, expect } from '../../../fixtures/testFixtures';
import { mockArticles } from '../../../data/mocks';

test.describe('Articles API @api @edge', () => {
  test('filters articles by tag', async ({ api }) => {
    const tags = await api.parseTags(await api.getTags());
    test.skip(tags.tags.length === 0, 'No tags available on demo API');
    const tag = tags.tags[0];
    const response = await api.listArticles({ tag, limit: 5 });
    expect(response.ok()).toBeTruthy();
    const body = await api.parseArticles(response);
    for (const article of body.articles) {
      expect(article.tagList.map((t) => t.toLowerCase())).toContain(tag.toLowerCase());
    }
  });

  test('supports pagination with limit and offset', async ({ api }) => {
    const first = await api.parseArticles(await api.listArticles({ limit: 1, offset: 0 }));
    const second = await api.parseArticles(await api.listArticles({ limit: 1, offset: 1 }));
    expect(first.articles).toHaveLength(1);
    expect(second.articles).toHaveLength(1);
    expect(first.articles[0].slug).not.toBe(second.articles[0].slug);
  });

  test('handles very long article title without server error', async ({ api, authToken }) => {
    const response = await api.createArticle(authToken, mockArticles.longTitle);
    expect(response.status()).toBeLessThan(500);
    if (response.ok()) {
      const body = await api.parseArticle(response);
      await api.deleteArticle(body.article.slug, authToken);
    }
  });
});
