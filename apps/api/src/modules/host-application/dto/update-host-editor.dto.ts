import {
  ArrayMaxSize,
  IsArray,
  IsBoolean,
  IsIn,
  IsInt,
  IsNumber,
  IsObject,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  registerDecorator,
  ValidationArguments,
  ValidationOptions,
} from 'class-validator';
import {
  ALLOWED_SCENIC_VIEWS,
  IsValidPublicAddressParts,
  PublicAddressPartsPayload,
  ScenicViewKey,
} from './location-editor.dto';
import { HouseRulesPayload, IsValidHouseRules } from './house-rules-editor.dto';
import {
  IsValidSafetyDisclosures,
  SafetyDisclosuresPayload,
} from './guest-safety-editor.dto';

export const ALLOWED_BED_KEYS = [
  'single',
  'double',
  'queen',
  'king',
  'small_double',
  'bunk_bed',
  'sofa_bed',
  'sofa',
  'floor_mattress',
  'airbed',
  'cot',
  'toddler_bed',
  'hammock',
  'water_bed',
] as const;

export type BedTypeKey = (typeof ALLOWED_BED_KEYS)[number];

export const ALLOWED_DISCOUNT_KEYS = [
  'weekly',
  'monthly',
  'topRated',
  'newListing',
  'lastMinute',
] as const;

export const ALLOWED_BOOKING_TYPES = [
  'INSTANT_BOOK',
  'INSTANT',
  'INSTANT_TRACK_RECORD',
  'MANUAL_REVIEW',
  'REQUEST',
] as const;

export type BookingSettingValue = (typeof ALLOWED_BOOKING_TYPES)[number];

export const ALLOWED_ADVANCE_NOTICE_OPTIONS = [
  'SAME_DAY',
  '1_DAY',
  '2_DAYS',
  '3_DAYS',
  '7_DAYS',
] as const;

export type AdvanceNoticeOption = (typeof ALLOWED_ADVANCE_NOTICE_OPTIONS)[number];

export const ALLOWED_SAME_DAY_CUTOFF_TIMES = [
  '12:00 am',
  '6:00 am',
  '7:00 am',
  '8:00 am',
  '9:00 am',
  '10:00 am',
  '11:00 am',
  '12:00 pm',
  '1:00 pm',
  '2:00 pm',
  '3:00 pm',
  '4:00 pm',
  '5:00 pm',
  '6:00 pm',
  '7:00 pm',
  '8:00 pm',
  '9:00 pm',
  '10:00 pm',
  '11:00 pm',
] as const;

export const ALLOWED_WEEKDAY_KEYS = [
  'sunday',
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
] as const;

export type WeekdayKey = (typeof ALLOWED_WEEKDAY_KEYS)[number];
export type CustomMinNightsByDayPayload = Partial<Record<WeekdayKey, number | null>>;

export const ALLOWED_ACCESSIBILITY_FEATURES = [
  'disabled_parking_spot',
  'lit_path_to_entrance',
  'step_free_access',
  'wide_entrance_32in',
  'pool_or_hot_tub_hoist',
  'ceiling_or_mobile_hoist',
] as const;

export type AccessibilityFeatureKey = (typeof ALLOWED_ACCESSIBILITY_FEATURES)[number];

export const ALLOWED_SHORT_TERM_POLICIES = ['FLEXIBLE', 'MODERATE', 'LIMITED', 'FIRM'] as const;
export type ShortTermPolicyValue = (typeof ALLOWED_SHORT_TERM_POLICIES)[number];

export const ALLOWED_LONG_TERM_POLICIES = ['FIRM_LONG_TERM', 'STRICT_LONG_TERM'] as const;
export type LongTermPolicyValue = (typeof ALLOWED_LONG_TERM_POLICIES)[number];

function IsValidCustomMinNightsByDay(options?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'isValidCustomMinNightsByDay',
      target: object.constructor,
      propertyName,
      options,
      validator: {
        validate(value: unknown) {
          if (value === undefined || value === null) return true;
          if (typeof value !== 'object' || Array.isArray(value)) return false;
          const allowed = new Set<string>(ALLOWED_WEEKDAY_KEYS);
          return Object.entries(value as Record<string, unknown>).every(
            ([day, nights]) =>
              allowed.has(day) &&
              (nights === null ||
                (typeof nights === 'number' &&
                  Number.isInteger(nights) &&
                  nights >= 1 &&
                  nights <= 365)),
          );
        },
        defaultMessage(args: ValidationArguments) {
          return `${args.property} must map weekdays (sunday–saturday) to null or an integer between 1 and 365.`;
        },
      },
    });
  };
}

export type DiscountKey = (typeof ALLOWED_DISCOUNT_KEYS)[number];
export type HostDiscountsPayload = Partial<Record<DiscountKey, number>>;

