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
          minNights: args.data.minNights ?? 1,
          maxNights: args.data.maxNights ?? 365,
          allowLongerStays: args.data.allowLongerStays ?? false,
          advanceNotice: args.data.advanceNotice ?? 'SAME_DAY',
          allowSameDayRequests: args.data.allowSameDayRequests ?? false,
          sameDayCutoffTime: args.data.sameDayCutoffTime ?? '12:00 am',
          customMinNightsByDay: args.data.customMinNightsByDay ?? {},
          guestCapacity: args.data.guestCapacity ?? 4,
          propertyDescription:
            args.data.propertyDescription !== undefined ? args.data.propertyDescription : null,
          propertyDetailsText:
            args.data.propertyDetailsText !== undefined ? args.data.propertyDetailsText : null,
          guestAccessText:
            args.data.guestAccessText !== undefined ? args.data.guestAccessText : null,
          guestInteractionText:
            args.data.guestInteractionText !== undefined ? args.data.guestInteractionText : null,
          otherDetailsText:
            args.data.otherDetailsText !== undefined ? args.data.otherDetailsText : null,
          amenityIds: args.data.amenityIds ?? [],
          accessibilityFeatures: args.data.accessibilityFeatures ?? [],
          isPreciseLocation: args.data.isPreciseLocation ?? false,
          publicAddressParts: args.data.publicAddressParts ?? {},
          neighbourhoodDescription:
            args.data.neighbourhoodDescription !== undefined
              ? args.data.neighbourhoodDescription
              : null,
          gettingAroundText:
            args.data.gettingAroundText !== undefined ? args.data.gettingAroundText : null,
          scenicViews: args.data.scenicViews ?? [],
          houseRules: args.data.houseRules ?? {},
          totalFloors: args.data.totalFloors !== undefined ? args.data.totalFloors : null,
          listingFloor: args.data.listingFloor !== undefined ? args.data.listingFloor : null,
          yearBuilt: args.data.yearBuilt !== undefined ? args.data.yearBuilt : null,
          propertySize: args.data.propertySize !== undefined ? args.data.propertySize : null,
          sizeUnit: args.data.sizeUnit !== undefined ? args.data.sizeUnit : 'sq ft',
          safetyDisclosures: args.data.safetyDisclosures ?? {},
          shortTermCancellationPolicy: args.data.shortTermCancellationPolicy ?? 'MODERATE',
          longTermCancellationPolicy: args.data.longTermCancellationPolicy ?? 'FIRM_LONG_TERM',
          nonRefundableOption: args.data.nonRefundableOption ?? false,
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

  // 3. Owner saves new photoTour + sleepingArrangements cleanly; new photos trigger Tier 2 PENDING_REVIEW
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

  assert.equal(res.status, 'PENDING_REVIEW');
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

  // 10. Owner saves valid availability settings without losing APPROVED status
  const availRes = await service.updateEditorForHost('app-1', 'owner-1', {
    minNights: 2,
    maxNights: 90,
    allowLongerStays: true,
    advanceNotice: '1_DAY',
    allowSameDayRequests: true,
    sameDayCutoffTime: '8:00 am',
    customMinNightsByDay: { friday: 3, saturday: 3, sunday: null },
  });
  assert.equal(availRes.status, 'APPROVED');
  assert.equal(availRes.minNights, 2);
  assert.equal(availRes.maxNights, 90);
  assert.equal(availRes.allowLongerStays, true);
  assert.equal(availRes.advanceNotice, '1_DAY');
  assert.equal(availRes.allowSameDayRequests, true);
  assert.equal(availRes.sameDayCutoffTime, '8:00 am');
  assert.deepEqual(availRes.customMinNightsByDay, { friday: 3, saturday: 3 });

  // 11. Rejects minNights > maxNights and customMinNightsByDay > maxNights
  await assert.rejects(
    () =>
      service.updateEditorForHost('app-1', 'owner-1', {
        minNights: 10,
        maxNights: 5,
      }),
    BadRequestException,
  );
  await assert.rejects(
    () =>
      service.updateEditorForHost('app-1', 'owner-1', {
        maxNights: 5,
        customMinNightsByDay: { saturday: 6 },
      }),
    BadRequestException,
  );

  // 12. DTO rejects invalid advanceNotice, sameDayCutoffTime, and out-of-range nights
  const badAvailDto = plainToInstance(UpdateHostEditorDto, {
    minNights: 0,
    maxNights: 500,
    advanceNotice: '5_DAYS',
    sameDayCutoffTime: '99:00 pm',
    customMinNightsByDay: { funday: 2 },
  });
  const availDtoErrors = await validate(badAvailDto);
  assert.equal(availDtoErrors.length, 5);

  // 13. Owner updates guestCapacity cleanly and DTO rejects out-of-range guestCapacity
  const guestCapRes = await service.updateEditorForHost('app-1', 'owner-1', {
    guestCapacity: 8,
  });
  assert.equal(guestCapRes.status, 'APPROVED');
  assert.equal(guestCapRes.guestCapacity, 8);
  assert.equal(lastUpdateArgs.data.guestCapacity, 8);

  const badGuestCapDto = plainToInstance(UpdateHostEditorDto, { guestCapacity: 0 });
  const guestCapErrors = await validate(badGuestCapDto);
  assert.equal(guestCapErrors.length, 1);

  // 14. Owner updates all 5 description fields (XSS tags stripped) and DTO rejects > 500 chars
  const descRes = await service.updateEditorForHost('app-1', 'owner-1', {
    propertyDescription: '  <script>alert(1)</script>Peaceful Jaipur 2BHK.  ',
    propertyDetailsText: '<b>2 bedrooms</b> with balcony.',
    guestAccessText: 'Full apartment access.',
    guestInteractionText: 'Available on phone.',
    otherDetailsText: 'No loud music after 10 PM.',
  });
  assert.equal(descRes.status, 'APPROVED');
  assert.equal(descRes.propertyDescription, 'alert(1)Peaceful Jaipur 2BHK.');
  assert.equal(descRes.propertyDetailsText, '2 bedrooms with balcony.');
  assert.equal(descRes.guestAccessText, 'Full apartment access.');
  assert.equal(descRes.guestInteractionText, 'Available on phone.');
  assert.equal(descRes.otherDetailsText, 'No loud music after 10 PM.');

  const badDescDto = plainToInstance(UpdateHostEditorDto, {
    propertyDescription: 'a'.repeat(501),
  });
  const descErrors = await validate(badDescDto);
  assert.equal(descErrors.length, 1);

  // 15. Owner updates amenityIds (deduplicated & normalized) and DTO rejects non-string items
  const amenityRes = await service.updateEditorForHost('app-1', 'owner-1', {
    amenityIds: ['air_conditioning', 'Wifi', 'air_conditioning', 'free_parking_on_premises'],
  });
  assert.equal(amenityRes.status, 'APPROVED');
  assert.deepEqual(amenityRes.amenityIds, [
    'air_conditioning',
    'wifi',
    'free_parking_on_premises',
  ]);

  const badAmenityDto = plainToInstance(UpdateHostEditorDto, {
    amenityIds: [123, 'wifi'],
  });
  const amenityErrors = await validate(badAmenityDto);
  assert.equal(amenityErrors.length, 1);

  // 16. Owner updates accessibilityFeatures (deduplicated) and DTO rejects unknown keys
  const accessRes = await service.updateEditorForHost('app-1', 'owner-1', {
    accessibilityFeatures: ['step_free_access', 'disabled_parking_spot', 'step_free_access'],
  });
  assert.equal(accessRes.status, 'APPROVED');
  assert.deepEqual(accessRes.accessibilityFeatures, [
    'step_free_access',
    'disabled_parking_spot',
  ]);

  const badAccessDto = plainToInstance(UpdateHostEditorDto, {
    accessibilityFeatures: ['unknown_feature'],
  });
  const accessErrors = await validate(badAccessDto);
  assert.equal(accessErrors.length, 1);

  // 17. Owner updates location fields (scenicViews, neighbourhood, gettingAround, isPreciseLocation)
  const locRes = await service.updateEditorForHost('app-1', 'owner-1', {
    isPreciseLocation: true,
    neighbourhoodDescription: '<b>Quiet</b> residential colony.',
    gettingAroundText: 'Metro station 500m away.',
    scenicViews: ['mountain_view', 'garden_view', 'mountain_view'],
    publicAddressParts: { city: 'Jaipur', state: 'Rajasthan', postalCode: '302020' },
    city: 'Jaipur',
    state: 'Rajasthan',
    postalCode: '302020',
  });
  assert.equal(locRes.status, 'APPROVED');
  assert.equal(locRes.isPreciseLocation, true);
  assert.equal(locRes.neighbourhoodDescription, 'Quiet residential colony.');
  assert.equal(locRes.gettingAroundText, 'Metro station 500m away.');
  assert.deepEqual(locRes.scenicViews, ['mountain_view', 'garden_view']);

  const badLocDto = plainToInstance(UpdateHostEditorDto, {
    scenicViews: ['invalid_view'],
    latitude: 120,
  });
  const locErrors = await validate(badLocDto);
  assert.equal(locErrors.length, 2);

  // 18. Owner updates houseRules (XSS stripped) and DTO rejects invalid smokingPolicy
  const hrRes = await service.updateEditorForHost('app-1', 'owner-1', {
    houseRules: {
      petsAllowed: false,
      smokingPolicy: 'OUTDOORS_ONLY',
      quietHoursStart: '10:00 pm',
      quietHoursEnd: '7:00 am',
      eventsAllowed: false,
      commercialPhotographyAllowed: true,
      lockUpRequired: true,
      lockUpInstructions: '<b>Lock</b> main gate.',
      duringStay: 'No parties after 10 PM.',
      beforeCheckout: 'Turn off AC and lights.',
      finesDetails: 'HOA fine ₹2,000 for noise.',
    },
  });
  assert.equal(hrRes.status, 'APPROVED');
  assert.equal(hrRes.houseRules.smokingPolicy, 'OUTDOORS_ONLY');
  assert.equal(hrRes.houseRules.lockUpInstructions, 'Lock main gate.');

  const badHrDto = plainToInstance(UpdateHostEditorDto, {
    houseRules: { smokingPolicy: 'ANYWHERE' },
  });
  const hrErrors = await validate(badHrDto);
  assert.equal(hrErrors.length, 1);

  // 19. Owner updates property type details (floors, yearBuilt, propertySize, sizeUnit) and rejects listingFloor > totalFloors
  const ptRes = await service.updateEditorForHost('app-1', 'owner-1', {
    category: 'Apartment',
    placeType: 'ENTIRE_PLACE',
    totalFloors: 5,
    listingFloor: 3,
    yearBuilt: 2019,
    propertySize: 1250,
    sizeUnit: 'sq ft',
  });
  assert.equal(ptRes.totalFloors, 5);
  assert.equal(ptRes.listingFloor, 3);
  assert.equal(ptRes.yearBuilt, 2019);
  assert.equal(ptRes.propertySize, 1250);
  assert.equal(ptRes.sizeUnit, 'sq ft');

  await assert.rejects(
    () =>
      service.updateEditorForHost('app-1', 'owner-1', {
        totalFloors: 2,
        listingFloor: 4,
      }),
    /Listing floor \(4\) cannot exceed total floors \(2\)/,
  );

  // 20. Owner updates safetyDisclosures (XSS stripped) and DTO rejects unknown keys
  const gsRes = await service.updateEditorForHost('app-1', 'owner-1', {
    safetyDisclosures: {
      notGoodForChildren2To12: true,
      hasExteriorCameras: true,
      exteriorCameraDetails: '<b>Front</b> gate camera only.',
      hasCarbonMonoxideAlarm: false,
      hasSmokeAlarm: true,
      mustClimbStairs: true,
      hasWeaponsOnProperty: false,
      specialConsiderations: 'Open terrace without railing.',
    },
  });
  assert.equal(gsRes.status, 'APPROVED');
  assert.equal(gsRes.safetyDisclosures.hasExteriorCameras, true);
  assert.equal(gsRes.safetyDisclosures.exteriorCameraDetails, 'Front gate camera only.');
  assert.equal(gsRes.safetyDisclosures.hasSmokeAlarm, true);

  const badGsDto = plainToInstance(UpdateHostEditorDto, {
    safetyDisclosures: { unknownFlag: true },
  });
  const gsErrors = await validate(badGsDto);
  assert.equal(gsErrors.length, 1);

  // 21. Owner updates cancellation policy & DTO rejects invalid enum values
  const cpRes = await service.updateEditorForHost('app-1', 'owner-1', {
    shortTermCancellationPolicy: 'FLEXIBLE',
    longTermCancellationPolicy: 'STRICT_LONG_TERM',
    nonRefundableOption: true,
  });
  assert.equal(cpRes.status, 'APPROVED');
  assert.equal(cpRes.shortTermCancellationPolicy, 'FLEXIBLE');
  assert.equal(cpRes.longTermCancellationPolicy, 'STRICT_LONG_TERM');
  assert.equal(cpRes.nonRefundableOption, true);

  const badCpDto = plainToInstance(UpdateHostEditorDto, {
    shortTermCancellationPolicy: 'SUPER_FLEX',
  });
  const cpErrors = await validate(badCpDto);
  assert.equal(cpErrors.length, 1);

  console.log('host-application.editor.spec.ts: ALL 21 TESTS PASSED');
}

runTests().catch((err) => {
  console.error(err);
  process.exit(1);
});
