import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './modules/prisma/prisma.module';
import { HealthModule } from './modules/health/health.module';
import { AuthModule } from './modules/auth/auth.module';
import { HostApplicationModule } from './modules/host-application/host-application.module';
import { ProfileModule } from './modules/profile/profile.module';
import { HelpModule } from './modules/help/help.module';
import { MediaModule } from './modules/media/media.module';
import { ModerationModule } from './modules/moderation/moderation.module';
import { AdminNotificationsModule } from './modules/admin-notifications/admin-notifications.module';
import { AdminObservabilityModule } from './modules/admin-observability/admin-observability.module';
import { UserVerificationModule } from './modules/user-verification/user-verification.module';
import { WishlistModule } from './modules/wishlist/wishlist.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env.local', '.env'],
    }),
    PrismaModule,
    HealthModule,
    AuthModule,
    HostApplicationModule,
    ProfileModule,
    HelpModule,
    MediaModule,
    ModerationModule,
    AdminNotificationsModule,
    AdminObservabilityModule,
    UserVerificationModule,
    WishlistModule,
  ],
})
export class AppModule {}
