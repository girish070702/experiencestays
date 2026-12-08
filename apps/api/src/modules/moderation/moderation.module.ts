import { forwardRef, Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { PrismaModule } from '../prisma/prisma.module';
import { IpBlockGuard } from './ip-block.guard';
import { ModerationController } from './moderation.controller';
import { ModerationService } from './moderation.service';

@Module({
  imports: [PrismaModule, forwardRef(() => AuthModule)],
  controllers: [ModerationController],
  providers: [ModerationService, IpBlockGuard],
  exports: [ModerationService, IpBlockGuard],
})
export class ModerationModule {}
