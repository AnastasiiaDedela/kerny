const REQUIRED_SERVER_ENV = ['API_UPSTREAM_URL', 'API_TRUSTED_ORIGIN'] as const;

type ServerEnvKey = (typeof REQUIRED_SERVER_ENV)[number];

let cached: Record<ServerEnvKey, string> | null = null;

export function serverEnv(): Record<ServerEnvKey, string> {
  if (cached) return cached;

  const resolved = {} as Record<ServerEnvKey, string>;
  const problems: string[] = [];

  for (const key of REQUIRED_SERVER_ENV) {
    const value = process.env[key]?.trim();

    if (!value) {
      problems.push(`${key} is missing`);
      continue;
    }

    if (!URL.canParse(value)) {
      problems.push(`${key} is not a valid URL (got "${value}")`);
      continue;
    }

    resolved[key] = value;
  }

  if (problems.length > 0) {
    throw new Error(
      `Invalid environment configuration:\n  - ${problems.join('\n  - ')}\n` +
        'Copy .env.example to .env.local and fill in the values.'
    );
  }

  cached = resolved;
  return cached;
}
