import {
  Injectable,
  BadRequestException,
  NotFoundException,
  InternalServerErrorException,
} from '@nestjs/common';
import * as crypto from 'crypto';
import { PrismaService } from '../prisma/prisma.service';
import { SubmitHostApplicationDto } from './dto/submit-host-application.dto';

const MAX_APPLICATION_NUMBER_RETRIES = 10;

@Injectable()
export class HostApplicationService {
  constructor(private readonly prisma: PrismaService) {}

  private generateApplicationNumber(): string {
    const today = new Date();
    const dateStr = today.toISOString().slice(0, 10).replace(/-/g, '');
    const randomSuffix = crypto.randomBytes(4).toString('hex').toUpperCase();
    return `EXP-${dateStr}-${randomSuffix}`;
  }

  private serializeApplication(app: any) {
    if (!app) return null;
    return {
      ...app,
      basePricePaise: app.basePricePaise ? Number(app.basePricePaise) : 0,
      basePriceRupees: app.basePricePaise ? Number(app.basePricePaise) / 100 : 0,
    };
  }

  private serializePublicListing(app: any) {
    if (!app) return null;
    const basePricePaise = app.basePricePaise ? Number(app.basePricePaise) : 0;
    return {
      id: app.id,
      applicationNumber: app.applicationNumber,
      category: app.category,
      placeType: app.placeType,
      propertyTitle: app.propertyTitle,
      propertyDescription: app.propertyDescription,
      highlights: Array.isArray(app.highlights) ? app.highlights : [],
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
      photos: Array.isArray(app.photos) ? app.photos : [],
      bookingType: app.bookingType,
      basePricePaise,
      basePriceRupees: basePricePaise / 100,
      hasWeekendSurcharge: Boolean(app.hasWeekendSurcharge),
      weekendSurchargeRate: app.weekendSurchargeRate ?? 0,
      discounts: app.discounts || {},
      safetyDisclosures: app.safetyDisclosures || {},
      createdAt: app.createdAt,
    };
  }

  async submitApplication(dto: SubmitHostApplicationDto, userId?: string) {
    if (!dto.photos || dto.photos.length < 5) {
      throw new BadRequestException('A minimum of 5 photos is required to submit a listing.');
    }

    const commonData = {
      userId: userId || null,
      category: dto.category,
      placeType: dto.placeType,
      propertyTitle: dto.propertyTitle,
      propertyDescription: dto.propertyDescription || null,
      highlights: dto.highlights ? dto.highlights : [],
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
      bookingType: dto.bookingType || 'MANUAL_REVIEW',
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
      queryNotes: dto.queryNotes || null,
    };

    for (let attempt = 0; attempt < MAX_APPLICATION_NUMBER_RETRIES; attempt++) {
      const candidate = this.generateApplicationNumber();
      try {
        const created = await this.prisma.hostApplication.create({
          data: {
            applicationNumber: candidate,
            ...commonData,
          },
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

  async getAllForAdmin() {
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

  async approveForAdmin(id: string, adminUserId: string) {
    const existing = await this.prisma.hostApplication.findUnique({
      where: { id },
    });
    if (!existing) {
      throw new NotFoundException(`Host application with ID ${id} not found.`);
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

    return this.serializeApplication(updated);
  }

  async rejectForAdmin(id: string, adminUserId: string, reason: string) {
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

    return this.serializeApplication(updated);
  }

  async getMyListings(userId: string) {
    const list = await this.prisma.hostApplication.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
    return list.map((item) => this.serializeApplication(item));
  }

  async getPublicExplore(category?: string, search?: string) {
    const where: any = { status: 'APPROVED' };

    if (category && category.trim() && category.trim().toLowerCase() !== 'all') {
      where.category = { equals: category.trim(), mode: 'insensitive' };
    }

    if (search && search.trim()) {
      const q = search.trim();
      where.OR = [
        { propertyTitle: { contains: q, mode: 'insensitive' } },
        { city: { contains: q, mode: 'insensitive' } },
        { state: { contains: q, mode: 'insensitive' } },
        { category: { contains: q, mode: 'insensitive' } },
      ];
    }

    const list = await this.prisma.hostApplication.findMany({
      where,
      orderBy: [{ reviewedAt: 'desc' }, { createdAt: 'desc' }],
    });

    return list.map((item) => this.serializePublicListing(item));
  }

  async getPublicExploreById(id: string) {
    const found = await this.prisma.hostApplication.findFirst({
      where: { id, status: 'APPROVED' },
    });
    if (!found) {
      throw new NotFoundException('Approved listing not found.');
    }
    return this.serializePublicListing(found);
  }
}
