import {
  BadRequestException,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Inject,
  NotFoundException,
  Param,
  Post,
  Query,
  Req,
  Res,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { Request, Response } from 'express';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import {
  ALLOWED_MEDIA_FOLDERS,
  MEDIA_STORAGE_PROVIDER,
  MediaFileInput,
  MediaFolder,
  MediaStorageProvider,
} from './media-storage.interface';

const MAX_UPLOAD_FILES = 15;
const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB per image

@Controller('media')
export class MediaController {
  constructor(
    @Inject(MEDIA_STORAGE_PROVIDER)
    private readonly storageProvider: MediaStorageProvider,
  ) {}

  @Post('upload')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.CREATED)
  @UseInterceptors(
    FilesInterceptor('files', MAX_UPLOAD_FILES, {
      limits: { fileSize: MAX_FILE_SIZE_BYTES },
    }),
  )
  async uploadImages(
    @UploadedFiles() files: MediaFileInput[],
    @Query('folder') folderParam: string | undefined,
    @Req() req: Request,
  ) {
    if (!files || files.length === 0) {
      throw new BadRequestException('Please select at least one image to upload.');
    }

    const folder: MediaFolder = ALLOWED_MEDIA_FOLDERS.includes(
      folderParam as MediaFolder,
    )
      ? (folderParam as MediaFolder)
      : 'listings';

    const publicApiBaseUrl = this.resolvePublicApiBaseUrl(req);

    const results = await Promise.allSettled(
      files.map((file) =>
        this.storageProvider.uploadPublicImage(file, folder, publicApiBaseUrl),
      ),
    );

    const rejected = results.find(
      (r): r is PromiseRejectedResult => r.status === 'rejected',
    );
    if (rejected) {
      await Promise.all(
        results
          .filter(
            (r): r is PromiseFulfilledResult<Awaited<ReturnType<typeof this.storageProvider.uploadPublicImage>>> =>
              r.status === 'fulfilled',
          )
          .map((r) => this.storageProvider.deleteFile?.(r.value.key)),
      );
      throw rejected.reason;
    }

    const items = results.map(
      (r) => (r as PromiseFulfilledResult<Awaited<ReturnType<typeof this.storageProvider.uploadPublicImage>>>).value,
    );

    return {
      success: true,
      message: `${items.length} image${items.length === 1 ? '' : 's'} uploaded successfully`,
      data: { items },
    };
  }

  @Get('public/:folder/:filename')
  async getPublicImage(
    @Param('folder') folderParam: string,
    @Param('filename') filename: string,
    @Res() res: Response,
  ) {
    if (!ALLOWED_MEDIA_FOLDERS.includes(folderParam as MediaFolder)) {
      throw new NotFoundException('Media not found');
    }

    if (!this.storageProvider.readPublicImage) {
      throw new NotFoundException('Media not found');
    }

    const result = await this.storageProvider.readPublicImage(
      folderParam as MediaFolder,
      filename,
    );
    if (!result) {
      throw new NotFoundException('Media not found');
    }

    res.setHeader('Content-Type', result.mimeType);
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    return res.send(result.buffer);
  }

  private resolvePublicApiBaseUrl(req: Request): string {
    if (process.env.PUBLIC_API_URL) {
      return process.env.PUBLIC_API_URL.replace(/\/+$/, '');
    }
    const forwardedProto = req.headers['x-forwarded-proto'];
    const protocol =
      typeof forwardedProto === 'string'
        ? (forwardedProto.split(',')[0] ?? req.protocol).trim()
        : req.protocol;
    const host = req.get('host') || `localhost:${process.env.PORT || 4000}`;
    return `${protocol}://${host}/api/v1`;
  }
}
