import {
  Controller,
  Delete,
  Get,
  HttpStatus,
  Query,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { RoleType } from '@experiencestays/types';
import { AdminObservabilityService } from './admin-observability.service';

@Controller('admin/observability')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(RoleType.SUPER_ADMIN)
export class AdminObservabilityController {
  constructor(private readonly service: AdminObservabilityService) {}

  @Get('logs')
  getLogs(
    @Query('level') level?: string,
    @Query('method') method?: string,
    @Query('search') search?: string,
    @Query('limit') limit?: string,
  ) {
    const data = this.service.getLogs({
      level,
      method,
      search,
      limit: limit ? Number(limit) : 100,
    });
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Backend logs retrieved.',
      data,
    };
  }

  @Delete('logs')
  clearLogs() {
    const data = this.service.clearLogs();
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Backend log buffer cleared.',
      data,
    };
  }

  @Get('health')
  async getHealth() {
    const data = await this.service.getSystemHealth();
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'System health retrieved.',
      data,
    };
  }
}
