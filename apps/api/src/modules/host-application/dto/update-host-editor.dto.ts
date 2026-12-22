import {
  IsArray,
  IsObject,
  IsOptional,
  IsString,
  MaxLength,
  registerDecorator,
  ValidationArguments,
  ValidationOptions,
} from 'class-validator';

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
}
