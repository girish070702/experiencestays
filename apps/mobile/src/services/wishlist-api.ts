import { API_BASE_URL } from '../config/api';
import { RemoteHostListing } from './host-api';
import { getAccessToken } from './token-storage';

export async function fetchMobileWishlistIds(): Promise<string[]> {
  const token = await getAccessToken();
  if (!token) return [];
  try {
    const res = await fetch(`${API_BASE_URL}/wishlists/ids`, {
      headers: {
        Authorization: `Bearer ${token}`,
        'x-client-type': 'mobile',
      },
    });
    if (!res.ok) return [];
    const json = await res.json().catch(() => ({}));
    return Array.isArray(json?.data?.listingIds) ? json.data.listingIds : [];
  } catch {
    return [];
  }
}

export async function fetchMobileWishlist(): Promise<RemoteHostListing[]> {
  const token = await getAccessToken();
  if (!token) return [];
  const res = await fetch(`${API_BASE_URL}/wishlists`, {
    headers: {
      Authorization: `Bearer ${token}`,
      'x-client-type': 'mobile',
    },
  });
  if (!res.ok) return [];
  const json = await res.json().catch(() => ({}));
  return Array.isArray(json?.data) ? (json.data as RemoteHostListing[]) : [];
}

export async function toggleMobileWishlistItem(
  listingId: string,
): Promise<{ saved: boolean; listingId: string }> {
  const token = await getAccessToken();
  if (!token) {
    throw new Error('Please sign in to save listings to your wishlist.');
  }
  const res = await fetch(`${API_BASE_URL}/wishlists/${encodeURIComponent(listingId)}/toggle`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'x-client-type': 'mobile',
    },
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json?.data) {
    throw new Error(json?.message || 'Unable to update wishlist.');
  }
  return json.data as { saved: boolean; listingId: string };
}
