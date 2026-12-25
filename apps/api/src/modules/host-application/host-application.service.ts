import {
  Injectable,
  BadRequestException,
  ForbiddenException,
  NotFoundException,
  InternalServerErrorException,
  UnauthorizedException,
} from '@nestjs/common';
import { FAKE_ADDRESS_REASON, verifyAddressMatch } from './address-verification.helper';
import * as argon2 from 'argon2';
import * as crypto from 'crypto';
import { Prisma } from '@experiencestays/database';
import { PrismaService } from '../prisma/prisma.service';
import { AdminNotificationsService } from '../admin-notifications/admin-notifications.service';
import { ModerationService } from '../moderation/moderation.service';
import { SubmitHostApplicationDto } from './dto/submit-host-application.dto';
import {
  SAFETY_DISCLOSURE_BOOL_KEYS,
  SAFETY_DISCLOSURE_TEXT_KEYS,
} from './dto/guest-safety-editor.dto';
import {
  ALLOWED_BED_KEYS,
  ALLOWED_DISCOUNT_KEYS,
  HostDiscountsPayload,
  SleepingRoomPayload,
  UpdateHostEditorDto,
} from './dto/update-host-editor.dto';

const MAX_APPLICATION_NUMBER_RETRIES = 10;

@Injectable()
export class HostApplicationService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly adminNotifications: AdminNotificationsService,
    private readonly moderationService: ModerationService,
  ) { }

  private async blockUserListingsForSecurity(userIds: string[]) {
    if (userIds.length === 0) return;
    await this.moderationService.blockUserListingsForSecurity(userIds);
  }

  private generateApplicationNumber(): string {
    const today = new Date();
    const dateStr = today.toISOString().slice(0, 10).replace(/-/g, '');
    const randomSuffix = crypto.randomBytes(4).toString('hex').toUpperCase();
    return `EXP-${dateStr}-${randomSuffix}`;
  }

  async getListingControls(): Promise<{ instantBookEnabled: boolean; updatedAt: Date | null }> {
    const record = await this.prisma.platformSetting?.findUnique({
      where: { key: 'listing_controls' },
    });
    const valueObj =
      record?.value && typeof record.value === 'object' && !Array.isArray(record.value)
        ? (record.value as Record<string, unknown>)
        : {};
    const instantBookEnabled =
      typeof valueObj.instantBookEnabled === 'boolean' ? valueObj.instantBookEnabled : true;
    return {
      instantBookEnabled,
      updatedAt: record?.updatedAt ?? null,
    };
  }

  async updateListingControls(
    adminUserId: string,
    instantBookEnabled: boolean,
  ): Promise<{ instantBookEnabled: boolean; updatedAt: Date }> {
    const updated = await this.prisma.platformSetting.upsert({
      where: { key: 'listing_controls' },
      create: {
        key: 'listing_controls',
        value: { instantBookEnabled } as unknown as Prisma.InputJsonValue,
        updatedBy: adminUserId,
      },
      update: {
        value: { instantBookEnabled } as unknown as Prisma.InputJsonValue,
        updatedBy: adminUserId,
      },
    });
    return {
      instantBookEnabled,
      updatedAt: updated.updatedAt,
    };
  }

  private normalizeBookingType(
    value?: string | null,
  ): 'INSTANT_BOOK' | 'INSTANT_TRACK_RECORD' | 'MANUAL_REVIEW' {
    if (value === 'INSTANT' || value === 'INSTANT_BOOK') return 'INSTANT_BOOK';
    if (value === 'INSTANT_TRACK_RECORD') return 'INSTANT_TRACK_RECORD';
    return 'MANUAL_REVIEW';
  }

  private sanitizePreBookingMessage(raw: string): string | null {
    return this.sanitizeTextField(raw, 400);
  }

  private sanitizeTextField(raw: string, maxLen: number): string | null {
    const clean = raw.replace(/<[^>]*>/g, '').trim().slice(0, maxLen);
    return clean.length > 0 ? clean : null;
  }

  private sanitizeAmenityIds(raw: string[]): string[] {
    const seen = new Set<string>();
    const out: string[] = [];
    for (const item of raw) {
      if (typeof item !== 'string') continue;
      const clean = item
        .replace(/<[^>]*>/g, '')
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9_]+/g, '_')
        .replace(/^_+|_+$/g, '')
        .slice(0, 64);
      if (!clean || seen.has(clean)) continue;
      seen.add(clean);
      out.push(clean);
      if (out.length >= 200) break;
    }
    return out;
  }

  private sanitizeAccessibilityFeatures(raw: string[]): string[] {
    const allowed = new Set<string>([
      'disabled_parking_spot',
      'lit_path_to_entrance',
      'step_free_access',
      'wide_entrance_32in',
      'pool_or_hot_tub_hoist',
      'ceiling_or_mobile_hoist',
    ]);
    const seen = new Set<string>();
    const out: string[] = [];
    for (const item of raw) {
      if (typeof item !== 'string') continue;
      const clean = item.trim();
      if (!allowed.has(clean) || seen.has(clean)) continue;
      seen.add(clean);
      out.push(clean);
    }
    return out;
  }

  private sanitizeScenicViews(raw: string[]): string[] {
    const seen = new Set<string>();
    const out: string[] = [];
    for (const item of raw) {
      if (typeof item !== 'string') continue;
      const clean = item.trim();
      if (!clean || seen.has(clean)) continue;
      seen.add(clean);
      out.push(clean);
      if (out.length >= 21) break;
    }
    return out;
  }

  private sanitizePublicAddressParts(raw: Record<string, unknown>): Record<string, string> {
    const keys = [
      'flatHouse',
      'streetAddress',
      'landmark',
      'locality',
      'city',
      'state',
      'postalCode',
    ];
    const clean: Record<string, string> = {};
    for (const k of keys) {
      const val = raw[k];
      if (typeof val === 'string') {
        const trimmed = val.replace(/<[^>]*>/g, '').trim().slice(0, 200);
        if (trimmed) clean[k] = trimmed;
      }
    }
    return clean;
  }

  private normalizeAdvanceNotice(value?: string | null): string {
    const allowed = new Set(['SAME_DAY', '1_DAY', '2_DAYS', '3_DAYS', '7_DAYS']);
    return value && allowed.has(value) ? value : 'SAME_DAY';
  }

  private sanitizeCustomMinNightsByDay(
    raw: Record<string, number | null> | undefined,
    maxNights: number,
  ): Record<string, number> {
    if (!raw || typeof raw !== 'object') return {};
    const allowed = new Set([
      'sunday',
      'monday',
      'tuesday',
      'wednesday',
      'thursday',
      'friday',
      'saturday',
    ]);
    const clean: Record<string, number> = {};
    for (const [day, nights] of Object.entries(raw)) {
      if (!allowed.has(day) || nights === null || nights === undefined) continue;
      if (!Number.isInteger(nights) || nights < 1 || nights > 365) {
        throw new BadRequestException(`Invalid minimum nights for ${day}.`);
      }
      if (nights > maxNights) {
        throw new BadRequestException(
          `Minimum nights for ${day} (${nights}) cannot exceed maximum nights (${maxNights}).`,
        );
      }
      clean[day] = nights;
    }
    return clean;
  }

  private sanitizeHouseRules(raw: Record<string, unknown>): Record<string, unknown> {
    const out: Record<string, unknown> = {};
    const boolKeys = [
      'petsAllowed',
      'eventsAllowed',
      'commercialPhotographyAllowed',
      'lockUpRequired',
    ];
    for (const k of boolKeys) {
      if (raw[k] === null || typeof raw[k] === 'boolean') out[k] = raw[k];
    }
    if (
      raw.smokingPolicy === null ||
      raw.smokingPolicy === 'NOT_ALLOWED' ||
      raw.smokingPolicy === 'ALLOWED' ||
      raw.smokingPolicy === 'OUTDOORS_ONLY'
    ) {
      out.smokingPolicy = raw.smokingPolicy;
    }
    for (const tk of ['quietHoursStart', 'quietHoursEnd'] as const) {
      if (raw[tk] === null) out[tk] = null;
      else if (typeof raw[tk] === 'string' && raw[tk].trim()) {
        out[tk] = raw[tk].trim().slice(0, 20);
      }
    }
    for (const sk of ['lockUpInstructions', 'duringStay', 'beforeCheckout', 'finesDetails'] as const) {
      if (raw[sk] === null) out[sk] = null;
      else if (typeof raw[sk] === 'string') {
        out[sk] = this.sanitizeTextField(raw[sk], 500);
      }
    }
    return out;
  }

  private normalizePhotos(raw: unknown): Array<{ url: string; isCover: boolean; orderIndex: number }> {
    if (!Array.isArray(raw)) return [];
    const items = raw
      .map((entry, idx) => {
        if (typeof entry === 'string') {
          const url = entry.trim();
          return url ? { url, isCover: idx === 0, orderIndex: idx } : null;
        }
        if (entry && typeof entry === 'object' && typeof (entry as any).url === 'string') {
          const url = (entry as any).url.trim();
          return url
            ? {
                url,
                isCover: Boolean((entry as any).isCover),
                orderIndex: Number.isFinite(Number((entry as any).orderIndex))
                  ? Number((entry as any).orderIndex)
                  : idx,
              }
            : null;
        }
        return null;
      })
      .filter((x): x is { url: string; isCover: boolean; orderIndex: number } => x !== null);
    if (items[0] && !items.some((p) => p.isCover)) {
      items[0].isCover = true;
    }
    return items;
  }

  private sanitizeSafetyDisclosures(raw: Record<string, unknown>): Record<string, unknown> {
    const out: Record<string, unknown> = {};
    for (const k of SAFETY_DISCLOSURE_BOOL_KEYS) {
      if (raw[k] === null || typeof raw[k] === 'boolean') {
        out[k] = raw[k];
      }
    }
    for (const tk of SAFETY_DISCLOSURE_TEXT_KEYS) {
      if (raw[tk] === null) out[tk] = null;
      else if (typeof raw[tk] === 'string') {
        out[tk] = this.sanitizeTextField(raw[tk], 500);
      }
    }
    return out;
  }

  private serializeApplication(app: any) {
    if (!app) return null;
    return {
      ...app,
      photos: this.normalizePhotos(app.photos),
      bookingType: this.normalizeBookingType(app.bookingType),
      preBookingMessage: app.preBookingMessage ?? '',
      minNights: app.minNights ?? 1,
      maxNights: app.maxNights ?? 365,
      allowLongerStays: Boolean(app.allowLongerStays),
      advanceNotice: this.normalizeAdvanceNotice(app.advanceNotice),
      allowSameDayRequests: Boolean(app.allowSameDayRequests),
      sameDayCutoffTime: app.sameDayCutoffTime || '12:00 am',
      customMinNightsByDay: app.customMinNightsByDay ?? {},
      guestCapacity: app.guestCapacity ?? 1,
      propertyDescription: app.propertyDescription ?? '',
      propertyDetailsText: app.propertyDetailsText ?? '',
      guestAccessText: app.guestAccessText ?? '',
      guestInteractionText: app.guestInteractionText ?? '',
      otherDetailsText: app.otherDetailsText ?? '',
      amenityIds: Array.isArray(app.amenityIds) ? app.amenityIds : [],
      accessibilityFeatures: Array.isArray(app.accessibilityFeatures)
        ? app.accessibilityFeatures
        : [],
      publicAddressParts: app.publicAddressParts ?? {},
      neighbourhoodDescription: app.neighbourhoodDescription ?? '',
      gettingAroundText: app.gettingAroundText ?? '',
      scenicViews: Array.isArray(app.scenicViews) ? app.scenicViews : [],
      houseRules: app.houseRules ?? {},
      totalFloors: app.totalFloors ?? null,
      listingFloor: app.listingFloor ?? null,
      yearBuilt: app.yearBuilt ?? null,
      propertySize: app.propertySize ?? null,
      sizeUnit: app.sizeUnit || 'sq ft',
      safetyDisclosures: app.safetyDisclosures ?? {},
      shortTermCancellationPolicy: app.shortTermCancellationPolicy || 'MODERATE',
      longTermCancellationPolicy: app.longTermCancellationPolicy || 'FIRM_LONG_TERM',
      nonRefundableOption: Boolean(app.nonRefundableOption),
      photoTour: app.photoTour ?? {},
      sleepingArrangements: app.sleepingArrangements ?? {},
      basePricePaise: app.basePricePaise ? Number(app.basePricePaise) : 0,
      basePriceRupees: app.basePricePaise ? Number(app.basePricePaise) / 100 : 0,
    };
  }

  private serializePublicListing(app: any, instantBookEnabled = true) {
    if (!app) return null;
    const basePricePaise = app.basePricePaise ? Number(app.basePricePaise) : 0;
    const effectiveBookingType = instantBookEnabled
      ? this.normalizeBookingType(app.bookingType)
      : 'MANUAL_REVIEW';
    return {
      id: app.id,
      applicationNumber: app.applicationNumber,
      category: app.category,
      placeType: app.placeType,
      propertyTitle: app.propertyTitle,
      propertyDescription: app.propertyDescription,
      highlights: Array.isArray(app.highlights) ? app.highlights : [],
      seoKeywords: Array.isArray(app.seoKeywords) ? app.seoKeywords : [],
      formattedAddress: app.formattedAddress,
      latitude: app.latitude,
      longitude: app.longitude,
      city: app.city,
      state: app.state,
      country: app.country,
      isPreciseLocation: Boolean(app.isPreciseLocation),
      guestCapacity: app.guestCapacity,
      bedrooms: app.bedrooms,
      beds: app.beds,
      bathrooms: app.bathrooms,
      hasBedroomLock: Boolean(app.hasBedroomLock),
      amenityIds: Array.isArray(app.amenityIds) ? app.amenityIds : [],
      photos: this.normalizePhotos(app.photos),
      photoTour: app.photoTour ?? {},
      sleepingArrangements: app.sleepingArrangements ?? {},
      bookingType: effectiveBookingType,
      preBookingMessage: app.preBookingMessage ?? '',
      minNights: app.minNights ?? 1,
      maxNights: app.maxNights ?? 365,
      allowLongerStays: Boolean(app.allowLongerStays),
      advanceNotice: this.normalizeAdvanceNotice(app.advanceNotice),
      allowSameDayRequests: Boolean(app.allowSameDayRequests),
      sameDayCutoffTime: app.sameDayCutoffTime || '12:00 am',
      customMinNightsByDay: app.customMinNightsByDay ?? {},
      propertyDetailsText: app.propertyDetailsText ?? '',
      guestAccessText: app.guestAccessText ?? '',
      guestInteractionText: app.guestInteractionText ?? '',
      otherDetailsText: app.otherDetailsText ?? '',
      accessibilityFeatures: Array.isArray(app.accessibilityFeatures)
        ? app.accessibilityFeatures
        : [],
      neighbourhoodDescription: app.neighbourhoodDescription ?? '',
      gettingAroundText: app.gettingAroundText ?? '',
      scenicViews: Array.isArray(app.scenicViews) ? app.scenicViews : [],
      houseRules: app.houseRules ?? {},
      totalFloors: app.totalFloors ?? null,
      listingFloor: app.listingFloor ?? null,
      yearBuilt: app.yearBuilt ?? null,
      propertySize: app.propertySize ?? null,
      sizeUnit: app.sizeUnit || 'sq ft',
      shortTermCancellationPolicy: app.shortTermCancellationPolicy || 'MODERATE',
      longTermCancellationPolicy: app.longTermCancellationPolicy || 'FIRM_LONG_TERM',
      nonRefundableOption: Boolean(app.nonRefundableOption),
      basePricePaise,
      basePriceRupees: basePricePaise / 100,
      hasWeekendSurcharge: Boolean(app.hasWeekendSurcharge),
      weekendSurchargeRate: app.weekendSurchargeRate ?? 0,
      discounts: app.discounts || {},
      safetyDisclosures: app.safetyDisclosures || {},
      host: app.user
        ? {
            firstName: app.user.firstName,
            avatarUrl: app.user.avatarUrl ?? null,
            isIdentityVerified: Boolean(app.user.isIdentityVerified),
            memberSince: app.user.createdAt,
          }
        : null,
      createdAt: app.createdAt,
    };
  }

  async submitApplication(dto: SubmitHostApplicationDto, userId?: string, clientIp?: string | null) {
    if (!dto.photos || dto.photos.length < 5) {
      throw new BadRequestException('A minimum of 5 photos is required to submit a listing.');
    }

    const addressCheck = verifyAddressMatch(
      {
        formattedAddress: dto.formattedAddress,
        city: dto.city,
        state: dto.state,
        postalCode: dto.postalCode,
      },
      dto.residentialAddress,
    );

    const controls = await this.getListingControls();
    const effectiveSubmitBookingType = controls.instantBookEnabled
      ? this.normalizeBookingType(dto.bookingType)
      : 'MANUAL_REVIEW';

    const bedroomCount = Math.max(1, Math.min(20, Math.round(dto.bedrooms ?? 1)));
    const bathroomCount = Math.max(1, Math.min(20, Math.round(Number(dto.bathrooms ?? 1))));
    const initialPhotoTour: Record<string, string[]> = {
      'living-room': [],
      kitchen: [],
      ...(bedroomCount === 1
        ? { bedroom: [] }
        : Object.fromEntries(Array.from({ length: bedroomCount }, (_, i) => [`bedroom-${i + 1}`, []]))),
      ...(bathroomCount === 1
        ? { bathroom: [] }
        : Object.fromEntries(Array.from({ length: bathroomCount }, (_, i) => [`bathroom-${i + 1}`, []]))),
      balcony: [],
    };
    const initialSleepingArrangements: Record<string, SleepingRoomPayload> = {
      'living-room': { roomId: 'living-room', label: 'Living room', beds: {} },
      ...(bedroomCount === 1
        ? { 'bedroom-1': { roomId: 'bedroom-1', label: 'Bedroom', beds: {} } }
        : Object.fromEntries(
            Array.from({ length: bedroomCount }, (_, i) => [
              `bedroom-${i + 1}`,
              { roomId: `bedroom-${i + 1}`, label: `Bedroom ${i + 1}`, beds: {} },
            ]),
          )),
    };

    const commonData = {
      userId: userId || null,
      category: dto.category,
      placeType: dto.placeType,
      propertyTitle: dto.propertyTitle,
      propertyDescription: dto.propertyDescription || null,
      highlights: dto.highlights ? dto.highlights : [],
      seoKeywords: Array.isArray(dto.seoKeywords)
        ? dto.seoKeywords.map((k) => k.trim()).filter(Boolean).slice(0, 10)
        : [],
      formattedAddress: dto.formattedAddress,
      latitude: dto.latitude !== undefined ? dto.latitude : null,
      longitude: dto.longitude !== undefined ? dto.longitude : null,
      city: dto.city,
      state: dto.state,
      country: dto.country || 'India',
      postalCode: dto.postalCode || null,
      isPreciseLocation: dto.isPreciseLocation || false,
      guestCapacity: dto.guestCapacity ?? 1,
      bedrooms: dto.bedrooms ?? 1,
      beds: dto.beds ?? 1,
      bathrooms: dto.bathrooms ?? 1.0,
      hasBedroomLock: dto.hasBedroomLock !== undefined ? dto.hasBedroomLock : false,
      amenityIds: dto.amenityIds ? dto.amenityIds : [],
      photos: dto.photos as any,
      photoTour: initialPhotoTour as any,
      sleepingArrangements: initialSleepingArrangements as any,
      bookingType: effectiveSubmitBookingType,
      basePricePaise: BigInt(Math.round(dto.basePricePaise ?? 0)),
      hasWeekendSurcharge: dto.hasWeekendSurcharge ?? false,
      weekendSurchargeRate: dto.weekendSurchargeRate ?? 6,
      discounts: dto.discounts || {},
      safetyDisclosures: dto.safetyDisclosures || {},
      residentialAddress: dto.residentialAddress as any,
      isBusinessEntity: dto.isBusinessEntity || false,
      applicantName: dto.applicantName,
      applicantEmail: dto.applicantEmail,
      applicantPhone: dto.applicantPhone || null,
      queryNotes: [dto.queryNotes?.trim(), dto.alternatePhone?.trim() ? `Alternate Phone: ${dto.alternatePhone.trim()}` : '']
        .filter(Boolean)
        .join('\n') || null,
    };

    for (let attempt = 0; attempt < MAX_APPLICATION_NUMBER_RETRIES; attempt++) {
      const candidate = this.generateApplicationNumber();
      try {
        const created = await this.prisma.hostApplication.create({
          data: {
            applicationNumber: candidate,
            ...commonData,
            systemStatus: addressCheck.isMatch ? 'APPROVED_BY_SYSTEM' : 'REJECTED_BY_SYSTEM',
            systemCheckedAt: new Date(),
            ...(addressCheck.isMatch
              ? {}
              : {
                rejectionReason: FAKE_ADDRESS_REASON,
              }),
          },
        });

        if (!addressCheck.isMatch) {
          await this.prisma.listingModerationLog.create({
            data: {
              applicationId: created.id,
              userId: userId || null,
              clientIp: clientIp || null,
              action: 'ADDRESS_MISMATCH',
              reason: FAKE_ADDRESS_REASON,
            },
          });

          let isSevereViolation = false;

          if (userId) {
            const userViolations = await this.prisma.listingModerationLog.count({
              where: { userId, action: 'ADDRESS_MISMATCH' },
            });
            if (userViolations > 2) {
              isSevereViolation = true;
              await this.prisma.user.updateMany({
                where: { id: userId, roles: { none: { role: { name: 'SUPER_ADMIN' } } } },
                data: { status: 'SUSPENDED' },
              });
              await this.blockUserListingsForSecurity([userId]);
            }
          }

          if (clientIp) {
            const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
            const ipViolations = await this.prisma.listingModerationLog.count({
              where: {
                clientIp,
                action: 'ADDRESS_MISMATCH',
                createdAt: { gte: sevenDaysAgo },
              },
            });
            if (ipViolations > 3) {
              isSevereViolation = true;
              await this.prisma.blockedIp.upsert({
                where: { ipAddress: clientIp },
                create: {
                  ipAddress: clientIp,
                  reason: FAKE_ADDRESS_REASON,
                  isPermanent: true,
                },
                update: {
                  reason: FAKE_ADDRESS_REASON,
                  isPermanent: true,
                },
              });

              await this.adminNotifications.createNotification({
                type: 'NEW_BLOCKED_IP',
                title: `IP Blocked: ${clientIp}`,
                subtitle: FAKE_ADDRESS_REASON,
                href: '/admin/security/blocked-ips',
              });

              const ipLogs = await this.prisma.listingModerationLog.findMany({
                where: { clientIp, userId: { not: null } },
                select: { userId: true },
                distinct: ['userId'],
              });
              const userIdsToBlock = ipLogs
                .map((l) => l.userId)
                .filter((id): id is string => Boolean(id));
              if (userIdsToBlock.length > 0) {
                await this.prisma.user.updateMany({
                  where: { id: { in: userIdsToBlock }, roles: { none: { role: { name: 'SUPER_ADMIN' } } } },
                  data: { status: 'SUSPENDED' },
                });
                await this.blockUserListingsForSecurity(userIdsToBlock);
              }
            }
          }

          if (isSevereViolation) {
            await this.prisma.hostApplication.update({
              where: { id: created.id },
              data: { status: 'REJECTED', reviewedAt: new Date() },
            });
            throw new ForbiddenException(FAKE_ADDRESS_REASON);
          }
        }

        await this.adminNotifications.createNotification({
          type: 'NEW_LISTING',
          title: `New Listing: ${created.propertyTitle || created.applicationNumber}`,
          subtitle: `${created.city}, ${created.state} • ${created.applicationNumber}`,
          href: '/admin/host-queries',
        });

        return this.serializeApplication(created);
      } catch (err: any) {
        const isUniqueCollision =
          err?.code === 'P2002' &&
          Array.isArray(err?.meta?.target) &&
          err.meta.target.some((t: string) => t.includes('application_number') || t.includes('applicationNumber'));
        if (isUniqueCollision) {
          continue;
        }
        throw err;
      }
    }

    throw new InternalServerErrorException(
      'Unable to allocate a unique application number. Please try again.',
    );
  }

  private async applyTwoHourEscalations() {
    const twoHoursAgo = new Date(Date.now() - 2 * 60 * 60 * 1000);

    // Tier 2 timeout: If Sub-Admin did not act within 2h, system auto-populates Tier 2 with Tier 1 result
    const tier2TimedOut = await this.prisma.hostApplication.findMany({
      where: {
        status: 'PENDING_REVIEW',
        systemStatus: { not: null },
        subAdminStatus: null,
        systemCheckedAt: { lte: twoHoursAgo },
      },
      select: { id: true, systemStatus: true },
    });

    for (const item of tier2TimedOut) {
      await this.prisma.hostApplication.update({
        where: { id: item.id },
        data: {
          subAdminStatus: item.systemStatus,
          subAdminReviewedAt: new Date(),
        },
      });
    }

    // Tier 3 timeout (Auto-Reject ONLY): If Super Admin did not act within 2h AND system flagged REJECTED_BY_SYSTEM
    await this.prisma.hostApplication.updateMany({
      where: {
        status: 'PENDING_REVIEW',
        systemStatus: 'REJECTED_BY_SYSTEM',
        subAdminStatus: { not: null },
        subAdminReviewedAt: { lte: twoHoursAgo },
      },
      data: {
        status: 'REJECTED',
        reviewedAt: new Date(),
      },
    });
  }

  async getAllForAdmin() {
    await this.applyTwoHourEscalations();
    const suspendedUsers = await this.prisma.user.findMany({
      where: { status: 'SUSPENDED' },
      select: { id: true },
    });
    if (suspendedUsers.length > 0) {
      await this.blockUserListingsForSecurity(suspendedUsers.map((u) => u.id));
    }
    const activeUsersWithBlockedListings = await this.prisma.user.findMany({
      where: {
        status: 'ACTIVE',
        hostApplications: {
          some: {
            status: 'REJECTED',
            rejectionReason: 'Listing removed due to account/IP security block',
          },
        },
      },
      select: { id: true },
    });
    if (activeUsersWithBlockedListings.length > 0) {
      await this.moderationService.restoreUserListingsFromSecurity(
        activeUsersWithBlockedListings.map((u) => u.id),
      );
    }
    const list = await this.prisma.hostApplication.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return list.map((item) => this.serializeApplication(item));
  }

  async getByIdForAdmin(id: string) {
    const found = await this.prisma.hostApplication.findUnique({
      where: { id },
    });

    if (!found) {
      throw new NotFoundException(`Host application with ID ${id} not found.`);
    }

    return this.serializeApplication(found);
  }

  private async verifyAdminPassword(adminUserId: string, password: string) {
    if (!password?.trim()) {
      throw new UnauthorizedException('Admin password is required.');
    }
    const admin = await this.prisma.user.findUnique({
      where: { id: adminUserId },
      select: { id: true, passwordHash: true },
    });
    if (!admin?.passwordHash) {
      throw new UnauthorizedException('Admin password verification failed.');
    }
    const isValid = await argon2.verify(admin.passwordHash, password);
    if (!isValid) {
      throw new UnauthorizedException('Invalid admin password.');
    }
  }

  async listSubAdmins() {
    const users = await this.prisma.user.findMany({
      where: { adminPermissions: { not: null as any } },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        status: true,
        adminPermissions: true,
        createdAt: true,
      },
      orderBy: { createdAt: 'desc' },
    });
    return users;
  }

  async createSubAdmin(dto: {
    name: string;
    email: string;
    password: string;
    permissions: string[];
  }) {
    const email = dto.email.trim().toLowerCase();
    const existing = await this.prisma.user.findUnique({ where: { email } });
    if (existing) {
      throw new BadRequestException('An account with this email already exists.');
    }
    const passwordHash = await argon2.hash(dto.password);
    const [firstName, ...rest] = dto.name.trim().split(' ');
    const lastName = rest.join(' ') || '';

    const created = await this.prisma.user.create({
      data: {
        email,
        firstName: firstName || 'Sub',
        lastName,
        passwordHash,
        status: 'ACTIVE',
        adminPermissions: dto.permissions || [],
      },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        status: true,
        adminPermissions: true,
        createdAt: true,
      },
    });
    return created;
  }

  async deleteSubAdmin(id: string) {
    await this.prisma.user.update({
      where: { id },
      data: { status: 'SUSPENDED', adminPermissions: [] },
    });
    return { id, status: 'SUSPENDED' };
  }

  async subAdminReviewForAdmin(
    id: string,
    subAdminUserId: string,
    decision: 'APPROVE' | 'REJECT',
    reason?: string,
  ) {
    const reviewer = await this.prisma.user.findUnique({
      where: { id: subAdminUserId },
      select: {
        status: true,
        adminPermissions: true,
        roles: { include: { role: { select: { name: true } } } },
      },
    });
    const isSuperAdmin = Boolean(
      reviewer?.roles?.some((r) => r.role.name === 'SUPER_ADMIN'),
    );
    const hasSubAdminPermissions =
      Array.isArray(reviewer?.adminPermissions) &&
      reviewer.adminPermissions.length > 0;
    if (!reviewer || reviewer.status !== 'ACTIVE' || (!isSuperAdmin && !hasSubAdminPermissions)) {
      throw new ForbiddenException(
        'Access denied: requires Super Admin or active Sub-Admin privileges.',
      );
    }

    const existing = await this.prisma.hostApplication.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`Host application with ID ${id} not found.`);
    }
    const updated = await this.prisma.hostApplication.update({
      where: { id },
      data: {
        subAdminStatus: decision === 'APPROVE' ? 'APPROVED_BY_SUBADMIN' : 'REJECTED_BY_SUBADMIN',
        subAdminReviewedAt: new Date(),
        subAdminId: subAdminUserId,
        subAdminReason: reason?.trim() || null,
      },
    });
    await this.adminNotifications.createNotification({
      type: 'LISTING_UPDATED',
      title: `Listing Updated: ${updated.propertyTitle || updated.applicationNumber}`,
      subtitle: `Host edited listing (${updated.applicationNumber})`,
      href: '/admin/host-queries',
    });

    return this.serializeApplication(updated);
  }

  async approveForAdmin(id: string, adminUserId: string, password?: string) {
    await this.verifyAdminPassword(adminUserId, password ?? '');
    const existing = await this.prisma.hostApplication.findUnique({
      where: { id },
    });
    if (!existing) {
      throw new NotFoundException(`Host application with ID ${id} not found.`);
    }
    if (existing.systemStatus && !existing.subAdminStatus) {
      throw new BadRequestException(
        'Both System Security Check and Sub-Admin Review must be completed before Super Admin final approval.',
      );
    }

    const updated = await this.prisma.hostApplication.update({
      where: { id },
      data: {
        status: 'APPROVED',
        rejectionReason: null,
        reviewedBy: adminUserId,
        reviewedAt: new Date(),
      },
    });

    if (existing.userId) {
      const hostRole = await this.prisma.role.findUnique({
        where: { name: 'HOST' },
      });
      if (hostRole) {
        await this.prisma.userRole.createMany({
          data: [{ userId: existing.userId, roleId: hostRole.id }],
          skipDuplicates: true,
        });
      }
    }

    await this.adminNotifications.createNotification({
      type: 'LISTING_UPDATED',
      title: `Listing Updated: ${updated.propertyTitle || updated.applicationNumber}`,
      subtitle: `Host edited listing (${updated.applicationNumber})`,
      href: '/admin/host-queries',
    });

    return this.serializeApplication(updated);
  }

  async rejectForAdmin(id: string, adminUserId: string, reason: string, password?: string) {
    await this.verifyAdminPassword(adminUserId, password ?? '');
    const existing = await this.prisma.hostApplication.findUnique({
      where: { id },
    });
    if (!existing) {
      throw new NotFoundException(`Host application with ID ${id} not found.`);
    }

    const cleanReason = reason.trim();
    if (!cleanReason) {
      throw new BadRequestException('Rejection reason cannot be empty.');
    }

    const updated = await this.prisma.hostApplication.update({
      where: { id },
      data: {
        status: 'REJECTED',
        rejectionReason: cleanReason,
        reviewedBy: adminUserId,
        reviewedAt: new Date(),
      },
    });

    await this.adminNotifications.createNotification({
      type: 'LISTING_UPDATED',
      title: `Listing Updated: ${updated.propertyTitle || updated.applicationNumber}`,
      subtitle: `Host edited listing (${updated.applicationNumber})`,
      href: '/admin/host-queries',
    });

    return this.serializeApplication(updated);
  }

  async getMyListings(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { email: true, status: true },
    });

    if (user?.status === 'ACTIVE') {
      await this.moderationService.restoreUserListingsFromSecurity([userId]);
    } else if (user?.status === 'SUSPENDED') {
      await this.moderationService.blockUserListingsForSecurity([userId]);
    }

    const list = await this.prisma.hostApplication.findMany({
      where: {
        OR: [
          { userId },
          ...(user?.email
            ? [{ userId: null, applicantEmail: { equals: user.email, mode: 'insensitive' as const } }]
            : []),
        ],
      },
      orderBy: { createdAt: 'desc' },
    });
    return list.map((item) => this.serializeApplication(item));
  }

  async getPublicExplore(category?: string, search?: string) {
    const where: any = {
      status: 'APPROVED',
      OR: [{ userId: null }, { user: { status: { not: 'SUSPENDED' } } }],
    };

    if (category && category.trim() && category.trim().toLowerCase() !== 'all') {
      where.category = { equals: category.trim(), mode: 'insensitive' };
    }

    const list = await this.prisma.hostApplication.findMany({
      where,
      orderBy: [{ reviewedAt: 'desc' }, { createdAt: 'desc' }],
    });

    const filtered =
      search && search.trim()
        ? list.filter((item) => {
          const q = search.trim().toLowerCase();
          const titleMatch = (item.propertyTitle || '').toLowerCase().includes(q);
          const descMatch = (item.propertyDescription || '').toLowerCase().includes(q);
          const cityMatch = (item.city || '').toLowerCase().includes(q);
          const stateMatch = (item.state || '').toLowerCase().includes(q);
          const categoryMatch = (item.category || '').toLowerCase().includes(q);
          const keywordMatch = Array.isArray(item.seoKeywords)
            ? item.seoKeywords.some((kw: string) => kw.toLowerCase().includes(q))
            : false;
          return titleMatch || descMatch || keywordMatch || cityMatch || stateMatch || categoryMatch;
        })
        : list;

    const controls = await this.getListingControls();
    return filtered.map((item) => this.serializePublicListing(item, controls.instantBookEnabled));
  }

  async getPublicExploreById(id: string) {
    const found = await this.prisma.hostApplication.findFirst({
      where: {
        id,
        status: 'APPROVED',
        OR: [{ userId: null }, { user: { status: { not: 'SUSPENDED' } } }],
      },
      include: {
        user: {
          select: {
            firstName: true,
            avatarUrl: true,
            isIdentityVerified: true,
            createdAt: true,
          },
        },
      },
    });
    if (!found) {
      throw new NotFoundException('Approved listing not found.');
    }
    const controls = await this.getListingControls();
    return this.serializePublicListing(found, controls.instantBookEnabled);
  }

  async hardDeleteApplication(id: string, adminUserId: string, password: string) {
    if (!password?.trim()) {
      throw new UnauthorizedException('Admin password is required.');
    }

    const admin = await this.prisma.user.findUnique({
      where: { id: adminUserId },
      select: { id: true, passwordHash: true },
    });

    if (!admin?.passwordHash) {
      throw new UnauthorizedException('Admin password verification failed.');
    }

    const isValid = await argon2.verify(admin.passwordHash, password);
    if (!isValid) {
      throw new UnauthorizedException('Invalid admin password.');
    }

    const existing = await this.prisma.hostApplication.findUnique({
      where: { id },
      select: { id: true },
    });
    if (!existing) {
      throw new NotFoundException('Host application not found.');
    }

    await this.prisma.$transaction([
      this.prisma.listingImageFingerprint.deleteMany({ where: { applicationId: id } }),
      this.prisma.listingModerationLog.deleteMany({ where: { applicationId: id } }),
      this.prisma.hostApplication.delete({ where: { id } }),
    ]);

    return { deleted: true, id };
  }

  private extractPhotoUrls(photos: unknown): string[] {
    if (!Array.isArray(photos)) return [];
    return photos
      .map((item: any) => (typeof item === 'string' ? item : item?.url))
      .filter((url): url is string => typeof url === 'string' && Boolean(url.trim()))
      .map((url) => url.trim());
  }

  private extractPhotoTourUrls(photoTour: unknown): string[] {
    if (!photoTour || typeof photoTour !== 'object' || Array.isArray(photoTour)) {
      return [];
    }
    const urls: string[] = [];
    for (const spacePhotos of Object.values(photoTour as Record<string, unknown>)) {
      if (!Array.isArray(spacePhotos)) continue;
      for (const item of spacePhotos) {
        if (typeof item === 'string' && item.trim()) {
          urls.push(item.trim());
        }
      }
    }
    return urls;
  }

  private sanitizePhotoTour(photoTour: Record<string, string[]>): Record<string, string[]> {
    const sanitized: Record<string, string[]> = {};
    for (const [spaceKey, urls] of Object.entries(photoTour)) {
      const cleanKey = spaceKey.trim();
      if (!cleanKey || !Array.isArray(urls)) continue;
      sanitized[cleanKey] = urls
        .filter((u): u is string => typeof u === 'string' && Boolean(u.trim()))
        .map((u) => u.trim());
    }
    return sanitized;
  }

  private sanitizeSleepingArrangements(
    arrangements: Record<string, SleepingRoomPayload>,
  ): Record<string, SleepingRoomPayload> {
    const allowedBeds = new Set<string>(ALLOWED_BED_KEYS);
    const sanitized: Record<string, SleepingRoomPayload> = {};
    for (const [key, room] of Object.entries(arrangements)) {
      const roomKey = key.trim();
      if (!roomKey || !room || typeof room !== 'object') continue;
      const beds: Record<string, number> = {};
      if (room.beds && typeof room.beds === 'object') {
        for (const [bedKey, rawCount] of Object.entries(room.beds)) {
          if (!allowedBeds.has(bedKey)) continue;
          const count = Number(rawCount);
          if (!Number.isInteger(count) || count < 0 || count > 20) {
            throw new BadRequestException(`Invalid bed count for ${bedKey} in ${roomKey}.`);
          }
          if (count > 0) {
            beds[bedKey] = count;
          }
        }
      }
      sanitized[roomKey] = {
        roomId: (room.roomId || roomKey).trim(),
        label: (room.label || roomKey).trim(),
        ...(room.photoUrl ? { photoUrl: room.photoUrl.trim() } : {}),
        beds,
      };
    }
    return sanitized;
  }

  private sanitizeDiscounts(discounts: HostDiscountsPayload): Record<string, number> {
    const sanitized: Record<string, number> = {};
    for (const key of ALLOWED_DISCOUNT_KEYS) {
      const raw = discounts[key];
      if (raw === undefined) continue;
      const pct = Number(raw);
      if (!Number.isInteger(pct) || pct < 0 || pct > 90) {
        throw new BadRequestException(`Invalid discount percentage for ${key}. Must be 0-90.`);
      }
      sanitized[key] = pct;
    }
    return sanitized;
  }

  /**
   * Updates a host's listing photos, categorized photoTour segments, sleepingArrangements, and title.
   * Runs automated image moderation whenever new/changed photos are submitted and requires re-approval
   * if an already-approved listing's photos are replaced.
   */
  async updateEditorForHost(
    id: string,
    userId: string,
    body: UpdateHostEditorDto,
    clientIp?: string | null,
  ) {
    const existing = await this.prisma.hostApplication.findUnique({
      where: { id },
    });
    if (!existing) {
      throw new NotFoundException('Host application not found.');
    }
    if (existing.userId !== userId) {
      throw new ForbiddenException('You do not have permission to edit this listing.');
    }
    if (existing.status === 'REJECTED') {
      throw new ForbiddenException('Rejected listings cannot be edited.');
    }

    const sanitizedPhotoTour =
      body.photoTour !== undefined ? this.sanitizePhotoTour(body.photoTour) : undefined;

    let requiresReapproval = false;
    const existingUrlSet = new Set([
      ...this.extractPhotoUrls(existing.photos),
      ...this.extractPhotoTourUrls(existing.photoTour),
    ]);
    const nextUrls = [
      ...(Array.isArray(body.photos) ? this.extractPhotoUrls(body.photos) : []),
      ...(sanitizedPhotoTour !== undefined ? this.extractPhotoTourUrls(sanitizedPhotoTour) : []),
    ];
    const addedOrChangedUrls = Array.from(
      new Set(nextUrls.filter((url) => !existingUrlSet.has(url))),
    );

    if (addedOrChangedUrls.length > 0) {
      const outcome = await this.moderationService.evaluateListingImages(
        id,
        userId,
        addedOrChangedUrls,
        clientIp ?? null,
      );
      if (!outcome.passed) {
        throw new BadRequestException(
          outcome.reasons.join('; ') || 'Listing images failed moderation checks.',
        );
      }
      if (existing.status === 'APPROVED') {
        requiresReapproval = true;
      }
    }

    const sanitizedSleeping =
      body.sleepingArrangements !== undefined
        ? this.sanitizeSleepingArrangements(body.sleepingArrangements)
        : undefined;
    const sanitizedDiscounts =
      body.discounts !== undefined ? this.sanitizeDiscounts(body.discounts) : undefined;
    const normalizedBookingType =
      body.bookingType !== undefined ? this.normalizeBookingType(body.bookingType) : undefined;
    if (normalizedBookingType && normalizedBookingType !== 'MANUAL_REVIEW') {
      const controls = await this.getListingControls();
      if (!controls.instantBookEnabled) {
        throw new BadRequestException(
          'Instant Book is currently disabled portal-wide by Super Admin.',
        );
      }
    }
    const sanitizedPreBookingMessage =
      body.preBookingMessage !== undefined
        ? this.sanitizePreBookingMessage(body.preBookingMessage)
        : undefined;
    const sanitizedPropertyDescription =
      body.propertyDescription !== undefined
        ? this.sanitizeTextField(body.propertyDescription, 500)
        : undefined;
    const sanitizedPropertyDetailsText =
      body.propertyDetailsText !== undefined
        ? this.sanitizeTextField(body.propertyDetailsText, 2000)
        : undefined;
    const sanitizedGuestAccessText =
      body.guestAccessText !== undefined
        ? this.sanitizeTextField(body.guestAccessText, 2000)
        : undefined;
    const sanitizedGuestInteractionText =
      body.guestInteractionText !== undefined
        ? this.sanitizeTextField(body.guestInteractionText, 2000)
        : undefined;
    const sanitizedOtherDetailsText =
      body.otherDetailsText !== undefined
        ? this.sanitizeTextField(body.otherDetailsText, 2000)
        : undefined;
    const sanitizedAmenityIds =
      body.amenityIds !== undefined ? this.sanitizeAmenityIds(body.amenityIds) : undefined;
    const sanitizedAccessibilityFeatures =
      body.accessibilityFeatures !== undefined
        ? this.sanitizeAccessibilityFeatures(body.accessibilityFeatures)
        : undefined;
    const sanitizedPublicAddressParts =
      body.publicAddressParts !== undefined
        ? this.sanitizePublicAddressParts(body.publicAddressParts as Record<string, unknown>)
        : undefined;
    const sanitizedNeighbourhoodDescription =
      body.neighbourhoodDescription !== undefined
        ? this.sanitizeTextField(body.neighbourhoodDescription, 2000)
        : undefined;
    const sanitizedGettingAroundText =
      body.gettingAroundText !== undefined
        ? this.sanitizeTextField(body.gettingAroundText, 2000)
        : undefined;
    const sanitizedScenicViews =
      body.scenicViews !== undefined ? this.sanitizeScenicViews(body.scenicViews) : undefined;
    const sanitizedHouseRules =
      body.houseRules !== undefined
        ? this.sanitizeHouseRules(body.houseRules as Record<string, unknown>)
        : undefined;
    const sanitizedSafetyDisclosures =
      body.safetyDisclosures !== undefined
        ? this.sanitizeSafetyDisclosures(body.safetyDisclosures as Record<string, unknown>)
        : undefined;

    const nextTotalFloors =
      body.totalFloors !== undefined ? body.totalFloors : existing.totalFloors ?? null;
    const nextListingFloor =
      body.listingFloor !== undefined ? body.listingFloor : existing.listingFloor ?? null;
    if (
      nextTotalFloors !== null &&
      nextListingFloor !== null &&
      nextListingFloor > nextTotalFloors
    ) {
      throw new BadRequestException(
        `Listing floor (${nextListingFloor}) cannot exceed total floors (${nextTotalFloors}).`,
      );
    }

    const nextMinNights = body.minNights ?? existing.minNights ?? 1;
    const nextMaxNights = body.maxNights ?? existing.maxNights ?? 365;
    if (nextMinNights > nextMaxNights) {
      throw new BadRequestException(
        `Minimum nights (${nextMinNights}) cannot exceed maximum nights (${nextMaxNights}).`,
      );
    }
    const sanitizedCustomMinNightsByDay =
      body.customMinNightsByDay !== undefined
        ? this.sanitizeCustomMinNightsByDay(body.customMinNightsByDay, nextMaxNights)
        : undefined;

    const updated = await this.prisma.hostApplication.update({
      where: { id },
      data: {
        ...(body.title !== undefined && body.title.trim()
          ? { propertyTitle: body.title.trim().slice(0, 100) }
          : {}),
        ...(Array.isArray(body.photos) ? { photos: this.normalizePhotos(body.photos) } : {}),
        ...(sanitizedPhotoTour !== undefined
          ? { photoTour: sanitizedPhotoTour as unknown as Prisma.InputJsonValue }
          : {}),
        ...(sanitizedSleeping !== undefined
          ? { sleepingArrangements: sanitizedSleeping as unknown as Prisma.InputJsonValue }
          : {}),
        ...(body.category !== undefined && body.category.trim()
          ? { category: body.category.trim() }
          : {}),
        ...(body.placeType !== undefined && body.placeType.trim()
          ? { placeType: body.placeType.trim() }
          : {}),
        ...(body.basePricePaise !== undefined
          ? { basePricePaise: BigInt(Math.round(body.basePricePaise)) }
          : {}),
        ...(body.hasWeekendSurcharge !== undefined
          ? { hasWeekendSurcharge: Boolean(body.hasWeekendSurcharge) }
          : {}),
        ...(body.weekendSurchargeRate !== undefined
          ? { weekendSurchargeRate: Math.round(body.weekendSurchargeRate) }
          : {}),
        ...(sanitizedDiscounts !== undefined
          ? { discounts: sanitizedDiscounts as unknown as Prisma.InputJsonValue }
          : {}),
        ...(normalizedBookingType !== undefined ? { bookingType: normalizedBookingType } : {}),
        ...(sanitizedPreBookingMessage !== undefined
          ? { preBookingMessage: sanitizedPreBookingMessage }
          : {}),
        ...(body.minNights !== undefined ? { minNights: body.minNights } : {}),
        ...(body.maxNights !== undefined ? { maxNights: body.maxNights } : {}),
        ...(body.allowLongerStays !== undefined
          ? { allowLongerStays: Boolean(body.allowLongerStays) }
          : {}),
        ...(body.advanceNotice !== undefined ? { advanceNotice: body.advanceNotice } : {}),
        ...(body.allowSameDayRequests !== undefined
          ? { allowSameDayRequests: Boolean(body.allowSameDayRequests) }
          : {}),
        ...(body.sameDayCutoffTime !== undefined
          ? { sameDayCutoffTime: body.sameDayCutoffTime }
          : {}),
        ...(sanitizedCustomMinNightsByDay !== undefined
          ? {
              customMinNightsByDay:
                sanitizedCustomMinNightsByDay as unknown as Prisma.InputJsonValue,
            }
          : {}),
        ...(body.guestCapacity !== undefined ? { guestCapacity: body.guestCapacity } : {}),
        ...(sanitizedPropertyDescription !== undefined
          ? { propertyDescription: sanitizedPropertyDescription }
          : {}),
        ...(sanitizedPropertyDetailsText !== undefined
          ? { propertyDetailsText: sanitizedPropertyDetailsText }
          : {}),
        ...(sanitizedGuestAccessText !== undefined
          ? { guestAccessText: sanitizedGuestAccessText }
          : {}),
        ...(sanitizedGuestInteractionText !== undefined
          ? { guestInteractionText: sanitizedGuestInteractionText }
          : {}),
        ...(sanitizedOtherDetailsText !== undefined
          ? { otherDetailsText: sanitizedOtherDetailsText }
          : {}),
        ...(sanitizedAmenityIds !== undefined
          ? { amenityIds: sanitizedAmenityIds as unknown as Prisma.InputJsonValue }
          : {}),
        ...(sanitizedAccessibilityFeatures !== undefined
          ? {
              accessibilityFeatures:
                sanitizedAccessibilityFeatures as unknown as Prisma.InputJsonValue,
            }
          : {}),
        ...(sanitizedPublicAddressParts !== undefined
          ? {
              publicAddressParts:
                sanitizedPublicAddressParts as unknown as Prisma.InputJsonValue,
            }
          : {}),
        ...(body.formattedAddress !== undefined && body.formattedAddress.trim()
          ? { formattedAddress: body.formattedAddress.replace(/<[^>]*>/g, '').trim().slice(0, 500) }
          : {}),
        ...(body.city !== undefined && body.city.trim()
          ? { city: body.city.replace(/<[^>]*>/g, '').trim().slice(0, 100) }
          : {}),
        ...(body.state !== undefined && body.state.trim()
          ? { state: body.state.replace(/<[^>]*>/g, '').trim().slice(0, 100) }
          : {}),
        ...(body.postalCode !== undefined
          ? { postalCode: body.postalCode.replace(/<[^>]*>/g, '').trim().slice(0, 20) || null }
          : {}),
        ...(body.latitude !== undefined ? { latitude: body.latitude } : {}),
        ...(body.longitude !== undefined ? { longitude: body.longitude } : {}),
        ...(body.isPreciseLocation !== undefined
          ? { isPreciseLocation: Boolean(body.isPreciseLocation) }
          : {}),
        ...(sanitizedNeighbourhoodDescription !== undefined
          ? { neighbourhoodDescription: sanitizedNeighbourhoodDescription }
          : {}),
        ...(sanitizedGettingAroundText !== undefined
          ? { gettingAroundText: sanitizedGettingAroundText }
          : {}),
        ...(sanitizedScenicViews !== undefined
          ? { scenicViews: sanitizedScenicViews as unknown as Prisma.InputJsonValue }
          : {}),
        ...(sanitizedHouseRules !== undefined
          ? { houseRules: sanitizedHouseRules as unknown as Prisma.InputJsonValue }
          : {}),
        ...(body.totalFloors !== undefined ? { totalFloors: body.totalFloors } : {}),
        ...(body.listingFloor !== undefined ? { listingFloor: body.listingFloor } : {}),
        ...(body.yearBuilt !== undefined ? { yearBuilt: body.yearBuilt } : {}),
        ...(body.propertySize !== undefined ? { propertySize: body.propertySize } : {}),
        ...(body.sizeUnit !== undefined ? { sizeUnit: body.sizeUnit } : {}),
        ...(sanitizedSafetyDisclosures !== undefined
          ? {
              safetyDisclosures:
                sanitizedSafetyDisclosures as unknown as Prisma.InputJsonValue,
            }
          : {}),
        ...(body.shortTermCancellationPolicy !== undefined
          ? { shortTermCancellationPolicy: body.shortTermCancellationPolicy }
          : {}),
        ...(body.longTermCancellationPolicy !== undefined
          ? { longTermCancellationPolicy: body.longTermCancellationPolicy }
          : {}),
        ...(body.nonRefundableOption !== undefined
          ? { nonRefundableOption: Boolean(body.nonRefundableOption) }
          : {}),
        ...(requiresReapproval
          ? { status: 'PENDING_REVIEW', moderationTier: 2 }
          : {}),
      },
    });

    await this.adminNotifications.createNotification({
      type: 'LISTING_UPDATED',
      title: `Listing Updated: ${updated.propertyTitle || updated.applicationNumber}`,
      subtitle: `Host edited listing (${updated.applicationNumber})`,
      href: '/admin/host-queries',
    });

    return this.serializeApplication(updated);
  }
}
