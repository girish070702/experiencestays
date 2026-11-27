import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { SubmitHostApplicationDto } from './dto/submit-host-application.dto';

@Injectable()
export class HostApplicationService {
  constructor(private readonly prisma: PrismaService) {}

  private generateApplicationNumber(): string {
    const today = new Date();
    const dateStr = today.toISOString().slice(0, 10).replace(/-/g, '');
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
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

  async submitApplication(dto: SubmitHostApplicationDto, userId?: string) {
    if (!dto.photos || dto.photos.length < 5) {
      throw new BadRequestException('A minimum of 5 photos is required to submit a listing.');
    }

    let applicationNumber = this.generateApplicationNumber();
    let collisionCheck = await this.prisma.hostApplication.findUnique({
      where: { applicationNumber },
    });

    while (collisionCheck) {
      applicationNumber = this.generateApplicationNumber();
      collisionCheck = await this.prisma.hostApplication.findUnique({
        where: { applicationNumber },
      });
    }

    const created = await this.prisma.hostApplication.create({
      data: {
        applicationNumber,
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
        guestCapacity: dto.guestCapacity || 1,
        bedrooms: dto.bedrooms || 1,
        beds: dto.beds || 1,
        bathrooms: dto.bathrooms || 1.0,
        hasBedroomLock: dto.hasBedroomLock !== undefined ? dto.hasBedroomLock : false,
        amenityIds: dto.amenityIds ? dto.amenityIds : [],
        photos: dto.photos as any,
        bookingType: dto.bookingType || 'MANUAL_REVIEW',
        basePricePaise: BigInt(Math.round(dto.basePricePaise || 0)),
        hasWeekendSurcharge: dto.hasWeekendSurcharge || false,
        weekendSurchargeRate: dto.weekendSurchargeRate || 6,
        discounts: dto.discounts || {},
        safetyDisclosures: dto.safetyDisclosures || {},
        residentialAddress: dto.residentialAddress as any,
        isBusinessEntity: dto.isBusinessEntity || false,
        applicantName: dto.applicantName,
        applicantEmail: dto.applicantEmail,
        applicantPhone: dto.applicantPhone || null,
        queryNotes: dto.queryNotes || null,
      },
    });

    return this.serializeApplication(created);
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
}