function IsValidDiscounts(options?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'isValidDiscounts',
      target: object.constructor,
      propertyName,
      options,
      validator: {
        validate(value: unknown) {
          if (value === undefined) return true;
          if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
          const allowed = new Set<string>(ALLOWED_DISCOUNT_KEYS);
          return Object.entries(value as Record<string, unknown>).every(
            ([key, pct]) =>
              allowed.has(key) &&
              typeof pct === 'number' &&
              Number.isInteger(pct) &&
              pct >= 0 &&
              pct <= 90,
          );
        },
        defaultMessage(args: ValidationArguments) {
          return `${args.property} must contain integer discount percentages between 0 and 90.`;
        },
      },
    });
  };
}

export interface SleepingRoomPayload {
  roomId: string;
  label: string;
  photoUrl?: string | null;
  beds: Partial<Record<BedTypeKey, number>>;
}

function IsValidPhotoTour(options?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'isValidPhotoTour',
      target: object.constructor,
      propertyName,
      options,
      validator: {
        validate(value: unknown) {
          if (value === undefined) return true;
          if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
          return Object.entries(value as Record<string, unknown>).every(
            ([key, urls]) =>
              typeof key === 'string' &&
              key.trim().length > 0 &&
              Array.isArray(urls) &&
              urls.every((u) => typeof u === 'string'),
          );
        },
        defaultMessage(args: ValidationArguments) {
          return `${args.property} must map space keys to arrays of photo URLs.`;
        },
      },
    });
  };
}

function IsValidSleepingArrangements(options?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'isValidSleepingArrangements',
      target: object.constructor,
      propertyName,
      options,
      validator: {
        validate(value: unknown) {
          if (value === undefined) return true;
          if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
          const allowedSet = new Set<string>(ALLOWED_BED_KEYS);
          return Object.entries(value as Record<string, any>).every(([roomId, room]) => {
            if (!roomId.trim() || !room || typeof room !== 'object' || Array.isArray(room)) {
              return false;
            }
            if (typeof room.roomId !== 'string' || !room.roomId.trim()) return false;
            if (typeof room.label !== 'string' || !room.label.trim()) return false;
            if (
              room.photoUrl !== undefined &&
              room.photoUrl !== null &&
              typeof room.photoUrl !== 'string'
            ) {
              return false;
            }
            if (!room.beds || typeof room.beds !== 'object' || Array.isArray(room.beds)) {
              return false;
            }
            return Object.entries(room.beds as Record<string, unknown>).every(
              ([bedKey, count]) =>
                allowedSet.has(bedKey) &&
                typeof count === 'number' &&
                Number.isInteger(count) &&
                count >= 0 &&
                count <= 20,
            );
          });
        },
        defaultMessage(args: ValidationArguments) {
          return `${args.property} must contain valid rooms with integer bed counts between 0 and 20.`;
        },
      },
    });
  };
}

export class UpdateHostEditorDto {
  @IsOptional()
  @IsString()
  @MaxLength(100)
  title?: string;

  @IsOptional()
  @IsArray()
  photos?: Array<string | { url: string; isCover?: boolean; orderIndex?: number }>;

  @IsOptional()
  @IsObject()
  @IsValidPhotoTour()
  photoTour?: Record<string, string[]>;

  @IsOptional()
  @IsObject()
  @IsValidSleepingArrangements()
  sleepingArrangements?: Record<string, SleepingRoomPayload>;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  category?: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  placeType?: string;

  @IsOptional()
  @IsInt()
  @Min(10000, { message: 'Nightly base price must be at least ₹100.' })
  @Max(10000000000, { message: 'Nightly base price cannot exceed ₹10,00,00,000.' })
  basePricePaise?: number;

  @IsOptional()
  @IsBoolean()
  hasWeekendSurcharge?: boolean;

  @IsOptional()
  @IsInt()
  @Min(0, { message: 'Weekend surcharge rate must be between 0% and 100%.' })
  @Max(100, { message: 'Weekend surcharge rate must be between 0% and 100%.' })
  weekendSurchargeRate?: number;

  @IsOptional()
  @IsObject()
  @IsValidDiscounts()
  discounts?: HostDiscountsPayload;

  @IsOptional()
  @IsString()
  @IsIn(ALLOWED_BOOKING_TYPES, {
    message: 'Booking setting must be Instant Book, Good Track Record, or Review All Requests.',
  })
  bookingType?: BookingSettingValue;

  @IsOptional()
  @IsString()
  @MaxLength(400, { message: 'Pre-booking message cannot exceed 400 characters.' })
  preBookingMessage?: string;

  @IsOptional()
  @IsInt()
  @Min(1, { message: 'Minimum nights must be at least 1.' })
  @Max(365, { message: 'Minimum nights cannot exceed 365.' })
  minNights?: number;

  @IsOptional()
  @IsInt()
  @Min(1, { message: 'Maximum nights must be at least 1.' })
  @Max(365, { message: 'Maximum nights cannot exceed 365.' })
  maxNights?: number;

  @IsOptional()
  @IsBoolean()
  allowLongerStays?: boolean;

