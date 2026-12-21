import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AdminNotificationsService } from '../admin-notifications/admin-notifications.service';

export interface SubmitVerificationInput {
  docType: string;
  aadhaarNumber?: string;
  legalFirstName?: string;
  legalLastName?: string;
  preferredName?: string;
  dateOfBirth?: string;
  frontImage?: string;
  backImage?: string;
}

@Injectable()
export class UserVerificationService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly adminNotifications: AdminNotificationsService,
  ) {}

  async submitVerification(userId: string, input: SubmitVerificationInput) {
    if (!input.docType || !input.docType.trim()) {
      throw new BadRequestException('Document type is required.');
    }

    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, firstName: true, lastName: true, email: true },
    });
    if (!user) {
      throw new NotFoundException('User not found.');
    }

    const record = await this.prisma.userVerification.create({
      data: {
        userId,
        docType: input.docType.trim().slice(0, 60),
        aadhaarNumber: input.aadhaarNumber?.replace(/\s+/g, '').slice(0, 20) || null,
        legalFirstName: input.legalFirstName?.trim().slice(0, 100) || null,
        legalLastName: input.legalLastName?.trim().slice(0, 100) || null,
        preferredName: input.preferredName?.trim().slice(0, 100) || null,
        dateOfBirth: input.dateOfBirth?.trim().slice(0, 30) || null,
        frontImage: input.frontImage || null,
        backImage: input.backImage || null,
        status: 'PENDING',
      },
    });

    await this.adminNotifications.createNotification({
      type: 'NEW_VERIFICATION',
      title: `Identity Verification: ${user.firstName} ${user.lastName}`,
      subtitle: `${record.docType} submitted for Super Admin review`,
      href: '/admin/user-verification',
    });

    return record;
  }

  async getMyLatestVerification(userId: string) {
    return this.prisma.userVerification.findFirst({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async listForAdmin(status?: string) {
    const where =
      status && status !== 'ALL' ? { status: status.toUpperCase() } : {};

    return this.prisma.userVerification.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            phone: true,
            isPhoneVerified: true,
            isIdentityVerified: true,
            roles: {
              include: { role: true },
            },
          },
        },
      },
    });
  }

  async reviewVerification(
    id: string,
    decision: 'APPROVED' | 'REJECTED',
    rejectionReason?: string,
  ) {
    return this.prisma.$transaction(async (tx) => {
      const existing = await tx.userVerification.findUnique({
        where: { id },
      });
      if (!existing) {
        throw new NotFoundException('Verification request not found.');
      }
      if (existing.status !== 'PENDING') {
        throw new BadRequestException(
          `Verification request has already been ${existing.status.toLowerCase()}.`,
        );
      }

      const updated = await tx.userVerification.update({
        where: { id },
        data: {
          status: decision,
          rejectionReason:
            decision === 'REJECTED'
              ? rejectionReason?.trim() || 'Rejected by Super Admin'
              : null,
          reviewedAt: new Date(),
        },
      });

      const hasOtherApproved =
        decision === 'APPROVED'
          ? true
          : (await tx.userVerification.count({
              where: {
                userId: existing.userId,
                id: { not: id },
                status: 'APPROVED',
              },
            })) > 0;

      await tx.user.update({
        where: { id: existing.userId },
        data: {
          isIdentityVerified: hasOtherApproved,
        },
      });

      return updated;
    });
  }
}
