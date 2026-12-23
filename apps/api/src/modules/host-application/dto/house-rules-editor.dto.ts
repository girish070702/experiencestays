import { registerDecorator, ValidationArguments, ValidationOptions } from 'class-validator';

export type SmokingPolicyValue = 'NOT_ALLOWED' | 'ALLOWED' | 'OUTDOORS_ONLY';

export interface HouseRulesPayload {
  petsAllowed?: boolean | null;
  smokingPolicy?: SmokingPolicyValue | null;
  quietHoursStart?: string | null;
  quietHoursEnd?: string | null;
  eventsAllowed?: boolean | null;
  commercialPhotographyAllowed?: boolean | null;
  lockUpRequired?: boolean | null;
  lockUpInstructions?: string | null;
  duringStay?: string | null;
  beforeCheckout?: string | null;
  finesDetails?: string | null;
}

const ALLOWED_KEYS = new Set([
  'petsAllowed',
  'smokingPolicy',
  'quietHoursStart',
  'quietHoursEnd',
  'eventsAllowed',
  'commercialPhotographyAllowed',
  'lockUpRequired',
  'lockUpInstructions',
  'duringStay',
  'beforeCheckout',
  'finesDetails',
]);

const ALLOWED_SMOKING = new Set(['NOT_ALLOWED', 'ALLOWED', 'OUTDOORS_ONLY']);

export function IsValidHouseRules(options?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'isValidHouseRules',
      target: object.constructor,
      propertyName,
      options,
      validator: {
        validate(value: unknown) {
          if (value === undefined || value === null) return true;
          if (typeof value !== 'object' || Array.isArray(value)) return false;
          for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
            if (!ALLOWED_KEYS.has(k)) return false;
            if (v === null || v === undefined) continue;
            if (
              k === 'petsAllowed' ||
              k === 'eventsAllowed' ||
              k === 'commercialPhotographyAllowed' ||
              k === 'lockUpRequired'
            ) {
              if (typeof v !== 'boolean') return false;
            } else if (k === 'smokingPolicy') {
              if (typeof v !== 'string' || !ALLOWED_SMOKING.has(v)) return false;
            } else if (k === 'quietHoursStart' || k === 'quietHoursEnd') {
              if (typeof v !== 'string' || v.length > 20) return false;
            } else {
              if (typeof v !== 'string' || v.length > 500) return false;
            }
          }
          return true;
        },
        defaultMessage(args: ValidationArguments) {
          return `${args.property} contains invalid house rule values or exceeds 500 characters.`;
        },
      },
    });
  };
}
