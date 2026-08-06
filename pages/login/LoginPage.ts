import { Locator, expect } from '@playwright/test';
import { BasePage } from '../base/BasePage';

export class LoginPage extends BasePage {
  async open(): Promise<void> {
    await this.goto('/login');
    await expect(this.heading).toBeVisible();
  }

  get heading(): Locator {
    return this.page.getByRole('heading', { name: 'Sign in' });
  }

  get emailInput(): Locator {
    return this.page.getByRole('textbox', { name: 'Email' });
  }

  get passwordInput(): Locator {
    return this.page.getByRole('textbox', { name: 'Password' });
  }

  get submitButton(): Locator {
    return this.page.getByRole('button', { name: 'Sign in' });
  }

  get needAccountLink(): Locator {
    return this.page.getByRole('link', { name: 'Need an account?' });
  }

  get errorList(): Locator {
    return this.page.locator('.error-messages, .error-messages li, ul.error-messages');
  }

  async fillCredentials(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
  }

  async submit(): Promise<void> {
    await this.submitButton.click();
  }

  async login(email: string, password: string): Promise<void> {
    await this.fillCredentials(email, password);
    await expect(this.submitButton).toBeEnabled();
    await this.submit();
  }

  async expectErrorVisible(): Promise<void> {
    await expect(this.errorList.first()).toBeVisible();
  }
}
