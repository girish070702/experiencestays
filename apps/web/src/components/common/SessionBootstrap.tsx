'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import {
  hasSessionHint,
  isAccessTokenExpiring,
  isExplicitlyLoggedOut,
  refreshAccessToken,
} from '@/lib/auth-session';

const PROTECTED_PREFIXES = ['/hosting', '/become-a-host', '/users/profile', '/airlock'];

/**
 * Keeps the user's 7-day rolling HttpOnly refresh session alive across browser restarts,
 * direct URL opens, and tab switches by silently rotating the 15-minute accessToken.
 */
export function SessionBootstrap() {
  const pathname = usePathname() || '';

  useEffect(() => {
    // Super Admin portal manages its own isolated admin session token
    if (pathname.startsWith('/admin')) {
      return;
    }

    const isProtectedRoute = PROTECTED_PREFIXES.some((prefix) =>
      pathname.startsWith(prefix),
    );

    const syncSession = async () => {
      if (isExplicitlyLoggedOut()) return;

      const token = localStorage.getItem('accessToken');
      const shouldAttemptRestore = hasSessionHint() || isProtectedRoute;
      if (!shouldAttemptRestore) return;

      if (isAccessTokenExpiring(token)) {
        await refreshAccessToken();
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        syncSession();
      }
    };

    syncSession();
    const intervalId = window.setInterval(syncSession, 4 * 60 * 1000);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('focus', syncSession);

    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('focus', syncSession);
    };
  }, [pathname]);

  return null;
}
