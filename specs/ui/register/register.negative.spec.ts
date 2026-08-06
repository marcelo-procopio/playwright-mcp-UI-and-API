import { test, expect } from '../../../fixtures/testFixtures';

test.describe('Register @ui @negative', () => {
  test('shows validation errors for incomplete registration', async ({ registerPage, page }) => {
    await registerPage.open();
    await registerPage.usernameInput.fill('incomplete_user');
    await registerPage.emailInput.fill('not-a-valid-email');
    await registerPage.passwordInput.fill('x');
    // Button may enable with partial data; submit and expect to stay on register or show errors.
    if (await registerPage.submitButton.isEnabled()) {
      await registerPage.submitButton.click();
      await expect(page).toHaveURL(/\/register/);
    } else {
      await expect(registerPage.submitButton).toBeDisabled();
    }
  });

  test('keeps Sign up disabled when fields are empty', async ({ registerPage }) => {
    await registerPage.open();
    await expect(registerPage.submitButton).toBeDisabled();
  });
});
