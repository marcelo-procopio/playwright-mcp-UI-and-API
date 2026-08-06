import { Page, Locator, expect } from '@playwright/test';

export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  async goto(path = '/'): Promise<void> {
    await this.page.goto(path);
  }

  get navHome(): Locator {
    return this.page.getByRole('link', { name: 'Home', exact: true });
  }

  get navSignIn(): Locator {
    return this.page.getByRole('link', { name: 'Sign in', exact: true });
  }

  get navSignUp(): Locator {
    return this.page.getByRole('link', { name: 'Sign up', exact: true });
  }

  get navNewArticle(): Locator {
    return this.page.getByRole('link', { name: /New Article/i });
  }

  get navSettings(): Locator {
    return this.page.getByRole('link', { name: /Settings/i });
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(/Conduit/i);
  }
}
