import { test, expect } from '../../../fixtures/testFixtures';

test.describe('Tags API @api @positive', () => {
  test('returns a list of popular tags', async ({ api }) => {
    const response = await api.getTags();
    expect(response.ok()).toBeTruthy();
    const body = await api.parseTags(response);
    expect(Array.isArray(body.tags)).toBe(true);
    expect(body.tags.length).toBeGreaterThan(0);
  });
});

test.describe('Tags API @api @edge', () => {
  test('tags payload contains only non-empty strings', async ({ api }) => {
    const body = await api.parseTags(await api.getTags());
    for (const tag of body.tags) {
      expect(typeof tag).toBe('string');
      expect(tag.trim().length).toBeGreaterThan(0);
    }
  });
});
