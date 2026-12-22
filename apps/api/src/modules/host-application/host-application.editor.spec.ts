import * as assert from 'node:assert/strict';
import { BadRequestException, ForbiddenException } from '@nestjs/common';
import { HostApplicationService } from './host-application.service';

async function runTests() {
  let lastUpdateArgs: any = null;
  const mockPrisma: any = {
    hostApplication: {
      findUnique: async ({ where }: any) => {
        if (where.id === 'app-1') {
          return {
            id: 'app-1',
            userId: 'owner-1',
            status: 'APPROVED',
            photos: ['https://cdn.example.com/1.jpg'],
            propertyTitle: 'Test Villa',
            basePricePaise: BigInt(250000),
          };
        }
        return null;
      },
      update: async (args: any) => {
        lastUpdateArgs = args;
        return {
          id: args.where.id,
          userId: 'owner-1',
          status: args.data.status ?? 'APPROVED',
          propertyTitle: 'Test Villa',
          photoTour: args.data.photoTour ?? {},
          sleepingArrangements: args.data.sleepingArrangements ?? {},
          basePricePaise: BigInt(250000),
        };
      },
    },
  };
  const mockNotifications: any = { createNotification: async () => {} };
  const mockModeration: any = {
    evaluateListingImages: async () => ({ passed: true, reasons: [] }),
  };

  const service = new HostApplicationService(mockPrisma, mockNotifications, mockModeration);

  // 1. Non-owner rejected with 403 Forbidden (IDOR defense)
  await assert.rejects(
    () =>
      service.updateEditorForHost('app-1', 'other-user', {
        sleepingArrangements: {
          'living-room': { roomId: 'living-room', label: 'Living room', beds: { sofa: 1 } },
        },
      }),
    ForbiddenException,
  );

  // 2. Negative bed count rejected with 400 BadRequest
  await assert.rejects(
    () =>
      service.updateEditorForHost('app-1', 'owner-1', {
        sleepingArrangements: {
          'living-room': { roomId: 'living-room', label: 'Living room', beds: { sofa: -1 } },
        },
      }),
    BadRequestException,
  );

  // 3. Owner saves photoTour + sleepingArrangements cleanly and APPROVED status stays APPROVED
  const res = await service.updateEditorForHost('app-1', 'owner-1', {
    photoTour: {
      'living-room': ['https://cdn.example.com/lr.jpg'],
      bedroom: ['https://cdn.example.com/br.jpg'],
    },
    sleepingArrangements: {
      'living-room': {
        roomId: 'living-room',
        label: 'Living room',
        photoUrl: 'https://cdn.example.com/lr.jpg',
        beds: { sofa: 1, single: 0 },
      },
    },
  });

  assert.equal(res.status, 'APPROVED');
  assert.deepEqual(lastUpdateArgs.data.photoTour, {
    'living-room': ['https://cdn.example.com/lr.jpg'],
    bedroom: ['https://cdn.example.com/br.jpg'],
  });
  assert.deepEqual(lastUpdateArgs.data.sleepingArrangements['living-room'].beds, { sofa: 1 });
  console.log('host-application.editor.spec.ts: ALL 3 TESTS PASSED');
}

runTests().catch((err) => {
  console.error(err);
  process.exit(1);
});
