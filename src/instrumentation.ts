import { serverEnv } from '@/lib/env';

/**
 * Runs once when a Next.js server instance starts, before it accepts requests.
 * Validating here turns a missing/malformed env var into a startup failure
 * rather than a 500 on the first API call.
 */
export function register() {
  serverEnv();
}
