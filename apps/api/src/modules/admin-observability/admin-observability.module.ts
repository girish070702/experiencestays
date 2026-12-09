import { Global, Module } from '@nestjs/common';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { AdminObservabilityController } from './admin-observability.controller';
import { AdminObservabilityService } from './admin-observability.service';
import { HttpObservabilityInterceptor } from './http-observability.interceptor';

@Global()
@Module({
  controllers: [AdminObservabilityController],
  providers: [
    AdminObservabilityService,
    {
      provide: APP_INTERCEPTOR,
      useClass: HttpObservabilityInterceptor,
    },
  ],
  exports: [AdminObservabilityService],
})
export class AdminObservabilityModule {}
