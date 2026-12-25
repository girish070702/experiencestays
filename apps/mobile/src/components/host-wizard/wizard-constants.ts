import { Ionicons } from '@expo/vector-icons';

export type PlaceType = 'ENTIRE_PLACE' | 'ROOM' | 'SHARED_ROOM';
export type BookingType = 'INSTANT' | 'REQUEST';

export interface WizardDiscounts {
  topRated: number;
  newListing: number;
  weekly: number;
  lastMinute: number;
}

export interface WizardSafety {
  exteriorCamera: boolean;
  noiseDecibel: boolean;
  weaponsPresent: boolean;
}

export const CATEGORIES: Array<{ id: string; label: string; icon: keyof typeof Ionicons.glyphMap }> = [
  { id: 'House', label: 'House', icon: 'home-outline' },
  { id: 'Apartment', label: 'Flat/apartment', icon: 'business-outline' },
  { id: 'Barn', label: 'Barn', icon: 'storefront-outline' },
  { id: 'Bed & breakfast', label: 'Bed & breakfast', icon: 'cafe-outline' },
  { id: 'Boat', label: 'Boat', icon: 'boat-outline' },
  { id: 'Cabin', label: 'Cabin', icon: 'bonfire-outline' },
  { id: 'Campervan/motorhome', label: 'Campervan/motorhome', icon: 'car-outline' },
  { id: 'Casa particular', label: 'Casa particular', icon: 'home-outline' },
  { id: 'Castle', label: 'Castle', icon: 'shield-outline' },
  { id: 'Cave', label: 'Cave', icon: 'earth-outline' },
  { id: 'Container', label: 'Container', icon: 'cube-outline' },
  { id: 'Cycladic home', label: 'Cycladic home', icon: 'sunny-outline' },
  { id: 'Dammuso', label: 'Dammuso', icon: 'business-outline' },
  { id: 'Dome', label: 'Dome', icon: 'planet-outline' },
  { id: 'Earth home', label: 'Earth home', icon: 'leaf-outline' },
  { id: 'Farm', label: 'Farm', icon: 'flower-outline' },
  { id: 'Guest house', label: 'Guest house', icon: 'bed-outline' },
  { id: 'Hotel', label: 'Hotel', icon: 'bed-outline' },
  { id: 'Houseboat', label: 'Houseboat', icon: 'boat-outline' },
  { id: 'Minsu', label: 'Minsu', icon: 'home-outline' },
  { id: 'Riad', label: 'Riad', icon: 'prism-outline' },
  { id: 'Ryokan', label: 'Ryokan', icon: 'leaf-outline' },
  { id: 'Shepherd’s hut', label: 'Shepherd’s hut', icon: 'home-outline' },
  { id: 'Tent', label: 'Tent', icon: 'triangle-outline' },
  { id: 'Tiny home', label: 'Tiny home', icon: 'home-outline' },
  { id: 'Tower', label: 'Tower', icon: 'cellular-outline' },
  { id: 'Tree house', label: 'Tree house', icon: 'leaf-outline' },
  { id: 'Trullo', label: 'Trullo', icon: 'home-outline' },
  { id: 'Windmill', label: 'Windmill', icon: 'aperture-outline' },
  { id: 'Yurt', label: 'Yurt', icon: 'ellipse-outline' },
];

export const AMENITY_ITEMS = [
  { id: 'wifi', label: 'Wifi' },
  { id: 'tv', label: 'TV' },
  { id: 'kitchen', label: 'Kitchen' },
  { id: 'washing_machine', label: 'Washing machine' },
  { id: 'free_parking', label: 'Free parking on premises' },
  { id: 'air_conditioning', label: 'Air conditioning' },
  { id: 'dedicated_workspace', label: 'Dedicated workspace' },
  { id: 'pool', label: 'Pool' },
  { id: 'hot_tub', label: 'Hot tub' },
  { id: 'patio_or_balcony', label: 'Patio or balcony' },
  { id: 'bbq_grill', label: 'BBQ grill' },
  { id: 'fire_pit', label: 'Fire pit' },
  { id: 'smoke_alarm', label: 'Smoke alarm' },
  { id: 'first_aid_kit', label: 'First aid kit' },
  { id: 'fire_extinguisher', label: 'Fire extinguisher' },
];

