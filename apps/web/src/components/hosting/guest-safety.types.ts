export type GuestSafetyCategoryId = 'considerations' | 'devices' | 'property-info';

export type GuestSafetyBoolKey =
  | 'notGoodForChildren2To12'
  | 'notGoodForInfantsUnder2'
  | 'unsecuredPoolOrHotTub'
  | 'nearbyWater'
  | 'climbingOrPlayStructures'
  | 'heightsWithoutRails'
  | 'dangerousAnimals'
  | 'hasExteriorCameras'
  | 'hasNoiseMonitors'
  | 'hasCarbonMonoxideAlarm'
  | 'hasSmokeAlarm'
  | 'mustClimbStairs'
  | 'potentialNoise'
  | 'petsLiveOnProperty'
  | 'noParkingOnProperty'
  | 'hasSharedSpaces'
  | 'limitedEssentialAmenities'
  | 'hasWeaponsOnProperty';

export interface GuestSafetyState {
  notGoodForChildren2To12: boolean | null;
  notGoodForInfantsUnder2: boolean | null;
  unsecuredPoolOrHotTub: boolean | null;
  nearbyWater: boolean | null;
  climbingOrPlayStructures: boolean | null;
  heightsWithoutRails: boolean | null;
  dangerousAnimals: boolean | null;
  specialConsiderations: string;
  hasExteriorCameras: boolean | null;
  exteriorCameraDetails: string;
  hasNoiseMonitors: boolean | null;
  hasCarbonMonoxideAlarm: boolean | null;
  hasSmokeAlarm: boolean | null;
  mustClimbStairs: boolean | null;
  potentialNoise: boolean | null;
  petsLiveOnProperty: boolean | null;
  noParkingOnProperty: boolean | null;
  hasSharedSpaces: boolean | null;
  limitedEssentialAmenities: boolean | null;
  hasWeaponsOnProperty: boolean | null;
}

export interface GuestSafetyItemDef {
  key: GuestSafetyBoolKey;
  title: string;
  description: string;
  note?: string;
  learnMoreLabel?: string;
  learnMoreText?: string;
}

export const SAFETY_CONSIDERATIONS_ITEMS: readonly GuestSafetyItemDef[] = [
  {
    key: 'notGoodForChildren2To12',
    title: 'Not a good fit for children 2–12',
    description: 'This property has features that may not be safe for kids.',
    learnMoreLabel: 'Learn more',
    learnMoreText:
      'Use this disclosure if the property has sharp edges, steep drops, fragile decor, or other hazards for children aged 2–12.',
  },
  {
    key: 'notGoodForInfantsUnder2',
    title: 'Not a good fit for infants under 2',
    description: 'This property has features that may not be safe for babies or toddlers this age.',
    learnMoreLabel: 'Learn more',
    learnMoreText:
      'Use this disclosure if the space is not baby-proofed or has hazards for infants and toddlers under 2 years old.',
  },
  {
    key: 'unsecuredPoolOrHotTub',
    title: "Pool or hot tub doesn't have a gate or lock",
    description:
      'Guests have access to an unsecured swimming pool or hot tub. Check your local laws for specific requirements.',
  },
  {
    key: 'nearbyWater',
    title: 'Nearby water, like a lake or river',
    description:
      'Guests have unrestricted access to a body of water, like an ocean, pond, creek or wetlands, directly on or next to the property.',
  },
  {
    key: 'climbingOrPlayStructures',
    title: 'Climbing or play structure(s) on the property',
    description:
      'Guests will have access to structures like a playset, slide, swings or climbing ropes.',
  },
  {
    key: 'heightsWithoutRails',
    title: 'There are heights without rails or protection',
    description:
      "Guests have access to an area higher than 30 inches (76 centimetres), such as a balcony, roof, terrace or cliff, that doesn't have a rail or other protection.",
  },
  {
    key: 'dangerousAnimals',
    title: 'Potentially dangerous animal(s) on the property',
    description:
      'Guests and their pets will be around animals, like a horse, puma or farm animal, that could cause harm.',
    learnMoreLabel: 'Learn more',
    learnMoreText:
      'Disclose any livestock, guard dogs, or wildlife on or near the property so guests can plan safely.',
  },
];

