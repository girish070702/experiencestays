import { Module } from '@nestjs/common';
import { HostApplicationController } from './host-application.controller';
import { HostApplicationService } from './host-application.service';
import { PrismaModule } from '../prisma/prisma.module';
import { ModerationModule } from '../moderation/moderation.module';

@Module({
  imports: [PrismaModule, ModerationModule],
  controllers: [HostApplicationController],
  providers: [HostApplicationService],
  exports: [HostApplicationService],
})
export class HostApplicationModule {}
