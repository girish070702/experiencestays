const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

const SESSION_HINT_KEY = 'es_session_hint';
const LOGGED_OUT_KEY = 'es_logged_out';
const REFRESH_LOCK_NAME = 'es_auth_refresh_lock';

export const AUTH_SESSION_UPDATED_EVENT = 'es:auth-session-updated';
export const AUTH_SESSION_EXPIRED_EVENT = 'es:auth-session-expired';

export class SessionExpiredError extends Error {
  constructor(message = 'Your session has expired after 7 days of inactivity. Please log in again.') {
    super(message);
    this.name = 'SessionExpiredError';
  }
}

let refreshPromise: Promise<string | null> | null = null;

function decodeJwtExpMs(token: string | null): number | null {
  if (!token) return null;
  try {
    const base64Url = token.split('.')[1] || '';
    if (!base64Url) return null;
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
    const payload = JSON.parse(atob(padded));
    return typeof payload?.exp === 'number' ? payload.exp * 1000 : null;
  } catch {
    return null;
  }
}

/**
 * Checks whether a JWT accessToken is missing, malformed, or expires within 3 minutes.
 */
export function isAccessTokenExpiring(token: string | null): boolean {
  if (!token) return true;
  const expMs = decodeJwtExpMs(token);
  if (expMs === null) return true;
  return Date.now() >= expMs - 3 * 60_000;
}

function isTokenStillUnexpired(token: string | null): boolean {
  const expMs = decodeJwtExpMs(token);
  return expMs !== null && expMs > Date.now();
}

function notifySessionUpdated(accessToken: string | null, user: unknown): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent(AUTH_SESSION_UPDATED_EVENT, {
      detail: { accessToken, user },
    }),
  );
}

/**
 * Persists user session state after login, signup, OTP verification, or refresh.
 */
export function persistClientSession(accessToken: string, user: unknown): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem('accessToken', accessToken);
  if (user !== undefined) {
    localStorage.setItem('currentUser', JSON.stringify(user));
  }
  localStorage.setItem(SESSION_HINT_KEY, '1');
  localStorage.removeItem(LOGGED_OUT_KEY);
  notifySessionUpdated(accessToken, user);
}

/**
 * Clears local user session state and marks explicit logout so automatic cookie restore stops.
 */
export function markSessionLoggedOut(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('accessToken');
  localStorage.removeItem('currentUser');
  localStorage.removeItem(SESSION_HINT_KEY);
  localStorage.setItem(LOGGED_OUT_KEY, '1');
  notifySessionUpdated(null, null);
}

/**
 * Revokes the server-side refresh cookie and clears local client state.
 */
export async function logoutSession(): Promise<void> {
  if (typeof window === 'undefined') return;
  try {
    await fetch(`${API_URL}/auth/logout`, {
      method: 'POST',
      credentials: 'include',
    });
  } catch {
    // Ignore network errors so client state still clears cleanly
  }
  markSessionLoggedOut();
}

export function isExplicitlyLoggedOut(): boolean {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem(LOGGED_OUT_KEY) === '1';
}

export function hasSessionHint(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    localStorage.getItem(SESSION_HINT_KEY) === '1' ||
    Boolean(localStorage.getItem('currentUser')) ||
    Boolean(localStorage.getItem('accessToken'))
  );
}

async function runCrossTabLocked<T>(fn: () => Promise<T>): Promise<T> {
  const navLocks = typeof navigator !== 'undefined' ? (navigator as Navigator & { locks?: LockManager }).locks : undefined;
  if (navLocks && typeof navLocks.request === 'function') {
    return navLocks.request(REFRESH_LOCK_NAME, fn);
  }
  return fn();
}

/**
 * Silently exchanges the 7-day HttpOnly refresh cookie for a fresh 15-min accessToken.
 * Deduplicates concurrent calls within this tab and coordinates across tabs via Web Locks
 * so rotating refresh tokens are never submitted twice concurrently.
 */
export async function refreshAccessToken(options?: { force?: boolean }): Promise<string | null> {
  if (typeof window === 'undefined') return null;
  if (refreshPromise) return refreshPromise;

  refreshPromise = runCrossTabLocked(async () => {
    try {
      // Another tab may have already rotated the token while we waited on the lock
      if (!options?.force) {
        const latestToken = localStorage.getItem('accessToken');
        if (latestToken && !isAccessTokenExpiring(latestToken)) {
          return latestToken;
        }
      }

      const res = await fetch(`${API_URL}/auth/refresh`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}),
      });

      if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
          const existing = localStorage.getItem('accessToken');
          if (!isTokenStillUnexpired(existing)) {
            const hadSession = hasSessionHint();
            localStorage.removeItem('accessToken');
            localStorage.removeItem('currentUser');
            localStorage.removeItem(SESSION_HINT_KEY);
            notifySessionUpdated(null, null);
            if (hadSession) {
              window.dispatchEvent(new CustomEvent(AUTH_SESSION_EXPIRED_EVENT));
            }
          }
        }
        return null;
      }

      const json = await res.json().catch(() => ({}));
      const freshToken = json?.data?.accessToken as string | undefined;
      if (freshToken) {
        persistClientSession(freshToken, json?.data?.user);
        return freshToken;
      }
      return null;
    } catch {
      return null;
    }
  }).finally(() => {
    refreshPromise = null;
  });

  return refreshPromise;
}

/**
 * Returns a valid non-expiring accessToken, silently refreshing via the 7-day
 * HttpOnly cookie whenever needed.
 */
export async function getValidAccessToken(options?: {
  allowRefreshWithoutHint?: boolean;
}): Promise<string | null> {
  if (typeof window === 'undefined') return null;
  const existing = localStorage.getItem('accessToken');
  if (existing && !isAccessTokenExpiring(existing)) {
    return existing;
  }
  if (isExplicitlyLoggedOut()) {
    return null;
  }
  if (!options?.allowRefreshWithoutHint && !hasSessionHint()) {
    return null;
  }
  return refreshAccessToken({ force: Boolean(existing && isAccessTokenExpiring(existing)) });
}
