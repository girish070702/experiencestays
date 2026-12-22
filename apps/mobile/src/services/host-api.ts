import { Platform } from 'react-native';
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

async function readStorageItem(key: string): Promise<string | null> {
  if (Platform.OS === 'web') {
    return typeof window !== 'undefined' && window.sessionStorage
      ? window.sessionStorage.getItem(key)
      : null;
  }
  return SecureStore.getItemAsync(key);
}

async function writeStorageItem(key: string, value: string): Promise<void> {
  if (Platform.OS === 'web') {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      window.sessionStorage.setItem(key, value);
    }
    return;
  }
  await SecureStore.setItemAsync(key, value);
}

export async function getSavedMobileListing(userKey: string): Promise<MobileCreatedListing | null> {
  try {
    const raw = await readStorageItem(`es_listing_${sanitizeKey(userKey)}`);
    return raw ? (JSON.parse(raw) as MobileCreatedListing) : null;
  } catch {
    return null;
  }
}

export async function saveMobileListing(
  userKey: string,
  listing: MobileCreatedListing,
): Promise<void> {
  await writeStorageItem(`es_listing_${sanitizeKey(userKey)}`, JSON.stringify(listing));
}

export async function getHostVerification(
  userKey: string,
  defaultPhoneVerified = false,
): Promise<MobileHostVerification> {
  try {
    const raw = await readStorageItem(`es_host_verif_${sanitizeKey(userKey)}`);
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
  await writeStorageItem(`es_host_verif_${sanitizeKey(userKey)}`, JSON.stringify(state));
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

export interface RemoteHostListing {
  id: string;
  applicationNumber: string;
  category: string;
  placeType: string;
  propertyTitle: string;
  propertyDescription?: string | null;
  highlights?: string[];
  formattedAddress: string;
  city: string;
  state: string;
  country: string;
  guestCapacity: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
  hasBedroomLock?: boolean;
  amenityIds?: string[];
  photos: Array<{ url: string; isCover?: boolean; orderIndex?: number }>;
  bookingType: string;
  basePricePaise: number;
  basePriceRupees: number;
  hasWeekendSurcharge?: boolean;
  weekendSurchargeRate?: number;
  discounts?: Record<string, number>;
  safetyDisclosures?: Record<string, boolean>;
  status: 'PENDING_REVIEW' | 'APPROVED' | 'REJECTED' | string;
  rejectionReason?: string | null;
  reviewedAt?: string | null;
  createdAt: string;
}

export async function fetchMyMobileListings(): Promise<RemoteHostListing[]> {
  const token = await getAccessToken();
  if (!token) return [];
  const res = await fetch(`${API_BASE_URL}/host-applications/my-listings`, {
    headers: {
      'x-client-type': 'mobile',
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) return [];
  const json = await res.json().catch(() => ({}));
  return Array.isArray(json?.data) ? (json.data as RemoteHostListing[]) : [];
}

export async function fetchPublicExploreListings(
  category?: string,
  search?: string,
): Promise<RemoteHostListing[]> {
  const params = new URLSearchParams();
  if (category && category !== 'All') params.append('category', category);
  if (search && search.trim()) params.append('search', search.trim());
  const qs = params.toString();
  const res = await fetch(`${API_BASE_URL}/host-applications/public/explore${qs ? `?${qs}` : ''}`, {
    headers: { 'x-client-type': 'mobile' },
  });
  if (!res.ok) {
    throw new Error('Failed to load explore listings.');
  }
  const json = await res.json().catch(() => ({}));
  return Array.isArray(json?.data) ? (json.data as RemoteHostListing[]) : [];
}

export async function requestHostPhoneOtp(phone: string): Promise<void> {
  const cleanPhone = phone.replace(/[\s()-]/g, '').trim();
  const res = await fetch(`${API_BASE_URL}/auth/otp-request`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ identifier: cleanPhone }),
  });
  if (!res.ok) {
    const json = await res.json().catch(() => null);
    throw new Error(json?.message || 'Failed to send verification code.');
  }
}

export async function verifyHostPhoneOtp(phone: string, otp: string): Promise<void> {
  const cleanPhone = phone.replace(/[\s()-]/g, '').trim();
  const res = await fetch(`${API_BASE_URL}/auth/verify-otp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ identifier: cleanPhone, otp: otp.trim() }),
  });
  if (!res.ok) {
    const json = await res.json().catch(() => null);
    throw new Error(json?.message || 'Invalid or expired verification code.');
  }
}

export async function verifyHostPhoneOnBackend(phone: string, otp: string): Promise<void> {
  const token = await getAccessToken();
  if (!token) {
    throw new Error('Authentication required to verify phone number.');
  }
  const cleanPhone = phone.replace(/[\s()-]/g, '').trim();
  const res = await fetch(`${API_BASE_URL}/users/profile/verify-phone`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ phone: cleanPhone, otp: otp.trim() }),
  });
  if (!res.ok) {
    const json = await res.json().catch(() => null);
    throw new Error(json?.message || 'Invalid or expired verification code.');
  }
}

export interface SubmitIdentityVerificationDto {
  docType: string;
  legalFirstName?: string;
  legalLastName?: string;
  preferredName?: string;
  dateOfBirth?: string;
  frontImage?: string;
  backImage?: string;
}

export async function submitHostIdentityVerification(
  payload: SubmitIdentityVerificationDto,
): Promise<void> {
  const token = await getAccessToken();
  if (!token) {
    throw new Error('Please sign in to submit identity verification.');
  }
  const res = await fetch(`${API_BASE_URL}/user-verifications`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const json = await res.json().catch(() => null);
    throw new Error(json?.message || 'Failed to submit identity verification.');
  }
}
