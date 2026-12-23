import {
  Controller,
  Get,
  Put,
  Body,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ProfileService } from './profile.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { VerifyPhoneDto } from './dto/verify-phone.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { AuthenticatedUser } from '@experiencestays/types';

@Controller('users/profile')
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  async getMyProfile(@CurrentUser() user: AuthenticatedUser) {
    const data = await this.profileService.getMyProfile(user.id);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Profile retrieved successfully',
      data,
    };
  }

  @Put('me')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  async updateMyProfile(
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: UpdateProfileDto,
  ) {
    const data = await this.profileService.updateMyProfile(user.id, dto);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Profile updated successfully',
      data,
    };
  }

  @Put('verify-phone')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  async verifyMyPhone(
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: VerifyPhoneDto,
  ) {
    const data = await this.profileService.verifyMyPhone(user.id, dto.phone, dto.otp);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Phone number verified successfully',
      data,
    };
  }

  @Put('verify-identity')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  async verifyMyIdentity(@CurrentUser() user: AuthenticatedUser) {
    const data = await this.profileService.verifyMyIdentity(user.id);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Identity verified successfully',
      data,
    };
  }
}
