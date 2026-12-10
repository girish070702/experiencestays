'use client';

import { useEffect } from 'react';
import { isAccessTokenExpiring, refreshAccessToken } from '@/lib/auth-session';

/**
 * Keeps the user's 7-day HttpOnly refresh session alive across browser restarts
 * and silently rotates the 15-minute accessToken before it expires.
 */
export function SessionBootstrap() {
  useEffect(() => {
    const syncSession = async () => {
      const hasUser = Boolean(localStorage.getItem('currentUser'));
      const token = localStorage.getItem('accessToken');
      if (!hasUser && !token) return;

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
  }, []);

  return null;
}
