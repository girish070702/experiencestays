import { Module } from '@nestjs/common';
import { LocalMediaStorageProvider } from './local-media-storage.provider';
import { MEDIA_STORAGE_PROVIDER } from './media-storage.interface';
import { MediaController } from './media.controller';

@Module({
  controllers: [MediaController],
  providers: [
    LocalMediaStorageProvider,
    {
      provide: MEDIA_STORAGE_PROVIDER,
      // Future S3/R2 switch: swap LocalMediaStorageProvider based on process.env.MEDIA_STORAGE_PROVIDER === 's3'
      useExisting: LocalMediaStorageProvider,
    },
  ],
  exports: [MEDIA_STORAGE_PROVIDER],
})
export class MediaModule {}
