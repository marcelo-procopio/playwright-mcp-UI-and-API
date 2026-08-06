import { APIRequestContext, expect } from '@playwright/test';
import { env } from '../../helpers/env';
import { authHeader } from '../../helpers/utils';
import type {
  Article,
  ArticleResponse,
  ArticlesResponse,
  CommentResponse,
  CommentsResponse,
  ErrorsResponse,
  ProfileResponse,
  TagsResponse,
  User,
  UserResponse,
} from '../types';

export class ApiClient {
  private readonly defaultHeaders = {
    Accept: 'application/json',
    Origin: env.baseUrl,
    Referer: `${env.baseUrl}/`,
  };

  constructor(
    private readonly request: APIRequestContext,
    private readonly baseURL = env.apiBaseUrl,
  ) {}

  private url(path: string): string {
    return `${this.baseURL}${path.startsWith('/') ? path : `/${path}`}`;
  }

  private headers(token?: string): Record<string, string> {
    return {
      ...this.defaultHeaders,
      ...(token ? authHeader(token) : {}),
    };
  }

  async register(user: { username: string; email: string; password: string }) {
    return this.request.post(this.url('/users'), {
      headers: this.headers(),
      data: { user },
    });
  }

  async login(user: { email: string; password: string }) {
    return this.request.post(this.url('/users/login'), {
      headers: this.headers(),
      data: { user },
    });
  }

  async getCurrentUser(token: string) {
    return this.request.get(this.url('/user'), {
      headers: this.headers(token),
    });
  }

  async updateUser(token: string, user: Partial<User> & { password?: string }) {
    return this.request.put(this.url('/user'), {
      headers: this.headers(token),
      data: { user },
    });
  }

  async getProfile(username: string, token?: string) {
    return this.request.get(this.url(`/profiles/${encodeURIComponent(username)}`), {
      headers: this.headers(token),
    });
  }

  async followUser(username: string, token: string) {
    return this.request.post(this.url(`/profiles/${encodeURIComponent(username)}/follow`), {
      headers: this.headers(token),
    });
  }

  async unfollowUser(username: string, token: string) {
    return this.request.delete(this.url(`/profiles/${encodeURIComponent(username)}/follow`), {
      headers: this.headers(token),
    });
  }

  async listArticles(params?: Record<string, string | number>, token?: string) {
    const query = params
      ? `?${new URLSearchParams(
          Object.entries(params).map(([k, v]) => [k, String(v)]),
        ).toString()}`
      : '';
    return this.request.get(this.url(`/articles${query}`), {
      headers: this.headers(token),
    });
  }

  async getArticle(slug: string, token?: string) {
    return this.request.get(this.url(`/articles/${encodeURIComponent(slug)}`), {
      headers: this.headers(token),
    });
  }

  async createArticle(
    token: string,
    article: { title: string; description: string; body: string; tagList?: string[] },
  ) {
    return this.request.post(this.url('/articles'), {
      headers: this.headers(token),
      data: { article },
    });
  }

  async updateArticle(
    slug: string,
    token: string,
    article: Partial<{ title: string; description: string; body: string }>,
  ) {
    return this.request.put(this.url(`/articles/${encodeURIComponent(slug)}`), {
      headers: this.headers(token),
      data: { article },
    });
  }

  async deleteArticle(slug: string, token: string) {
    return this.request.delete(this.url(`/articles/${encodeURIComponent(slug)}`), {
      headers: this.headers(token),
    });
  }

  async favoriteArticle(slug: string, token: string) {
    return this.request.post(this.url(`/articles/${encodeURIComponent(slug)}/favorite`), {
      headers: this.headers(token),
    });
  }

  async unfavoriteArticle(slug: string, token: string) {
    return this.request.delete(this.url(`/articles/${encodeURIComponent(slug)}/favorite`), {
      headers: this.headers(token),
    });
  }

  async getComments(slug: string, token?: string) {
    return this.request.get(this.url(`/articles/${encodeURIComponent(slug)}/comments`), {
      headers: this.headers(token),
    });
  }

  async addComment(slug: string, token: string, body: string) {
    return this.request.post(this.url(`/articles/${encodeURIComponent(slug)}/comments`), {
      headers: this.headers(token),
      data: { comment: { body } },
    });
  }

  async deleteComment(slug: string, commentId: number, token: string) {
    return this.request.delete(
      this.url(`/articles/${encodeURIComponent(slug)}/comments/${commentId}`),
      {
        headers: this.headers(token),
      },
    );
  }

  async getTags() {
    return this.request.get(this.url('/tags'), {
      headers: this.headers(),
    });
  }

  async loginAs(email: string, password: string): Promise<User> {
    const response = await this.login({ email, password });
    expect(response.ok(), `Login failed: ${response.status()}`).toBeTruthy();
    const body = (await response.json()) as UserResponse;
    return body.user;
  }

  async registerAndLogin(user: {
    username: string;
    email: string;
    password: string;
  }): Promise<User> {
    const response = await this.register(user);
    expect([200, 201]).toContain(response.status());
    const body = (await response.json()) as UserResponse;
    return body.user;
  }

  async parseJson<T>(response: Awaited<ReturnType<APIRequestContext['get']>>): Promise<T> {
    return (await response.json()) as T;
  }

  async parseErrors(response: Awaited<ReturnType<APIRequestContext['get']>>): Promise<ErrorsResponse> {
    return this.parseJson<ErrorsResponse>(response);
  }

  async parseUser(response: Awaited<ReturnType<APIRequestContext['get']>>): Promise<UserResponse> {
    return this.parseJson<UserResponse>(response);
  }

  async parseArticle(response: Awaited<ReturnType<APIRequestContext['get']>>): Promise<ArticleResponse> {
    return this.parseJson<ArticleResponse>(response);
  }

  async parseArticles(
    response: Awaited<ReturnType<APIRequestContext['get']>>,
  ): Promise<ArticlesResponse> {
    return this.parseJson<ArticlesResponse>(response);
  }

  async parseProfile(
    response: Awaited<ReturnType<APIRequestContext['get']>>,
  ): Promise<ProfileResponse> {
    return this.parseJson<ProfileResponse>(response);
  }

  async parseComments(
    response: Awaited<ReturnType<APIRequestContext['get']>>,
  ): Promise<CommentsResponse> {
    return this.parseJson<CommentsResponse>(response);
  }

  async parseComment(
    response: Awaited<ReturnType<APIRequestContext['get']>>,
  ): Promise<CommentResponse> {
    return this.parseJson<CommentResponse>(response);
  }

  async parseTags(response: Awaited<ReturnType<APIRequestContext['get']>>): Promise<TagsResponse> {
    return this.parseJson<TagsResponse>(response);
  }

  async createSampleArticle(token: string, overrides: Partial<Article> = {}): Promise<Article> {
    const payload = {
      title: overrides.title ?? `API Article ${Date.now()}`,
      description: overrides.description ?? 'Created by automated API tests',
      body: overrides.body ?? 'Body content for automated API coverage.',
      tagList: overrides.tagList ?? ['automation', 'playwright'],
    };
    const response = await this.createArticle(token, payload);
    expect(response.ok(), `Create article failed: ${response.status()}`).toBeTruthy();
    const body = await this.parseArticle(response);
    return body.article;
  }
}
