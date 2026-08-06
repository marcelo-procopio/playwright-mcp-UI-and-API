import { Locator, expect } from '@playwright/test';
import { BasePage } from '../base/BasePage';

export class ProfilePage extends BasePage {
  async open(username: string): Promise<void> {
    await this.goto(`/profile/${username}`);
  }

  get usernameHeading(): Locator {
    return this.page.locator('h4, .user-info h4').first();
  }

  get myArticlesTab(): Locator {
    return this.page.getByRole('link', { name: /My Articles/i });
  }

  get favoritedArticlesTab(): Locator {
    return this.page.getByRole('link', { name: /Favorited Articles/i });
  }

  get followButton(): Locator {
    return this.page.getByRole('button', { name: /Follow|Unfollow/i });
  }

  async expectUsername(username: string): Promise<void> {
    await expect(this.usernameHeading).toContainText(username);
  }
}
