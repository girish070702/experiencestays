import {
  getValidAccessToken,
  refreshAccessToken,
  SessionExpiredError,
} from '@/lib/auth-session';

export interface UploadedMediaItem {
  key: string;
  url: string;
  mimeType: string;
  sizeBytes: number;
  provider: 'local' | 's3';
}

export class PartialMediaUploadError extends Error {
  readonly uploadedItems: UploadedMediaItem[];

  constructor(message: string, uploadedItems: UploadedMediaItem[]) {
    super(message);
    this.name = 'PartialMediaUploadError';
    this.uploadedItems = uploadedItems;
  }
}

const ALLOWED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_IMAGE_SIZE_BYTES = 10 * 1024 * 1024;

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
  let token = await getValidAccessToken({ allowRefreshWithoutHint: true });

  if (!token) {
    throw new SessionExpiredError('Your session has expired. Please log in again to upload photos.');
  }

  const MAX_FILES_PER_REQUEST = 15;
  const uploadedItems: UploadedMediaItem[] = [];

  for (let i = 0; i < files.length; i += MAX_FILES_PER_REQUEST) {
    const chunk = files.slice(i, i + MAX_FILES_PER_REQUEST);
    let res: Response;
    try {
      res = await sendUploadRequest(apiUrl, folder, chunk, token);
    } catch {
      if (uploadedItems.length > 0) {
        throw new PartialMediaUploadError(
          `${uploadedItems.length} photo(s) uploaded, but remaining photos failed to upload. Please retry only the remaining ones.`,
          uploadedItems,
        );
      }
      throw new Error('Failed to upload images. Please try again.');
    }

    if (res.status === 401) {
      const freshToken = await refreshAccessToken({ force: true });
      if (freshToken) {
        token = freshToken;
        res = await sendUploadRequest(apiUrl, folder, chunk, freshToken);
      } else {
        throw new SessionExpiredError('Your session has expired. Please log in again to upload photos.');
      }
    }

    const payload = await res.json().catch(() => null);
    if (!res.ok || !payload?.success || !Array.isArray(payload?.data?.items)) {
      const msg = payload?.message || 'Failed to upload images. Please try again.';
      if (uploadedItems.length > 0) {
        throw new PartialMediaUploadError(
          `${uploadedItems.length} photo(s) uploaded, but remaining photos failed: ${msg}`,
          uploadedItems,
        );
      }
      throw new Error(msg);
    }

    uploadedItems.push(...(payload.data.items as UploadedMediaItem[]));
  }

  return uploadedItems;
}
