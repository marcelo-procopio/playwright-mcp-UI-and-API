import { test, expect } from '../../../fixtures/testFixtures';

test.describe('Profile API @api @positive', () => {
  test('fetches a known demo profile', async ({ api }) => {
    const response = await api.getProfile('johndoe');
    expect(response.ok()).toBeTruthy();
    const body = await api.parseProfile(response);
    expect(body.profile.username.toLowerCase()).toBe('johndoe');
  });

  test('follows and unfollows a demo user', async ({ api, authToken }) => {
    const follow = await api.followUser('johndoe', authToken);
    expect(follow.ok()).toBeTruthy();
    const followed = await api.parseProfile(follow);
    expect(followed.profile.following).toBe(true);

    const unfollow = await api.unfollowUser('johndoe', authToken);
    expect(unfollow.ok()).toBeTruthy();
    const unfollowed = await api.parseProfile(unfollow);
    expect(unfollowed.profile.following).toBe(false);
  });
});

test.describe('Profile API @api @negative', () => {
  test('returns not found for unknown username', async ({ api }) => {
    const response = await api.getProfile('user_that_does_not_exist_zzz_999');
    expect([404, 422]).toContain(response.status());
  });

  test('rejects follow without authentication', async ({ api }) => {
    const response = await api.followUser('johndoe', '');
    expect([401, 403, 422]).toContain(response.status());
  });
});

test.describe('Profile API @api @edge', () => {
  test('current user profile username matches auth fixture', async ({
    api,
    authUser,
    authToken,
  }) => {
    const response = await api.getProfile(authUser.username, authToken);
    expect(response.ok()).toBeTruthy();
    const body = await api.parseProfile(response);
    expect(body.profile.username).toBe(authUser.username);
  });
});
