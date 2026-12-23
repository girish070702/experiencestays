import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class WishlistService {
  constructor(private readonly prisma: PrismaService) {}

  async getMyWishlistIds(userId: string): Promise<string[]> {
    const rows = await this.prisma.wishlistItem.findMany({
      where: {
        userId,
        listing: { status: 'APPROVED' },
      },
      select: { listingId: true },
      orderBy: { createdAt: 'desc' },
    });
    return rows.map((r) => r.listingId);
  }

  async getMyWishlist(userId: string) {
    const rows = await this.prisma.wishlistItem.findMany({
      where: {
        userId,
        listing: {
          status: 'APPROVED',
          OR: [{ userId: null }, { user: { status: { not: 'SUSPENDED' } } }],
        },
      },
      orderBy: { createdAt: 'desc' },
      include: { listing: true },
    });
    return rows.map((r) => ({
      ...r.listing,
      basePricePaise: Number(r.listing.basePricePaise || 0),
      basePriceRupees: Number(r.listing.basePricePaise || 0) / 100,
      photos: Array.isArray(r.listing.photos)
        ? r.listing.photos.map((p: any, idx: number) =>
            typeof p === 'string'
              ? { url: p, isCover: idx === 0, orderIndex: idx }
              : { url: p?.url || '', isCover: Boolean(p?.isCover), orderIndex: p?.orderIndex ?? idx },
          ).filter((p: any) => Boolean(p.url))
        : [],
      savedAt: r.createdAt,
    }));
  }

  async toggleWishlistItem(
    userId: string,
    listingId: string,
  ): Promise<{ saved: boolean; listingId: string }> {
    const listing = await this.prisma.hostApplication.findFirst({
      where: {
        id: listingId,
        status: 'APPROVED',
        OR: [{ userId: null }, { user: { status: { not: 'SUSPENDED' } } }],
      },
      select: { id: true },
    });
    if (!listing) {
      throw new NotFoundException('Approved listing not found.');
    }

    const existing = await this.prisma.wishlistItem.findUnique({
      where: { userId_listingId: { userId, listingId } },
      select: { id: true },
    });

    if (existing) {
      await this.prisma.wishlistItem.delete({ where: { id: existing.id } });
      return { saved: false, listingId };
    }

    await this.prisma.wishlistItem.create({
      data: { userId, listingId },
    });
    return { saved: true, listingId };
  }
}
