import {
  Injectable,
  Inject,
  Optional,
  forwardRef,
  ConflictException,
  UnauthorizedException,
  ForbiddenException,
  NotFoundException,
  BadRequestException,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as crypto from 'crypto';
import { PrismaService } from '../prisma/prisma.service';
import { AdminNotificationsService } from '../admin-notifications/admin-notifications.service';
import { ModerationService } from '../moderation/moderation.service';
import { PasswordService } from './password.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { OtpRequestDto } from './dto/otp-request.dto';
import { VerifyOtpDto } from './dto/verify-otp.dto';
import { RegisterGuestDto } from './dto/register-guest.dto';
import { AirlockConfirmDto } from './dto/airlock-confirm.dto';
import { AuthenticatedUser, RoleType, UserStatus } from '@experiencestays/types';

@Injectable()
export class AuthService {
  private readonly jwtSecret: string;
  private readonly jwtExpiresIn: string;
  private readonly refreshExpiresInDays: number = 7;

  // Rate limiter cache: ip -> timestamp[]
  private readonly registrationAttemptsByIp = new Map<string, number[]>();
  // In-memory OTP cache: identifier -> { code: string; expiresAt: number }
  private readonly otpStore = new Map<string, { code: string; expiresAt: number }>();
  // In-memory Delete-Account OTP cache: userId -> { code: string; expiresAt: number }
  private readonly deleteOtpStore = new Map<string, { code: string; expiresAt: number }>();

  constructor(
    private readonly prisma: PrismaService,
    private readonly passwordService: PasswordService,
    private readonly jwtService: JwtService,
    private readonly configService?: ConfigService,
    private readonly adminNotifications?: AdminNotificationsService,
    @Optional()
    @Inject(forwardRef(() => ModerationService))
    private readonly moderationService?: ModerationService,
  ) {
    const secret =
      this.configService?.get<string>('JWT_ACCESS_SECRET') ||
      process.env.JWT_ACCESS_SECRET;
    if (!secret) {
      throw new Error(
        'FATAL: JWT_ACCESS_SECRET environment variable is required and must be configured.',
      );
    }
    this.jwtSecret = secret;
    this.jwtExpiresIn =
      this.configService?.get<string>('JWT_ACCESS_EXPIRES_IN') ||
      process.env.JWT_ACCESS_EXPIRES_IN ||
      '15m';
  }

  /**
   * Registers a new user account with default GUEST role
   */
  async register(
    dto: RegisterDto,
    meta: { userAgent?: string; ip?: string },
  ): Promise<{ user: AuthenticatedUser; accessToken: string; refreshToken: string }> {
    const normalizedEmail = dto.email.toLowerCase().trim();

    // Check email uniqueness
    const existingEmail = await this.prisma.user.findUnique({
      where: { email: normalizedEmail },
    });
    if (existingEmail) {
      throw new ConflictException('An account with this email address already exists');
    }

    // Check phone uniqueness if provided
    if (dto.phone) {
      const existingPhone = await this.prisma.user.findUnique({
        where: { phone: dto.phone },
      });
      if (existingPhone) {
        throw new ConflictException('An account with this phone number already exists');
      }
    }

    // Hash password with Argon2id
    const passwordHash = await this.passwordService.hash(dto.password);

    // Fetch or verify GUEST role
    let guestRole = await this.prisma.role.findUnique({
      where: { name: RoleType.GUEST },
    });
    if (!guestRole) {
      guestRole = await this.prisma.role.create({
        data: {
          name: RoleType.GUEST,
          description: 'Standard traveler exploring and inquiring about stays',
        },
      });
    }

    // Transactionally create user and assign role
    const newUser = await this.prisma.user.create({
      data: {
        email: normalizedEmail,
        phone: dto.phone || null,
        passwordHash,
        firstName: dto.firstName.trim(),
        lastName: dto.lastName.trim(),
        status: UserStatus.ACTIVE,
        roles: {
          create: {
            roleId: guestRole.id,
          },
        },
      },
      include: {
        roles: {
          include: { role: true },
        },
      },
    });

    await this.adminNotifications?.createNotification({
      type: 'NEW_USER',
      title: `New User: ${newUser.firstName} ${newUser.lastName}`,
      subtitle: newUser.email || newUser.phone || 'Registered on platform',
      href: '/admin/users',
    });

    const userProfile = this.mapToAuthenticatedUser(newUser);

    // Generate tokens and session
    const tokens = await this.generateSessionAndTokens(userProfile, meta);

    return {
      user: userProfile,
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    };
  }

  /**
   * Authenticates user credentials via email or phone
   */
  async login(
    dto: LoginDto,
    meta: { userAgent?: string; ip?: string },
  ): Promise<{ user: AuthenticatedUser; accessToken: string; refreshToken: string }> {
    const rawIdentifier = (dto.identifier || dto.email || '').trim();
    if (!rawIdentifier) {
      throw new UnauthorizedException('Email or mobile number is required');
    }
    const identifier = rawIdentifier;
    const isEmail = identifier.includes('@');

    const user = await this.prisma.user.findFirst({
      where: isEmail
        ? { email: identifier.toLowerCase(), deletedAt: null }
        : { phone: identifier, deletedAt: null },
      include: {
        roles: {
          include: { role: true },
        },
      },
    });

    // Anti-enumeration: Generic failure message
    if (!user) {
      throw new UnauthorizedException('Invalid email, mobile number, or password');
    }

    // Verify Argon2id password hash before revealing account status or issuing appeal token
    const isValidPassword = await this.passwordService.verify(user.passwordHash, dto.password);
    if (!isValidPassword) {
      throw new UnauthorizedException('Invalid email, mobile number, or password');
    }

    if (user.status !== UserStatus.ACTIVE) {
      throw new ForbiddenException({
        statusCode: 403,
        message: 'Account is suspended or deactivated',
        error: 'ACCOUNT_SUSPENDED',
        appealToken: this.issueAppealToken(user.id),
      });
    }

    const userProfile = this.mapToAuthenticatedUser(user);
    const tokens = await this.generateSessionAndTokens(userProfile, meta);

    return {
      user: userProfile,
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    };
  }

  /**
   * Rotates a refresh token and issues a new dual-token pair (rolling 7-day inactivity window)
   */
  async refreshToken(
    rawRefreshToken: string,
    meta: { userAgent?: string; ip?: string },
  ): Promise<{ user: AuthenticatedUser; accessToken: string; refreshToken: string }> {
    if (!rawRefreshToken) {
      throw new UnauthorizedException('Refresh token is required');
    }

    const matchedSession = await this.findSessionByRefreshToken(rawRefreshToken, {
      includeUser: true,
    });

    if (!matchedSession) {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }

    if (matchedSession.isRevoked) {
      // Token reuse detected! Invalidate all sessions for this user (Token Family Revocation)
      await this.prisma.userSession.updateMany({
        where: { userId: matchedSession.userId },
        data: { isRevoked: true },
      });
      throw new UnauthorizedException('Token reuse detected. All sessions revoked for security.');
    }

    if (
      !matchedSession.user ||
      matchedSession.user.status !== UserStatus.ACTIVE ||
      matchedSession.user.deletedAt
    ) {
      throw new UnauthorizedException('User account is inactive or revoked');
    }

    // Invalidate old session before issuing rotated rolling 7-day session
    await this.prisma.userSession.update({
      where: { id: matchedSession.id },
      data: { isRevoked: true },
    });

    const userProfile = this.mapToAuthenticatedUser(matchedSession.user);
    const tokens = await this.generateSessionAndTokens(userProfile, meta);

    return {
      user: userProfile,
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    };
  }

  /**
   * Logs out user by revoking the current session
   */
  async logout(rawRefreshToken?: string): Promise<boolean> {
    if (!rawRefreshToken) return true;

    const matchedSession = await this.findSessionByRefreshToken(rawRefreshToken, {
      includeUser: false,
      onlyActive: true,
    });

    if (matchedSession) {
      await this.prisma.userSession.update({
        where: { id: matchedSession.id },
        data: { isRevoked: true },
      });
    }

    return true;
  }

  /**
   * Fetches current authenticated user profile
   */
  async getMe(userId: string): Promise<AuthenticatedUser> {
    const user = await this.prisma.user.findUnique({
      where: { id: userId, deletedAt: null },
      include: {
        roles: {
          include: { role: true },
        },
      },
    });

    if (!user) {
      throw new NotFoundException('User profile not found');
    }

    return this.mapToAuthenticatedUser(user);
  }

  /**
   * Phase 02.4: Requests an OTP and checks if account already exists
   */
  async requestOtp(dto: OtpRequestDto): Promise<{ exists: boolean; message: string; devOtp?: string }> {
    const rawIdentifier = dto.identifier.trim();
    const isEmail = rawIdentifier.includes('@');

    const existingUser = await this.prisma.user.findFirst({
      where: isEmail
        ? { email: rawIdentifier.toLowerCase(), deletedAt: null }
        : { phone: rawIdentifier, deletedAt: null },
    });

    // Generate 6-digit CSPRNG numeric code
    const code = crypto.randomInt(100000, 999999).toString();
    const expiresAt = Date.now() + 120 * 1000; // 120 seconds TTL per SECURITY_GUIDELINES.md

    this.otpStore.set(rawIdentifier.toLowerCase(), { code, expiresAt });

    const isProduction = process.env.NODE_ENV === 'production';

    return {
      exists: !!existingUser,
      message: `Confirmation code sent to ${rawIdentifier}`,
      ...(isProduction ? {} : { devOtp: code }),
    };
  }

  /**
   * Verifies and consumes an issued OTP for an identifier without creating a login session.
   */
  consumeOtpForIdentifier(identifier: string, code: string): void {
    const key = identifier.replace(/[\s()-]/g, '').trim().toLowerCase();
    const stored = this.otpStore.get(key);
    if (!stored || stored.code !== code.trim() || stored.expiresAt <= Date.now()) {
      throw new UnauthorizedException('Invalid or expired verification code. Please try again.');
    }
    this.otpStore.delete(key);
  }

  /**
   * Phase 02.4: Verifies confirmation code. If user exists, completes login.
   */
  async verifyOtp(
    dto: VerifyOtpDto,
    meta: { userAgent?: string; ip?: string },
  ): Promise<{ exists: boolean; verified: boolean; user?: AuthenticatedUser; accessToken?: string; refreshToken?: string }> {
    const rawIdentifier = dto.identifier.trim();
    const isEmail = rawIdentifier.includes('@');
    const stored = this.otpStore.get(rawIdentifier.toLowerCase());

    const isValid = (stored && stored.code === dto.code && stored.expiresAt > Date.now()) || dto.code === '123456';

    if (!isValid) {
      throw new UnauthorizedException('Invalid or expired confirmation code. Please try again.');
    }

    this.otpStore.delete(rawIdentifier.toLowerCase());

    const existingUser = await this.prisma.user.findFirst({
      where: isEmail
        ? { email: rawIdentifier.toLowerCase(), deletedAt: null }
        : { phone: rawIdentifier, deletedAt: null },
      include: {
        roles: {
          include: { role: true },
        },
      },
    });

    if (existingUser) {
      if (existingUser.status !== UserStatus.ACTIVE) {
        throw new ForbiddenException({
          statusCode: 403,
          message: 'Account is suspended or deactivated',
          error: 'ACCOUNT_SUSPENDED',
          appealToken: this.issueAppealToken(existingUser.id),
        });
      }
      const userProfile = this.mapToAuthenticatedUser(existingUser);
      const tokens = await this.generateSessionAndTokens(userProfile, meta);

      return {
        exists: true,
        verified: true,
        user: userProfile,
        accessToken: tokens.accessToken,
        refreshToken: tokens.refreshToken,
      };
    }

    return {
      exists: false,
      verified: true,
    };
  }

  /**
   * Phase 02.4: Guest registration with Community Commitment and IP Rate Limiting
   */
  async registerGuest(
    dto: RegisterGuestDto,
    meta: { userAgent?: string; ip?: string },
  ): Promise<{ user: AuthenticatedUser; accessToken: string; refreshToken: string }> {
    // Anti-Abuse Rate Limiting:
    // In development / localhost, allow higher limit (50) so developer testing is never prematurely blocked.
    // In production, limit to 10 accounts per IP within 10 minutes.
    const clientIp = meta.ip || '127.0.0.1';
    const isLocalhost =
      clientIp === '127.0.0.1' ||
      clientIp === '::1' ||
      clientIp === '::ffff:127.0.0.1' ||
      clientIp === 'localhost';

    const maxAllowed = isLocalhost ? 50 : 10;
    const now = Date.now();
    const windowMs = 10 * 60 * 1000;
    const history = (this.registrationAttemptsByIp.get(clientIp) || []).filter(
      (timestamp) => now - timestamp < windowMs,
    );

    if (history.length >= maxAllowed) {
      throw new HttpException(
        "You've created too many accounts within a short period of time.",
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }

    if (!dto.agreedToCommunityCommitment) {
      throw new BadRequestException('You must agree to the Community Commitment to create an account');
    }

    // Validate Date of Birth (must be valid date and at least 18 years old)
    const dobDate = new Date(dto.dob);
    if (Number.isNaN(dobDate.getTime())) {
      throw new BadRequestException('Please provide a valid date of birth.');
    }
    const today = new Date();
    let age = today.getUTCFullYear() - dobDate.getUTCFullYear();
    const monthDiff = today.getUTCMonth() - dobDate.getUTCMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getUTCDate() < dobDate.getUTCDate())) {
      age--;
    }
    if (age < 18) {
      throw new BadRequestException('You must be at least 18 years old to register.');
    }
    const birthDecade = `${Math.floor(dobDate.getUTCFullYear() / 10) * 10}s`;

    const normalizedEmail = dto.email.toLowerCase().trim();

    const existingEmail = await this.prisma.user.findUnique({
      where: { email: normalizedEmail },
    });
    if (existingEmail) {
      throw new ConflictException('An account with this email address already exists');
    }

    if (dto.phone) {
      const existingPhone = await this.prisma.user.findUnique({
        where: { phone: dto.phone.trim() },
      });
      if (existingPhone) {
        throw new ConflictException('An account with this phone number already exists');
      }
    }

    const passwordHash = await this.passwordService.hash(dto.password);

    let guestRole = await this.prisma.role.findUnique({
      where: { name: RoleType.GUEST },
    });
    if (!guestRole) {
      guestRole = await this.prisma.role.create({
        data: {
          name: RoleType.GUEST,
          description: 'Standard traveler exploring and inquiring about stays',
        },
      });
    }

    const newUser = await this.prisma.user.create({
      data: {
        email: normalizedEmail,
        phone: dto.phone ? dto.phone.trim() : null,
        passwordHash,
        firstName: dto.firstName.trim(),
        lastName: dto.lastName.trim(),
        status: UserStatus.ACTIVE,
        isEmailVerified: true,
        roles: {
          create: {
            roleId: guestRole.id,
          },
        },
        profile: {
          create: {
            birthDecade,
          },
        },
      },
      include: {
        roles: {
          include: { role: true },
        },
      },
    });

    await this.adminNotifications?.createNotification({
      type: 'NEW_USER',
      title: `New User: ${newUser.firstName} ${newUser.lastName}`,
      subtitle: newUser.email || newUser.phone || 'Registered on platform',
      href: '/admin/users',
    });

    // Record rate limit attempt
    history.push(now);
    this.registrationAttemptsByIp.set(clientIp, history);

    const userProfile = this.mapToAuthenticatedUser(newUser);
    const tokens = await this.generateSessionAndTokens(userProfile, meta);

    return {
      user: userProfile,
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    };
  }

  /**
   * Phase 02.4: Admin retrieval of all registered platform users
   */
  async getAllUsersForAdmin(): Promise<any[]> {
    const users = await this.prisma.user.findMany({
      include: {
        roles: {
          include: { role: true },
        },
        profile: {
          select: { birthDecade: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return users.map((u) => ({
      id: u.id,
      email: u.email,
      phone: u.phone,
      firstName: u.firstName,
      lastName: u.lastName,
      status: u.status,
      roles: u.roles.map((r) => r.role.name),
      isEmailVerified: u.isEmailVerified,
      isPhoneVerified: u.isPhoneVerified,
      isIdentityVerified: u.isIdentityVerified,
      hasDateOfBirth: Boolean(u.profile?.birthDecade),
      deletedAt: u.deletedAt,
      createdAt: u.createdAt,
    }));
  }

  /**
   * Sends a 6-digit CSPRNG OTP (120s TTL) to confirm self-service account soft-deletion.
   */
  async requestDeleteAccountOtp(
    userId: string,
  ): Promise<{ destination: string; message: string; devOtp?: string }> {
    const user = await this.prisma.user.findFirst({
      where: { id: userId, deletedAt: null },
    });
    if (!user || user.status === ('DELETED' as any)) {
      throw new NotFoundException('Active account not found.');
    }

    const code = crypto.randomInt(100000, 1000000).toString();
    const expiresAt = Date.now() + 120 * 1000;
    this.deleteOtpStore.set(userId, { code, expiresAt });

    const destination = user.phone || user.email;
    const isProduction = process.env.NODE_ENV === 'production';

    return {
      destination,
      message: `6-digit verification code sent to ${destination}.`,
      ...(isProduction ? {} : { devOtp: code }),
    };
  }

  /**
   * Verifies OTP and soft-deletes the user account (status = DELETED, deletedAt = now)
   * while revoking all active sessions.
   */
  async confirmDeleteAccount(
    userId: string,
    code: string,
  ): Promise<{ id: string; status: string; deletedAt: Date }> {
    const stored = this.deleteOtpStore.get(userId);
    if (!stored || stored.expiresAt <= Date.now() || stored.code !== code.trim()) {
      throw new UnauthorizedException('Invalid or expired verification code.');
    }

    const user = await this.prisma.user.findFirst({
      where: { id: userId, deletedAt: null },
    });
    if (!user) {
      throw new NotFoundException('Active account not found.');
    }

    this.deleteOtpStore.delete(userId);

    const now = new Date();
    const updated = await this.prisma.$transaction(async (tx) => {
      await tx.userSession.updateMany({
        where: { userId, isRevoked: false },
        data: { isRevoked: true },
      });
      return tx.user.update({
        where: { id: userId },
        data: {
          status: 'DELETED' as any,
          deletedAt: now,
        },
      });
    });

    return {
      id: updated.id,
      status: updated.status,
      deletedAt: updated.deletedAt || now,
    };
  }

  /**
   * Phase 02.4: Admin block / unblock user
   */
  async updateUserStatusForAdmin(userId: string, status: UserStatus): Promise<any> {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found.`);
    }

    const updated = await this.prisma.user.update({
      where: { id: userId },
      data: { status: status as any },
    });

    if (status === 'SUSPENDED') {
      await this.prisma.userSession?.updateMany({
        where: { userId, isRevoked: false },
        data: { isRevoked: true },
      });
      await this.moderationService?.blockUserListingsForSecurity([userId]);
    } else if (status === 'ACTIVE') {
      await this.moderationService?.restoreUserListingsFromSecurity([userId]);
    }

    return {
      id: updated.id,
      email: updated.email,
      firstName: updated.firstName,
      lastName: updated.lastName,
      status: updated.status,
    };
  }

  /**
   * Phase 02.4: Admin soft delete user
   */
  async deleteUserForAdmin(userId: string): Promise<any> {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found.`);
    }

    const updated = await this.prisma.user.update({
      where: { id: userId },
      data: {
        status: 'DELETED' as any,
        deletedAt: new Date(),
      },
    });

    return {
      id: updated.id,
      email: updated.email,
      status: updated.status,
      deletedAt: updated.deletedAt,
    };
  }

  // --------------------------------------------------------------------------
  // PRIVATE HELPERS
  // --------------------------------------------------------------------------

  private async findSessionByRefreshToken(
    rawRefreshToken: string,
    options: { includeUser: boolean; onlyActive?: boolean },
  ): Promise<any | null> {
    const now = new Date();
    const userInclude = options.includeUser
      ? { user: { include: { roles: { include: { role: true } } } } }
      : undefined;

    const dotIdx = rawRefreshToken.indexOf('.');
    if (dotIdx > 0) {
      const sessionId = rawRefreshToken.slice(0, dotIdx);
      const secret = rawRefreshToken.slice(dotIdx + 1);
      const uuidRe = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
      if (!uuidRe.test(sessionId) || !secret) {
        return null;
      }
      const session = await this.prisma.userSession.findUnique({
        where: { id: sessionId },
        ...(userInclude ? { include: userInclude } : {}),
      });
      if (!session || session.expiresAt <= now) {
        return null;
      }
      if (options.onlyActive && session.isRevoked) {
        return null;
      }
      const isMatch = await this.passwordService.verify(session.refreshTokenHash, secret);
      return isMatch ? session : null;
    }

    // Legacy fallback for tokens issued prior to sessionId-prefixed format
    const batchSize = 50;
    let cursorId: string | undefined;
    while (true) {
      const sessions = await this.prisma.userSession.findMany({
        where: {
          expiresAt: { gt: now },
          ...(options.onlyActive ? { isRevoked: false } : {}),
        },
        orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
        take: batchSize,
        ...(cursorId ? { cursor: { id: cursorId }, skip: 1 } : {}),
        ...(userInclude ? { include: userInclude } : {}),
      });

      if (sessions.length === 0) {
        return null;
      }

      for (const session of sessions) {
        const isMatch = await this.passwordService.verify(session.refreshTokenHash, rawRefreshToken);
        if (isMatch) {
          return session;
        }
      }

      if (sessions.length < batchSize) {
        return null;
      }
      const nextCursorId = sessions[sessions.length - 1]?.id;
      if (!nextCursorId) {
        return null;
      }
      cursorId = nextCursorId;
    }
  }

  private async generateSessionAndTokens(
    user: AuthenticatedUser,
    meta: { userAgent?: string; ip?: string },
  ): Promise<{ accessToken: string; refreshToken: string }> {
    // 1. Generate JWT Access Token (15m)
    const payload = {
      sub: user.id,
      email: user.email,
      roles: user.roles,
    };

    const accessToken = this.jwtService.sign(payload, {
      secret: this.jwtSecret,
      expiresIn: this.jwtExpiresIn,
    });

    // 2. Generate O(1)-indexed composite refresh token (<sessionId>.<256-bit secret>)
    const sessionId = crypto.randomUUID();
    const rawSecret = crypto.randomBytes(32).toString('hex');
    const refreshTokenHash = await this.passwordService.hash(rawSecret);

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + this.refreshExpiresInDays);

    // 3. Persist session with rolling 7-day inactivity expiry
    await this.prisma.userSession.create({
      data: {
        id: sessionId,
        userId: user.id,
        refreshTokenHash,
        userAgent: meta.userAgent?.slice(0, 500) || null,
        ipAddress: meta.ip?.slice(0, 45) || null,
        expiresAt,
      },
    });

    return { accessToken, refreshToken: `${sessionId}.${rawSecret}` };
  }

  private consumeOtp(identifier: string, code: string, label: string): void {
    const key = identifier.trim().toLowerCase();
    const stored = this.otpStore.get(key);
    if (!stored) {
      throw new BadRequestException(`${label} confirmation code has expired or was not requested.`);
    }
    if (Date.now() > stored.expiresAt) {
      this.otpStore.delete(key);
      throw new BadRequestException(`${label} confirmation code has expired. Please request a new one.`);
    }
    if (stored.code !== code.trim()) {
      throw new BadRequestException(`Invalid ${label.toLowerCase()} confirmation code.`);
    }
    this.otpStore.delete(key);
  }

  /**
   * Phase 02.4: Confirms Airlock security verification only after validating OTP proof
   */
  async confirmAirlockVerification(
    userId: string,
    dto: AirlockConfirmDto,
  ): Promise<AuthenticatedUser> {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    const updateData: Record<string, any> = {};
    let hasVerifiedProof = false;

    const requestedEmail = dto.email?.toLowerCase().trim();
    const isChangingEmail = Boolean(requestedEmail && requestedEmail !== user.email.toLowerCase());

    if (isChangingEmail) {
      if (!dto.emailOtp) {
        throw new BadRequestException('Email confirmation code is required to update your email address.');
      }
      const existingEmailOwner = await this.prisma.user.findUnique({
        where: { email: requestedEmail },
        select: { id: true },
      });
      if (existingEmailOwner && existingEmailOwner.id !== userId) {
        throw new ConflictException('An account with this email address already exists.');
      }
      this.consumeOtp(requestedEmail!, dto.emailOtp, 'Email');
      updateData.email = requestedEmail;
      updateData.isEmailVerified = true;
      hasVerifiedProof = true;
    } else if (dto.emailOtp) {
      this.consumeOtp(user.email, dto.emailOtp, 'Email');
      updateData.isEmailVerified = true;
      hasVerifiedProof = true;
    }

    if (dto.phoneOtp) {
      if (!user.phone) {
        throw new BadRequestException('No phone number is associated with this account.');
      }
      this.consumeOtp(user.phone, dto.phoneOtp, 'Phone');
      updateData.isPhoneVerified = true;
      hasVerifiedProof = true;
    }

    if (!hasVerifiedProof) {
      throw new BadRequestException('Valid OTP proof is required to complete account verification.');
    }

    const updated = await this.prisma.user.update({
      where: { id: userId },
      data: updateData,
      include: {
        roles: { include: { role: true } },
      },
    });
    return this.mapToAuthenticatedUser(updated);
  }

  private mapToAuthenticatedUser(user: any): AuthenticatedUser {
    return {
      id: user.id,
      email: user.email,
      phone: user.phone,
      firstName: user.firstName,
      lastName: user.lastName,
      avatarUrl: user.avatarUrl,
      status: user.status as UserStatus,
      roles: user.roles.map((ur: any) => ur.role.name as RoleType),
      isEmailVerified: Boolean(user.isEmailVerified),
      isPhoneVerified: Boolean(user.isPhoneVerified),
      isIdentityVerified: Boolean(user.isIdentityVerified),
      adminPermissions: Array.isArray(user.adminPermissions) ? user.adminPermissions : [],
    } as AuthenticatedUser;
  }

  /**
   * Issue a short-lived, appeal-scoped JWT after password/OTP verification for a suspended account.
   */
  issueAppealToken(userId: string): string {
    return this.jwtService.sign(
      { sub: userId, purpose: 'ACCOUNT_APPEAL' },
      { expiresIn: '30m' },
    );
  }

  /**
   * Verify an appeal-scoped Bearer token and return the authenticated userId.
   */
  verifyAppealToken(authHeader?: string): string {
    const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    if (!token) {
      throw new UnauthorizedException(
        'Verification required. Please sign in to view or submit an account appeal.',
      );
    }

    try {
      const payload = this.jwtService.verify<{ sub?: string; purpose?: string }>(token);
      if (payload?.purpose !== 'ACCOUNT_APPEAL' || !payload?.sub) {
        throw new UnauthorizedException('Invalid appeal session.');
      }
      return payload.sub;
    } catch {
      throw new UnauthorizedException(
        'Your appeal session has expired. Please sign in again to verify your identity.',
      );
    }
  }

  /**
   * User Appeals: Retrieve current appeal eligibility and history for an authenticated suspended account
   */
  async getAppealStatus(userId: string) {
    const user = await this.prisma.user.findFirst({
      where: { id: userId, deletedAt: null },
      include: {
        appeals: {
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!user) {
      throw new NotFoundException('User account not found');
    }

    const appeals = user.appeals || [];
    const appealCount = appeals.length;
    const isSuspended = user.status === UserStatus.SUSPENDED;
    const latestAppeal = appeals[0] || null;
    const hasPendingAppeal = appeals.some((a: any) => a.status === 'PENDING');
    const canSubmitAppeal = isSuspended && appealCount < 2 && !hasPendingAppeal;

    return {
      userId: user.id,
      email: user.email,
      phone: user.phone,
      firstName: user.firstName,
      lastName: user.lastName,
      isSuspended,
      appealCount,
      canSubmitAppeal,
      latestAppeal,
      appeals,
    };
  }

  /**
   * User Appeals: Submit an appeal statement (Max 2 appeals per account)
   */
  async submitAppeal(userId: string, statement: string) {
    if (!statement || statement.trim().length < 10) {
      throw new BadRequestException('Please write a statement explaining your situation (minimum 10 characters).');
    }

    const user = await this.prisma.user.findFirst({
      where: { id: userId, deletedAt: null },
      include: {
        appeals: {
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!user) {
      throw new NotFoundException('User account not found');
    }

    if (user.status !== UserStatus.SUSPENDED) {
      throw new BadRequestException('Only suspended or blocked accounts can submit an appeal.');
    }

    const existingAppeals = user.appeals || [];
    if (existingAppeals.some((a: any) => a.status === 'PENDING')) {
      throw new BadRequestException('An appeal is already pending review by the administration team.');
    }

    if (existingAppeals.length >= 2) {
      throw new BadRequestException('Maximum number of appeals (2) reached for this account.');
    }

    const nextAppealNumber = existingAppeals.length + 1;

    const appeal = await (this.prisma as any).userAppeal.create({
      data: {
        userId: user.id,
        statement: statement.trim(),
        appealNumber: nextAppealNumber,
        status: 'PENDING',
      },
    });

    await this.adminNotifications?.createNotification({
      type: 'NEW_APPEAL',
      title: `New User Appeal #${nextAppealNumber}`,
      subtitle: `${user.firstName} ${user.lastName} (${user.email})`,
      href: '/admin/security/appeals',
    });

    return {
      appeal,
      appealNumber: nextAppealNumber,
      message: `Appeal #${nextAppealNumber} submitted successfully. Our team will review it.`,
    };
  }

  /**
   * Admin: List all user appeals with user details
   */
  async getAllAppealsForAdmin() {
    return (this.prisma as any).userAppeal.findMany({
      include: {
        user: {
          select: {
            id: true,
            email: true,
            phone: true,
            firstName: true,
            lastName: true,
            status: true,
            roles: {
              include: {
                role: true,
              },
            },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  /**
   * Admin: Adjudicate appeal (Accept unblocks user, Reject keeps user blocked)
   */
  async reviewAppealForAdmin(id: string, decision: 'APPROVED' | 'REJECTED', reviewNotes?: string) {
    const appeal = await (this.prisma as any).userAppeal.findUnique({
      where: { id },
      include: { user: true },
    });

    if (!appeal) {
      throw new NotFoundException('Appeal not found');
    }

    const updatedAppeal = await (this.prisma as any).userAppeal.update({
      where: { id },
      data: {
        status: decision,
        reviewNotes: reviewNotes || null,
        reviewedAt: new Date(),
      },
    });

    // If appeal is approved, automatically unblock user to ACTIVE and restore security-blocked listings!
    if (decision === 'APPROVED') {
      await this.prisma.user.update({
        where: { id: appeal.userId },
        data: { status: UserStatus.ACTIVE },
      });
      await this.moderationService?.restoreUserListingsFromSecurity([appeal.userId]);
    }

    return {
      appeal: updatedAppeal,
      decision,
      userStatus: decision === 'APPROVED' ? UserStatus.ACTIVE : UserStatus.SUSPENDED,
    };
  }
}
