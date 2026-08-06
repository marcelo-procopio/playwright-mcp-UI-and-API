import { Locator, expect } from '@playwright/test';
import { BasePage } from '../base/BasePage';

export class SettingsPage extends BasePage {
  async open(): Promise<void> {
    await this.goto('/settings');
  }

  get heading(): Locator {
    return this.page.getByRole('heading', { name: /Your Settings/i });
  }

  get bioInput(): Locator {
    return this.page.getByPlaceholder(/Short bio|bio/i);
  }

  get updateButton(): Locator {
    return this.page.getByRole('button', { name: /Update Settings/i });
  }

  get logoutButton(): Locator {
    return this.page.getByRole('button', { name: /Or click here to logout|logout/i });
  }

  async expectLoaded(): Promise<void> {
    await expect(this.heading).toBeVisible();
  }
}
