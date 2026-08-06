import { Locator, expect } from '@playwright/test';
import { BasePage } from '../base/BasePage';

export class ArticlePage extends BasePage {
  async open(slug: string): Promise<void> {
    await this.goto(`/article/${slug}`);
  }

  get title(): Locator {
    return this.page.locator('h1').first();
  }

  get authorLink(): Locator {
    return this.page.locator('.article-meta a.author, .banner a').first();
  }

  get favoriteButton(): Locator {
    return this.page.getByRole('button', { name: /Favorite|Unfavorite|/i }).first();
  }

  get followButton(): Locator {
    return this.page.getByRole('button', { name: /Follow|Unfollow/i }).first();
  }

  get commentInput(): Locator {
    return this.page.getByPlaceholder(/Write a comment|comment/i);
  }

  get postCommentButton(): Locator {
    return this.page.getByRole('button', { name: /Post Comment/i });
  }

  get comments(): Locator {
    return this.page.locator('.card.comment, app-article-comment, .comment-form ~ .card');
  }

  get deleteButton(): Locator {
    return this.page.getByRole('button', { name: /Delete Article/i });
  }

  get editLink(): Locator {
    return this.page.getByRole('link', { name: /Edit Article/i });
  }

  get body(): Locator {
    return this.page.locator('.article-content, .article-page .row .col-md-12').first();
  }

  async expectTitle(text: string | RegExp): Promise<void> {
    await expect(this.title).toContainText(text);
  }
}
