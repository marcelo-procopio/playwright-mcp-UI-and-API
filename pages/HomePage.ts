import { Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  async open(): Promise<void> {
    await this.goto('/');
    await this.expectLoaded();
  }

  get globalFeedTab(): Locator {
    return this.page.getByRole('link', { name: 'Global Feed' });
  }

  get yourFeedTab(): Locator {
    return this.page.getByRole('link', { name: 'Your Feed' });
  }

  get popularTagsHeading(): Locator {
    return this.page.getByText('Popular Tags');
  }

  get articlePreviews(): Locator {
    return this.page.locator('app-article-preview, .article-preview');
  }

  get loadingArticles(): Locator {
    return this.page.getByText('Loading articles...');
  }

  get emptyFeedMessage(): Locator {
    return this.page.getByText(/No articles are here|Your feed is empty/i);
  }

  get tagPills(): Locator {
    return this.page.locator('.tag-list a, .sidebar .tag-pill, a[href^="/tag/"]');
  }

  articleByTitle(title: string | RegExp): Locator {
    return this.page.getByRole('heading', { name: title });
  }

  async openArticleByTitle(title: string | RegExp): Promise<void> {
    await this.articleByTitle(title).click();
  }

  async clickTag(tag: string): Promise<void> {
    await this.page.getByRole('link', { name: tag, exact: true }).first().click();
  }

  async expectArticlesVisible(): Promise<void> {
    await expect(this.articlePreviews.first()).toBeVisible({ timeout: 15_000 });
  }

  async expectPopularTagsVisible(): Promise<void> {
    await expect(this.popularTagsHeading).toBeVisible();
    await expect(this.tagPills.first()).toBeVisible();
  }
}