export const SAFETY_DEVICES_ITEMS: readonly GuestSafetyItemDef[] = [
  {
    key: 'hasExteriorCameras',
    title: 'Exterior security camera present',
    description:
      "This property has one or more exterior cameras that record or transmit video, images or audio. You must disclose them if they're turned off.",
    note: 'Note: Security cameras that monitor indoor spaces or outdoor areas where greater privacy is expected, such as a shower, are not allowed.',
    learnMoreLabel: 'Learn more',
    learnMoreText:
      'All exterior security cameras must be disclosed clearly, even if turned off. Indoor cameras and cameras monitoring private outdoor showers are strictly prohibited.',
  },
  {
    key: 'hasNoiseMonitors',
    title: 'Noise decibel monitor present',
    description:
      "This property has one or more devices that can assess sound level but don't record audio.",
    learnMoreLabel: 'Learn more',
    learnMoreText:
      'Noise decibel monitors may only measure volume levels in common areas and must never record conversations or audio.',
  },
  {
    key: 'hasCarbonMonoxideAlarm',
    title: 'Carbon monoxide alarm',
    description:
      'A device that alerts if it detects unsafe levels of carbon monoxide (Check your local laws, which may require a working carbon monoxide detector in your listing)',
    learnMoreLabel: 'Learn more',
    learnMoreText:
      'Install and regularly test carbon monoxide alarms near fuel-burning appliances and sleeping areas.',
  },
  {
    key: 'hasSmokeAlarm',
    title: 'Smoke alarm',
    description:
      'A device that alerts when it detects smoke (Check your local laws, which may require a working smoke detector in your listing)',
    learnMoreLabel: 'Learn more',
    learnMoreText:
      'Working smoke alarms should be installed on every floor and near all bedrooms.',
  },
];

export const PROPERTY_INFO_ITEMS: readonly GuestSafetyItemDef[] = [
  {
    key: 'mustClimbStairs',
    title: 'Guests must climb stairs',
    description: 'Guests can expect to walk up and down stairs during their stay.',
  },
  {
    key: 'potentialNoise',
    title: 'Potential noise during stays',
    description:
      'Guests should expect to hear some noise during their stay. For example, traffic, construction or nearby businesses.',
  },
  {
    key: 'petsLiveOnProperty',
    title: 'Pet(s) live at the property',
    description: 'Guests may meet or interact with pets during their stay.',
  },
  {
    key: 'noParkingOnProperty',
    title: 'No parking on the property',
    description: "This property doesn't have dedicated parking spots for guests.",
  },
  {
    key: 'hasSharedSpaces',
    title: 'Property has shared spaces',
    description:
      'Guests should expect to share spaces, such as a kitchen, bathroom or patio, with other people during their stay.',
  },
  {
    key: 'limitedEssentialAmenities',
    title: 'Limited essential amenities',
    description:
      'Some common essentials are not included on this property. For example, wifi, running water, indoor shower.',
  },
  {
    key: 'hasWeaponsOnProperty',
    title: 'Weapon(s) on the property',
    description:
      "There's at least one weapon stored on this property. Check your local laws for specific requirements.",
    note: 'Reminder: Experience Stays requires all weapons to be properly stored and secured.',
    learnMoreLabel: 'Learn more',
    learnMoreText:
      'Any permitted weapons on the property must be unloaded, locked in a secure safe, and disclosed before booking.',
  },
];

export const ALL_SAFETY_BOOL_KEYS: readonly GuestSafetyBoolKey[] = [
  ...SAFETY_CONSIDERATIONS_ITEMS.map((i) => i.key),
  ...SAFETY_DEVICES_ITEMS.map((i) => i.key),
  ...PROPERTY_INFO_ITEMS.map((i) => i.key),
];

export function normalizeGuestSafety(raw?: Record<string, unknown> | null): GuestSafetyState {
  const r = raw && typeof raw === 'object' ? raw : {};
  const boolVal = (k: GuestSafetyBoolKey): boolean | null =>
    typeof r[k] === 'boolean' ? (r[k] as boolean) : null;

  return {
    notGoodForChildren2To12: boolVal('notGoodForChildren2To12'),
    notGoodForInfantsUnder2: boolVal('notGoodForInfantsUnder2'),
    unsecuredPoolOrHotTub: boolVal('unsecuredPoolOrHotTub'),
    nearbyWater: boolVal('nearbyWater'),
    climbingOrPlayStructures: boolVal('climbingOrPlayStructures'),
    heightsWithoutRails: boolVal('heightsWithoutRails'),
    dangerousAnimals: boolVal('dangerousAnimals'),
    specialConsiderations: typeof r.specialConsiderations === 'string' ? r.specialConsiderations : '',
    hasExteriorCameras: boolVal('hasExteriorCameras'),
    exteriorCameraDetails: typeof r.exteriorCameraDetails === 'string' ? r.exteriorCameraDetails : '',
    hasNoiseMonitors: boolVal('hasNoiseMonitors'),
    hasCarbonMonoxideAlarm: boolVal('hasCarbonMonoxideAlarm'),
    hasSmokeAlarm: boolVal('hasSmokeAlarm'),
    mustClimbStairs: boolVal('mustClimbStairs'),
    potentialNoise: boolVal('potentialNoise'),
    petsLiveOnProperty: boolVal('petsLiveOnProperty'),
    noParkingOnProperty: boolVal('noParkingOnProperty'),
    hasSharedSpaces: boolVal('hasSharedSpaces'),
    limitedEssentialAmenities: boolVal('limitedEssentialAmenities'),
    hasWeaponsOnProperty: boolVal('hasWeaponsOnProperty'),
  };
}

export function getCategorySummary(
  items: readonly GuestSafetyItemDef[],
  state: GuestSafetyState,
): string {
  const enabled = items.filter((item) => state[item.key] === true).map((i) => i.title);
  return enabled.length > 0 ? enabled.join(', ') : 'Add details';
}
