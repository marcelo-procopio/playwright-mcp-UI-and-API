import { test as base, expect } from '@playwright/test';
import { ApiClient } from '../api/clients/ApiClient';
import type { User } from '../api/types';
import { HomePage } from '../pages/home/HomePage';
import { LoginPage } from '../pages/login/LoginPage';
import { RegisterPage } from '../pages/register/RegisterPage';
import { ArticlePage } from '../pages/article/ArticlePage';
import { EditorPage } from '../pages/editor/EditorPage';
import { ProfilePage } from '../pages/profile/ProfilePage';
import { SettingsPage } from '../pages/settings/SettingsPage';
import { uniqueEmail, uniqueSuffix } from '../helpers/utils';

type Pages = {
  homePage: HomePage;
  loginPage: LoginPage;
  registerPage: RegisterPage;
  articlePage: ArticlePage;
  editorPage: EditorPage;
  profilePage: ProfilePage;
  settingsPage: SettingsPage;
  api: ApiClient;
  /** Fresh user created for this test (avoids demo-API token invalidation under parallel workers). */
  authUser: User;
  authToken: string;
};

export const test = base.extend<Pages>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  registerPage: async ({ page }, use) => {
    await use(new RegisterPage(page));
  },
  articlePage: async ({ page }, use) => {
    await use(new ArticlePage(page));
  },
  editorPage: async ({ page }, use) => {
    await use(new EditorPage(page));
  },
  profilePage: async ({ page }, use) => {
    await use(new ProfilePage(page));
  },
  settingsPage: async ({ page }, use) => {
    await use(new SettingsPage(page));
  },
  api: async ({ request }, use) => {
    await use(new ApiClient(request));
  },
  authUser: async ({ request }, use) => {
    const api = new ApiClient(request);
    const username = uniqueSuffix('authed').slice(0, 20);
    const user = await api.registerAndLogin({
      username,
      email: uniqueEmail('authed'),
      password: 'AuthedPass123!',
    });
    await use(user);
  },
  authToken: async ({ authUser }, use) => {
    await use(authUser.token);
  },
});

export { expect };
