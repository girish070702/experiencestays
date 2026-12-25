import {
  BadRequestException,
  Inject,
  Injectable,
  Logger,
  NotFoundException,
  Optional,
  UnauthorizedException,
} from '@nestjs/common';
import * as argon2 from 'argon2';
import * as dns from 'dns/promises';
import * as net from 'net';
import { PrismaService } from '../prisma/prisma.service';
import { AdminNotificationsService } from '../admin-notifications/admin-notifications.service';
import {
  ALLOWED_MEDIA_FOLDERS,
  MEDIA_STORAGE_PROVIDER,
  MediaFolder,
  MediaStorageProvider,
} from '../media/media-storage.interface';
import { analyzeImageBuffer, hammingDistanceHex } from './image-forensics.util';

export interface EvaluationOutcome {
  applicationId: string;
  passed: boolean;
  moderationTier: number;
  reasons: string[];
  strikeCount?: number;
  accountBanned?: boolean;
  ipBlocked?: boolean;
}

const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;
const DUPLICATE_HAMMING_THRESHOLD = 6; // >= 90% structural similarity

@Injectable()
export class ModerationService {
  private readonly logger = new Logger(ModerationService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly adminNotifications: AdminNotificationsService,
    @Optional()
    @Inject(MEDIA_STORAGE_PROVIDER)
    private readonly storageProvider?: MediaStorageProvider,
  ) {}

  async isIpBlocked(ipAddress: string): Promise<boolean> {
    if (!ipAddress) return false;
    const record = await this.prisma.blockedIp.findUnique({
      where: { ipAddress },
    });
    if (!record) return false;
    const blocked = record.isPermanent
      ? true
      : record.expiresAt
        ? record.expiresAt > new Date()
        : false;
    if (blocked) {
      await this.banAccountsOnIp(ipAddress);
    }
    return blocked;
  }

  async banAccountsOnIp(ipAddress: string, extraUserId?: string | null) {
    if (!ipAddress) return;
    const isLoopback = ['::1', '127.0.0.1', '::ffff:127.0.0.1'].includes(ipAddress);
    const ipVariants = isLoopback ? ['::1', '127.0.0.1', '::ffff:127.0.0.1'] : [ipAddress];

    const [modLogs, sessions, apps] = await Promise.all([
      this.prisma.listingModerationLog.findMany({
        where: { clientIp: { in: ipVariants }, userId: { not: null } },
        select: { userId: true },
      }),
      this.prisma.userSession.findMany({
        where: { ipAddress: { in: ipVariants } },
        select: { userId: true },
      }),
      this.prisma.hostApplication.findMany({
        where: { submittedIp: { in: ipVariants }, userId: { not: null } },
        select: { userId: true },
      }),
    ]);

    const affectedUserIds = Array.from(
      new Set([
        ...(extraUserId ? [extraUserId] : []),
        ...modLogs.map((l) => l.userId).filter((id): id is string => Boolean(id)),
        ...sessions.map((s) => s.userId),
        ...apps.map((a) => a.userId).filter((id): id is string => Boolean(id)),
      ]),
    );

    if (affectedUserIds.length > 0) {
      await this.prisma.user.updateMany({
        where: {
          id: { in: affectedUserIds },
          status: 'ACTIVE',
          roles: { none: { role: { name: 'SUPER_ADMIN' } } },
          adminPermissions: { equals: null as any },
        },
        data: { status: 'SUSPENDED' },
      });
    }
  }

  async listBlockedIps() {
    const ips = await this.prisma.blockedIp.findMany({
      orderBy: { createdAt: 'desc' },
      take: 100,
    });

    const enriched = await Promise.all(
      ips.map(async (ip) => {
        const [logs, sessions, applications] = await Promise.all([
          this.prisma.listingModerationLog.findMany({
            where: { clientIp: ip.ipAddress },
            select: { userId: true, applicationId: true },
          }),
          this.prisma.userSession.findMany({
            where: { ipAddress: ip.ipAddress },
            select: { userId: true },
          }),
          this.prisma.hostApplication.findMany({
            where: { submittedIp: ip.ipAddress },
            select: { id: true, userId: true },
          }),
        ]);
        const uniqueAccounts = new Set([
          ...logs.map((l) => l.userId).filter(Boolean),
          ...sessions.map((s) => s.userId).filter(Boolean),
          ...applications.map((a) => a.userId).filter(Boolean),
        ]);
        const uniqueListings = new Set([
          ...logs.map((l) => l.applicationId).filter(Boolean),
          ...applications.map((a) => a.id).filter(Boolean),
        ]);
        return {
          ...ip,
          accountsCount: uniqueAccounts.size,
          listingsCount: uniqueListings.size,
        };
      }),
    );

    return enriched;
  }

