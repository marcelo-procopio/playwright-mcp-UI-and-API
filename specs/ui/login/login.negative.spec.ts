import { test, expect } from '../../../fixtures/testFixtures';
import { mockUsers } from '../../../data/mocks';

test.describe('Login @ui @negative', () => {
  test('shows an error for invalid credentials', async ({ loginPage, page }) => {
    await loginPage.open();
    await loginPage.login(mockUsers.wrongPassword.email, mockUsers.wrongPassword.password);
    await loginPage.expectErrorVisible();
    await expect(page).toHaveURL(/\/login/);
  });

  test('keeps Sign in disabled when fields are empty', async ({ loginPage }) => {
    await loginPage.open();
    await expect(loginPage.submitButton).toBeDisabled();
  });
});
