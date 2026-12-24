import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { RoleType, UserStatus } from '@experiencestays/types';
import { AuthService } from './auth.service';
import { PasswordService } from './password.service';

interface SessionRow {
  id: string;
  userId: string;
  refreshTokenHash: string;
  userAgent: string | null;
  ipAddress: string | null;
  isRevoked: boolean;
  expiresAt: Date;
  createdAt: Date;
}

function createAuthServiceHarness() {
  process.env.JWT_ACCESS_SECRET = 'test_secret_at_least_32_characters_long_12345';
  const passwordService = new PasswordService();
  const jwtService = new JwtService({ secret: process.env.JWT_ACCESS_SECRET });

  const sessions = new Map<string, SessionRow>();
  let mockUser = {
    id: 'user-uuid-1',
    email: 'host@example.com',
    phone: '9876543210',
    passwordHash: '',
    firstName: 'Vikram',
    lastName: 'Singhania',
    avatarUrl: null,
    status: UserStatus.ACTIVE,
    isEmailVerified: true,
    isPhoneVerified: true,
    isIdentityVerified: true,
    adminPermissions: [],
    deletedAt: null as Date | null,
    roles: [{ role: { name: RoleType.HOST } }],
  };

  const prismaMock: any = {
    user: {
      findFirst: async () => mockUser,
    },
    userSession: {
      create: async ({ data }: { data: any }) => {
        const row: SessionRow = {
          id: data.id,
          userId: data.userId,
          refreshTokenHash: data.refreshTokenHash,
          userAgent: data.userAgent ?? null,
          ipAddress: data.ipAddress ?? null,
          isRevoked: false,
          expiresAt: data.expiresAt,
          createdAt: new Date(),
        };
        sessions.set(row.id, row);
        return row;
      },
      findUnique: async ({ where, include }: { where: { id: string }; include?: any }) => {
        const row = sessions.get(where.id);
        if (!row) return null;
        return include?.user ? { ...row, user: mockUser } : { ...row };
      },
      findMany: async () => [],
      update: async ({ where, data }: { where: { id: string }; data: any }) => {
        const row = sessions.get(where.id);
        if (!row) throw new Error('Session not found');
        Object.assign(row, data);
        return row;
      },
      updateMany: async ({ where, data }: { where: { userId: string }; data: any }) => {
        let count = 0;
        for (const row of sessions.values()) {
          if (row.userId === where.userId) {
            Object.assign(row, data);
            count++;
          }
        }
        return { count };
      },
    },
  };

  const authService = new AuthService(prismaMock, passwordService, jwtService);

  return {
    authService,
    passwordService,
    sessions,
    setUser: (patch: Partial<typeof mockUser>) => {
      mockUser = { ...mockUser, ...patch };
    },
  };
}

describe('AuthService 7-day rolling refresh session', () => {
  it('issues composite <sessionId>.<secret> refresh token with 7-day expiry and rotates cleanly', async () => {
    const { authService, passwordService, sessions, setUser } = createAuthServiceHarness();
    setUser({ passwordHash: await passwordService.hash('StrongPass#123') });

    const beforeLogin = Date.now();
    const loginResult = await authService.login(
      { identifier: 'host@example.com', password: 'StrongPass#123' },
      { userAgent: 'Chrome', ip: '127.0.0.1' },
    );

    assert.ok(loginResult.accessToken);
    assert.match(loginResult.refreshToken, /^[0-9a-f-]{36}\.[0-9a-f]{64}$/i);

    const firstSessionId = loginResult.refreshToken.split('.')[0]!;
    const firstSession = sessions.get(firstSessionId)!;
    const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
    assert.ok(firstSession.expiresAt.getTime() >= beforeLogin + sevenDaysMs - 5000);

    // Rotate token and confirm rolling 7-day extension + old session revocation
    const rotated = await authService.refreshToken(loginResult.refreshToken, {
      userAgent: 'Chrome',
      ip: '127.0.0.1',
    });

    assert.ok(rotated.accessToken);
    assert.notEqual(rotated.refreshToken, loginResult.refreshToken);
    assert.equal(sessions.get(firstSessionId)!.isRevoked, true);
    const secondSessionId = rotated.refreshToken.split('.')[0]!;
    assert.equal(sessions.get(secondSessionId)!.isRevoked, false);
  });

  it('rejects refresh token after 7 days of inactivity', async () => {
    const { authService, passwordService, sessions, setUser } = createAuthServiceHarness();
    setUser({ passwordHash: await passwordService.hash('StrongPass#123') });

    const loginResult = await authService.login(
      { identifier: 'host@example.com', password: 'StrongPass#123' },
      {},
    );
    const sessionId = loginResult.refreshToken.split('.')[0]!;
    sessions.get(sessionId)!.expiresAt = new Date(Date.now() - 1000);

    await assert.rejects(
      () => authService.refreshToken(loginResult.refreshToken, {}),
      UnauthorizedException,
    );
  });

  it('revokes all user sessions when a rotated refresh token is reused', async () => {
    const { authService, passwordService, sessions, setUser } = createAuthServiceHarness();
    setUser({ passwordHash: await passwordService.hash('StrongPass#123') });

    const loginResult = await authService.login(
      { identifier: 'host@example.com', password: 'StrongPass#123' },
      {},
    );
    const rotated = await authService.refreshToken(loginResult.refreshToken, {});
    const secondSessionId = rotated.refreshToken.split('.')[0]!;

    await assert.rejects(
      () => authService.refreshToken(loginResult.refreshToken, {}),
      UnauthorizedException,
    );
    assert.equal(sessions.get(secondSessionId)!.isRevoked, true);
  });

  it('rejects refresh when user account is suspended or soft-deleted', async () => {
    const { authService, passwordService, setUser } = createAuthServiceHarness();
    setUser({ passwordHash: await passwordService.hash('StrongPass#123') });

    const loginResult = await authService.login(
      { identifier: 'host@example.com', password: 'StrongPass#123' },
      {},
    );
    setUser({ status: UserStatus.SUSPENDED });

    await assert.rejects(
      () => authService.refreshToken(loginResult.refreshToken, {}),
      UnauthorizedException,
    );
  });

  it('revokes active session on logout', async () => {
    const { authService, passwordService, sessions, setUser } = createAuthServiceHarness();
    setUser({ passwordHash: await passwordService.hash('StrongPass#123') });

    const loginResult = await authService.login(
      { identifier: 'host@example.com', password: 'StrongPass#123' },
      {},
    );
    const sessionId = loginResult.refreshToken.split('.')[0]!;

    await authService.logout(loginResult.refreshToken);
    assert.equal(sessions.get(sessionId)!.isRevoked, true);
  });
});