  @IsOptional()
  @IsString()
  @IsIn(ALLOWED_ADVANCE_NOTICE_OPTIONS, {
    message: 'Advance notice must be Same day, 1 day, 2 days, 3 days, or 7 days.',
  })
  advanceNotice?: AdvanceNoticeOption;

  @IsOptional()
  @IsBoolean()
  allowSameDayRequests?: boolean;

  @IsOptional()
  @IsString()
  @IsIn(ALLOWED_SAME_DAY_CUTOFF_TIMES, {
    message: 'Same-day cutoff time must be a valid hourly slot.',
  })
  sameDayCutoffTime?: string;

  @IsOptional()
  @IsObject()
  @IsValidCustomMinNightsByDay()
  customMinNightsByDay?: CustomMinNightsByDayPayload;

  @IsOptional()
  @IsInt()
  @Min(1, { message: 'Maximum overnight guests must be at least 1.' })
  @Max(50, { message: 'Maximum overnight guests cannot exceed 50.' })
  guestCapacity?: number;

  @IsOptional()
  @IsString()
  @MaxLength(500, { message: 'Listing description cannot exceed 500 characters.' })
  propertyDescription?: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000, { message: 'Your property details cannot exceed 2000 characters.' })
  propertyDetailsText?: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000, { message: 'Guest access details cannot exceed 2000 characters.' })
  guestAccessText?: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000, { message: 'Interaction with guests cannot exceed 2000 characters.' })
  guestInteractionText?: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000, { message: 'Other details to note cannot exceed 2000 characters.' })
  otherDetailsText?: string;

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(200, { message: 'Cannot select more than 200 amenities.' })
  @IsString({ each: true })
  @MaxLength(64, { each: true })
  amenityIds?: string[];

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(20, { message: 'Invalid accessibility features list.' })
  @IsIn(ALLOWED_ACCESSIBILITY_FEATURES, {
    each: true,
    message: 'Accessibility feature must be a supported feature ID.',
  })
  accessibilityFeatures?: AccessibilityFeatureKey[];

  @IsOptional()
  @IsObject()
  @IsValidPublicAddressParts()
  publicAddressParts?: PublicAddressPartsPayload;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  formattedAddress?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  city?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  state?: string;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  postalCode?: string;

  @IsOptional()
  @IsNumber()
  @Min(-90)
  @Max(90)
  latitude?: number;

  @IsOptional()
  @IsNumber()
  @Min(-180)
  @Max(180)
  longitude?: number;

  @IsOptional()
  @IsBoolean()
  isPreciseLocation?: boolean;

  @IsOptional()
  @IsString()
  @MaxLength(2000, { message: 'Neighbourhood description cannot exceed 2000 characters.' })
  neighbourhoodDescription?: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000, { message: 'Getting around details cannot exceed 2000 characters.' })
  gettingAroundText?: string;

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(21, { message: 'Cannot select more than 21 scenic views.' })
  @IsIn(ALLOWED_SCENIC_VIEWS, { each: true, message: 'Scenic view must be a valid option.' })
  scenicViews?: ScenicViewKey[];

  @IsOptional()
  @IsObject()
  @IsValidHouseRules()
  houseRules?: HouseRulesPayload;

  @IsOptional()
  @IsInt()
  @Min(1, { message: 'Total floors must be at least 1.' })
  @Max(200, { message: 'Total floors cannot exceed 200.' })
  totalFloors?: number | null;

  @IsOptional()
  @IsInt()
  @Min(1, { message: 'Listing floor must be at least 1.' })
  @Max(200, { message: 'Listing floor cannot exceed 200.' })
  listingFloor?: number | null;

  @IsOptional()
  @IsInt()
  @Min(1800, { message: 'Year built must be 1800 or later.' })
  @Max(2100, { message: 'Year built cannot exceed 2100.' })
  yearBuilt?: number | null;

  @IsOptional()
  @IsInt()
  @Min(1, { message: 'Property size must be at least 1.' })
  @Max(1000000, { message: 'Property size cannot exceed 1,000,000.' })
  propertySize?: number | null;

  @IsOptional()
  @IsIn(['sq ft', 'sq m'], { message: 'Size unit must be sq ft or sq m.' })
  sizeUnit?: 'sq ft' | 'sq m' | null;

  @IsOptional()
  @IsObject()
  @IsValidSafetyDisclosures()
  safetyDisclosures?: SafetyDisclosuresPayload;

  @IsOptional()
  @IsString()
  @IsIn(ALLOWED_SHORT_TERM_POLICIES, {
    message: 'Short-term cancellation policy must be FLEXIBLE, MODERATE, LIMITED, or FIRM.',
  })
  shortTermCancellationPolicy?: ShortTermPolicyValue;

  @IsOptional()
  @IsString()
  @IsIn(ALLOWED_LONG_TERM_POLICIES, {
    message: 'Long-term cancellation policy must be FIRM_LONG_TERM or STRICT_LONG_TERM.',
  })
  longTermCancellationPolicy?: LongTermPolicyValue;

  @IsOptional()
  @IsBoolean()
  nonRefundableOption?: boolean;
}
