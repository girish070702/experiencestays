import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { Request } from 'express';
import { RoleType } from '@experiencestays/types';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Roles } from '../auth/decorators/roles.decorator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { ModerationService } from './moderation.service';

@Controller('moderation')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(RoleType.SUPER_ADMIN)
export class ModerationController {
  constructor(private readonly moderationService: ModerationService) {}

  @Post('evaluate/:applicationId')
  async evaluateListing(
    @Param('applicationId') applicationId: string,
    @Body() body: { userId?: string; imageUrls: string[] },
    @Req() req: Request,
  ) {
    const forwarded = req.headers['x-forwarded-for'];
    const clientIp =
      (Array.isArray(forwarded)
        ? forwarded[0]
        : typeof forwarded === 'string'
          ? forwarded.split(',')[0]
          : req.ip)?.trim() || null;

    const outcome = await this.moderationService.evaluateListingImages(
      applicationId,
      body.userId ?? null,
      body.imageUrls ?? [],
      clientIp,
    );

    return {
      success: true,
      data: outcome,
    };
  }

  @Post('approve-tier/:applicationId/:tier')
  async approveTier(
    @Param('applicationId') applicationId: string,
    @Param('tier', ParseIntPipe) tier: number,
    @CurrentUser() admin: { id: string },
  ) {
    const targetTier = tier === 3 ? 3 : 2;
    const updated = await this.moderationService.approveTier(
      applicationId,
      admin.id,
      targetTier,
    );
    return {
      success: true,
      data: updated,
    };
  }

  @Get('blocked-ips')
  async getBlockedIps() {
    const ips = await this.moderationService.listBlockedIps();
    return {
      success: true,
      data: ips,
    };
  }

  @Delete('blocked-ips/:id')
  async unblockIp(
    @Param('id') id: string,
    @Body() body: { password?: string },
    @CurrentUser() admin: { id: string },
  ) {
    const result = await this.moderationService.unblockIp(id, admin.id, body?.password ?? '');
    return {
      success: true,
      data: result,
    };
  }

  @Post('blocked-ips/:id/unblock')
  async unblockIpWithPassword(
    @Param('id') id: string,
    @Body() body: { password?: string },
    @CurrentUser() admin: { id: string },
  ) {
    const result = await this.moderationService.unblockIp(id, admin.id, body?.password ?? '');
    return {
      success: true,
      data: result,
    };
  }
}
