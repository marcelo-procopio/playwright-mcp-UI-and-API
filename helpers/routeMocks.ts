import type { Page, Route } from '@playwright/test';
import { mockArticlesFeed, mockTags } from '../data/mocks';

export type JsonFulfill = {
  status?: number;
  body?: unknown;
  headers?: Record<string, string>;
  delayMs?: number;
};

async function fulfillJson(route: Route, options: JsonFulfill): Promise<void> {
  const { status = 200, body = {}, headers = {}, delayMs = 0 } = options;
  if (delayMs > 0) {
    await new Promise((resolve) => setTimeout(resolve, delayMs));
  }
  await route.fulfill({
    status,
    contentType: 'application/json',
    headers,
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

function isArticlesListUrl(url: string): boolean {
  const { pathname } = new URL(url);
  return /\/api\/articles\/?$/.test(pathname);
}

/** Intercept GET /api/articles list (optionally delayed / errored). */
export async function mockArticlesListRoute(page: Page, options: JsonFulfill = {}): Promise<void> {
  await page.route('**/api/articles**', async (route) => {
    const request = route.request();
    if (request.method() !== 'GET' || !isArticlesListUrl(request.url())) {
      await route.continue();
      return;
    }
    await fulfillJson(route, {
      status: options.status ?? 200,
      body: options.body ?? mockArticlesFeed,
      delayMs: options.delayMs,
      headers: options.headers,
    });
  });
}

/** Intercept GET /api/tags. */
export async function mockTagsRoute(page: Page, options: JsonFulfill = {}): Promise<void> {
  await page.route('**/api/tags**', async (route) => {
    if (route.request().method() !== 'GET') {
      await route.continue();
      return;
    }
    await fulfillJson(route, {
      status: options.status ?? 200,
      body: options.body ?? mockTags,
      delayMs: options.delayMs,
      headers: options.headers,
    });
  });
}

/** Intercept POST /api/users/login. */
export async function mockLoginRoute(page: Page, options: JsonFulfill): Promise<void> {
  await page.route('**/api/users/login', async (route) => {
    if (route.request().method() !== 'POST') {
      await route.continue();
      return;
    }
    await fulfillJson(route, options);
  });
}

/** Intercept GET /api/articles/:slug (single article only). */
export async function mockSingleArticleRoute(page: Page, options: JsonFulfill): Promise<void> {
  await page.route(/\/api\/articles\/[^/?]+$/, async (route) => {
    if (route.request().method() !== 'GET') {
      await route.continue();
      return;
    }
    await fulfillJson(route, options);
  });
}

/** Intercept POST /api/articles (create). */
export async function mockCreateArticleRoute(page: Page, options: JsonFulfill): Promise<void> {
  await page.route('**/api/articles', async (route) => {
    if (route.request().method() !== 'POST') {
      await route.continue();
      return;
    }
    await fulfillJson(route, options);
  });
}

/** Abort a matching request to simulate network failure. */
export async function abortRoute(page: Page, urlGlob: string): Promise<void> {
  await page.route(urlGlob, async (route) => {
    await route.abort('failed');
  });
}
