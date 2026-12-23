import {
  getMobileWizardDraft,
  saveMobileWizardDraft,
} from '../../services/host-api';
import { BookingType, PlaceType, WizardDiscounts, WizardSafety } from './wizard-constants';

export interface WizardDraftSetters {
  setStep: (v: number) => void;
  setFormattedAddress: (v: string) => void;
  setCity: (v: string) => void;
  setStateName: (v: string) => void;
  setPostalCode: (v: string) => void;
  setCategory: (v: string) => void;
  setPlaceType: (v: PlaceType) => void;
  setIsPreciseLocation: (v: boolean) => void;
  setGuests: (v: number) => void;
  setBedrooms: (v: number) => void;
  setBeds: (v: number) => void;
  setBathrooms: (v: number) => void;
  setHasBedroomLock: (v: boolean) => void;
  setAmenities: (v: string[]) => void;
  setPhotos: (v: string[]) => void;
  setTitle: (v: string) => void;
  setHighlights: (v: string[]) => void;
  setDescription: (v: string) => void;
  setSeoKeywords: (v: string[]) => void;
  setBookingType: (v: BookingType) => void;
  setBasePrice: (v: number) => void;
  setWeekendRate: (v: number) => void;
  setDiscounts: (v: WizardDiscounts) => void;
  setSafety: (v: WizardSafety) => void;
  setResParts: (v: string[]) => void;
  setIsBusinessEntity: (v: boolean) => void;
  setApplicantName: (v: string) => void;
  setApplicantEmail: (v: string) => void;
  setApplicantPhone: (v: string) => void;
  setAlternatePhone: (v: string) => void;
}

export async function hydrateWizardDraft(userKey: string, s: WizardDraftSetters): Promise<void> {
  const d = await getMobileWizardDraft(userKey);
  if (!d) return;
  if (typeof d.step === 'number') s.setStep(d.step);
  if (typeof d.formattedAddress === 'string') s.setFormattedAddress(d.formattedAddress);
  if (typeof d.city === 'string') s.setCity(d.city);
  if (typeof d.stateName === 'string') s.setStateName(d.stateName);
  if (typeof d.postalCode === 'string') s.setPostalCode(d.postalCode);
  if (typeof d.category === 'string') s.setCategory(d.category);
  if (typeof d.placeType === 'string') s.setPlaceType(d.placeType as PlaceType);
  if (typeof d.isPreciseLocation === 'boolean') s.setIsPreciseLocation(d.isPreciseLocation);
  if (typeof d.guests === 'number') s.setGuests(d.guests);
  if (typeof d.bedrooms === 'number') s.setBedrooms(d.bedrooms);
  if (typeof d.beds === 'number') s.setBeds(d.beds);
  if (typeof d.bathrooms === 'number') s.setBathrooms(d.bathrooms);
  if (typeof d.hasBedroomLock === 'boolean') s.setHasBedroomLock(d.hasBedroomLock);
  if (Array.isArray(d.amenities)) s.setAmenities(d.amenities);
  if (Array.isArray(d.photos)) s.setPhotos(d.photos);
  if (typeof d.title === 'string') s.setTitle(d.title);
  if (Array.isArray(d.highlights)) s.setHighlights(d.highlights);
  if (typeof d.description === 'string') s.setDescription(d.description);
  if (Array.isArray(d.seoKeywords)) s.setSeoKeywords(d.seoKeywords);
  if (typeof d.bookingType === 'string') s.setBookingType(d.bookingType as BookingType);
  if (typeof d.basePrice === 'number') s.setBasePrice(d.basePrice);
  if (typeof d.weekendRate === 'number') s.setWeekendRate(d.weekendRate);
  if (d.discounts) s.setDiscounts(d.discounts);
  if (d.safety) s.setSafety(d.safety);
  if (Array.isArray(d.resParts)) s.setResParts(d.resParts);
  if (typeof d.isBusinessEntity === 'boolean') s.setIsBusinessEntity(d.isBusinessEntity);
  if (typeof d.applicantName === 'string') s.setApplicantName(d.applicantName);
  if (typeof d.applicantEmail === 'string') s.setApplicantEmail(d.applicantEmail);
  if (typeof d.applicantPhone === 'string') s.setApplicantPhone(d.applicantPhone);
  if (typeof d.alternatePhone === 'string') s.setAlternatePhone(d.alternatePhone);
}

export function buildWizardSubmissionPayload(p: {
  category: string;
  placeType: PlaceType;
  title: string;
  description: string;
  highlights: string[];
  seoKeywords: string[];
  formattedAddress: string;
  city: string;
  stateName: string;
  postalCode: string;
  isPreciseLocation: boolean;
  guests: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
  hasBedroomLock: boolean;
  amenities: string[];
  photos: string[];
  bookingType: BookingType;
  basePrice: number;
  weekendRate: number;
  discounts: WizardDiscounts;
  safety: WizardSafety;
  resParts: string[];
  isBusinessEntity: boolean;
  applicantName: string;
  applicantEmail: string;
  applicantPhone: string;
  alternatePhone: string;
}) {
  return {
    category: p.category,
    placeType: p.placeType,
    propertyTitle: p.title.trim(),
    propertyDescription: p.description.trim(),
    highlights: p.highlights,
    seoKeywords: p.seoKeywords,
    formattedAddress: p.formattedAddress || `${p.city}, ${p.stateName}, India`,
    city: p.city.trim() || 'Jaipur',
    state: p.stateName.trim() || 'Rajasthan',
    country: 'India',
    postalCode: p.postalCode.trim() || '302001',
    isPreciseLocation: p.isPreciseLocation,
    guestCapacity: p.guests,
    bedrooms: p.bedrooms,
    beds: p.beds,
    bathrooms: p.bathrooms,
    hasBedroomLock: p.placeType === 'ROOM' ? p.hasBedroomLock : undefined,
    amenityIds: p.amenities,
    photos: p.photos.map((url, idx) => ({ url, isCover: idx === 0, orderIndex: idx })),
    bookingType: p.bookingType,
    basePricePaise: Math.round(p.basePrice * 100),
    hasWeekendSurcharge: true,
    weekendSurchargeRate: p.weekendRate,
    discounts: p.discounts,
    safetyDisclosures: p.safety,
    residentialAddress: {
      country: 'India',
      flatHouse: p.resParts[0]?.trim() || undefined,
      streetAddress: p.resParts[1]?.trim() || '',
      landmark: p.resParts[2]?.trim() || undefined,
      districtLocality: p.resParts[3]?.trim() || undefined,
      city: p.resParts[4]?.trim() || '',
      state: p.resParts[5]?.trim() || '',
      pinCode: p.resParts[6]?.trim() || '',
    },
    isBusinessEntity: p.isBusinessEntity,
    applicantName: p.applicantName.trim(),
    applicantEmail: p.applicantEmail.trim(),
    applicantPhone: p.applicantPhone.replace(/\D/g, '').slice(0, 10),
    alternatePhone: p.alternatePhone.replace(/\D/g, '').slice(0, 10),
  };
}

export { saveMobileWizardDraft };
