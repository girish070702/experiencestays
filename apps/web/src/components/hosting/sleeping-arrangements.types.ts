export type BedTypeKey =
  | 'single'
  | 'double'
  | 'queen'
  | 'king'
  | 'small_double'
  | 'bunk_bed'
  | 'sofa_bed'
  | 'sofa'
  | 'floor_mattress'
  | 'airbed'
  | 'cot'
  | 'toddler_bed'
  | 'hammock'
  | 'water_bed';

export interface BedTypeMeta {
  key: BedTypeKey;
  label: string;
  singular: string;
  plural: string;
}

export const BED_TYPES: BedTypeMeta[] = [
  { key: 'single', label: 'Single', singular: 'single bed', plural: 'single beds' },
  { key: 'double', label: 'Double', singular: 'double bed', plural: 'double beds' },
  { key: 'queen', label: 'Queen', singular: 'queen bed', plural: 'queen beds' },
  { key: 'king', label: 'King', singular: 'king bed', plural: 'king beds' },
  { key: 'small_double', label: 'Small double', singular: 'small double bed', plural: 'small double beds' },
  { key: 'bunk_bed', label: 'Bunk bed', singular: 'bunk bed', plural: 'bunk beds' },
  { key: 'sofa_bed', label: 'Sofa bed', singular: 'sofa bed', plural: 'sofa beds' },
  { key: 'sofa', label: 'Sofa', singular: 'sofa', plural: 'sofas' },
  { key: 'floor_mattress', label: 'Floor mattress', singular: 'floor mattress', plural: 'floor mattresses' },
  { key: 'airbed', label: 'Airbed', singular: 'airbed', plural: 'airbeds' },
  { key: 'cot', label: 'Cot', singular: 'cot', plural: 'cots' },
  { key: 'toddler_bed', label: 'Toddler bed', singular: 'toddler bed', plural: 'toddler beds' },
  { key: 'hammock', label: 'Hammock', singular: 'hammock', plural: 'hammocks' },
  { key: 'water_bed', label: 'Water bed', singular: 'water bed', plural: 'water beds' },
];

export interface SleepingRoomArrangement {
  roomId: string;
  label: string;
  photoUrl?: string | null;
  beds: Partial<Record<BedTypeKey, number>>;
}

export type SleepingArrangementsMap = Record<string, SleepingRoomArrangement>;

export function getLivingRoomPhotos(photoTour: Record<string, string[]>): string[] {
  return Array.isArray(photoTour?.['living-room'])
    ? photoTour['living-room'].filter((u) => typeof u === 'string' && Boolean(u.trim()))
    : [];
}

export function getBedroomPhotos(photoTour: Record<string, string[]>): string[] {
  const urls: string[] = [];
  if (!photoTour) return urls;
  for (const [key, list] of Object.entries(photoTour)) {
    if (
      (key === 'bedroom' || key.startsWith('bedroom-') || key === 'sleeping-area') &&
      Array.isArray(list)
    ) {
      for (const u of list) {
        if (typeof u === 'string' && u.trim() && !urls.includes(u)) {
          urls.push(u);
        }
      }
    }
  }
  return urls;
}

export function isSleepingArrangementsVisible(photoTour: Record<string, string[]>): boolean {
  return getLivingRoomPhotos(photoTour).length > 0 && getBedroomPhotos(photoTour).length > 0;
}

export function getAvailablePhotosForRoom(
  roomId: string,
  photoTour: Record<string, string[]>,
): string[] {
  if (roomId === 'living-room') {
    return getLivingRoomPhotos(photoTour);
  }
  const specific = Array.isArray(photoTour?.[roomId])
    ? photoTour[roomId].filter((u) => typeof u === 'string' && Boolean(u.trim()))
    : [];
  const bedroomPool = getBedroomPhotos(photoTour);
  return specific.length > 0 ? Array.from(new Set([...specific, ...bedroomPool])) : bedroomPool;
}

export function deriveSleepingRooms(
  photoTour: Record<string, string[]>,
  bedroomCount: number,
  savedArrangements?: SleepingArrangementsMap,
): SleepingRoomArrangement[] {
  if (!isSleepingArrangementsVisible(photoTour)) {
    return [];
  }

  const livingPhotos = getLivingRoomPhotos(photoTour);
  const bedroomPhotos = getBedroomPhotos(photoTour);
  const rooms: SleepingRoomArrangement[] = [];

  const savedLiving = savedArrangements?.['living-room'];
  const livingPhoto =
    savedLiving?.photoUrl && livingPhotos.includes(savedLiving.photoUrl)
      ? savedLiving.photoUrl
      : livingPhotos[0];

  rooms.push({
    roomId: 'living-room',
    label: 'Living room',
    photoUrl: livingPhoto,
    beds: savedLiving?.beds ? { ...savedLiving.beds } : {},
  });

  const totalBedrooms = Math.max(1, Number(bedroomCount) || 1);
  for (let i = 1; i <= totalBedrooms; i += 1) {
    const roomId = `bedroom-${i}`;
    const savedRoom = savedArrangements?.[roomId];
    const pool = getAvailablePhotosForRoom(roomId, photoTour);
    const defaultPhoto = bedroomPhotos[(i - 1) % bedroomPhotos.length] || bedroomPhotos[0];
    const resolvedPhoto =
      savedRoom?.photoUrl && pool.includes(savedRoom.photoUrl) ? savedRoom.photoUrl : defaultPhoto;

    rooms.push({
      roomId,
      label: `Bedroom ${i}`,
      photoUrl: resolvedPhoto,
      beds: savedRoom?.beds ? { ...savedRoom.beds } : {},
    });
  }

  return rooms;
}

export function formatRoomBedSummary(beds?: Partial<Record<BedTypeKey, number>>): string {
  if (!beds) return 'Add beds';
  const parts: string[] = [];
  for (const meta of BED_TYPES) {
    const count = Number(beds[meta.key] ?? 0);
    if (count > 0) {
      parts.push(`${count} ${count === 1 ? meta.singular : meta.plural}`);
    }
  }
  return parts.length > 0 ? parts.join(', ') : 'Add beds';
}
