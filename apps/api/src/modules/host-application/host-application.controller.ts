import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  UseGuards,
  HttpCode,
  HttpStatus,
  Req,
} from '@nestjs/common';
import { RoleType } from '@experiencestays/types';
import { HostApplicationService } from './host-application.service';
import { SubmitHostApplicationDto } from './dto/submit-host-application.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('host-applications')
export class HostApplicationController {
  constructor(private readonly service: HostApplicationService) {}

  @Post('submit')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.CREATED)
  async submit(@Body() dto: SubmitHostApplicationDto, @Req() req: any) {
    const userId = req.user.id;
    const application = await this.service.submitApplication(dto, userId);

    return {
      success: true,
      statusCode: HttpStatus.CREATED,
      message: 'Host application submitted successfully. Our team will review your application and send approval details to your email.',
      data: application,
    };
  }

  @Get('admin/queries')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleType.SUPER_ADMIN)
  async getAllQueries() {
    const list = await this.service.getAllForAdmin();
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Host applications retrieved successfully.',
      data: list,
    };
  }

  @Get('admin/queries/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleType.SUPER_ADMIN)
  async getQueryById(@Param('id') id: string) {
    const app = await this.service.getByIdForAdmin(id);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Host application details retrieved successfully.',
      data: app,
    };
  }
}
