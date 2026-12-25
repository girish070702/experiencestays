import { getValidAccessToken, refreshAccessToken } from '@/lib/auth-session';
import { showAppAlert } from '@/components/common/AppDialogProvider';
import { HostDiscountsMap } from './discounts-editor.types';
import { SleepingArrangementsMap } from './sleeping-arrangements.types';

export interface HostListingData {
  id: string;
  title?: string;
  propertyTitle?: string;
  propertyType?: string;
  placeType?: string;
  category?: string;
  stayCategory?: string;
  bedrooms?: number;
  bedroomCount?: number;
  guestCapacity?: number;
  beds?: number;
  bedCount?: number;
  bathrooms?: number;
  bathroomCount?: number;
  photos: string[];
  photoTour?: Record<string, string[]>;
  sleepingArrangements?: SleepingArrangementsMap;
  basePricePaise?: number;
  basePriceRupees?: number;
  hasWeekendSurcharge?: boolean;
  weekendSurchargeRate?: number;
  discounts?: Partial<HostDiscountsMap> & Record<string, unknown>;
  bookingType?: string;
  preBookingMessage?: string | null;
  minNights?: number;
  maxNights?: number;
  allowLongerStays?: boolean;
  advanceNotice?: string;
  allowSameDayRequests?: boolean;
  sameDayCutoffTime?: string;
  customMinNightsByDay?: Record<string, unknown>;
  propertyDescription?: string;
  propertyDetailsText?: string;
  guestAccessText?: string;
  guestInteractionText?: string;
  otherDetailsText?: string;
  amenityIds?: string[];
  accessibilityFeatures?: string[];
  formattedAddress?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  latitude?: number | null;
  longitude?: number | null;
  isPreciseLocation?: boolean;
  publicAddressParts?: Record<string, unknown>;
  neighbourhoodDescription?: string;
  gettingAroundText?: string;
  scenicViews?: string[];
  houseRules?: Record<string, unknown>;
  safetyDisclosures?: Record<string, unknown>;
  shortTermCancellationPolicy?: string;
  longTermCancellationPolicy?: string;
  nonRefundableOption?: boolean;
  payload?: {
    photoTour?: Record<string, string[]>;
    capacity?: { bedrooms?: number; beds?: number; bathrooms?: number };
    [key: string]: unknown;
  };
}

export async function fetchEditorListingById<T extends { id: string }>(
  listingId: string,
): Promise<{ listing: T | null; authFailed: boolean }> {
  let token = await getValidAccessToken({ allowRefreshWithoutHint: true });
  if (!token) {
    return { listing: null, authFailed: true };
  }

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
  let res = await fetch(`${apiUrl}/host-applications/my-listings`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (res.status === 401) {
    token = await refreshAccessToken({ force: true });
    if (!token) {
      return { listing: null, authFailed: true };
    }
    res = await fetch(`${apiUrl}/host-applications/my-listings`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  if (!res.ok) {
    return { listing: null, authFailed: false };
  }

  const json = await res.json();
  const list: T[] = Array.isArray(json?.data) ? json.data : [];
  return {
    listing: list.find((item) => item.id === listingId) ?? null,
    authFailed: false,
  };
}

const API_ORIGIN = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1').replace(/\/api\/v1\/?$/, '');

export function resolveEditorPhotoUrl(url: unknown): string {
  const str = typeof url === 'string' ? url : (url as any)?.url || '';
  return str.startsWith('/') ? `${API_ORIGIN}${str}` : str;
}

export function normalizeEditorPhotos(raw: unknown): string[] {
  return (Array.isArray(raw) ? raw : [])
    .map((p: any) => (typeof p === 'string' ? p : p?.url || p?.path || p?.src || ''))
    .filter(Boolean);
}

export async function fetchPlatformControls(): Promise<{ instantBookEnabled: boolean }> {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    const res = await fetch(`${apiUrl}/host-applications/platform-controls`, {
      cache: 'no-store',
    });
    if (!res.ok) return { instantBookEnabled: true };
    const json = await res.json().catch(() => null);
    return {
      instantBookEnabled: json?.data?.instantBookEnabled !== false,
    };
  } catch {
    return { instantBookEnabled: true };
  }
}

export async function patchListingEditorFields(
  listingId: string,
  payload: Record<string, unknown>,
): Promise<boolean> {
  const token = await getValidAccessToken({ allowRefreshWithoutHint: true });
  if (!token) {
    await showAppAlert({
      variant: 'session_expired',
      message: 'Your session expired after 7 days of inactivity. Please log in again to save changes.',
    });
    return false;
  }

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
  const sendPatch = (bearer: string) =>
    fetch(`${apiUrl}/host-applications/${listingId}/editor`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${bearer}`,
      },
      body: JSON.stringify(payload),
    });

  let res = await sendPatch(token);
  if (res.status === 401) {
    const freshToken = await refreshAccessToken({ force: true });
    if (freshToken) {
      res = await sendPatch(freshToken);
    } else {
      await showAppAlert({
        variant: 'session_expired',
        message: 'Your session expired after 7 days of inactivity. Please log in again to save changes.',
      });
      return false;
    }
  }

  if (!res.ok) {
    const errJson = await res.json().catch(() => null);
    await showAppAlert({
      variant: 'error',
      message: errJson?.message || 'Could not save listing changes. Please try again.',
    });
    return false;
  }

  return true;
}
