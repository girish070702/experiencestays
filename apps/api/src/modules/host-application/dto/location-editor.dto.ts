import { registerDecorator, ValidationArguments, ValidationOptions } from 'class-validator';

export const ALLOWED_SCENIC_VIEWS = [
  'bay_view',
  'beach_view',
  'canal_view',
  'city_skyline_view',
  'courtyard_view',
  'desert_view',
  'garden_view',
  'golf_course_view',
  'harbour_view',
  'lake_view',
  'marina_view',
  'mountain_view',
  'ocean_view',
  'park_view',
  'pool_view',
  'resort_view',
  'river_view',
  'sea_view',
  'valley_view',
  'vineyard_view',
  'landmark_view',
] as const;

export type ScenicViewKey = (typeof ALLOWED_SCENIC_VIEWS)[number];

export interface PublicAddressPartsPayload {
  flatHouse?: string;
  streetAddress?: string;
  landmark?: string;
  locality?: string;
  city?: string;
  state?: string;
  postalCode?: string;
}

const ALLOWED_ADDRESS_KEYS = new Set([
  'flatHouse',
  'streetAddress',
  'landmark',
  'locality',
  'city',
  'state',
  'postalCode',
]);

export function IsValidPublicAddressParts(options?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'isValidPublicAddressParts',
      target: object.constructor,
      propertyName,
      options,
      validator: {
        validate(value: unknown) {
          if (value === undefined || value === null) return true;
          if (typeof value !== 'object' || Array.isArray(value)) return false;
          return Object.entries(value as Record<string, unknown>).every(
            ([key, val]) =>
              ALLOWED_ADDRESS_KEYS.has(key) &&
              (val === undefined ||
                val === null ||
                (typeof val === 'string' && val.length <= 200)),
          );
        },
        defaultMessage(args: ValidationArguments) {
          return `${args.property} must contain valid address part strings (max 200 chars each).`;
        },
      },
    });
  };
}
