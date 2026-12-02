import { API_BASE_URL } from '../config/api';
import {
  clearTokens,
  getAccessToken,
  getRefreshToken,
  saveTokens,
} from './token-storage';

export interface MobileUser {
  id: string;
  email: string;
  phone?: string | null;
  firstName: string;
  lastName: string;
  avatarUrl?: string | null;
  status: string;
  roles: string[];
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
}

export interface RegisterGuestPayload {
  email: string;
  phone?: string;
  firstName: string;
  lastName: string;
  dob: string;
  password: string;
  agreedToCommunityCommitment: boolean;
}

export class ApiError extends Error {
  statusCode: number;
  errorCode?: string;

  constructor(message: string, statusCode: number, errorCode?: string) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.errorCode = errorCode;
  }
}

async function parseResponse<T>(res: Response): Promise<T> {
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    const rawMsg = json?.message;
    const message = Array.isArray(rawMsg)
      ? rawMsg[0]
      : typeof rawMsg === 'string'
        ? rawMsg
        : 'Request failed. Please try again.';
    throw new ApiError(message, res.status, json?.error);
  }
  return json.data as T;
}

const MOBILE_HEADERS = {
  'Content-Type': 'application/json',
  'x-client-type': 'mobile',
};

export async function requestOtp(
  identifier: string,
): Promise<{ exists: boolean; devOtp?: string }> {
  const res = await fetch(`${API_BASE_URL}/auth/otp-request`, {
    method: 'POST',
    headers: MOBILE_HEADERS,
    body: JSON.stringify({ identifier: identifier.trim() }),
  });
  return parseResponse<{ exists: boolean; devOtp?: string }>(res);
}

export async function verifyOtp(
  identifier: string,
  code: string,
): Promise<{
  exists: boolean;
  verified: boolean;
  user?: MobileUser;
  accessToken?: string;
  refreshToken?: string;
}> {
  const res = await fetch(`${API_BASE_URL}/auth/verify-otp`, {
    method: 'POST',
    headers: MOBILE_HEADERS,
    body: JSON.stringify({ identifier: identifier.trim(), code: code.trim() }),
  });
  const data = await parseResponse<{
    exists: boolean;
    verified: boolean;
    user?: MobileUser;
    accessToken?: string;
    refreshToken?: string;
  }>(res);

  if (data.accessToken) {
    await saveTokens(data.accessToken, data.refreshToken);
  }
  return data;
}

export async function loginWithPassword(
  identifier: string,
  password: string,
): Promise<{ user: MobileUser; accessToken: string; refreshToken?: string }> {
  const res = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: MOBILE_HEADERS,
    body: JSON.stringify({ identifier: identifier.trim(), password }),
  });
  const data = await parseResponse<{
    user: MobileUser;
    accessToken: string;
    refreshToken?: string;
  }>(res);
  await saveTokens(data.accessToken, data.refreshToken);
  return data;
}

export async function registerGuest(
  payload: RegisterGuestPayload,
): Promise<{ user: MobileUser; accessToken: string; refreshToken?: string }> {
  const res = await fetch(`${API_BASE_URL}/auth/register-guest`, {
    method: 'POST',
    headers: MOBILE_HEADERS,
    body: JSON.stringify(payload),
  });
  const data = await parseResponse<{
    user: MobileUser;
    accessToken: string;
    refreshToken?: string;
  }>(res);
  await saveTokens(data.accessToken, data.refreshToken);
  return data;
}

export async function refreshSession(): Promise<MobileUser | null> {
  const refreshToken = await getRefreshToken();
  if (!refreshToken) return null;

  try {
    const res = await fetch(`${API_BASE_URL}/auth/refresh`, {
      method: 'POST',
      headers: MOBILE_HEADERS,
      body: JSON.stringify({ refreshToken }),
    });
    const data = await parseResponse<{
      user: MobileUser;
      accessToken: string;
      refreshToken?: string;
    }>(res);
    await saveTokens(data.accessToken, data.refreshToken);
    return data.user;
  } catch {
    await clearTokens();
    return null;
  }
}

export async function fetchMe(): Promise<MobileUser | null> {
  const accessToken = await getAccessToken();
  if (!accessToken) {
    return refreshSession();
  }

  const res = await fetch(`${API_BASE_URL}/auth/me`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'x-client-type': 'mobile',
    },
  });

  if (res.status === 401) {
    return refreshSession();
  }
  if (!res.ok) {
    return null;
  }
  return parseResponse<MobileUser>(res);
}

