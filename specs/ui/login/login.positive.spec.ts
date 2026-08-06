import { test, expect } from '../../../fixtures/testFixtures';
import { requireTestUser } from '../../../helpers/env';

test.describe('Login @ui @positive', () => {
  test('signs in with credentials from .env', async ({ loginPage, page, api }) => {
    const user = requireTestUser();
    const loginCheck = await api.login({ email: user.email, password: user.password });
    if (!loginCheck.ok()) {
      await api.register({
        username: user.username,
        email: user.email,
        password: user.password,
      });
    }

    await loginPage.open();
    await loginPage.login(user.email, user.password);
    await expect(page).not.toHaveURL(/\/login$/);
    await expect(page.getByRole('link', { name: user.username })).toBeVisible({ timeout: 15_000 });
  });
});
