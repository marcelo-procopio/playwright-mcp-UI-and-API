import { test, expect } from '../../../fixtures/testFixtures';
import { uniqueEmail, uniqueSuffix } from '../../../helpers/utils';
import { performanceBudgets } from '../../../data/mocks';
import { measureMs } from '../../../helpers/utils';

test.describe('API performance @api @performance', () => {
  test('list articles responds within budget', async ({ api }) => {
    const { result, durationMs } = await measureMs(() => api.listArticles({ limit: 20 }));
    expect(result.ok()).toBeTruthy();
    expect(durationMs, `Articles list took ${durationMs.toFixed(0)}ms`).toBeLessThan(
      performanceBudgets.articlesApiMs,
    );
  });

  test('tags endpoint responds within budget', async ({ api }) => {
    const { result, durationMs } = await measureMs(() => api.getTags());
    expect(result.ok()).toBeTruthy();
    expect(durationMs, `Tags took ${durationMs.toFixed(0)}ms`).toBeLessThan(
      performanceBudgets.tagsApiMs,
    );
  });

  test('login endpoint responds within budget', async ({ api }) => {
    const username = uniqueSuffix('perflogin').slice(0, 20);
    const email = uniqueEmail('perflogin');
    const password = 'PerfPass123!';
    await api.registerAndLogin({ username, email, password });

    const { result, durationMs } = await measureMs(() => api.login({ email, password }));
    expect(result.ok()).toBeTruthy();
    expect(durationMs, `Login took ${durationMs.toFixed(0)}ms`).toBeLessThan(
      performanceBudgets.loginApiMs,
    );
  });
});
