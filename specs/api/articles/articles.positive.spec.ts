import { test, expect } from '../../../fixtures/testFixtures';

test.describe('Articles API @api @positive', () => {
  test('lists global articles', async ({ api }) => {
    const response = await api.listArticles({ limit: 10 });
    expect(response.ok()).toBeTruthy();
    const body = await api.parseArticles(response);
    expect(body.articles.length).toBeGreaterThan(0);
    expect(body.articlesCount).toBeGreaterThan(0);
    expect(body.articles[0]).toHaveProperty('slug');
    expect(body.articles[0]).toHaveProperty('title');
  });

  test('creates, reads, updates, and deletes an article', async ({ api, authToken }) => {
    const created = await api.createSampleArticle(authToken, {
      title: `CRUD Article ${Date.now()}`,
      tagList: ['crud', 'api'],
    });
    expect(created.slug).toBeTruthy();

    const getResponse = await api.getArticle(created.slug, authToken);
    expect(getResponse.ok(), `GET article failed: ${getResponse.status()}`).toBeTruthy();
    const fetched = await api.parseArticle(getResponse);
    expect(fetched.article.title).toBe(created.title);

    const updatedTitle = `${created.title} Updated`;
    const updateResponse = await api.updateArticle(created.slug, authToken, {
      title: updatedTitle,
    });
    expect(updateResponse.ok()).toBeTruthy();
    const updated = await api.parseArticle(updateResponse);
    expect(updated.article.title).toBe(updatedTitle);

    const deleteResponse = await api.deleteArticle(updated.article.slug, authToken);
    expect([200, 204]).toContain(deleteResponse.status());
  });

  test('favorites and unfavorites own article', async ({ api, authToken }) => {
    const article = await api.createSampleArticle(authToken, {
      title: `Fav Article ${Date.now()}`,
    });

    const fav = await api.favoriteArticle(article.slug, authToken);
    expect(fav.ok()).toBeTruthy();
    const favored = await api.parseArticle(fav);
    expect(favored.article.favorited).toBe(true);

    const unfav = await api.unfavoriteArticle(article.slug, authToken);
    expect(unfav.ok()).toBeTruthy();
    const unfavored = await api.parseArticle(unfav);
    expect(unfavored.article.favorited).toBe(false);

    await api.deleteArticle(article.slug, authToken);
  });

  test('adds and lists comments on an article', async ({ api, authToken }) => {
    const article = await api.createSampleArticle(authToken);
    const commentBody = `API comment ${Date.now()}`;
    const add = await api.addComment(article.slug, authToken, commentBody);
    expect([200, 201], `comment status ${add.status()}`).toContain(add.status());
    const createdComment = await api.parseComment(add);
    expect(createdComment.comment.body).toBe(commentBody);

    const comments = await api.parseComments(await api.getComments(article.slug, authToken));
    expect(comments.comments.some((c) => c.body === commentBody)).toBe(true);

    await api.deleteArticle(article.slug, authToken);
  });
});
