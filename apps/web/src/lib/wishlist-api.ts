import { getValidAccessToken } from './auth-session';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

export async function fetchWishlistIds(): Promise<string[]> {
  const token = await getValidAccessToken();
  if (!token) return [];
  try {
    const res = await fetch(`${API_URL}/wishlists/ids`, {
      headers: { Authorization: `Bearer ${token}` },
      credentials: 'include',
    });
    if (!res.ok) return [];
    const json = await res.json().catch(() => ({}));
    return Array.isArray(json?.data?.listingIds) ? json.data.listingIds : [];
  } catch {
    return [];
  }
}

export async function fetchWishlistListings(): Promise<any[]> {
  const token = await getValidAccessToken();
  if (!token) return [];
  const res = await fetch(`${API_URL}/wishlists`, {
    headers: { Authorization: `Bearer ${token}` },
    credentials: 'include',
  });
  if (!res.ok) return [];
  const json = await res.json().catch(() => ({}));
  return Array.isArray(json?.data) ? json.data : [];
}

export async function toggleWishlistItem(
  listingId: string,
): Promise<{ saved: boolean; listingId: string }> {
  const token = await getValidAccessToken();
  if (!token) {
    throw new Error('AUTH_REQUIRED');
  }
  const res = await fetch(`${API_URL}/wishlists/${encodeURIComponent(listingId)}/toggle`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    credentials: 'include',
  });
  const json = await res.json().catch(() => ({}));
  if (res.status === 401) {
    throw new Error('AUTH_REQUIRED');
  }
  if (!res.ok || !json?.data) {
    throw new Error(json?.message || 'Unable to update wishlist.');
  }
  return json.data as { saved: boolean; listingId: string };
}
