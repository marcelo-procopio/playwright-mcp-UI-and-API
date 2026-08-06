import { test, expect } from '../../../fixtures/testFixtures';
import { requireTestUser } from '../../../helpers/env';
import { uniqueEmail, uniqueSuffix } from '../../../helpers/utils';

test.describe('Auth API @api @positive', () => {
  test.describe.configure({ mode: 'serial' });

  test('registers a new user', async ({ api }) => {
    const username = uniqueSuffix('apiuser').slice(0, 20);
    const email = uniqueEmail('apiuser');
    const password = 'ApiPass123!';

    const response = await api.register({ username, email, password });
    expect([200, 201]).toContain(response.status());
    const body = await api.parseUser(response);
    expect(body.user.email).toBe(email);
    expect(body.user.username).toBe(username);
    expect(body.user.token).toBeTruthy();
  });

  test('logs in with credentials from .env', async ({ api }) => {
    const user = requireTestUser();
    let response = await api.login({ email: user.email, password: user.password });
    if (!response.ok()) {
      await api.register({
        username: user.username,
        email: user.email,
        password: user.password,
      });
      response = await api.login({ email: user.email, password: user.password });
    }

    expect(
      response.ok(),
      `Login failed (${response.status()}): ${await response.text()}`,
    ).toBeTruthy();
    const body = await api.parseUser(response);
    expect(body.user.username).toBe(user.username);
    expect(body.user.token).toBeTruthy();
  });

  test('gets the current user with a valid token', async ({ api }) => {
    const username = uniqueSuffix('me').slice(0, 20);
    const email = uniqueEmail('me');
    const password = 'MePass123!';
    const created = await api.registerAndLogin({ username, email, password });

    const response = await api.getCurrentUser(created.token);
    expect(response.ok()).toBeTruthy();
    const body = await api.parseUser(response);
    expect(body.user.email).toBe(email);
    expect(body.user.username).toBe(username);
  });
});
