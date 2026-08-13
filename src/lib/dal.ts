import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

import { serverEnv } from '@/lib/env';
import type { SessionResponse } from '@/api/auth/types';

export async function requireAuth(): Promise<SessionResponse & { authenticated: true }> {
  const { API_UPSTREAM_URL, API_TRUSTED_ORIGIN } = serverEnv();
  const cookieStore = await cookies();

  let res: Response;
  try {
    res = await fetch(new URL('/api/auth/session', API_UPSTREAM_URL), {
      headers: {
        cookie: cookieStore.toString(),
        origin: API_TRUSTED_ORIGIN,
        referer: `${API_TRUSTED_ORIGIN}/`,
      },
      cache: 'no-store',
    });
  } catch {
    redirect('/');
  }

  if (!res.ok) redirect('/');

  const session: SessionResponse = await res.json();
  if (!session.authenticated) redirect('/');

  return session;
}
