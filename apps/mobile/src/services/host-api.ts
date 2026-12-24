import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import { API_BASE_URL, getWebBaseUrl } from '../config/api';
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

export async function getMobileWizardDraft(userKey: string): Promise<Record<string, any> | null> {
  try {
    const raw = await readStorageItem(`es_wizard_draft_${sanitizeKey(userKey)}`);
    return raw ? (JSON.parse(raw) as Record<string, any>) : null;
  } catch {
    return null;
  }
}

export async function saveMobileWizardDraft(
  userKey: string,
  draft: Record<string, any>,
): Promise<void> {
  try {
    await writeStorageItem(`es_wizard_draft_${sanitizeKey(userKey)}`, JSON.stringify(draft));
  } catch {
    // Ignore storage write errors
  }
}

export async function clearMobileWizardDraft(userKey: string): Promise<void> {
  await writeStorageItem(`es_wizard_draft_${sanitizeKey(userKey)}`, '');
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
  propertyDetailsText?: string | null;
  guestAccessText?: string | null;
  guestInteractionText?: string | null;
  otherDetailsText?: string | null;
  highlights?: string[];
  formattedAddress: string;
  city: string;
  state: string;
  postalCode?: string | null;
  country: string;
  latitude?: number | null;
  longitude?: number | null;
  isPreciseLocation?: boolean;
  publicAddressParts?: Record<string, any> | null;
  neighbourhoodDescription?: string | null;
  gettingAroundText?: string | null;
  scenicViews?: string[];
  guestCapacity: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
  hasBedroomLock?: boolean;
  amenityIds?: string[];
  accessibilityFeatures?: string[];
  photos: Array<{ url: string; isCover?: boolean; orderIndex?: number }>;
  bookingType: string;
  basePricePaise: number;
  basePriceRupees: number;
  hasWeekendSurcharge?: boolean;
  weekendSurchargeRate?: number;
  discounts?: Record<string, number>;
  safetyDisclosures?: Record<string, boolean>;
  preBookingMessage?: string | null;
  minNights?: number;
  maxNights?: number;
  allowLongerStays?: boolean;
  advanceNotice?: string;
  allowSameDayRequests?: boolean;
  sameDayCutoffTime?: string;
  customMinNightsByDay?: Record<string, number> | null;
  photoTour?: Record<string, string[]> | null;
  sleepingArrangements?: Record<string, any> | null;
  houseRules?: Record<string, any> | null;
  totalFloors?: number | null;
  listingFloor?: number | null;
  yearBuilt?: number | null;
  propertySize?: number | null;
  sizeUnit?: 'sq ft' | 'sq m' | string | null;
  shortTermCancellationPolicy?: string | null;
  longTermCancellationPolicy?: string | null;
  nonRefundableOption?: boolean;
  host?: {
    firstName: string;
    avatarUrl?: string | null;
    isIdentityVerified?: boolean;
    memberSince?: string;
  } | null;
  status: 'PENDING_REVIEW' | 'APPROVED' | 'REJECTED' | string;
  rejectionReason?: string | null;
  reviewedAt?: string | null;
  createdAt: string;
}

export function resolveMobileMediaUrl(rawUrl?: string | null): string | undefined {
  if (!rawUrl || !rawUrl.trim()) return undefined;
  const trimmed = rawUrl.trim();
  const apiOrigin = API_BASE_URL.replace(/\/api\/v1\/?$/, '');
  const webOrigin = getWebBaseUrl().replace(/\/+$/, '');

  if (/^https?:\/\/(localhost|127\.0\.0\.1):3000(\/|$)/i.test(trimmed)) {
    return trimmed.replace(/^https?:\/\/(localhost|127\.0\.0\.1):3000/i, webOrigin);
  }
  if (/^https?:\/\/(localhost|127\.0\.0\.1|192\.168\.\d+\.\d+|10\.\d+\.\d+\.\d+)(:\d+)?(\/|$)/i.test(trimmed)) {
    return trimmed.replace(/^https?:\/\/[^/]+/i, apiOrigin);
  }
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (trimmed.startsWith('/images/')) {
    return `${webOrigin}${trimmed}`;
  }
  return trimmed.startsWith('/') ? `${apiOrigin}${trimmed}` : `${apiOrigin}/${trimmed}`;
}

