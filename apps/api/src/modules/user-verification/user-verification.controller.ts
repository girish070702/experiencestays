import {
  BadRequestException,
  Body,
  Controller,
  Get,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { RoleType } from '@experiencestays/types';
import {
  SubmitVerificationInput,
  UserVerificationService,
} from './user-verification.service';

@Controller('user-verifications')
export class UserVerificationController {
  constructor(private readonly service: UserVerificationService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  async submit(@Req() req: any, @Body() body: SubmitVerificationInput) {
    const data = await this.service.submitVerification(req.user.id, body);
    return {
      success: true,
      statusCode: HttpStatus.CREATED,
      message: 'Identity verification submitted for review.',
      data,
    };
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  async getMine(@Req() req: any) {
    const data = await this.service.getMyLatestVerification(req.user.id);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Latest verification status retrieved.',
      data,
    };
  }

  @Get('admin')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleType.SUPER_ADMIN)
  async listAdmin(@Query('status') status?: string) {
    const data = await this.service.listForAdmin(status);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'User verifications retrieved.',
      data,
    };
  }

  @Patch('admin/:id/review')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleType.SUPER_ADMIN)
  async review(
    @Param('id') id: string,
    @Body() body: { decision?: 'APPROVED' | 'REJECTED'; rejectionReason?: string },
  ) {
    if (body?.decision !== 'APPROVED' && body?.decision !== 'REJECTED') {
      throw new BadRequestException('Decision must be APPROVED or REJECTED.');
    }
    const data = await this.service.reviewVerification(
      id,
      body.decision,
      body.rejectionReason,
    );
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: `Verification ${body.decision.toLowerCase()}.`,
      data,
    };
  }
}
