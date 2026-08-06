import { Locator, expect } from '@playwright/test';
import { BasePage } from '../base/BasePage';

export class EditorPage extends BasePage {
  async open(): Promise<void> {
    await this.goto('/editor');
  }

  get titleInput(): Locator {
    return this.page.getByPlaceholder(/Article Title/i);
  }

  get descriptionInput(): Locator {
    return this.page.getByPlaceholder(/What.?s this article about|description/i);
  }

  get bodyInput(): Locator {
    return this.page.getByPlaceholder(/Write your article|markdown/i);
  }

  get tagsInput(): Locator {
    return this.page.getByPlaceholder(/Enter tags/i);
  }

  get publishButton(): Locator {
    return this.page.getByRole('button', { name: /Publish Article/i });
  }

  async fillArticle(data: {
    title: string;
    description: string;
    body: string;
    tags?: string[];
  }): Promise<void> {
    await this.titleInput.fill(data.title);
    await this.descriptionInput.fill(data.description);
    await this.bodyInput.fill(data.body);
    if (data.tags?.length) {
      for (const tag of data.tags) {
        await this.tagsInput.fill(tag);
        await this.tagsInput.press('Enter');
      }
    }
  }

  async publish(data: {
    title: string;
    description: string;
    body: string;
    tags?: string[];
  }): Promise<void> {
    await this.fillArticle(data);
    await expect(this.publishButton).toBeEnabled();
    await this.publishButton.click();
  }
}
