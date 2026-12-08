/**
 * Manages Super Admin session storage, respecting the "Remember me" preference.
 * Persistent sessions use `localStorage`; non-persistent sessions use `sessionStorage`.
 */
export function setAdminSession(token: string, user: unknown, rememberMe: boolean): void {
  if (typeof window === 'undefined') return;
  clearAdminSession();
  const storage = rememberMe ? localStorage : sessionStorage;
  storage.setItem('adminAccessToken', token);
  storage.setItem('adminUser', JSON.stringify(user || {}));
}

export function getAdminToken(): string | null {
  if (typeof window === 'undefined') return null;
  return (
    localStorage.getItem('adminAccessToken') ||
    sessionStorage.getItem('adminAccessToken') ||
    localStorage.getItem('accessToken') ||
    sessionStorage.getItem('accessToken')
  );
}

export function clearAdminSession(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('adminAccessToken');
  localStorage.removeItem('adminUser');
  sessionStorage.removeItem('adminAccessToken');
  sessionStorage.removeItem('adminUser');
}
