import {
  Body,
  Controller,
  Get,
  HttpStatus,
  Patch,
  Query,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { RoleType } from '@experiencestays/types';
import { AdminNotificationsService } from './admin-notifications.service';

@Controller('admin/notifications')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(RoleType.SUPER_ADMIN)
export class AdminNotificationsController {
  constructor(private readonly service: AdminNotificationsService) {}

  @Get()
  async list(@Query('limit') limit?: string) {
    const parsedLimit = limit ? Math.min(Math.max(Number(limit) || 50, 1), 100) : 50;
    const data = await this.service.getNotifications(parsedLimit);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Admin notifications retrieved.',
      data,
    };
  }

  @Patch('read')
  async markSelectedAsRead(@Body() body: { ids?: string[] }) {
    const ids = Array.isArray(body?.ids) ? body.ids : [];
    const data = await this.service.markAsRead(ids);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Selected notifications marked as read.',
      data,
    };
  }

  @Patch('read-by-types')
  async markReadByTypes(@Body() body: { types?: string[] }) {
    const types = Array.isArray(body?.types) ? body.types : [];
    const data = await this.service.markAsReadByTypes(types);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Notifications for tab marked as read.',
      data,
    };
  }

  @Patch('read-all')
  async markAllAsRead() {
    const data = await this.service.markAllAsRead();
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'All notifications marked as read.',
      data,
    };
  }
}
