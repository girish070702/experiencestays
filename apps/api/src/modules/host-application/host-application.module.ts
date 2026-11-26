import { Module } from '@nestjs/common';
import { HostApplicationController } from './host-application.controller';
import { HostApplicationService } from './host-application.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [HostApplicationController],
  providers: [HostApplicationService],
  exports: [HostApplicationService],
})
export class HostApplicationModule {}
