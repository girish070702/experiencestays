export type LocationPanelId =
  | 'adjust-pin'
  | 'address'
  | 'sharing'
  | 'features'
  | 'neighbourhood'
  | 'getting-around'
  | 'scenic-views';

export interface PublicAddressParts {
  flatHouse: string;
  streetAddress: string;
  landmark: string;
  locality: string;
  city: string;
  state: string;
  postalCode: string;
}

export interface LocationEditorState {
  formattedAddress: string;
  city: string;
  state: string;
  postalCode: string;
  latitude: number | null;
  longitude: number | null;
  isPreciseLocation: boolean;
  publicAddressParts: PublicAddressParts;
  neighbourhoodDescription: string;
  gettingAroundText: string;
  scenicViews: string[];
}

export const LOCATION_FEATURES_LIST: ReadonlyArray<{
  id: string;
  title: string;
  description?: string;
}> = [
  { id: 'beach_access', title: 'Beach access', description: 'Guests can enjoy a nearby beach' },
  {
    id: 'lake_access',
    title: 'Lake access',
    description: 'Guests can get to a lake using a path or dock',
  },
  { id: 'launderette_nearby', title: 'Launderette nearby' },
  {
    id: 'private_entrance',
    title: 'Private entrance',
    description: "An entrance that's only available to guests",
  },
  {
    id: 'resort_access',
    title: 'Resort access',
    description: 'Guests can use nearby resort facilities',
  },
  {
    id: 'ski_in_out',
    title: 'Ski-in/out',
    description: 'Guests can access ski lifts without using transport',
  },
  {
    id: 'waterfront',
    title: 'Waterfront',
    description: "A property that's right next to a body of water",
  },
];

export const SCENIC_VIEWS_LIST: readonly { id: string; label: string }[] = [
  { id: 'bay_view', label: 'Bay view' },
  { id: 'beach_view', label: 'Beach view' },
  { id: 'canal_view', label: 'Canal view' },
  { id: 'city_skyline_view', label: 'City skyline view' },
  { id: 'courtyard_view', label: 'Courtyard view' },
  { id: 'desert_view', label: 'Desert view' },
  { id: 'garden_view', label: 'Garden view' },
  { id: 'golf_course_view', label: 'Golf course view' },
  { id: 'harbour_view', label: 'Harbour view' },
  { id: 'lake_view', label: 'Lake view' },
  { id: 'marina_view', label: 'Marina view' },
  { id: 'mountain_view', label: 'Mountain view' },
  { id: 'ocean_view', label: 'Ocean view' },
  { id: 'park_view', label: 'Park view' },
  { id: 'pool_view', label: 'Pool view' },
  { id: 'resort_view', label: 'Resort view' },
  { id: 'river_view', label: 'River view' },
  { id: 'sea_view', label: 'Sea view' },
  { id: 'valley_view', label: 'Valley view' },
  { id: 'vineyard_view', label: 'Vineyard view' },
  { id: 'landmark_view', label: 'Landmark view' },
];

const SCENIC_LABEL_MAP = new Map(SCENIC_VIEWS_LIST.map((v) => [v.id, v.label]));

export function getScenicViewLabel(id: string): string {
  return SCENIC_LABEL_MAP.get(id) ?? id.replace(/_/g, ' ');
}

export function composeFormattedAddress(parts: PublicAddressParts, country = 'India'): string {
  return [
    parts.streetAddress,
    parts.landmark,
    parts.locality,
    parts.city,
    [parts.state, parts.postalCode].filter(Boolean).join(' '),
    country,
  ]
    .map((s) => s.trim())
    .filter(Boolean)
    .join(', ');
}

export function normalizeLocationEditorData(raw?: Record<string, any> | null): LocationEditorState {
  const rawParts = (raw?.publicAddressParts && typeof raw.publicAddressParts === 'object'
    ? raw.publicAddressParts
    : {}) as Record<string, unknown>;
  const publicAddressParts: PublicAddressParts = {
    flatHouse: typeof rawParts.flatHouse === 'string' ? rawParts.flatHouse : '',
    streetAddress: typeof rawParts.streetAddress === 'string' ? rawParts.streetAddress : '',
    landmark: typeof rawParts.landmark === 'string' ? rawParts.landmark : '',
    locality: typeof rawParts.locality === 'string' ? rawParts.locality : '',
    city: typeof rawParts.city === 'string' ? rawParts.city : raw?.city || '',
    state: typeof rawParts.state === 'string' ? rawParts.state : raw?.state || '',
    postalCode:
      typeof rawParts.postalCode === 'string' ? rawParts.postalCode : raw?.postalCode || '',
  };
  return {
    formattedAddress: typeof raw?.formattedAddress === 'string' ? raw.formattedAddress : '',
    city: typeof raw?.city === 'string' ? raw.city : '',
    state: typeof raw?.state === 'string' ? raw.state : '',
    postalCode: typeof raw?.postalCode === 'string' ? raw.postalCode : '',
    latitude: typeof raw?.latitude === 'number' ? raw.latitude : null,
    longitude: typeof raw?.longitude === 'number' ? raw.longitude : null,
    isPreciseLocation: Boolean(raw?.isPreciseLocation),
    publicAddressParts,
    neighbourhoodDescription:
      typeof raw?.neighbourhoodDescription === 'string' ? raw.neighbourhoodDescription : '',
    gettingAroundText: typeof raw?.gettingAroundText === 'string' ? raw.gettingAroundText : '',
    scenicViews: Array.isArray(raw?.scenicViews)
      ? raw.scenicViews.filter((v: unknown): v is string => typeof v === 'string')
      : [],
  };
}