export const HIGHLIGHT_ITEMS: Array<{ id: string; label: string; icon: keyof typeof Ionicons.glyphMap }> = [
  { id: 'Rare', label: 'Rare', icon: 'diamond-outline' },
  { id: 'Rustic', label: 'Rustic', icon: 'leaf-outline' },
  { id: 'In nature', label: 'In nature', icon: 'trail-sign-outline' },
  { id: 'Memorable', label: 'Memorable', icon: 'sparkles-outline' },
  { id: 'Romantic', label: 'Romantic', icon: 'heart-outline' },
  { id: 'Historic', label: 'Historic', icon: 'library-outline' },
  { id: 'Peaceful', label: 'Peaceful', icon: 'moon-outline' },
  { id: 'Unique', label: 'Unique', icon: 'star-outline' },
  { id: 'Family-friendly', label: 'Family-friendly', icon: 'people-outline' },
  { id: 'Stylish', label: 'Stylish', icon: 'color-palette-outline' },
  { id: 'Central', label: 'Central', icon: 'location-outline' },
  { id: 'Spacious', label: 'Spacious', icon: 'expand-outline' },
];

export const DEFAULT_PHOTOS = [
  'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
];

export const DISCOUNT_OPTIONS = [
  { key: 'newListing' as const, pct: '20%', title: 'New listing promotion', desc: 'Available until your listing has 3 reviews or gets booked 10 times', val: 20 },
  { key: 'weekly' as const, pct: '10%', title: 'Weekly discount', desc: 'For stays of 7 nights or more', val: 10 },
  { key: 'lastMinute' as const, pct: '6%', title: 'Last-minute discount', desc: 'For stays booked 14 days or less before arrival', val: 6 },
] as const;

export function isWizardStepValid(params: {
  step: number;
  formattedAddress: string;
  category: string;
  placeType: PlaceType;
  guests: number;
  beds: number;
  amenities: string[];
  photos: string[];
  title: string;
  highlights: string[];
  description: string;
  seoKeywords: string[];
  bookingType: BookingType;
  basePrice: number;
  resParts: string[];
  applicantName: string;
  applicantEmail: string;
  applicantPhone: string;
  alternatePhone: string;
}): boolean {
  switch (params.step) {
    case 1:
    case 5:
      return Boolean(params.formattedAddress);
    case 3:
      return Boolean(params.category);
    case 4:
      return Boolean(params.placeType);
    case 7:
      return params.guests >= 1 && params.beds >= 1;
    case 9:
      return params.amenities.length >= 1;
    case 10:
      return params.photos.length >= 5;
    case 11:
      return params.title.trim().length >= 5;
    case 12:
      return params.highlights.length >= 1;
    case 13:
      return (
        params.description.trim().length >= 10 &&
        params.seoKeywords.length >= 1 &&
        params.seoKeywords.length <= 10
      );
    case 15:
      return Boolean(params.bookingType);
    case 16:
      return params.basePrice > 0;
    case 19: {
      const primary = params.applicantPhone.replace(/\D/g, '');
      const alt = params.alternatePhone.replace(/\D/g, '');
      return (
        params.resParts[1].trim().length > 0 &&
        params.resParts[4].trim().length > 0 &&
        params.resParts[5].trim().length > 0 &&
        params.resParts[6].trim().length > 0 &&
        params.applicantName.trim().length > 0 &&
        params.applicantEmail.trim().length > 0 &&
        primary.length === 10 &&
        alt.length === 10 &&
        alt !== primary
      );
    }
    default:
      return true;
  }
}
