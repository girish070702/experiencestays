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

function getPopulatedBedroomEntries(
  photoTour: Record<string, string[]>,
): Array<{ roomId: string; label: string; photos: string[] }> {
  if (!photoTour) return [];

  const entries: Array<{ roomId: string; photos: string[] }> = [];
  for (const [key, list] of Object.entries(photoTour)) {
    if (
      (key === 'bedroom' || key.startsWith('bedroom-') || key === 'sleeping-area') &&
      Array.isArray(list)
    ) {
      const photos = list.filter((u) => typeof u === 'string' && Boolean(u.trim()));
      if (photos.length > 0) {
        entries.push({ roomId: key, photos });
      }
    }
  }

  entries.sort((a, b) => {
    const rank = (id: string): number => {
      if (id === 'bedroom') return 0;
      if (id.startsWith('bedroom-')) {
        const n = Number(id.slice('bedroom-'.length));
        return Number.isFinite(n) ? n : 999;
      }
      return 1000;
    };
    return rank(a.roomId) - rank(b.roomId);
  });

  return entries.map((entry, idx) => {
    let label = 'Bedroom';
    if (entry.roomId === 'sleeping-area') {
      label = entries.length > 1 ? `Sleeping area` : 'Bedroom';
    } else if (entries.length > 1) {
      label = `Bedroom ${idx + 1}`;
    }
    return {
      roomId: entry.roomId,
      label,
      photos: entry.photos,
    };
  });
}

export function deriveSleepingRooms(
  photoTour: Record<string, string[]>,
  bedroomCount = 1,
  savedArrangements?: SleepingArrangementsMap,
): SleepingRoomArrangement[] {
  if (!isSleepingArrangementsVisible(photoTour)) {
    return [];
  }

  const livingPhotos = getLivingRoomPhotos(photoTour);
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

  const targetCount = Math.max(1, Math.min(20, Math.round(bedroomCount || 1)));
  const bedroomEntries = getPopulatedBedroomEntries(photoTour);
  const bedroomPool = getBedroomPhotos(photoTour);

  if (targetCount > 1) {
    for (let i = 1; i <= targetCount; i += 1) {
      const roomId = `bedroom-${i}`;
      const pool = getAvailablePhotosForRoom(roomId, photoTour);
      const savedRoom =
        savedArrangements?.[roomId] ?? (i === 1 ? savedArrangements?.['bedroom'] : undefined);
      const resolvedPhoto =
        savedRoom?.photoUrl && pool.includes(savedRoom.photoUrl)
          ? savedRoom.photoUrl
          : photoTour?.[roomId]?.[0] ?? bedroomPool[0];

      rooms.push({
        roomId,
        label: `Bedroom ${i}`,
        photoUrl: resolvedPhoto,
        beds: savedRoom?.beds ? { ...savedRoom.beds } : {},
      });
    }
    return rooms;
  }

  for (const entry of bedroomEntries) {
    const pool = getAvailablePhotosForRoom(entry.roomId, photoTour);
    const savedRoom =
      savedArrangements?.[entry.roomId] ??
      (entry.roomId === 'bedroom' && bedroomEntries.length === 1
        ? savedArrangements?.['bedroom-1']
        : undefined);
    const resolvedPhoto =
      savedRoom?.photoUrl && pool.includes(savedRoom.photoUrl)
        ? savedRoom.photoUrl
        : entry.photos[0];

    rooms.push({
      roomId: entry.roomId,
      label: entry.label,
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
