import Constants from 'expo-constants';

/**
 * Resolves the backend API base URL for Expo Go physical devices, emulators, and web.
 * Priority: EXPO_PUBLIC_API_URL -> Expo Metro host IP on port 4000 -> localhost fallback.
 */
export function getApiBaseUrl(): string {
  const envUrl = process.env.EXPO_PUBLIC_API_URL?.trim();
  if (envUrl) {
    return envUrl.replace(/\/+$/, '');
  }

  const hostUri =
    Constants.expoConfig?.hostUri ||
    (Constants as unknown as { manifest2?: { extra?: { expoGo?: { debuggerHost?: string } } } })
      .manifest2?.extra?.expoGo?.debuggerHost;

  if (hostUri) {
    const host = hostUri.split(':')[0];
    if (host) {
      return `http://${host}:4000/api/v1`;
    }
  }

  return 'http://localhost:4000/api/v1';
}

export const API_BASE_URL = getApiBaseUrl();

/**
 * Resolves the public Web base URL for deployed builds, Expo Go LAN dev, and Expo Web.
 * Priority: EXPO_PUBLIC_WEB_URL -> derived from EXPO_PUBLIC_API_URL -> Expo Metro host IP:3000 -> window.location.origin -> localhost:3000.
 */
export function getWebBaseUrl(): string {
  const envWebUrl = process.env.EXPO_PUBLIC_WEB_URL?.trim();
  if (envWebUrl) {
    return envWebUrl.replace(/\/+$/, '');
  }

  const envApiUrl = process.env.EXPO_PUBLIC_API_URL?.trim();
  if (envApiUrl) {
    try {
      const parsed = new URL(envApiUrl);
      if (parsed.hostname !== 'localhost' && parsed.hostname !== '127.0.0.1') {
        const cleanHost = parsed.hostname.startsWith('api.')
          ? parsed.hostname.slice(4)
          : parsed.hostname;
        return `${parsed.protocol}//${cleanHost}${parsed.port ? `:${parsed.port}` : ''}`;
      }
    } catch {
      // Ignore malformed URL
    }
  }

  if (typeof window !== 'undefined' && window.location?.origin && !window.location.origin.includes(':808')) {
    return window.location.origin;
  }

  const hostUri =
    Constants.expoConfig?.hostUri ||
    (Constants as unknown as { manifest2?: { extra?: { expoGo?: { debuggerHost?: string } } } })
      .manifest2?.extra?.expoGo?.debuggerHost;

  if (hostUri) {
    const host = hostUri.split(':')[0];
    if (host) {
      return `http://${host}:3000`;
    }
  }

  return 'http://localhost:3000';
}

export const WEB_BASE_URL = getWebBaseUrl();
