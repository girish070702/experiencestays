export const MEDIA_STORAGE_PROVIDER = 'MEDIA_STORAGE_PROVIDER';

export type MediaFolder = 'listings' | 'profiles' | 'general';

export const ALLOWED_MEDIA_FOLDERS: readonly MediaFolder[] = [
  'listings',
  'profiles',
  'general',
] as const;

export interface UploadedMediaResult {
  key: string;
  url: string;
  mimeType: string;
  sizeBytes: number;
  provider: 'local' | 's3';
}

export interface MediaFileInput {
  buffer: Buffer;
  mimetype: string;
  originalname: string;
  size: number;
}

export interface MediaStorageProvider {
  uploadPublicImage(
    file: MediaFileInput,
    folder: MediaFolder,
    publicApiBaseUrl: string,
  ): Promise<UploadedMediaResult>;

  readPublicImage?(
    folder: MediaFolder,
    filename: string,
  ): Promise<{ buffer: Buffer; mimeType: string } | null>;

  deleteFile?(key: string): Promise<void>;
}