export interface MobileHostEditorPayload {
  title?: string;
  propertyDescription?: string;
  propertyDetailsText?: string;
  guestAccessText?: string;
  guestInteractionText?: string;
  otherDetailsText?: string;
  category?: string;
  placeType?: string;
  totalFloors?: number | null;
  listingFloor?: number | null;
  yearBuilt?: number | null;
  propertySize?: number | null;
  sizeUnit?: 'sq ft' | 'sq m';
  guestCapacity?: number;
  photos?: Array<{ url: string; isCover?: boolean; orderIndex?: number }> | string[];
  photoTour?: Record<string, string[]>;
  sleepingArrangements?: Record<string, any>;
  basePricePaise?: number;
  hasWeekendSurcharge?: boolean;
  weekendSurchargeRate?: number;
  bookingType?: string;
  amenityIds?: string[];
  accessibilityFeatures?: string[];
  formattedAddress?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  latitude?: number;
  longitude?: number;
  isPreciseLocation?: boolean;
  publicAddressParts?: Record<string, any>;
  neighbourhoodDescription?: string;
  gettingAroundText?: string;
  scenicViews?: string[];
  houseRules?: Record<string, unknown>;
  safetyDisclosures?: Record<string, unknown>;
  shortTermCancellationPolicy?: string;
  longTermCancellationPolicy?: string;
  nonRefundableOption?: boolean;
  preBookingMessage?: string;
  minNights?: number;
  maxNights?: number;
  allowLongerStays?: boolean;
  advanceNotice?: string;
  allowSameDayRequests?: boolean;
  sameDayCutoffTime?: string;
  customMinNightsByDay?: Record<string, number>;
  discounts?: Record<string, number>;
}

export async function uploadMobileMediaImages(
  assets: Array<{ uri: string; fileName?: string | null; mimeType?: string | null }>,
): Promise<string[]> {
  if (!assets.length) return [];
  const token = await getAccessToken();
  if (!token) {
    throw new Error('Please sign in to upload photos.');
  }
  const formData = new FormData();
  for (let i = 0; i < assets.length; i += 1) {
    const asset = assets[i];
    const rawMime = (asset.mimeType || '').toLowerCase();
    const isPng = rawMime === 'image/png' || asset.uri.toLowerCase().endsWith('.png');
    const isWebp = rawMime === 'image/webp' || asset.uri.toLowerCase().endsWith('.webp');
    const type = isPng ? 'image/png' : isWebp ? 'image/webp' : 'image/jpeg';
    const ext = isPng ? 'png' : isWebp ? 'webp' : 'jpg';
    const rawName = (asset.fileName || '').trim();
    const name = /\.(jpe?g|png|webp)$/i.test(rawName)
      ? rawName
      : `photo-${Date.now()}-${i}.${ext}`;
    if (Platform.OS === 'web') {
      const resp = await fetch(asset.uri);
      const blob = await resp.blob();
      formData.append('files', new File([blob], name, { type: blob.type || type }));
    } else {
      formData.append('files', { uri: asset.uri, name, type } as any);
    }
  }
  const uploadUrl = `${API_BASE_URL}/media/upload?folder=listings`;

  if (Platform.OS === 'web') {
    const res = await fetch(uploadUrl, {
      method: 'POST',
      headers: {
        'x-client-type': 'mobile',
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || !json?.success || !Array.isArray(json?.data?.items)) {
      const msg = Array.isArray(json?.message) ? json.message[0] : json?.message;
      throw new Error(msg || 'Failed to upload photos.');
    }
    return json.data.items.map((item: { url?: string }) => item.url).filter(Boolean) as string[];
  }

  // Native React Native (Android/iOS): use XMLHttpRequest for { uri, name, type } FormData parts
  const json = await new Promise<any>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', uploadUrl);
    xhr.setRequestHeader('x-client-type', 'mobile');
    xhr.setRequestHeader('Authorization', `Bearer ${token}`);
    xhr.onload = () => {
      try {
        const parsed = JSON.parse(xhr.responseText || '{}');
        if (xhr.status >= 200 && xhr.status < 300 && parsed?.success && Array.isArray(parsed?.data?.items)) {
          resolve(parsed);
        } else {
          const msg = Array.isArray(parsed?.message) ? parsed.message[0] : parsed?.message;
          reject(new Error(msg || `Upload failed (${xhr.status})`));
        }
      } catch {
        reject(new Error(`Upload failed (${xhr.status})`));
      }
    };
    xhr.onerror = () => reject(new Error('Network error while uploading photos.'));
    xhr.send(formData);
  });

  return json.data.items.map((item: { url?: string }) => item.url).filter(Boolean) as string[];
}

export async function fetchMobilePlatformControls(): Promise<{ instantBookEnabled: boolean }> {
  try {
    const res = await fetch(`${API_BASE_URL}/host-applications/platform-controls`, {
      headers: { 'x-client-type': 'mobile' },
    });
    if (!res.ok) return { instantBookEnabled: true };
    const json = await res.json().catch(() => null);
    return { instantBookEnabled: json?.data?.instantBookEnabled !== false };
  } catch {
    return { instantBookEnabled: true };
  }
}

export async function updateMobileHostListingEditor(
  listingId: string,
  payload: MobileHostEditorPayload,
): Promise<RemoteHostListing> {
  const token = await getAccessToken();
  if (!token) {
    throw new Error('Please sign in to save listing changes.');
  }
  const res = await fetch(`${API_BASE_URL}/host-applications/${encodeURIComponent(listingId)}/editor`, {
    method: 'PATCH',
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
    throw new Error(msg || 'Failed to update listing.');
  }
  return (json?.data || {}) as RemoteHostListing;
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
