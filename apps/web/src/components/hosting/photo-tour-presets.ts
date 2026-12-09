export interface SpaceOption {
  id: string;
  label: string;
  category: 'indoor' | 'outdoor' | 'utility';
}

export const ALL_SPACE_OPTIONS: SpaceOption[] = [
  { id: 'living-room', label: 'Living room', category: 'indoor' },
  { id: 'kitchen', label: 'Kitchen', category: 'indoor' },
  { id: 'dining-area', label: 'Dining area', category: 'indoor' },
  { id: 'bedroom', label: 'Bedroom', category: 'indoor' },
  { id: 'bathroom', label: 'Bathroom', category: 'indoor' },
  { id: 'balcony', label: 'Balcony', category: 'outdoor' },
  { id: 'patio', label: 'Patio', category: 'outdoor' },
  { id: 'garden', label: 'Garden / Backyard', category: 'outdoor' },
  { id: 'pool', label: 'Pool', category: 'outdoor' },
  { id: 'outdoor-space', label: 'Outdoor space', category: 'outdoor' },
  { id: 'entrance', label: 'Entrance', category: 'utility' },
  { id: 'exterior', label: 'Exterior', category: 'outdoor' },
  { id: 'workspace', label: 'Dedicated workspace', category: 'indoor' },
];

const UNIQUE_STAY_TYPES = new Set([
  'cave',
  'tent',
  'cabin',
  'treehouse',
  'dome',
  'yurt',
  'camper',
  'tiny_home',
  'tiny home',
  'earth_home',
  'earth home',
  'barn',
  'boat',
]);

/**
 * Returns smart default space IDs based on the listing's propertyType.
 * Houses/Flats/Villas get standard rooms; Caves/Tents/Cabins get minimal relevant spaces.
 */
export function getDefaultSpacesForPropertyType(propertyType?: string | null): string[] {
  const normalized = (propertyType || '').toLowerCase().trim();
  if (UNIQUE_STAY_TYPES.has(normalized)) {
    return ['bedroom', 'bathroom', 'outdoor-space', 'entrance'];
  }
  return ['living-room', 'kitchen', 'bedroom', 'bathroom', 'balcony'];
}

export function getSpaceLabel(spaceId: string): string {
  if (spaceId === 'additional') return 'Additional photos';
  if (spaceId === 'full-kitchen' || spaceId === 'kitchenette') return 'Kitchen';
  if (spaceId === 'bedroom-1' || spaceId === 'bedroom-2' || spaceId === 'sleeping-area') return 'Bedroom';
  if (spaceId === 'full-bathroom-1' || spaceId === 'full-bathroom-2' || spaceId === 'half-bathroom') {
    return 'Bathroom';
  }
  const found = ALL_SPACE_OPTIONS.find((s) => s.id === spaceId);
  if (found) return found.label;
  return spaceId
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}
