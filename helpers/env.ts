function readEnv(name: string, fallback = ''): string {
  return (process.env[name] ?? fallback).trim();
}

export const env = {
  get baseUrl(): string {
    return readEnv('BASE_URL', 'https://demo.realworld.show');
  },
  get apiBaseUrl(): string {
    return readEnv('API_BASE_URL', 'https://api.realworld.show/api');
  },
  get testUser(): { username: string; email: string; password: string } {
    return {
      username: readEnv('TEST_USER_USERNAME'),
      email: readEnv('TEST_USER_EMAIL'),
      password: readEnv('TEST_USER_PASSWORD'),
    };
  },
};

export function requireTestUser(): { username: string; email: string; password: string } {
  const { username, email, password } = env.testUser;
  if (!username || !email || !password) {
    throw new Error(
      'Missing TEST_USER_* values in .env. Copy .env.example to .env and fill in credentials.',
    );
  }
  return { username, email, password };
}
