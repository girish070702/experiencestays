import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export type AdminNotificationType =
  | 'NEW_LISTING'
  | 'LISTING_UPDATED'
  | 'NEW_USER'
  | 'NEW_APPEAL'
  | 'NEW_BLOCKED_IP'
  | 'NEW_QUERY'
  | 'NEW_VERIFICATION';

export interface CreateAdminNotificationInput {
  type: AdminNotificationType;
  title: string;
  subtitle: string;
  href: string;
}

@Injectable()
export class AdminNotificationsService {
  constructor(private readonly prisma: PrismaService) {}

  async createNotification(input: CreateAdminNotificationInput) {
    try {
      return await this.prisma.adminNotification.create({
        data: {
          type: input.type,
          title: input.title.slice(0, 255),
          subtitle: input.subtitle.slice(0, 500),
          href: input.href.slice(0, 255),
        },
      });
    } catch {
      // Never block primary business workflows if notification logging fails
      return null;
    }
  }

  async getNotifications(limit = 50) {
    const [notifications, unreadCount, groupedUnread] = await Promise.all([
      this.prisma.adminNotification.findMany({
        orderBy: { createdAt: 'desc' },
        take: limit,
      }),
      this.prisma.adminNotification.count({
        where: { isRead: false },
      }),
      this.prisma.adminNotification.groupBy({
        by: ['type'],
        where: { isRead: false },
        _count: { _all: true },
      }),
    ]);

    const unreadByType: Record<string, number> = {};
    for (const row of groupedUnread) {
      unreadByType[row.type] = row._count._all;
    }

    return {
      notifications,
      unreadCount,
      unreadByType,
    };
  }

  async markAsRead(ids: string[]) {
    if (!Array.isArray(ids) || ids.length === 0) {
      return { updatedCount: 0 };
    }

    const result = await this.prisma.adminNotification.updateMany({
      where: {
        id: { in: ids },
        isRead: false,
      },
      data: { isRead: true },
    });

    return { updatedCount: result.count };
  }

  async markAsReadByTypes(types: string[]) {
    if (!Array.isArray(types) || types.length === 0) {
      return { updatedCount: 0 };
    }

    const result = await this.prisma.adminNotification.updateMany({
      where: {
        type: { in: types },
        isRead: false,
      },
      data: { isRead: true },
    });

    return { updatedCount: result.count };
  }

  async markAllAsRead() {
    const result = await this.prisma.adminNotification.updateMany({
      where: { isRead: false },
      data: { isRead: true },
    });

    return { updatedCount: result.count };
  }
}
