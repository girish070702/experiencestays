import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class ProfileService {
  constructor(private readonly prisma: PrismaService) {}

  async getMyProfile(userId: string) {
    let profile = await this.prisma.userProfile.findUnique({
      where: { userId },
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

    if (!profile) {
      // Auto-create initial profile for user
      profile = await this.prisma.userProfile.create({
        data: {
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

    return profile;
  }

  async updateMyProfile(userId: string, dto: UpdateProfileDto) {
    // Ensure profile exists
    await this.getMyProfile(userId);

    const updated = await this.prisma.userProfile.update({
      where: { userId },
      data: {
        ...(dto.visibility !== undefined && { visibility: dto.visibility }),
        ...(dto.hasSeenOnboarding !== undefined && { hasSeenOnboarding: dto.hasSeenOnboarding }),
        ...(dto.avatarUrl !== undefined && { avatarUrl: dto.avatarUrl }),
        ...(dto.aboutMe !== undefined && { aboutMe: dto.aboutMe }),
        ...(dto.work !== undefined && { work: dto.work }),
        ...(dto.dreamDestination !== undefined && { dreamDestination: dto.dreamDestination }),
        ...(dto.uselessSkill !== undefined && { uselessSkill: dto.uselessSkill }),
        ...(dto.pets !== undefined && { pets: dto.pets }),
        ...(dto.birthDecade !== undefined && { birthDecade: dto.birthDecade }),
        ...(dto.school !== undefined && { school: dto.school }),
        ...(dto.timeSpentOn !== undefined && { timeSpentOn: dto.timeSpentOn }),
        ...(dto.favSong !== undefined && { favSong: dto.favSong }),
        ...(dto.funFact !== undefined && { funFact: dto.funFact }),
        ...(dto.biographyTitle !== undefined && { biographyTitle: dto.biographyTitle }),
        ...(dto.languages !== undefined && { languages: dto.languages }),
        ...(dto.obsessedWith !== undefined && { obsessedWith: dto.obsessedWith }),
        ...(dto.location !== undefined && { location: dto.location }),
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
}
