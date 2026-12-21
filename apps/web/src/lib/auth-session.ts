const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

let refreshPromise: Promise<string | null> | null = null;

/**
 * Silently exchanges the 7-day HttpOnly refresh cookie for a fresh 15-min accessToken.
 * Deduplicates concurrent refresh calls so rotating refresh tokens are never reused.
 */
export async function refreshAccessToken(): Promise<string | null> {
  if (typeof window === 'undefined') return null;
  if (refreshPromise) return refreshPromise;

  refreshPromise = (async () => {
    try {
      const res = await fetch(`${API_URL}/auth/refresh`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}),
      });
      if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
          const existing = localStorage.getItem('accessToken');
          let isStillValid = false;
          if (existing) {
            try {
              const base64Url = existing.split('.')[1] || '';
              const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
              const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
              const payload = JSON.parse(atob(padded));
              if (payload?.exp && payload.exp * 1000 > Date.now()) {
                isStillValid = true;
              }
            } catch {
              // ignore decode error
            }
          }
          if (!isStillValid) {
            localStorage.removeItem('accessToken');
            localStorage.removeItem('currentUser');
          }
        }
        return null;
      }
      const json = await res.json().catch(() => ({}));
      const freshToken = json?.data?.accessToken as string | undefined;
      if (freshToken) {
        localStorage.setItem('accessToken', freshToken);
        if (json?.data?.user) {
          localStorage.setItem('currentUser', JSON.stringify(json.data.user));
        }
        return freshToken;
      }
      return null;
    } catch {
      return null;
    } finally {
      refreshPromise = null;
    }
  })();

  return refreshPromise;
}

/**
 * Checks whether a JWT accessToken is missing or expires within the next 3 minutes.
 */
export function isAccessTokenExpiring(token: string | null): boolean {
  if (!token) return true;
  try {
    const payload = JSON.parse(atob(token.split('.')[1] || ''));
    if (!payload?.exp) return false;
    return Date.now() >= payload.exp * 1000 - 3 * 60_000;
  } catch {
    return true;
  }
}
