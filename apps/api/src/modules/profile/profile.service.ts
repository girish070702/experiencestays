import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AuthService } from '../auth/auth.service';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class ProfileService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly authService: AuthService,
  ) {}

  async getMyProfile(userId: string) {
    return this.prisma.userProfile.upsert({
      where: { userId },
      update: {},
      create: {
        userId,
        visibility: 'ANYONE',
        hasSeenOnboarding: false,
        showTravelStamps: false,
        interests: [],
        languages: [],
      },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            phone: true,
            firstName: true,
            lastName: true,
            avatarUrl: true,
            status: true,
            isEmailVerified: true,
            isPhoneVerified: true,
            createdAt: true,
          },
        },
      },
    });
  }

  async updateMyProfile(userId: string, dto: UpdateProfileDto) {
    // Ensure profile exists
    await this.getMyProfile(userId);

    const updated = await this.prisma.userProfile.update({
      where: { userId },
      data: {
        ...(dto.visibility !== undefined && { visibility: dto.visibility }),
        ...(dto.hasSeenOnboarding !== undefined && { hasSeenOnboarding: dto.hasSeenOnboarding }),
        ...(dto.avatarUrl !== undefined && { avatarUrl: dto.avatarUrl || null }),
        ...(dto.aboutMe !== undefined && { aboutMe: dto.aboutMe || null }),
        ...(dto.work !== undefined && { work: dto.work || null }),
        ...(dto.dreamDestination !== undefined && { dreamDestination: dto.dreamDestination || null }),
        ...(dto.uselessSkill !== undefined && { uselessSkill: dto.uselessSkill || null }),
        ...(dto.pets !== undefined && { pets: dto.pets || null }),
        ...(dto.birthDecade !== undefined && { birthDecade: dto.birthDecade || null }),
        ...(dto.school !== undefined && { school: dto.school || null }),
        ...(dto.timeSpentOn !== undefined && { timeSpentOn: dto.timeSpentOn || null }),
        ...(dto.favSong !== undefined && { favSong: dto.favSong || null }),
        ...(dto.funFact !== undefined && { funFact: dto.funFact || null }),
        ...(dto.biographyTitle !== undefined && { biographyTitle: dto.biographyTitle || null }),
        ...(dto.languages !== undefined && { languages: dto.languages }),
        ...(dto.obsessedWith !== undefined && { obsessedWith: dto.obsessedWith || null }),
        ...(dto.location !== undefined && { location: dto.location || null }),
        ...(dto.showTravelStamps !== undefined && { showTravelStamps: dto.showTravelStamps }),
        ...(dto.travelStamps !== undefined && { travelStamps: dto.travelStamps }),
        ...(dto.interests !== undefined && { interests: dto.interests }),
      },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            phone: true,
            firstName: true,
            lastName: true,
            avatarUrl: true,
            isEmailVerified: true,
            isPhoneVerified: true,
          },
        },
      },
    });

    return updated;
  }

  async verifyMyPhone(userId: string, phone: string, otp: string) {
    const cleanPhone = (phone || '').replace(/[\s()-]/g, '').trim();
    if (!cleanPhone || !/^\+?[1-9]\d{7,14}$/.test(cleanPhone)) {
      throw new BadRequestException('A valid phone number is required.');
    }
    if (!otp || !/^\d{6}$/.test(otp.trim())) {
      throw new BadRequestException('A valid 6-digit verification code is required.');
    }

    const existingOwner = await this.prisma.user.findFirst({
      where: {
        phone: cleanPhone,
        id: { not: userId },
      },
      select: { id: true },
    });
    if (existingOwner) {
      throw new BadRequestException('This phone number is already associated with another account.');
    }

    this.authService.consumeOtpForIdentifier(cleanPhone, otp);

    return this.prisma.user.update({
      where: { id: userId },
      data: {
        phone: cleanPhone,
        isPhoneVerified: true,
      },
      select: {
        id: true,
        phone: true,
        isPhoneVerified: true,
      },
    });
  }

  async verifyMyIdentity(userId: string) {
    const approvedVerification = await this.prisma.userVerification.findFirst({
      where: {
        userId,
        status: 'APPROVED',
      },
      select: { id: true },
    });
    if (!approvedVerification) {
      throw new ForbiddenException(
        'Identity verification requires an approved verification request from Super Admin.',
      );
    }

    return this.prisma.user.update({
      where: { id: userId },
      data: {
        isIdentityVerified: true,
      },
      select: {
        id: true,
        isIdentityVerified: true,
      },
    });
  }
}
