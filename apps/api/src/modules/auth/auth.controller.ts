import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Param,
  Body,
  Headers,
  Query,
  Req,
  Res,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { OtpRequestDto } from './dto/otp-request.dto';
import { VerifyOtpDto } from './dto/verify-otp.dto';
import { RegisterGuestDto } from './dto/register-guest.dto';
import { AirlockConfirmDto } from './dto/airlock-confirm.dto';
import { ConfirmDeleteAccountDto } from './dto/confirm-delete-account.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { IpBlockGuard } from '../moderation/ip-block.guard';
import { RolesGuard } from './guards/roles.guard';
import { Roles } from './decorators/roles.decorator';
import { CurrentUser } from './decorators/current-user.decorator';
import { ApiResponse, AuthenticatedUser, RoleType, UserStatus } from '@experiencestays/types';

const REFRESH_TOKEN_COOKIE = 'experience_stays_refresh';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @UseGuards(IpBlockGuard)
  @HttpCode(HttpStatus.CREATED)
  async register(
    @Body() dto: RegisterDto,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ): Promise<ApiResponse<{ user: AuthenticatedUser; accessToken: string; refreshToken?: string }>> {
    const meta = {
      userAgent: req.headers['user-agent'],
      ip: req.ip || req.socket.remoteAddress,
    };

    const result = await this.authService.register(dto, meta);

    // Set secure HttpOnly cookie for refresh token
    this.setRefreshTokenCookie(res, result.refreshToken);
    const isMobileClient = req.headers['x-client-type'] === 'mobile';

    return {
      success: true,
      statusCode: HttpStatus.CREATED,
      message: 'User registration completed successfully',
      data: {
        user: result.user,
        accessToken: result.accessToken,
        ...(isMobileClient ? { refreshToken: result.refreshToken } : {}),
      },
      meta: {
        timestamp: new Date().toISOString(),
      },
    };
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(
    @Body() dto: LoginDto,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ): Promise<ApiResponse<{ user: AuthenticatedUser; accessToken: string; refreshToken?: string }>> {
    const meta = {
      userAgent: req.headers['user-agent'],
      ip: req.ip || req.socket.remoteAddress,
    };

    const result = await this.authService.login(dto, meta);
    this.setRefreshTokenCookie(res, result.refreshToken);
    const isMobileClient = req.headers['x-client-type'] === 'mobile';

    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Authentication successful',
      data: {
        user: result.user,
        accessToken: result.accessToken,
        ...(isMobileClient ? { refreshToken: result.refreshToken } : {}),
      },
      meta: {
        timestamp: new Date().toISOString(),
      },
    };
  }

  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  async refresh(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
    @Body() body: RefreshTokenDto,
  ): Promise<ApiResponse<{ user: AuthenticatedUser; accessToken: string; refreshToken?: string }>> {
    const rawToken = req.cookies?.[REFRESH_TOKEN_COOKIE] || body.refreshToken;
    const meta = {
      userAgent: req.headers['user-agent'],
      ip: req.ip || req.socket.remoteAddress,
    };

    const result = await this.authService.refreshToken(rawToken, meta);
    this.setRefreshTokenCookie(res, result.refreshToken);
    const isMobileClient = req.headers['x-client-type'] === 'mobile';

    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Session token refreshed successfully',
      data: {
        user: result.user,
        accessToken: result.accessToken,
        ...(isMobileClient ? { refreshToken: result.refreshToken } : {}),
      },
      meta: {
        timestamp: new Date().toISOString(),
      },
    };
  }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  async logout(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
    @Body() body?: { refreshToken?: string },
  ): Promise<ApiResponse<null>> {
    const rawToken = req.cookies?.[REFRESH_TOKEN_COOKIE] || body?.refreshToken;
    await this.authService.logout(rawToken);

    // Clear refresh cookie
    res.clearCookie(REFRESH_TOKEN_COOKIE, {
      httpOnly: true,
      sameSite: 'strict',
      path: '/api/v1/auth',
    });

    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Logged out successfully',
      data: null,
      meta: {
        timestamp: new Date().toISOString(),
      },
    };
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  async getMe(
    @CurrentUser('id') userId: string,
  ): Promise<ApiResponse<AuthenticatedUser>> {
    const user = await this.authService.getMe(userId);

    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Current user profile retrieved successfully',
      data: user,
      meta: {
        timestamp: new Date().toISOString(),
      },
    };
  }

  @Post('otp-request')
  @HttpCode(HttpStatus.OK)
  async requestOtp(
    @Body() dto: OtpRequestDto,
  ): Promise<ApiResponse<{ exists: boolean; devOtp?: string }>> {
    const result = await this.authService.requestOtp(dto);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: result.message,
      data: {
        exists: result.exists,
        ...(result.devOtp !== undefined ? { devOtp: result.devOtp } : {}),
      },
      meta: {
        timestamp: new Date().toISOString(),
      },
    };
  }

  @Post('verify-otp')
  @HttpCode(HttpStatus.OK)
  async verifyOtp(
    @Body() dto: VerifyOtpDto,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ): Promise<ApiResponse<{ exists: boolean; verified: boolean; user?: AuthenticatedUser; accessToken?: string }>> {
    const meta = {
      userAgent: req.headers['user-agent'],
      ip: req.ip || req.socket.remoteAddress,
    };

    const result = await this.authService.verifyOtp(dto, meta);
    if (result.refreshToken) {
      this.setRefreshTokenCookie(res, result.refreshToken);
    }
    const isMobileClient = req.headers['x-client-type'] === 'mobile';

    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: result.exists ? 'Authentication successful' : 'Verification code confirmed',
      data: {
        exists: result.exists,
        verified: result.verified,
        user: result.user,
        accessToken: result.accessToken,
        ...(isMobileClient && result.refreshToken ? { refreshToken: result.refreshToken } : {}),
      },
      meta: {
        timestamp: new Date().toISOString(),
      },
    };
  }

  @Post('register-guest')
  @UseGuards(IpBlockGuard)
  @HttpCode(HttpStatus.CREATED)
  async registerGuest(
    @Body() dto: RegisterGuestDto,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ): Promise<ApiResponse<{ user: AuthenticatedUser; accessToken: string; refreshToken?: string }>> {
    const meta = {
      userAgent: req.headers['user-agent'],
      ip: req.ip || req.socket.remoteAddress,
    };

    const result = await this.authService.registerGuest(dto, meta);
    this.setRefreshTokenCookie(res, result.refreshToken);
    const isMobileClient = req.headers['x-client-type'] === 'mobile';

    return {
      success: true,
      statusCode: HttpStatus.CREATED,
      message: 'Guest account created successfully',
      data: {
        user: result.user,
        accessToken: result.accessToken,
        ...(isMobileClient ? { refreshToken: result.refreshToken } : {}),
      },
      meta: {
        timestamp: new Date().toISOString(),
      },
    };
  }

  @Post('airlock-confirm')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  async airlockConfirm(
    @CurrentUser('id') userId: string,
    @Body() dto: AirlockConfirmDto,
  ): Promise<ApiResponse<AuthenticatedUser>> {
    const user = await this.authService.confirmAirlockVerification(userId, dto);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Account verification completed successfully',
      data: user,
      meta: {
        timestamp: new Date().toISOString(),
      },
    };
  }

  @Post('delete-account/otp-request')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  async requestDeleteAccountOtp(
    @CurrentUser('id') userId: string,
  ): Promise<ApiResponse<{ destination: string; devOtp?: string }>> {
    const result = await this.authService.requestDeleteAccountOtp(userId);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: result.message,
      data: {
        destination: result.destination,
        ...(result.devOtp !== undefined ? { devOtp: result.devOtp } : {}),
      },
      meta: {
        timestamp: new Date().toISOString(),
      },
    };
  }

  @Post('delete-account/confirm')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  async confirmDeleteAccount(
    @CurrentUser('id') userId: string,
    @Body() dto: ConfirmDeleteAccountDto,
    @Res({ passthrough: true }) res: Response,
  ): Promise<ApiResponse<{ id: string; status: string; deletedAt: Date }>> {
    const result = await this.authService.confirmDeleteAccount(userId, dto.code);
    res.clearCookie(REFRESH_TOKEN_COOKIE, {
      httpOnly: true,
      sameSite: 'strict',
      path: '/api/v1/auth',
    });
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Your account has been deleted.',
      data: result,
      meta: {
        timestamp: new Date().toISOString(),
      },
    };
  }

  @Get('admin/users')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleType.SUPER_ADMIN)
  @HttpCode(HttpStatus.OK)
  async getAllUsers(): Promise<ApiResponse<any[]>> {
    const users = await this.authService.getAllUsersForAdmin();
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'All platform users retrieved successfully',
      data: users,
      meta: {
        timestamp: new Date().toISOString(),
      },
    };
  }

  @Patch('admin/users/:id/status')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleType.SUPER_ADMIN)
  @HttpCode(HttpStatus.OK)
  async updateUserStatus(
    @Param('id') id: string,
    @Body('status') status: UserStatus,
  ): Promise<ApiResponse<any>> {
    const updated = await this.authService.updateUserStatusForAdmin(id, status);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: `User status successfully updated to ${status}`,
      data: updated,
      meta: {
        timestamp: new Date().toISOString(),
      },
    };
  }

  @Delete('admin/users/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleType.SUPER_ADMIN)
  @HttpCode(HttpStatus.OK)
  async deleteUser(@Param('id') id: string): Promise<ApiResponse<any>> {
    const deleted = await this.authService.deleteUserForAdmin(id);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'User successfully deleted',
      data: deleted,
      meta: {
        timestamp: new Date().toISOString(),
      },
    };
  }

  // --------------------------------------------------------------------------
  // USER APPEALS ENDPOINTS
  // --------------------------------------------------------------------------

  @Get('appeals/status')
  @HttpCode(HttpStatus.OK)
  async getAppealStatus(@Headers('authorization') authHeader?: string): Promise<ApiResponse<any>> {
    const userId = this.authService.verifyAppealToken(authHeader);
    const data = await this.authService.getAppealStatus(userId);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'Appeal status retrieved',
      data,
      meta: {
        timestamp: new Date().toISOString(),
      },
    };
  }

  @Post('appeals')
  @HttpCode(HttpStatus.CREATED)
  async submitAppeal(
    @Headers('authorization') authHeader: string | undefined,
    @Body() body: { statement: string },
  ): Promise<ApiResponse<any>> {
    const userId = this.authService.verifyAppealToken(authHeader);
    const result = await this.authService.submitAppeal(userId, body?.statement || '');
    return {
      success: true,
      statusCode: HttpStatus.CREATED,
      message: result.message,
      data: result.appeal,
      meta: {
        timestamp: new Date().toISOString(),
      },
    };
  }

  @Get('admin/appeals')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleType.SUPER_ADMIN)
  @HttpCode(HttpStatus.OK)
  async getAllAppeals(): Promise<ApiResponse<any[]>> {
    const appeals = await this.authService.getAllAppealsForAdmin();
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: 'All user appeals retrieved successfully',
      data: appeals,
      meta: {
        timestamp: new Date().toISOString(),
      },
    };
  }

  @Patch('admin/appeals/:id/review')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleType.SUPER_ADMIN)
  @HttpCode(HttpStatus.OK)
  async reviewAppeal(
    @Param('id') id: string,
    @Body('decision') decision: 'APPROVED' | 'REJECTED',
    @Body('reviewNotes') reviewNotes?: string,
  ): Promise<ApiResponse<any>> {
    const result = await this.authService.reviewAppealForAdmin(id, decision, reviewNotes);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: `Appeal successfully ${decision.toLowerCase()}`,
      data: result,
      meta: {
        timestamp: new Date().toISOString(),
      },
    };
  }

  // --------------------------------------------------------------------------
  // HELPER: Cookie Configuration
  // --------------------------------------------------------------------------

  private setRefreshTokenCookie(res: Response, token: string): void {
    const isProduction = process.env.NODE_ENV === 'production';

    res.cookie(REFRESH_TOKEN_COOKIE, token, {
      httpOnly: true,
      secure: isProduction,
      sameSite: 'strict',
      path: '/api/v1/auth',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in ms
    });
  }
}
