export interface WizardStepConfig {
  stepNumber: number;
  slug: string;
  title: string;
}

export const WIZARD_STEPS: WizardStepConfig[] = [
  { stepNumber: 1, slug: 'address', title: 'Address' },
  { stepNumber: 2, slug: 'about-your-place', title: 'Tell us about your place' },
  { stepNumber: 3, slug: 'structure', title: 'Property category' },
  { stepNumber: 4, slug: 'privacy-type', title: 'Type of place' },
  { stepNumber: 5, slug: 'location', title: 'Location pin' },
  { stepNumber: 6, slug: 'location-type', title: 'Location visibility' },
  { stepNumber: 7, slug: 'floor-plan', title: 'Floor plan' },
  { stepNumber: 8, slug: 'stand-out', title: 'Make your place stand out' },
  { stepNumber: 9, slug: 'amenities', title: 'Amenities' },
  { stepNumber: 10, slug: 'photos', title: 'Photos' },
  { stepNumber: 11, slug: 'title', title: 'Title' },
  { stepNumber: 12, slug: 'highlights', title: 'Highlights' },
  { stepNumber: 13, slug: 'description', title: 'Description' },
  { stepNumber: 14, slug: 'finish-setup', title: 'Finish setup' },
  { stepNumber: 15, slug: 'booking-type', title: 'Booking settings' },
  { stepNumber: 16, slug: 'price', title: 'Pricing' },
  { stepNumber: 17, slug: 'discounts', title: 'Discounts' },
  { stepNumber: 18, slug: 'safety', title: 'Safety items' },
  { stepNumber: 19, slug: 'receipt', title: 'Review and publish' },
];

export interface HostListingDraft {
  listingId: string;
  address: {
    formattedAddress: string;
    city: string;
    state: string;
    postalCode: string;
  };
  category: string;
  placeType: 'ENTIRE_PLACE' | 'ROOM' | 'SHARED_ROOM';
  hasBedroomLock: boolean;
  isPreciseLocation: boolean;
  capacity: {
    guests: number;
    bedrooms: number;
    beds: number;
    bathrooms: number;
  };
  amenities: string[];
  photos: Array<{ url: string; isCover: boolean; orderIndex: number }>;
  title: string;
  description: string;
  highlights: string[];
  bookingType: 'INSTANT' | 'REQUEST';
  basePrice: number;
  hasWeekendSurcharge: boolean;
  weekendSurchargeRate: number;
  discounts: {
    newListing: number;
    weekly: number;
    monthly: number;
    topRated?: number;
    lastMinute?: number;
  };
  safety: {
    exteriorCamera: boolean;
    noiseDecibel: boolean;
    weaponsPresent: boolean;
  };
  residentialAddress: string;
  isBusinessEntity: boolean;
  applicant: {
    name: string;
    email: string;
    phone: string;
  };
  updatedAt?: string;
}

export const initialDraftState: HostListingDraft = {
  listingId: '',
  address: {
    formattedAddress: '',
    city: '',
    state: '',
    postalCode: '',
  },
  category: 'House',
  placeType: 'ENTIRE_PLACE',
  hasBedroomLock: false,
  isPreciseLocation: true,
  capacity: {
    guests: 4,
    bedrooms: 2,
    beds: 2,
    bathrooms: 2,
  },
  amenities: [
    'wifi',
    'kitchen',
    'air_conditioning',
    'parking_free',
    'smoke_alarm',
    'first_aid',
  ],
  photos: [
    {
      url: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
      isCover: true,
      orderIndex: 0,
    },
    {
      url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
      isCover: false,
      orderIndex: 1,
    },
    {
      url: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80',
      isCover: false,
      orderIndex: 2,
    },
    {
      url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      isCover: false,
      orderIndex: 3,
    },
    {
      url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
      isCover: false,
      orderIndex: 4,
    },
  ],
  title: '',
  description: '',
  highlights: [],
  bookingType: 'INSTANT',
  basePrice: 2034,
  hasWeekendSurcharge: true,
  weekendSurchargeRate: 10,
  discounts: {
    newListing: 20,
    weekly: 10,
    monthly: 0,
    topRated: 15,
    lastMinute: 6,
  },
  safety: {
    exteriorCamera: false,
    noiseDecibel: false,
    weaponsPresent: false,
  },
  residentialAddress: '',
  isBusinessEntity: false,
  applicant: {
    name: '',
    email: '',
    phone: '',
  },
};

/**
 * Generates a 19-digit numeric Listing ID matching Airbnb format (e.g. 1828119971637431223)
 */
export function generateListingId(): string {
  const timestamp = Date.now().toString(); // 13 digits
  const randomSuffix = Math.floor(100000 + Math.random() * 900000).toString(); // 6 digits
  return `${timestamp}${randomSuffix}`;
}

const DRAFT_PREFIX = 'experience_stays_listing_draft_';

export function getDraftStorageKey(listingId: string): string {
  return `${DRAFT_PREFIX}${listingId}`;
}

export function saveListingDraft(listingId: string, draft: Partial<HostListingDraft>): void {
  if (typeof window === 'undefined') return;
  try {
    const existing = loadListingDraft(listingId) || initialDraftState;
    const merged = {
      ...existing,
      ...draft,
      listingId,
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(getDraftStorageKey(listingId), JSON.stringify(merged));
  } catch (err) {
    console.error('Failed to save listing draft to localStorage', err);
  }
}

export function loadListingDraft(listingId: string): HostListingDraft | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(getDraftStorageKey(listingId));
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (err) {
    console.error('Failed to load listing draft from localStorage', err);
    return null;
  }
}

export function removeListingDraft(listingId: string): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(getDraftStorageKey(listingId));
  } catch (err) {
    console.error('Failed to remove listing draft from localStorage', err);
  }
}
