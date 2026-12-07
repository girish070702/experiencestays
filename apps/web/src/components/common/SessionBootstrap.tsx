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

    syncSession();
    const intervalId = window.setInterval(syncSession, 10 * 60 * 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  return null;
}
