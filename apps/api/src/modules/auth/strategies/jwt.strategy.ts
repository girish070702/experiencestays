import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../prisma/prisma.service';
import { JwtPayload, RoleType, UserStatus } from '@experiencestays/types';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor(
    private readonly prisma: PrismaService,
    private readonly configService?: ConfigService,
  ) {
    const jwtSecret =
      configService?.get<string>('JWT_ACCESS_SECRET') ||
      process.env.JWT_ACCESS_SECRET;

    if (!jwtSecret) {
      throw new Error(
        'FATAL: JWT_ACCESS_SECRET environment variable is required and must be configured.',
      );
    }

    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: jwtSecret,
    });
  }

  async validate(payload: JwtPayload & { purpose?: string }) {
    if (payload?.purpose === 'ACCOUNT_APPEAL') {
      throw new UnauthorizedException('Appeal-scoped tokens cannot access authenticated routes');
    }

    const user = await this.prisma.user.findUnique({
      where: { id: payload.sub },
      include: {
        roles: {
          include: { role: true },
        },
      },
    });

    if (!user || user.status !== UserStatus.ACTIVE || user.deletedAt) {
      throw new UnauthorizedException('User account is inactive or revoked');
    }

    const roles = user.roles.map((ur: { role: { name: string } }) => ur.role.name as RoleType);

    return {
      id: user.id,
      email: user.email,
      phone: user.phone,
      firstName: user.firstName,
      lastName: user.lastName,
      avatarUrl: user.avatarUrl,
      status: user.status as UserStatus,
      roles,
      adminPermissions: Array.isArray((user as any).adminPermissions)
        ? (user as any).adminPermissions
        : [],
    };
  }
}