export async function logoutGuest(): Promise<void> {
  const refreshToken = await getRefreshToken().catch(() => null);
  await clearTokens();
  if (!refreshToken) return;
  try {
    await fetch(`${API_BASE_URL}/auth/logout`, {
      method: 'POST',
      headers: MOBILE_HEADERS,
      body: JSON.stringify({ refreshToken }),
    });
  } catch {
    // Best-effort server revocation after local session is cleared
  }
}

export type ProfileVisibility =
  | 'ANYONE'
  | 'TRAVEL_COMPANIONS'
  | 'ONLY_HOSTS_CONNECTIONS';

export interface MobileUserProfile {
  id?: string;
  userId?: string;
  visibility?: ProfileVisibility;
  hasSeenOnboarding?: boolean;
  work?: string | null;
  dreamDestination?: string | null;
  uselessSkill?: string | null;
  pets?: string | null;
  birthDecade?: string | null;
  school?: string | null;
  timeSpentOn?: string | null;
  favSong?: string | null;
  funFact?: string | null;
  biographyTitle?: string | null;
  languages?: string[];
  obsessedWith?: string | null;
  location?: string | null;
  aboutMe?: string | null;
  showTravelStamps?: boolean;
  travelStamps?: string[];
  interests?: string[];
}

export async function fetchMyProfile(): Promise<MobileUserProfile> {
  let accessToken = await getAccessToken();
  if (!accessToken) {
    await refreshSession();
    accessToken = await getAccessToken();
  }
  if (!accessToken) {
    throw new ApiError('Your session has expired. Please sign in again.', 401);
  }

  let res = await fetch(`${API_BASE_URL}/users/profile/me`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'x-client-type': 'mobile',
    },
  });

  if (res.status === 401) {
    await refreshSession();
    accessToken = await getAccessToken();
    if (!accessToken) {
      throw new ApiError('Your session has expired. Please sign in again.', 401);
    }
    res = await fetch(`${API_BASE_URL}/users/profile/me`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'x-client-type': 'mobile',
      },
    });
  }

  return parseResponse<MobileUserProfile>(res);
}

export async function updateMyProfile(
  partial: Record<string, unknown>,
): Promise<MobileUserProfile> {
  let accessToken = await getAccessToken();
  if (!accessToken) {
    await refreshSession();
    accessToken = await getAccessToken();
  }
  if (!accessToken) {
    throw new ApiError('Your session has expired. Please sign in again.', 401);
  }

  let res = await fetch(`${API_BASE_URL}/users/profile/me`, {
    method: 'PUT',
    headers: {
      ...MOBILE_HEADERS,
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(partial),
  });

  if (res.status === 401) {
    await refreshSession();
    accessToken = await getAccessToken();
    if (!accessToken) {
      throw new ApiError('Your session has expired. Please sign in again.', 401);
    }
    res = await fetch(`${API_BASE_URL}/users/profile/me`, {
      method: 'PUT',
      headers: {
        ...MOBILE_HEADERS,
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(partial),
    });
  }

  return parseResponse<MobileUserProfile>(res);
}

export async function requestDeleteAccountOtp(): Promise<{
  destination: string;
  devOtp?: string;
}> {
  let accessToken = await getAccessToken();
  if (!accessToken) {
    await refreshSession();
    accessToken = await getAccessToken();
  }
  if (!accessToken) {
    throw new ApiError('Your session has expired. Please sign in again.', 401);
  }

  const res = await fetch(`${API_BASE_URL}/auth/delete-account/otp-request`, {
    method: 'POST',
    headers: {
      ...MOBILE_HEADERS,
      Authorization: `Bearer ${accessToken}`,
    },
  });

  return parseResponse<{ destination: string; devOtp?: string }>(res);
}

export async function confirmDeleteAccount(code: string): Promise<void> {
  let accessToken = await getAccessToken();
  if (!accessToken) {
    await refreshSession();
    accessToken = await getAccessToken();
  }
  if (!accessToken) {
    throw new ApiError('Your session has expired. Please sign in again.', 401);
  }

  const res = await fetch(`${API_BASE_URL}/auth/delete-account/confirm`, {
    method: 'POST',
    headers: {
      ...MOBILE_HEADERS,
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({ code }),
  });

  await parseResponse<{ id: string; status: string }>(res);
  await clearTokens();
}
