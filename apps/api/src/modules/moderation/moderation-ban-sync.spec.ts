import * as assert from 'node:assert/strict';
import { ModerationService } from './moderation.service';
import { AuthService } from '../auth/auth.service';

async function runTests() {
  const users: Record<string, any> = {
    'u-1': { id: 'u-1', email: 'host@test.com', firstName: 'Host', lastName: 'One', status: 'ACTIVE' },
  };
  const apps: any[] = [
    { id: 'app-approved', userId: 'u-1', status: 'APPROVED', preBlockStatus: null, rejectionReason: null, reviewedBy: 'admin-1' },
    { id: 'app-pending', userId: 'u-1', status: 'PENDING_REVIEW', preBlockStatus: null, rejectionReason: null, reviewedBy: null },
    { id: 'app-manual-reject', userId: 'u-1', status: 'REJECTED', preBlockStatus: null, rejectionReason: 'Incomplete photos', reviewedBy: 'admin-1' },
  ];
  let sessionsRevoked = false;
  const strikes: Record<string, any> = {
    'u-1': { userId: 'u-1', strikeCount: 2, isBanned: true, lastWarningType: 'WARNING_2_BAN' },
  };

  const mockPrisma: any = {
    user: {
      findUnique: async ({ where }: any) => users[where.id] ?? null,
      update: async ({ where, data }: any) => {
        users[where.id] = { ...users[where.id], ...data };
        return users[where.id];
      },
    },
    userSession: {
      updateMany: async () => {
        sessionsRevoked = true;
        return { count: 1 };
      },
    },
    userAppeal: {
      findUnique: async ({ where }: any) =>
        where.id === 'appeal-1' ? { id: 'appeal-1', userId: 'u-1', user: users['u-1'] } : null,
      update: async ({ where, data }: any) => ({ id: where.id, userId: 'u-1', ...data }),
    },
    hostFraudStrike: {
      findUnique: async ({ where }: any) => strikes[where.userId] ?? null,
      updateMany: async ({ where, data }: any) => {
        let count = 0;
        for (const uid of where.userId?.in ?? []) {
          if (strikes[uid]) {
            Object.assign(strikes[uid], data);
            count++;
          }
        }
        return { count };
      },
    },
    hostApplication: {
      updateMany: async ({ where, data }: any) => {
        let count = 0;
        for (const a of apps) {
          const userMatch = where.userId?.in?.includes(a.userId);
          const statusMatch = where.status ? a.status === where.status : true;
          const reasonMatch = where.rejectionReason ? a.rejectionReason === where.rejectionReason : true;
          const orMatch = where.OR
            ? where.OR.some((cond: any) => {
                if (cond.preBlockStatus !== undefined && a.preBlockStatus !== cond.preBlockStatus) return false;
                if (cond.reviewedBy?.not === null && a.reviewedBy === null) return false;
                if (cond.reviewedBy === null && a.reviewedBy !== null) return false;
                return true;
              })
            : true;
          if (userMatch && statusMatch && reasonMatch && orMatch) {
            Object.assign(a, data);
            count++;
          }
        }
        return { count };
      },
    },
  };

  const moderation = new ModerationService(mockPrisma, {} as any);
  const auth = new AuthService(
    mockPrisma,
    {} as any,
    {} as any,
    { get: () => 'test-secret-key-min-32-chars-long-ok' } as any,
    undefined,
    moderation,
  );

  // 1. Banning user immediately blocks APPROVED & PENDING_REVIEW listings, revokes sessions, preserves manual reject
  await auth.updateUserStatusForAdmin('u-1', 'SUSPENDED' as any);
  assert.equal(users['u-1'].status, 'SUSPENDED');
  assert.equal(sessionsRevoked, true);
  assert.equal(apps[0].status, 'REJECTED');
  assert.equal(apps[0].preBlockStatus, 'APPROVED');
  assert.equal(apps[0].rejectionReason, ModerationService.SECURITY_BLOCK_REASON);
  assert.equal(apps[1].status, 'REJECTED');
  assert.equal(apps[1].preBlockStatus, 'PENDING_REVIEW');
  assert.equal(apps[2].rejectionReason, 'Incomplete photos');

  // 2. Unbanning user via updateUserStatusForAdmin restores APPROVED & PENDING_REVIEW, resets strikes, never touches manual reject
  await auth.updateUserStatusForAdmin('u-1', 'ACTIVE' as any);
  assert.equal(users['u-1'].status, 'ACTIVE');
  assert.equal(strikes['u-1'].strikeCount, 0);
  assert.equal(strikes['u-1'].isBanned, false);
  assert.equal(apps[0].status, 'APPROVED');
  assert.equal(apps[0].preBlockStatus, null);
  assert.equal(apps[0].rejectionReason, null);
  assert.equal(apps[1].status, 'PENDING_REVIEW');
  assert.equal(apps[1].preBlockStatus, null);
  assert.equal(apps[2].status, 'REJECTED');
  assert.equal(apps[2].rejectionReason, 'Incomplete photos');

  // 3. Re-ban then unban via reviewAppealForAdmin('APPROVED') also restores listings
  await auth.updateUserStatusForAdmin('u-1', 'SUSPENDED' as any);
  assert.equal(apps[0].status, 'REJECTED');
  await auth.reviewAppealForAdmin('appeal-1', 'APPROVED', 'Verified');
  assert.equal(users['u-1'].status, 'ACTIVE');
  assert.equal(apps[0].status, 'APPROVED');
  assert.equal(apps[1].status, 'PENDING_REVIEW');

  console.log('moderation-ban-sync.spec.ts: ALL 3 TESTS PASSED');
}

runTests().catch((err) => {
  console.error(err);
  process.exit(1);
});
