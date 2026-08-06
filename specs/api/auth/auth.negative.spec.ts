import { test, expect } from '../../../fixtures/testFixtures';
import { mockUsers } from '../../../data/mocks';

test.describe('Auth API @api @negative', () => {
  test('rejects login with wrong password', async ({ api }) => {
    const response = await api.login({
      email: mockUsers.wrongPassword.email,
      password: mockUsers.wrongPassword.password,
    });
    expect([401, 403, 422]).toContain(response.status());
  });

  test('rejects registration with missing required fields', async ({ api }) => {
    const response = await api.register({
      username: '',
      email: 'incomplete@example.com',
      password: 'Incomplete123!',
    });
    expect([400, 422]).toContain(response.status());
    const errors = await api.parseErrors(response);
    expect(Object.keys(errors.errors).length).toBeGreaterThan(0);
  });

  test('rejects get current user without auth token', async ({ api }) => {
    const response = await api.getCurrentUser('');
    expect([401, 403, 422]).toContain(response.status());
  });
});
