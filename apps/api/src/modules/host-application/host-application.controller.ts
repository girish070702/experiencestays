import {
  Controller,
  Post,
  Get,
  Patch,
  Body,
  Param,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
  Req,
} from '@nestjs/common';
import { RoleType } from '@experiencestays/types';
import { HostApplicationService } from './host-application.service';
import { SubmitHostApplicationDto } from './dto/submit-host-application.dto';
import { RejectHostApplicationDto } from './dto/reject-host-application.dto';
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

  @Get('my-listings')
  @UseGuards(JwtAuthGuard)
  async getMyListings(@Req() req: any) {
    const list = await this.service.getMyListings(req.user.id);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Host listings retrieved successfully.',
      data: list,
    };
  }

  @Get('public/explore')
  async getPublicExplore(
    @Query('category') category?: string,
    @Query('search') search?: string,
  ) {
    const list = await this.service.getPublicExplore(category, search);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Explore listings retrieved successfully.',
      data: list,
    };
  }

  @Get('public/explore/:id')
  async getPublicExploreById(@Param('id') id: string) {
    const listing = await this.service.getPublicExploreById(id);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Listing details retrieved successfully.',
      data: listing,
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

  @Patch('admin/queries/:id/approve')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleType.SUPER_ADMIN)
  async approveQuery(@Param('id') id: string, @Req() req: any) {
    const updated = await this.service.approveForAdmin(id, req.user.id);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Listing approved and published to Explore.',
      data: updated,
    };
  }

  @Patch('admin/queries/:id/reject')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleType.SUPER_ADMIN)
  async rejectQuery(
    @Param('id') id: string,
    @Body() dto: RejectHostApplicationDto,
    @Req() req: any,
  ) {
    const updated = await this.service.rejectForAdmin(id, req.user.id, dto.reason);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Listing application rejected.',
      data: updated,
    };
  }
}
