export const mockUsers = {
  validNew: {
    username: 'mock_valid_user',
    email: 'mock_valid_user@example.com',
    password: 'MockPass123!',
  },
  invalidEmail: {
    username: 'bad_email_user',
    email: 'not-an-email',
    password: 'MockPass123!',
  },
  empty: {
    username: '',
    email: '',
    password: '',
  },
  wrongPassword: {
    email: 'nobody-should-match@example.com',
    password: 'DefinitelyWrongPassword!',
  },
};

export const mockArticles = {
  draft: {
    title: 'Mocked Draft Article',
    description: 'Used by route-intercept UI tests',
    body: '## Mock body\n\nThis content is served from a Playwright route mock.',
    tagList: ['mock', 'playwright', 'ui'],
  },
  longTitle: {
    title: 'A'.repeat(220),
    description: 'Edge-case long title article',
    body: 'Body for long-title edge case.',
    tagList: ['edge'],
  },
  emptyFields: {
    title: '',
    description: '',
    body: '',
  },
};

export const mockArticlesFeed = {
  articles: [
    {
      slug: 'mocked-playwright-article',
      title: 'Mocked Playwright Article',
      description: 'An article injected via page.route()',
      body: 'Full mocked article body for UI isolation tests.',
      tagList: ['mock', 'playwright'],
      createdAt: '2026-08-06T00:00:00.000Z',
      updatedAt: '2026-08-06T00:00:00.000Z',
      favorited: false,
      favoritesCount: 7,
      author: {
        username: 'mockauthor',
        bio: 'I write mocked articles',
        image: null,
        following: false,
      },
    },
  ],
  articlesCount: 1,
};

export const mockArticleDetail = {
  article: {
    ...mockArticlesFeed.articles[0],
    body: '## Mocked detail\n\nIntercepted single-article payload.',
  },
};

export const mockAuthErrors = {
  unauthorized: {
    errors: { 'email or password': ['is invalid'] },
  },
  server: {
    errors: { server: ['internal server error'] },
  },
  notFound: {
    errors: { article: ['not found'] },
  },
};

export const mockTags = {
  tags: ['mock', 'playwright', 'typescript', 'api', 'ui'],
};

export const mockEmptyTags = {
  tags: [] as string[],
};

export const mockLoginSuccess = {
  user: {
    email: 'intercepted@example.com',
    token: 'token_intercepted_for_ui_tests',
    username: 'intercepted_user',
    bio: 'Mocked via route intercept',
    image: null,
  },
};

export const performanceBudgets = {
  homePageLoadMs: 8_000,
  articlesApiMs: 3_000,
  tagsApiMs: 2_500,
  loginApiMs: 3_000,
};
