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

function isTokenExpired(token: string): boolean {
  try {
    const base64Url = token.split('.')[1] || '';
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
    const payload = JSON.parse(atob(padded));
    return typeof payload?.exp === 'number' && payload.exp * 1000 <= Date.now();
  } catch {
    return false;
  }
}

export function getAdminToken(): string | null {
  if (typeof window === 'undefined') return null;
  const adminToken =
    localStorage.getItem('adminAccessToken') ||
    sessionStorage.getItem('adminAccessToken');
  if (adminToken && !isTokenExpired(adminToken)) {
    return adminToken;
  }
  return (
    localStorage.getItem('accessToken') ||
    sessionStorage.getItem('accessToken') ||
    adminToken
  );
}

export function clearAdminSession(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('adminAccessToken');
  localStorage.removeItem('adminUser');
  sessionStorage.removeItem('adminAccessToken');
  sessionStorage.removeItem('adminUser');
}
