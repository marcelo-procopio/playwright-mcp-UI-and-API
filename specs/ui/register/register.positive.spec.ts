import { test, expect } from '../../../fixtures/testFixtures';
import { uniqueEmail, uniqueSuffix } from '../../../helpers/utils';

test.describe('Register @ui @positive', () => {
  test('registers a brand-new user through the UI', async ({ registerPage, page }) => {
    const username = uniqueSuffix('uiuser').slice(0, 20);
    const email = uniqueEmail('uiuser');
    const password = 'UiRegister123!';

    await registerPage.open();
    await registerPage.register(username, email, password);
    await expect(page).not.toHaveURL(/\/register$/);
    await expect(page.getByRole('link', { name: username })).toBeVisible({ timeout: 15_000 });
  });
});
