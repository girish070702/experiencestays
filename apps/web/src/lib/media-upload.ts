export interface UploadedMediaItem {
  key: string;
  url: string;
  mimeType: string;
  sizeBytes: number;
  provider: 'local' | 's3';
}

const ALLOWED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_IMAGE_SIZE_BYTES = 10 * 1024 * 1024;

async function refreshAccessToken(apiUrl: string): Promise<string | null> {
  const refreshRes = await fetch(`${apiUrl}/auth/refresh`, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({}),
  });
  const refreshJson = await refreshRes.json().catch(() => null);
  const freshToken = refreshJson?.data?.accessToken;
  if (refreshRes.ok && typeof freshToken === 'string' && freshToken.length > 0) {
    localStorage.setItem('accessToken', freshToken);
    if (refreshJson?.data?.user) {
      localStorage.setItem('currentUser', JSON.stringify(refreshJson.data.user));
    }
    return freshToken;
  }
  return null;
}

async function sendUploadRequest(
  apiUrl: string,
  folder: 'listings' | 'profiles' | 'general',
  files: File[],
  token: string,
): Promise<Response> {
  const formData = new FormData();
  for (const file of files) {
    formData.append('files', file);
  }

  return fetch(`${apiUrl}/media/upload?folder=${folder}`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });
}

export async function uploadMediaImages(
  files: File[],
  folder: 'listings' | 'profiles' | 'general' = 'listings',
): Promise<UploadedMediaItem[]> {
  if (!files.length) return [];

  for (const file of files) {
    if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
      throw new Error(`"${file.name}" is not supported. Please upload JPG, PNG, or WEBP images.`);
    }
    if (file.size > MAX_IMAGE_SIZE_BYTES) {
      throw new Error(`"${file.name}" exceeds the 10 MB size limit.`);
    }
  }

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
  let token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;

  if (!token) {
    token = await refreshAccessToken(apiUrl);
  }

  if (!token) {
    throw new Error('Your session has expired. Please log in again to upload photos.');
  }

  let res = await sendUploadRequest(apiUrl, folder, files, token);

  if (res.status === 401) {
    const freshToken = await refreshAccessToken(apiUrl);
    if (freshToken) {
      res = await sendUploadRequest(apiUrl, folder, files, freshToken);
    } else {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('currentUser');
      throw new Error('Your session has expired. Please log in again to upload photos.');
    }
  }

  const payload = await res.json().catch(() => null);
  if (!res.ok || !payload?.success || !Array.isArray(payload?.data?.items)) {
    throw new Error(payload?.message || 'Failed to upload images. Please try again.');
  }

  return payload.data.items as UploadedMediaItem[];
}
