import * as assert from 'node:assert/strict';
import { BadRequestException, ForbiddenException } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { UpdateHostEditorDto } from './dto/update-host-editor.dto';
import { HostApplicationService } from './host-application.service';

async function runTests() {
  let lastUpdateArgs: any = null;
  let instantBookEnabledFlag = true;
  const mockPrisma: any = {
    platformSetting: {
      findUnique: async () => ({
        key: 'listing_controls',
        value: { instantBookEnabled: instantBookEnabledFlag },
        updatedAt: new Date('2026-12-22T07:00:00Z'),
      }),
      upsert: async ({ create }: any) => {
        instantBookEnabledFlag = Boolean(create.value.instantBookEnabled);
        return {
          key: 'listing_controls',
          value: create.value,
          updatedAt: new Date('2026-12-22T07:05:00Z'),
        };
      },
    },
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
            hasWeekendSurcharge: false,
            weekendSurchargeRate: 6,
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
          basePricePaise: args.data.basePricePaise ?? BigInt(250000),
          hasWeekendSurcharge: args.data.hasWeekendSurcharge ?? false,
          weekendSurchargeRate: args.data.weekendSurchargeRate ?? 6,
          bookingType: args.data.bookingType ?? 'MANUAL_REVIEW',
          preBookingMessage:
            args.data.preBookingMessage !== undefined ? args.data.preBookingMessage : null,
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

  // 4. Owner updates global nightly basePricePaise & weekend surcharge cleanly without re-approval
  const priceRes = await service.updateEditorForHost('app-1', 'owner-1', {
    basePricePaise: 325000,
    hasWeekendSurcharge: true,
    weekendSurchargeRate: 15,
  });
  assert.equal(priceRes.status, 'APPROVED');
  assert.equal(lastUpdateArgs.data.basePricePaise, BigInt(325000));
  assert.equal(lastUpdateArgs.data.hasWeekendSurcharge, true);
  assert.equal(lastUpdateArgs.data.weekendSurchargeRate, 15);
  assert.equal(priceRes.basePriceRupees, 3250);
  assert.equal(priceRes.hasWeekendSurcharge, true);
  assert.equal(priceRes.weekendSurchargeRate, 15);

  // 5. DTO validation rejects basePricePaise < ₹100 (10000 paise) and weekendSurchargeRate > 100
  const invalidDto = plainToInstance(UpdateHostEditorDto, {
    basePricePaise: 5000,
    weekendSurchargeRate: 120,
    discounts: { weekly: 95 },
  });
  const dtoErrors = await validate(invalidDto);
  assert.equal(dtoErrors.length, 3);

  // 6. Owner saves weekly & monthly discounts cleanly without resetting APPROVED status
  const discountRes = await service.updateEditorForHost('app-1', 'owner-1', {
    discounts: {
      weekly: 10,
      monthly: 25,
      topRated: 0,
      newListing: 20,
      lastMinute: 0,
    },
  });
  assert.equal(discountRes.status, 'APPROVED');
  assert.deepEqual(lastUpdateArgs.data.discounts, {
    weekly: 10,
    monthly: 25,
    topRated: 0,
    newListing: 20,
    lastMinute: 0,
  });

  // 7. Owner updates bookingType & preBookingMessage (HTML sanitized) without losing APPROVED status
  const bookingRes = await service.updateEditorForHost('app-1', 'owner-1', {
    bookingType: 'INSTANT_TRACK_RECORD',
    preBookingMessage: '  <b>Hello!</b> Please share your check-in ETA.  ',
  });
  assert.equal(bookingRes.status, 'APPROVED');
  assert.equal(lastUpdateArgs.data.bookingType, 'INSTANT_TRACK_RECORD');
  assert.equal(lastUpdateArgs.data.preBookingMessage, 'Hello! Please share your check-in ETA.');
  assert.equal(bookingRes.bookingType, 'INSTANT_TRACK_RECORD');
  assert.equal(bookingRes.preBookingMessage, 'Hello! Please share your check-in ETA.');

  // 8. DTO rejects invalid bookingType or > 400 char preBookingMessage
  const badBookingDto = plainToInstance(UpdateHostEditorDto, {
    bookingType: 'INVALID_MODE',
    preBookingMessage: 'x'.repeat(401),
  });
  const bookingDtoErrors = await validate(badBookingDto);
  assert.equal(bookingDtoErrors.length, 2);

  // 9. Super Admin disabling Instant Book blocks switching to INSTANT_BOOK and toggles cleanly
  const offControls = await service.updateListingControls('admin-1', false);
  assert.equal(offControls.instantBookEnabled, false);
  await assert.rejects(
    () =>
      service.updateEditorForHost('app-1', 'owner-1', {
        bookingType: 'INSTANT_BOOK',
      }),
    BadRequestException,
  );
  const onControls = await service.updateListingControls('admin-1', true);
  assert.equal(onControls.instantBookEnabled, true);

  console.log('host-application.editor.spec.ts: ALL 9 TESTS PASSED');
}

runTests().catch((err) => {
  console.error(err);
  process.exit(1);
});
