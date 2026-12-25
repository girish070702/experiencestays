import * as assert from 'node:assert/strict';
import { NotFoundException } from '@nestjs/common';
import { WishlistService } from './wishlist.service';

async function runTests() {
  const store = new Map<string, { id: string; userId: string; listingId: string; createdAt: Date }>();

  const mockPrisma: any = {
    hostApplication: {
      findFirst: async ({ where }: any) => (where.id === 'listing-1' ? { id: 'listing-1' } : null),
    },
    wishlistItem: {
      findMany: async ({ where }: any) =>
        Array.from(store.values())
          .filter((r) => r.userId === where.userId)
          .map((r) => ({ listingId: r.listingId })),
      findUnique: async ({ where }: any) => {
        const key = `${where.userId_listingId.userId}:${where.userId_listingId.listingId}`;
        return store.get(key) ?? null;
      },
      create: async ({ data }: any) => {
        const key = `${data.userId}:${data.listingId}`;
        const row = { id: `w-${store.size + 1}`, ...data, createdAt: new Date() };
        store.set(key, row);
        return row;
      },
      delete: async ({ where }: any) => {
        for (const [k, v] of store.entries()) {
          if (v.id === where.id) store.delete(k);
        }
      },
    },
  };

  const service = new WishlistService(mockPrisma);

  // 1. Rejects non-existent or unapproved listing
  await assert.rejects(
    () => service.toggleWishlistItem('user-1', 'missing-id'),
    NotFoundException,
  );

  // 2. Toggle adds then removes
  const added = await service.toggleWishlistItem('user-1', 'listing-1');
  assert.deepEqual(added, { saved: true, listingId: 'listing-1' });
  assert.deepEqual(await service.getMyWishlistIds('user-1'), ['listing-1']);

  const removed = await service.toggleWishlistItem('user-1', 'listing-1');
  assert.deepEqual(removed, { saved: false, listingId: 'listing-1' });
  assert.deepEqual(await service.getMyWishlistIds('user-1'), []);

  console.log('wishlist.spec.ts: ALL 3 TESTS PASSED');
}

runTests().catch((err) => {
  console.error(err);
  process.exit(1);
});
