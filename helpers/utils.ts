export function uniqueSuffix(prefix = 'user'): string {
  return `${prefix}_${Date.now()}_${Math.floor(Math.random() * 10_000)}`;
}

export function uniqueEmail(prefix = 'user'): string {
  return `${uniqueSuffix(prefix)}@example.com`;
}

export function authHeader(token: string): { Authorization: string } {
  return { Authorization: `Token ${token}` };
}

export async function measureMs<T>(fn: () => Promise<T>): Promise<{ result: T; durationMs: number }> {
  const start = performance.now();
  const result = await fn();
  const durationMs = performance.now() - start;
  return { result, durationMs };
}
