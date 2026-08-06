import { Locator, expect } from '@playwright/test';
import { BasePage } from '../base/BasePage';

export class RegisterPage extends BasePage {
  async open(): Promise<void> {
    await this.goto('/register');
    await expect(this.heading).toBeVisible();
  }

  get heading(): Locator {
    return this.page.getByRole('heading', { name: 'Sign up' });
  }

  get usernameInput(): Locator {
    return this.page.getByRole('textbox', { name: 'Username' });
  }

  get emailInput(): Locator {
    return this.page.getByRole('textbox', { name: 'Email' });
  }

  get passwordInput(): Locator {
    return this.page.getByRole('textbox', { name: 'Password' });
  }

  get submitButton(): Locator {
    return this.page.getByRole('button', { name: 'Sign up' });
  }

  get haveAccountLink(): Locator {
    return this.page.getByRole('link', { name: 'Have an account?' });
  }

  get errorList(): Locator {
    return this.page.locator('.error-messages, .error-messages li, ul.error-messages');
  }

  async register(username: string, email: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await expect(this.submitButton).toBeEnabled();
    await this.submitButton.click();
  }

  async expectErrorVisible(): Promise<void> {
    await expect(this.errorList.first()).toBeVisible();
  }
}