  public static readonly SECURITY_BLOCK_REASON =
    'Listing removed due to account/IP security block';

  async blockUserListingsForSecurity(userIds: string[]): Promise<void> {
    if (userIds.length === 0) return;
    const now = new Date();
    await this.prisma.hostApplication.updateMany({
      where: { userId: { in: userIds }, status: 'APPROVED' },
      data: {
        status: 'REJECTED',
        preBlockStatus: 'APPROVED',
        rejectionReason: ModerationService.SECURITY_BLOCK_REASON,
        reviewedAt: now,
      },
    });
    await this.prisma.hostApplication.updateMany({
      where: { userId: { in: userIds }, status: 'PENDING_REVIEW' },
      data: {
        status: 'REJECTED',
        preBlockStatus: 'PENDING_REVIEW',
        rejectionReason: ModerationService.SECURITY_BLOCK_REASON,
        reviewedAt: now,
      },
    });
  }

  async restoreUserListingsFromSecurity(userIds: string[]): Promise<void> {
    if (userIds.length === 0) return;
    await this.prisma.hostApplication.updateMany({
      where: {
        userId: { in: userIds },
        status: 'REJECTED',
        rejectionReason: ModerationService.SECURITY_BLOCK_REASON,
        OR: [
          { preBlockStatus: 'APPROVED' },
          { preBlockStatus: null, reviewedBy: { not: null } },
        ],
      },
      data: {
        status: 'APPROVED',
        preBlockStatus: null,
        rejectionReason: null,
      },
    });
    await this.prisma.hostApplication.updateMany({
      where: {
        userId: { in: userIds },
        status: 'REJECTED',
        rejectionReason: ModerationService.SECURITY_BLOCK_REASON,
        OR: [
          { preBlockStatus: 'PENDING_REVIEW' },
          { preBlockStatus: null, reviewedBy: null },
        ],
      },
      data: {
        status: 'PENDING_REVIEW',
        preBlockStatus: null,
        rejectionReason: null,
      },
    });
    await this.prisma.hostFraudStrike?.updateMany({
      where: { userId: { in: userIds }, OR: [{ isBanned: true }, { strikeCount: { gt: 0 } }] },
      data: {
        strikeCount: 0,
        isBanned: false,
        lastWarningType: null,
        bannedAt: null,
        banReason: null,
      },
    });
  }

  async unblockIp(id: string, adminUserId: string, password: string) {
    if (!password?.trim() || !adminUserId) {
      throw new UnauthorizedException('Admin password is required.');
    }
    const admin = await this.prisma.user.findUnique({
      where: { id: adminUserId },
      select: { passwordHash: true },
    });
    if (!admin?.passwordHash || !(await argon2.verify(admin.passwordHash, password))) {
      throw new UnauthorizedException('Invalid admin password.');
    }
    const existing = await this.prisma.blockedIp.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException('Blocked IP record not found.');
    }
    const ipLogs = await this.prisma.listingModerationLog.findMany({
      where: { clientIp: existing.ipAddress, userId: { not: null } },
      select: { userId: true },
      distinct: ['userId'],
    });
    const userIds = ipLogs.map((l) => l.userId).filter((uid): uid is string => Boolean(uid));
    if (userIds.length > 0) {
      await this.prisma.user.updateMany({
        where: { id: { in: userIds }, status: 'SUSPENDED' },
        data: { status: 'ACTIVE' },
      });
      await this.restoreUserListingsFromSecurity(userIds);
    }

