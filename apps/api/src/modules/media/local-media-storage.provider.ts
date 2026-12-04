import * as crypto from 'crypto';
import * as fs from 'fs/promises';
import * as path from 'path';
import { BadRequestException, Injectable } from '@nestjs/common';
import {
  MediaFileInput,
  MediaFolder,
  MediaStorageProvider,
  UploadedMediaResult,
} from './media-storage.interface';

const SAFE_FILENAME_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\.(jpg|jpeg|png|webp)$/;

const MIME_TO_EXT: Record<string, { ext: string; mimeType: string }> = {
  'image/jpeg': { ext: '.jpg', mimeType: 'image/jpeg' },
  'image/png': { ext: '.png', mimeType: 'image/png' },
  'image/webp': { ext: '.webp', mimeType: 'image/webp' },
};

function detectImageTypeFromMagicBytes(
  buffer: Buffer,
): { ext: string; mimeType: string } | null {
  if (buffer.length < 12) return null;

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return MIME_TO_EXT['image/jpeg'] ?? null;
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47
  ) {
    return MIME_TO_EXT['image/png'] ?? null;
  }

  // WEBP: RIFF....WEBP
  if (
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return MIME_TO_EXT['image/webp'] ?? null;
  }

  return null;
}

@Injectable()
export class LocalMediaStorageProvider implements MediaStorageProvider {
  private readonly uploadRoot = path.resolve(
    process.cwd(),
    process.env.UPLOAD_ROOT_DIR || 'uploads',
  );

  async uploadPublicImage(
    file: MediaFileInput,
    folder: MediaFolder,
    publicApiBaseUrl: string,
  ): Promise<UploadedMediaResult> {
    if (!file || !file.buffer || file.buffer.length === 0) {
      throw new BadRequestException('Uploaded file is empty');
    }

    const detected = detectImageTypeFromMagicBytes(file.buffer);
    if (!detected) {
      throw new BadRequestException(
        'Unsupported image format. Only valid JPG, PNG, or WEBP images are allowed.',
      );
    }

    const safeFilename = `${crypto.randomUUID()}${detected.ext}`;
    const targetDir = path.join(this.uploadRoot, folder);
    await fs.mkdir(targetDir, { recursive: true });

    const targetPath = path.join(targetDir, safeFilename);
    await fs.writeFile(targetPath, file.buffer);

    const normalizedBase = publicApiBaseUrl.replace(/\/+$/, '');
    const key = `${folder}/${safeFilename}`;

    return {
      key,
      url: `${normalizedBase}/media/public/${folder}/${safeFilename}`,
      mimeType: detected.mimeType,
      sizeBytes: file.size,
      provider: 'local',
    };
  }

  async readPublicImage(
    folder: MediaFolder,
    filename: string,
  ): Promise<{ buffer: Buffer; mimeType: string } | null> {
    if (!SAFE_FILENAME_REGEX.test(filename)) {
      return null;
    }

    const filePath = path.join(this.uploadRoot, folder, filename);
    try {
      const buffer = await fs.readFile(filePath);
      const ext = path.extname(filename).toLowerCase();
      const mimeType =
        ext === '.png'
          ? 'image/png'
          : ext === '.webp'
            ? 'image/webp'
            : 'image/jpeg';
      return { buffer, mimeType };
    } catch {
      return null;
    }
  }

  async deleteFile(key: string): Promise<void> {
    const [folder, filename, ...rest] = key.split('/');
    if (
      rest.length > 0 ||
      !folder ||
      !filename ||
      !SAFE_FILENAME_REGEX.test(filename)
    ) {
      return;
    }
    const targetPath = path.join(this.uploadRoot, folder, filename);
    await fs.unlink(targetPath).catch(() => undefined);
  }
}
