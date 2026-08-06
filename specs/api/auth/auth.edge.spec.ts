import { test, expect } from '../../../fixtures/testFixtures';
import { uniqueEmail, uniqueSuffix } from '../../../helpers/utils';

test.describe('Auth API @api @edge', () => {
  test('handles extremely long username gracefully', async ({ api }) => {
    const username = `u${'x'.repeat(120)}`.slice(0, 80);
    const response = await api.register({
      username,
      email: uniqueEmail('longuser'),
      password: 'EdgePass123!',
    });
    // Either accepted with truncation/validation or rejected with 422 — never 500.
    expect(response.status()).toBeLessThan(500);
  });

  test('rejects empty registration payload fields', async ({ api }) => {
    const response = await api.register({
      username: '',
      email: '',
      password: '',
    });
    expect([400, 422]).toContain(response.status());
  });

  test('login with malformed email format returns client error', async ({ api }) => {
    const response = await api.login({
      email: 'not-an-email',
      password: 'whatever',
    });
    expect(response.status()).toBeGreaterThanOrEqual(400);
    expect(response.status()).toBeLessThan(500);
  });

  test('supports registering users with numeric suffixes', async ({ api }) => {
    const username = uniqueSuffix('edge').slice(0, 20);
    const response = await api.register({
      username,
      email: uniqueEmail('edge'),
      password: 'EdgePass123!',
    });
    expect([200, 201]).toContain(response.status());
  });
});