    await this.prisma.blockedIp.delete({ where: { id } });
    await this.prisma.listingModerationLog.deleteMany({
      where: { clientIp: existing.ipAddress },
    });
    return { unblocked: true, id, ipAddress: existing.ipAddress };
  }

  async evaluateListingImages(
    applicationId: string,
    userId: string | null,
    imageUrls: string[],
    clientIp: string | null,
  ): Promise<EvaluationOutcome> {
    const reasons: string[] = [];

    for (const url of imageUrls) {
      const buf = await this.fetchImageBuffer(url);
      if (!buf) {
        reasons.push(`Unreachable or broken image: ${url}`);
        continue;
      }

      const forensics = analyzeImageBuffer(buf);
      if (forensics.isBroken) {
        reasons.push(`Corrupted or invalid image format: ${url}`);
      }
      const sightengineScore = await this.checkSightengineAiGenerated(url);
      const isAiDetected = forensics.isAiGenerated || (sightengineScore !== null && sightengineScore >= 0.75);
      if (isAiDetected) {
        const signalDetail = forensics.aiSignals.length
          ? forensics.aiSignals.join(', ')
          : `sightengine_genai=${sightengineScore?.toFixed(2)}`;
        reasons.push(`AI-generated image detected (${signalDetail}): ${url}`);
      }

      const duplicate = await this.findCrossHostDuplicate(
        forensics.sha256Hash,
        forensics.perceptualHash,
        userId,
        applicationId,
      );
      if (duplicate) {
        reasons.push(`Duplicate image already used on another listing: ${url}`);
      }

      await this.prisma.listingImageFingerprint.create({
        data: {
          applicationId,
          userId,
          imageUrl: url,
          sha256Hash: forensics.sha256Hash,
          perceptualHash: forensics.perceptualHash,
          isAiGenerated: isAiDetected,
          isBroken: forensics.isBroken,
        },
      });
    }

    if (reasons.length > 0) {
      return this.handleFraudViolation(applicationId, userId, clientIp, reasons);
    }

    await this.prisma.hostApplication.update({
      where: { id: applicationId },
      data: { moderationTier: 2, submittedIp: clientIp },
    });

    await this.prisma.listingModerationLog.create({
      data: {
        applicationId,
        userId,
        clientIp,
        tier: 1,
        action: 'AUTO_PASS',
        reason: 'Passed automated image forensics; queued for Super Admin Review #1 (Tier 2).',
      },
    });

    return { applicationId, passed: true, moderationTier: 2, reasons: [] };
  }

  async approveTier(applicationId: string, adminId: string, tier: 2 | 3) {
    const app = await this.prisma.hostApplication.findUnique({
      where: { id: applicationId },
    });
    if (!app) {
      throw new NotFoundException('Host application not found.');
    }
    if (app.autoBlockedAt) {
      throw new BadRequestException('Cannot approve an auto-blocked listing.');
    }
    if (app.moderationTier !== tier) {
      throw new BadRequestException(
        `Application is at Tier ${app.moderationTier}; expected Tier ${tier}.`,
      );
    }

    const now = new Date();
    const isFinal = tier === 3;

    const updated = await this.prisma.hostApplication.update({
      where: { id: applicationId },
      data: isFinal
        ? {
            moderationTier: 4,
            status: 'APPROVED',
            tier3ApprovedBy: adminId,
            tier3ApprovedAt: now,
            reviewedBy: adminId,
            reviewedAt: now,
          }
        : {
            moderationTier: 3,
            tier2ApprovedBy: adminId,
            tier2ApprovedAt: now,
          },
    });

    await this.prisma.listingModerationLog.create({
      data: {
        applicationId,
        userId: app.userId,
        clientIp: app.submittedIp,
        tier,
        action: isFinal ? 'TIER3_APPROVED' : 'TIER2_APPROVED',
        reason: isFinal
          ? 'Final Super Admin approval (#2) completed; listing is now LIVE.'
          : 'Super Admin approval (#1) completed; queued for final approval (Tier 3).',
      },
    });

    return updated;
  }

  private async handleFraudViolation(
    applicationId: string,
    userId: string | null,
    clientIp: string | null,
    reasons: string[],
  ): Promise<EvaluationOutcome> {
    const combinedReason = reasons.join('; ');
    const userFacingReason = reasons.some((r) => r.includes('AI-generated'))
      ? 'Rejected By System Due to Ai Generation Detected'
      : reasons.some((r) => r.includes('Duplicate'))
        ? 'Rejected By System Due to Duplicate Images Detected'
        : 'Rejected By System Due to Invalid or Broken Images Detected';

    await this.prisma.hostApplication.update({
      where: { id: applicationId },
      data: {
        status: 'PENDING_REVIEW',
        systemStatus: 'REJECTED_BY_SYSTEM',
        systemCheckedAt: new Date(),
        autoBlockReason: userFacingReason,
        rejectionReason: userFacingReason,
        submittedIp: clientIp,
      },
    });

    await this.prisma.listingModerationLog.create({
      data: {
        applicationId,
        userId,
        clientIp,
        tier: 1,
        action: 'AUTO_BLOCKED',
        reason: combinedReason,
      },
    });

    let strikeCount = 0;
    let accountBanned = false;

    if (userId) {
      const existing = await this.prisma.hostFraudStrike.findUnique({ where: { userId } });
      strikeCount = (existing?.strikeCount ?? 0) + 1;
      accountBanned = strikeCount >= 2;
      const warningType = accountBanned ? 'WARNING_2_BAN' : 'WARNING_1';

      await this.prisma.hostFraudStrike.upsert({
        where: { userId },
        create: {
          userId,
          strikeCount,
          lastWarningType: warningType,
          isBanned: accountBanned,
          bannedAt: accountBanned ? new Date() : null,
          banReason: accountBanned ? combinedReason : null,
        },
        update: {
          strikeCount,
          lastWarningType: warningType,
          isBanned: accountBanned,
          bannedAt: accountBanned ? new Date() : undefined,
          banReason: accountBanned ? combinedReason : undefined,
        },
      });

      if (accountBanned) {
        await this.prisma.user.updateMany({
          where: {
            id: userId,
            roles: { none: { role: { name: 'SUPER_ADMIN' } } },
            adminPermissions: { equals: null as any },
          },
          data: { status: 'SUSPENDED' },
        });
      }

      this.logger.warn(
        `[FRAUD_EMAIL:${warningType}] userId=${userId} strikes=${strikeCount} reason="${combinedReason}"`,
      );
    }

    let ipBlocked = false;
    if (clientIp && userId) {
      const sevenDaysAgo = new Date(Date.now() - SEVEN_DAYS_MS);
      const otherAccountAbuse = await this.prisma.listingModerationLog.findFirst({
        where: {
          clientIp,
          action: 'AUTO_BLOCKED',
          createdAt: { gte: sevenDaysAgo },
          applicationId: { not: applicationId },
          AND: [{ userId: { not: null } }, { userId: { not: userId } }],
        },
      });

      if (otherAccountAbuse) {
        ipBlocked = true;
        await this.prisma.blockedIp.upsert({
          where: { ipAddress: clientIp },
          create: {
            ipAddress: clientIp,
            reason: 'Repeated fake listing uploads across multiple accounts within 7 days.',
            isPermanent: true,
          },
          update: {
            reason: 'Repeated fake listing uploads across multiple accounts within 7 days.',
            isPermanent: true,
          },
        });

        await this.adminNotifications.createNotification({
          type: 'NEW_BLOCKED_IP',
          title: `IP Blocked: ${clientIp}`,
          subtitle: 'Repeated fake listing uploads across multiple accounts within 7 days.',
          href: '/admin/security/blocked-ips',
        });

        // Ban all existing accounts associated with this blocked IP
        const [modLogs, sessions] = await Promise.all([
          this.prisma.listingModerationLog.findMany({
            where: { clientIp, userId: { not: null } },
            select: { userId: true },
          }),
          this.prisma.userSession.findMany({
            where: { ipAddress: clientIp },
            select: { userId: true },
          }),
        ]);
        const affectedUserIds = Array.from(
          new Set([
            ...(userId ? [userId] : []),
            ...modLogs.map((l) => l.userId).filter((id): id is string => Boolean(id)),
            ...sessions.map((s) => s.userId),
          ]),
        );
        if (affectedUserIds.length > 0) {
          await this.prisma.user.updateMany({
            where: {
              id: { in: affectedUserIds },
              roles: { none: { role: { name: 'SUPER_ADMIN' } } },
              adminPermissions: { equals: null as any },
            },
            data: { status: 'SUSPENDED' },
          });
        }
      }
    }

    return {
      applicationId,
      passed: false,
      moderationTier: 1,
      reasons,
      strikeCount,
      accountBanned,
      ipBlocked,
    };
  }

  private async findCrossHostDuplicate(
    sha256Hash: string,
    perceptualHash: string,
    userId: string | null,
    applicationId: string,
  ): Promise<boolean> {
    const exact = await this.prisma.listingImageFingerprint.findFirst({
      where: {
        sha256Hash,
        applicationId: { not: applicationId },
        ...(userId ? { userId: { not: userId } } : {}),
      },
    });
    if (exact) return true;

    const recent = await this.prisma.listingImageFingerprint.findMany({
      where: {
        applicationId: { not: applicationId },
        ...(userId ? { userId: { not: userId } } : {}),
      },
      select: { perceptualHash: true },
      take: 200,
      orderBy: { createdAt: 'desc' },
    });

    return recent.some(
      (item) => hammingDistanceHex(item.perceptualHash, perceptualHash) <= DUPLICATE_HAMMING_THRESHOLD,
    );
  }

  private async checkSightengineAiGenerated(imageUrl: string): Promise<number | null> {
    const apiUser = process.env.SIGHTENGINE_API_USER;
    const apiSecret = process.env.SIGHTENGINE_API_SECRET;
    if (!apiUser || !apiSecret) return null;

    try {
      const params = new URLSearchParams({
        url: imageUrl,
        models: 'genai',
        api_user: apiUser,
        api_secret: apiSecret,
      });
      const res = await fetch(`https://api.sightengine.com/1.0/check.json?${params.toString()}`, {
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) return null;
      const json = (await res.json()) as { type?: { ai_generated?: number } };
      return typeof json?.type?.ai_generated === 'number' ? json.type.ai_generated : null;
    } catch {
      return null;
    }
  }

  private isPrivateOrReservedIp(ip: string): boolean {
    const normalized = ip.toLowerCase().replace(/^::ffff:/, '');
    if (net.isIPv4(normalized)) {
      const [a = -1, b = -1] = normalized.split('.').map(Number);
      if (a < 0 || b < 0) return true;
      if (a === 0 || a === 10 || a === 127) return true;
      if (a === 169 && b === 254) return true;
      if (a === 172 && b >= 16 && b <= 31) return true;
      if (a === 192 && b === 168) return true;
      if (a === 100 && b >= 64 && b <= 127) return true;
      if (a >= 224) return true;
      return false;
    }
    if (net.isIPv6(ip)) {
      const lower = ip.toLowerCase();
      if (lower === '::' || lower === '::1') return true;
      if (lower.startsWith('fc') || lower.startsWith('fd')) return true;
      if (lower.startsWith('fe8') || lower.startsWith('fe9') || lower.startsWith('fea') || lower.startsWith('feb')) {
        return true;
      }
      return false;
    }
    return true;
  }

  private async validatePublicImageUrl(rawUrl: string): Promise<URL | null> {
    let parsed: URL;
    try {
      parsed = new URL(rawUrl);
    } catch {
      return null;
    }
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    const hostname = parsed.hostname.toLowerCase();
    if (!hostname || hostname === 'localhost' || hostname.endsWith('.local') || hostname === 'metadata.google.internal') {
      return null;
    }
    if (net.isIP(hostname)) {
      return this.isPrivateOrReservedIp(hostname) ? null : parsed;
    }
    try {
      const records = await dns.lookup(hostname, { all: true });
      if (!records.length || records.some((r) => this.isPrivateOrReservedIp(r.address))) {
        return null;
      }
      return parsed;
    } catch {
      return null;
    }
  }

  private extractLocalMediaPath(
    rawUrl: string,
  ): { folder: MediaFolder; filename: string } | null {
    try {
      const parsed = rawUrl.startsWith('/')
        ? new URL(rawUrl, 'http://localhost')
        : new URL(rawUrl);
      const match = parsed.pathname.match(
        /^\/api\/v1\/media\/public\/([^/]+)\/([^/]+)$/,
      );
      if (!match) return null;
      const folder = match[1] as MediaFolder;
      const filename = match[2];
      if (!folder || !filename || !ALLOWED_MEDIA_FOLDERS.includes(folder)) {
        return null;
      }
      return { folder, filename };
    } catch {
      return null;
    }
  }

  private async fetchImageBuffer(url: string): Promise<Buffer | null> {
    try {
      const localMedia = this.extractLocalMediaPath(url);
      if (localMedia && this.storageProvider?.readPublicImage) {
        const stored = await this.storageProvider.readPublicImage(
          localMedia.folder,
          localMedia.filename,
        );
        if (stored) {
          return stored.buffer;
        }
      }

      const safeUrl = await this.validatePublicImageUrl(url);
      if (!safeUrl) return null;
      const res = await fetch(safeUrl.toString(), {
        signal: AbortSignal.timeout(5000),
        redirect: 'error',
      });
      if (!res.ok) return null;
      const arr = await res.arrayBuffer();
      return Buffer.from(arr);
    } catch {
      return null;
    }
  }
}
