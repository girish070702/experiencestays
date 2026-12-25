import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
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
import { UpdateHostEditorDto } from './dto/update-host-editor.dto';
import { UpdateListingControlsDto } from './dto/update-listing-controls.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { IpBlockGuard } from '../moderation/ip-block.guard';
import { ModerationService } from '../moderation/moderation.service';
import { extractTrustedClientIp } from '../../common/utils/client-ip.util';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('host-applications')
export class HostApplicationController {
  constructor(
    private readonly service: HostApplicationService,
    private readonly moderationService: ModerationService,
  ) {}

  @Post('submit')
  @UseGuards(IpBlockGuard, JwtAuthGuard)
  @HttpCode(HttpStatus.CREATED)
  async submit(@Body() dto: SubmitHostApplicationDto, @Req() req: any) {
    const userId = req.user.id;
    const clientIp = extractTrustedClientIp(req);

    const application = await this.service.submitApplication(dto, userId, clientIp);

    const imageUrls = Array.isArray(dto.photos)
      ? dto.photos.map((p: { url: string }) => p.url).filter(Boolean)
      : [];
    let finalApplication = application;
    if (imageUrls.length > 0) {
      try {
        const outcome = await this.moderationService.evaluateListingImages(
          application.id,
          userId,
          imageUrls,
          clientIp,
        );
        if (!outcome.passed) {
          finalApplication = {
            ...application,
            status: 'PENDING_REVIEW' as typeof application.status,
            systemStatus: 'REJECTED_BY_SYSTEM',
            rejectionReason: outcome.reasons.join('; '),
          };
        }
      } catch {
        // Non-fatal: background/admin review will still catch it
      }
    }

    return {
      success: true,
      statusCode: HttpStatus.CREATED,
      message: 'Host application submitted successfully. Our team will review your application and send approval details to your email.',
      data: finalApplication,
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

  @Get('platform-controls')
  async getPublicPlatformControls() {
    const controls = await this.service.getListingControls();
    return {
      success: true,
      statusCode: HttpStatus.OK,
      data: { instantBookEnabled: controls.instantBookEnabled },
    };
  }

  @Get('admin/listing-controls')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleType.SUPER_ADMIN)
  async getAdminListingControls() {
    const controls = await this.service.getListingControls();
    return {
      success: true,
      statusCode: HttpStatus.OK,
      data: controls,
    };
  }

  @Patch('admin/listing-controls')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleType.SUPER_ADMIN)
  async updateAdminListingControls(
    @Body() dto: UpdateListingControlsDto,
    @Req() req: any,
  ) {
    const controls = await this.service.updateListingControls(
      req.user.id,
      dto.instantBookEnabled,
    );
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: `Instant Book feature ${dto.instantBookEnabled ? 'enabled' : 'disabled'} portal-wide.`,
      data: controls,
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

  @Get('admin/sub-admins')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleType.SUPER_ADMIN)
  async listSubAdmins() {
    const data = await this.service.listSubAdmins();
    return { success: true, statusCode: HttpStatus.OK, data };
  }

  @Post('admin/sub-admins')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleType.SUPER_ADMIN)
  async createSubAdmin(
    @Body() body: { name: string; email: string; password: string; permissions: string[] },
  ) {
    const data = await this.service.createSubAdmin(body);
    return {
      success: true,
      statusCode: HttpStatus.CREATED,
      message: 'Sub-Admin created successfully.',
      data,
    };
  }

  @Delete('admin/sub-admins/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleType.SUPER_ADMIN)
  async deleteSubAdmin(@Param('id') id: string) {
    const data = await this.service.deleteSubAdmin(id);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Sub-Admin deactivated.',
      data,
    };
  }

  @Patch('admin/queries/:id/sub-admin-review')
  @UseGuards(JwtAuthGuard)
  async subAdminReview(
    @Param('id') id: string,
    @Body() body: { decision: 'APPROVE' | 'REJECT'; reason?: string },
    @Req() req: any,
  ) {
    const updated = await this.service.subAdminReviewForAdmin(
      id,
      req.user.id,
      body.decision,
      body.reason,
    );
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Sub-Admin review recorded.',
      data: updated,
    };
  }

  @Patch('admin/queries/:id/approve')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleType.SUPER_ADMIN)
  async approveQuery(
    @Param('id') id: string,
    @Body() body: { password?: string },
    @Req() req: any,
  ) {
    const updated = await this.service.approveForAdmin(id, req.user.id, body?.password);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Listing approved and published to Explore.',
      data: updated,
    };
  }

  @Post('admin/:id/hard-delete')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleType.SUPER_ADMIN)
  async hardDelete(
    @Param('id') id: string,
    @Body() body: { password: string },
    @Req() req: any,
  ) {
    const result = await this.service.hardDeleteApplication(id, req.user.id, body?.password);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Listing permanently deleted.',
      data: result,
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
    const updated = await this.service.rejectForAdmin(
      id,
      req.user.id,
      dto.reason,
      (dto as any).password,
    );
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Listing application rejected.',
      data: updated,
    };
  }

  @Patch(':id/editor')
  @UseGuards(JwtAuthGuard)
  async updateHostEditor(
    @Param('id') id: string,
    @Body() body: UpdateHostEditorDto,
    @Req() req: any,
  ) {
    const clientIp = extractTrustedClientIp(req);

    const updated = await this.service.updateEditorForHost(id, req.user.id, body, clientIp);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Listing editor changes saved.',
      data: updated,
    };
  }
}
