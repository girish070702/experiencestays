import { registerDecorator, ValidationArguments, ValidationOptions } from 'class-validator';

export interface SafetyDisclosuresPayload {
  // Safety considerations
  notGoodForChildren2To12?: boolean | null;
  notGoodForInfantsUnder2?: boolean | null;
  unsecuredPoolOrHotTub?: boolean | null;
  nearbyWater?: boolean | null;
  climbingOrPlayStructures?: boolean | null;
  heightsWithoutRails?: boolean | null;
  dangerousAnimals?: boolean | null;
  specialConsiderations?: string | null;

  // Safety devices
  hasExteriorCameras?: boolean | null;
  exteriorCameraDetails?: string | null;
  hasNoiseMonitors?: boolean | null;
  hasCarbonMonoxideAlarm?: boolean | null;
  hasSmokeAlarm?: boolean | null;

  // Property info
  mustClimbStairs?: boolean | null;
  potentialNoise?: boolean | null;
  petsLiveOnProperty?: boolean | null;
  noParkingOnProperty?: boolean | null;
  hasSharedSpaces?: boolean | null;
  limitedEssentialAmenities?: boolean | null;
  hasWeaponsOnProperty?: boolean | null;
}

export const SAFETY_DISCLOSURE_BOOL_KEYS = [
  'notGoodForChildren2To12',
  'notGoodForInfantsUnder2',
  'unsecuredPoolOrHotTub',
  'nearbyWater',
  'climbingOrPlayStructures',
  'heightsWithoutRails',
  'dangerousAnimals',
  'hasExteriorCameras',
  'hasNoiseMonitors',
  'hasCarbonMonoxideAlarm',
  'hasSmokeAlarm',
  'mustClimbStairs',
  'potentialNoise',
  'petsLiveOnProperty',
  'noParkingOnProperty',
  'hasSharedSpaces',
  'limitedEssentialAmenities',
  'hasWeaponsOnProperty',
] as const;

export const SAFETY_DISCLOSURE_TEXT_KEYS = [
  'specialConsiderations',
  'exteriorCameraDetails',
] as const;

const BOOL_SET = new Set<string>(SAFETY_DISCLOSURE_BOOL_KEYS);
const TEXT_SET = new Set<string>(SAFETY_DISCLOSURE_TEXT_KEYS);

export function IsValidSafetyDisclosures(options?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'isValidSafetyDisclosures',
      target: object.constructor,
      propertyName,
      options,
      validator: {
        validate(value: unknown) {
          if (value === undefined || value === null) return true;
          if (typeof value !== 'object' || Array.isArray(value)) return false;
          for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
            if (BOOL_SET.has(k)) {
              if (v !== null && v !== undefined && typeof v !== 'boolean') return false;
            } else if (TEXT_SET.has(k)) {
              if (v !== null && v !== undefined && (typeof v !== 'string' || v.length > 500)) {
                return false;
              }
            } else {
              return false;
            }
          }
          return true;
        },
        defaultMessage(args: ValidationArguments) {
          return `${args.property} contains invalid safety disclosure fields or text exceeding 500 characters.`;
        },
      },
    });
  };
}
