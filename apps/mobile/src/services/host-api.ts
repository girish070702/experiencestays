import * as SecureStore from 'expo-secure-store';
import { API_BASE_URL } from '../config/api';
import { getAccessToken } from './token-storage';

export interface MobileCreatedListing {
  id: string;
  userKey: string;
  title: string;
  category: string;
  placeType: string;
  city: string;
  state: string;
  basePrice: number;
  status: string;
  createdAt: string;
}

export interface MobileHostVerification {
  phoneConfirmed: boolean;
  identityVerified: boolean;
  phoneNumber?: string;
}

function sanitizeKey(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 64);
}

export async function getSavedMobileListing(userKey: string): Promise<MobileCreatedListing | null> {
  try {
    const raw = await SecureStore.getItemAsync(`es_listing_${sanitizeKey(userKey)}`);
    return raw ? (JSON.parse(raw) as MobileCreatedListing) : null;
  } catch {
    return null;
  }
}

export async function saveMobileListing(
  userKey: string,
  listing: MobileCreatedListing,
): Promise<void> {
  await SecureStore.setItemAsync(`es_listing_${sanitizeKey(userKey)}`, JSON.stringify(listing));
}

export async function getHostVerification(
  userKey: string,
  defaultPhoneVerified = false,
): Promise<MobileHostVerification> {
  try {
    const raw = await SecureStore.getItemAsync(`es_host_verif_${sanitizeKey(userKey)}`);
    if (raw) {
      const parsed = JSON.parse(raw) as MobileHostVerification;
      return {
        phoneConfirmed: defaultPhoneVerified || Boolean(parsed.phoneConfirmed),
        identityVerified: Boolean(parsed.identityVerified),
        phoneNumber: parsed.phoneNumber,
      };
    }
  } catch {
    // Ignore storage read errors
  }
  return {
    phoneConfirmed: defaultPhoneVerified,
    identityVerified: false,
  };
}

export async function saveHostVerification(
  userKey: string,
  state: MobileHostVerification,
): Promise<void> {
  await SecureStore.setItemAsync(`es_host_verif_${sanitizeKey(userKey)}`, JSON.stringify(state));
}

export async function submitMobileHostApplication(
  payload: Record<string, unknown>,
): Promise<{ applicationNumber?: string }> {
  const token = await getAccessToken();
  if (!token) {
    throw new Error('Please sign in to submit your host application.');
  }

  const res = await fetch(`${API_BASE_URL}/host-applications/submit`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-client-type': 'mobile',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = Array.isArray(json?.message) ? json.message[0] : json?.message;
    throw new Error(msg || 'Submission failed. Please verify your details.');
  }

  return (json?.data || {}) as { applicationNumber?: string };
}
