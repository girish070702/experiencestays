import React, { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MobileUser } from '../services/auth-api';
import {
  MobileCreatedListing,
  saveMobileListing,
  submitMobileHostApplication,
} from '../services/host-api';
import { ExperienceStaysLoader } from '../components/ExperienceStaysLoader';
import { COLORS, sharedStyles } from '../theme/tokens';

interface BecomeHostWizardScreenProps {
  user: MobileUser;
  onExit: () => void;
  onComplete: (listing: MobileCreatedListing) => void;
}

const CATEGORIES: Array<{ id: string; label: string; icon: keyof typeof Ionicons.glyphMap }> = [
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

const AMENITY_ITEMS = [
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

const HIGHLIGHT_ITEMS: Array<{ id: string; label: string; icon: keyof typeof Ionicons.glyphMap }> = [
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

const DEFAULT_PHOTOS = [
  'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
];

export const BecomeHostWizardScreen: React.FC<BecomeHostWizardScreenProps> = ({
  user,
  onExit,
  onComplete,
}) => {
  const [step, setStep] = useState(1);

  // Step 1 & 5: Address
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [flatHouse, setFlatHouse] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [formattedAddress, setFormattedAddress] = useState('');

  // Step 3 & 4: Category & Place Type
  const [category, setCategory] = useState('House');
  const [placeType, setPlaceType] = useState<'ENTIRE_PLACE' | 'ROOM' | 'SHARED_ROOM'>('ENTIRE_PLACE');
  const [isPreciseLocation, setIsPreciseLocation] = useState(true);

  // Step 7: Capacity
  const [guests, setGuests] = useState(4);
  const [bedrooms, setBedrooms] = useState(2);
  const [beds, setBeds] = useState(2);
  const [bathrooms, setBathrooms] = useState(2);

  // Step 9-13
  const [amenities, setAmenities] = useState<string[]>([
    'wifi',
    'kitchen',
    'air_conditioning',
    'free_parking',
    'smoke_alarm',
  ]);
  const [photos, setPhotos] = useState<string[]>(DEFAULT_PHOTOS);
  const [title, setTitle] = useState('');
  const [highlights, setHighlights] = useState<string[]>([]);
  const [description, setDescription] = useState('');

  // Step 15-18
  const [bookingType, setBookingType] = useState<'INSTANT' | 'REQUEST'>('INSTANT');
  const [basePrice, setBasePrice] = useState(2034);
  const [weekendRate, setWeekendRate] = useState(10);
  const [isPriceModalOpen, setIsPriceModalOpen] = useState(false);
  const [tempPriceInput, setTempPriceInput] = useState('2034');
  const [isWeekendModalOpen, setIsWeekendModalOpen] = useState(false);
  const [tempWeekendInput, setTempWeekendInput] = useState('10');

  const [discounts, setDiscounts] = useState({
    topRated: 15,
    newListing: 20,
    weekly: 10,
    lastMinute: 6,
  });

  const [safety, setSafety] = useState({
    exteriorCamera: false,
    noiseDecibel: false,
    weaponsPresent: false,
  });

  // Step 19: Residential & Applicant Details
  const [resParts, setResParts] = useState<string[]>(['', '', '', '', '', '', '']);
  const [isBusinessEntity, setIsBusinessEntity] = useState(false);
  const [applicantName, setApplicantName] = useState(`${user.firstName} ${user.lastName}`.trim());
  const [applicantEmail, setApplicantEmail] = useState(user.email || '');
  const [applicantPhone, setApplicantPhone] = useState(user.phone || '');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const toggleAmenity = (id: string) => {
    setAmenities((prev) => (prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]));
  };

  const toggleHighlight = (h: string) => {
    setHighlights((prev) => {
      if (prev.includes(h)) return prev.filter((x) => x !== h);
      if (prev.length < 2) return [...prev, h];
      return prev;
    });
  };

  const handleConfirmAddress = () => {
    if (!city.trim() || !stateName.trim()) return;
    const parts = [flatHouse.trim(), streetAddress.trim(), city.trim(), stateName.trim(), postalCode.trim(), 'India'].filter(Boolean);
    const full = parts.join(', ');
    setFormattedAddress(full);
    setIsAddressModalOpen(false);
    if (step === 1) {
      setStep(2);
    }
  };

  const isCurrentStepValid = (): boolean => {
    switch (step) {
      case 1:
        return Boolean(formattedAddress);
      case 3:
        return Boolean(category);
      case 4:
        return Boolean(placeType);
      case 5:
        return Boolean(formattedAddress);
      case 7:
        return guests >= 1 && beds >= 1;
      case 9:
        return amenities.length >= 1;
      case 10:
        return photos.length >= 5;
      case 11:
        return title.trim().length >= 5;
      case 12:
        return highlights.length >= 1;
      case 13:
        return description.trim().length >= 10;
      case 15:
        return Boolean(bookingType);
      case 16:
        return basePrice > 0;
      case 19:
        return (
          resParts.some((p) => p.trim().length > 0) &&
          applicantName.trim().length > 0 &&
          applicantEmail.trim().length > 0 &&
          applicantPhone.replace(/\D/g, '').length === 10
        );
      default:
        return true;
    }
  };

  const handlePublish = async () => {
    setSubmitError(null);
    setIsSubmitting(true);
    const userKey = user.id || user.email || user.phone || 'guest';
    const listingId = `${Date.now()}${Math.floor(100000 + Math.random() * 900000)}`;
    const residentialStr = resParts.map((p) => p.trim()).join('; ');

    const payload = {
      listingId,
      address: {
        formattedAddress: formattedAddress || `${city}, ${stateName}, India`,
        city: city.trim() || 'Jaipur',
        state: stateName.trim() || 'Rajasthan',
        postalCode: postalCode.trim() || '302001',
      },
      category,
      placeType,
      isPreciseLocation,
      capacity: { guests, bedrooms, beds, bathrooms },
      amenities,
      photos: photos.map((url, idx) => ({ url, isCover: idx === 0, orderIndex: idx })),
      title: title.trim(),
      description: description.trim(),
      highlights,
      bookingType,
      basePrice,
      hasWeekendSurcharge: true,
      weekendSurchargeRate: weekendRate,
      discounts,
      safety,
      residentialAddress: residentialStr,
      isBusinessEntity,
      applicantName: applicantName.trim(),
      applicantEmail: applicantEmail.trim(),
      applicantPhone: applicantPhone.replace(/\D/g, '').slice(0, 10),
    };

    let createdId = `HOST-${listingId.slice(-6)}`;
    try {
      const res = await submitMobileHostApplication(payload);
      if (res?.applicationNumber) {
        createdId = res.applicationNumber;
      }
    } catch {
      // Local fallback matching Web [step]/page.tsx
    }

    const createdListing: MobileCreatedListing = {
      id: createdId,
      userKey,
      title: title.trim() || `${category} in ${city.trim() || 'Jaipur'}`,
      category,
      placeType,
      city: city.trim() || 'Jaipur',
      state: stateName.trim() || 'Rajasthan',
      basePrice,
      status: 'Action required',
      createdAt: new Date().toISOString(),
    };

    await saveMobileListing(userKey, createdListing);
    setIsSubmitting(false);
    onComplete(createdListing);
  };

  // 3-segment Web Wizard Progress Bar matching WizardFooter.tsx
  const seg1Progress = step <= 1 ? 0 : step >= 8 ? 100 : ((step - 1) / 7) * 100;
  const seg2Progress = step <= 8 ? 0 : step >= 14 ? 100 : ((step - 8) / 6) * 100;
  const seg3Progress = step <= 14 ? 0 : Math.min(100, ((step - 14) / 5) * 100);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: '#FFFFFF' }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* Top Wizard Header matching WizardHeader.tsx */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: 20,
          paddingVertical: 14,
          borderBottomWidth: 1,
          borderBottomColor: '#F3F4F6',
        }}
      >
        <Image
          source={require('../../assets/half-logo.png')}
          style={{ width: 32, height: 32 }}
          resizeMode="contain"
        />
        <TouchableOpacity
          onPress={onExit}
          style={{
            paddingHorizontal: 16,
            paddingVertical: 8,
            borderRadius: 999,
            borderWidth: 1,
            borderColor: '#D4D4D4',
          }}
        >
          <Text style={{ fontSize: 13, fontWeight: '600', color: COLORS.textPrimary }}>
            Save &amp; exit
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 22, paddingBottom: 36 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {submitError && (
          <View style={sharedStyles.errorBox}>
            <Text style={sharedStyles.errorText}>{submitError}</Text>
          </View>
        )}

        {/* STEP 1: ADDRESS (Exact Web become-a-host/address) */}
        {step === 1 && (
          <View style={{ paddingTop: 12 }}>
            <Text style={{ fontSize: 32, fontWeight: '700', color: '#222222', lineHeight: 38, letterSpacing: -0.5 }}>
              Set up your Experience Stays listing
            </Text>
            <Text style={{ fontSize: 16, color: '#717171', marginTop: 12, lineHeight: 23 }}>
              It&apos;s easy to create a great listing – let&apos;s start with your address.
            </Text>

            <TouchableOpacity
              onPress={() => setIsAddressModalOpen(true)}
              activeOpacity={0.85}
              style={{
                marginTop: 28,
                paddingHorizontal: 18,
                paddingVertical: 15,
                borderRadius: 999,
                borderWidth: 1,
                borderColor: '#D4D4D4',
                backgroundColor: '#FFFFFF',
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                shadowColor: '#000',
                shadowOpacity: 0.05,
                shadowRadius: 6,
                elevation: 2,
              }}
            >
              <Ionicons name="search" size={18} color="#717171" />
              <Text
                numberOfLines={1}
                style={{
                  flex: 1,
                  fontSize: 15,
                  color: formattedAddress ? COLORS.textPrimary : '#717171',
                  fontWeight: formattedAddress ? '600' : '400',
                }}
              >
                {formattedAddress || 'Enter your address'}
              </Text>
            </TouchableOpacity>

            <Text style={{ fontSize: 13, color: '#717171', marginTop: 18 }}>
              Not listing a home? Host an{' '}
              <Text style={{ textDecorationLine: 'underline', fontWeight: '600', color: '#222222' }}>
                experience or service
              </Text>
              .
            </Text>
          </View>
        )}

        {/* STEP 2: OVERVIEW - TELL US ABOUT YOUR PLACE */}
        {step === 2 && (
          <View style={{ paddingTop: 16 }}>
            <Text style={{ fontSize: 16, fontWeight: '600', color: COLORS.textPrimary }}>Step 1</Text>
            <Text style={{ fontSize: 30, fontWeight: '700', color: COLORS.textPrimary, marginTop: 8, lineHeight: 36 }}>
              Tell us about your place
            </Text>
            <Text style={{ fontSize: 15, color: '#525252', marginTop: 14, lineHeight: 23 }}>
              In this step, we&apos;ll ask you which type of property you have and if guests will book the entire place or just a room. Then let us know the location and how many guests can stay.
            </Text>
            <View
              style={{
                marginTop: 28,
                height: 200,
                borderRadius: 24,
                backgroundColor: '#FFF7ED',
                alignItems: 'center',
                justifyContent: 'center',
                borderWidth: 1,
                borderColor: '#FFEDD5',
              }}
            >
              <Ionicons name="home-outline" size={68} color="#A94708" />
            </View>
          </View>
        )}

        {/* STEP 3: CATEGORY SELECTION (All 30 Web Categories) */}
        {step === 3 && (
          <View>
            <Text style={{ fontSize: 24, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 18 }}>
              Which of these best describes your place?
            </Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
              {CATEGORIES.map((c) => {
                const selected = category === c.id;
                return (
                  <TouchableOpacity
                    key={c.id}
                    onPress={() => setCategory(c.id)}
                    style={{
                      width: '48%',
                      minHeight: 96,
                      padding: 14,
                      borderRadius: 16,
                      borderWidth: selected ? 2 : 1,
                      borderColor: selected ? '#171717' : '#E5E5E5',
                      backgroundColor: selected ? '#FAFAFA' : '#FFFFFF',
                      justifyContent: 'space-between',
                    }}
                  >
                    <Ionicons name={c.icon} size={26} color={COLORS.textPrimary} />
                    <Text style={{ fontSize: 14, fontWeight: '600', color: COLORS.textPrimary, marginTop: 8 }}>
                      {c.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        )}

        {/* STEP 4: PLACE TYPE */}
        {step === 4 && (
          <View>
            <Text style={{ fontSize: 24, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 20 }}>
              What type of place will guests have?
            </Text>
            {(
              [
                {
                  id: 'ENTIRE_PLACE' as const,
                  title: 'An entire place',
                  desc: 'Guests have the whole place to themselves.',
                  icon: 'home-outline' as const,
                },
                {
                  id: 'ROOM' as const,
                  title: 'A room',
                  desc: 'Guests have their own room in a home, plus access to shared spaces.',
                  icon: 'bed-outline' as const,
                },
                {
                  id: 'SHARED_ROOM' as const,
                  title: 'A shared room in a hostel',
                  desc: 'Guests sleep in a shared room in a professionally managed hostel with staff on-site 24/7.',
                  icon: 'people-outline' as const,
                },
              ] as const
            ).map((pt) => {
              const selected = placeType === pt.id;
              return (
                <TouchableOpacity
                  key={pt.id}
                  onPress={() => setPlaceType(pt.id)}
                  style={{
                    padding: 18,
                    borderRadius: 16,
                    borderWidth: selected ? 2 : 1,
                    borderColor: selected ? '#171717' : '#E5E5E5',
                    backgroundColor: selected ? '#FAFAFA' : '#FFFFFF',
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 14,
                    marginBottom: 12,
                  }}
                >
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 16, fontWeight: '600', color: COLORS.textPrimary }}>
                      {pt.title}
                    </Text>
                    <Text style={{ fontSize: 13, color: '#717171', marginTop: 4, lineHeight: 18 }}>
                      {pt.desc}
                    </Text>
                  </View>
                  <Ionicons name={pt.icon} size={28} color={COLORS.textPrimary} />
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        {/* STEP 5: LOCATION PIN */}
        {step === 5 && (
          <View>
            <Text style={{ fontSize: 24, fontWeight: '700', color: COLORS.textPrimary }}>
              Is the pin in the right spot?
            </Text>
            <Text style={{ fontSize: 14, color: '#717171', marginTop: 6, marginBottom: 18 }}>
              Your address is only shared with guests after they&apos;ve made a reservation.
            </Text>

            <View
              style={{
                borderRadius: 24,
                borderWidth: 1,
                borderColor: '#E5E5E5',
                backgroundColor: '#EBECE7',
                height: 300,
                padding: 14,
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <View
                style={{
                  width: '100%',
                  backgroundColor: '#FFFFFF',
                  borderRadius: 999,
                  paddingHorizontal: 14,
                  paddingVertical: 11,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 10,
                  shadowColor: '#000',
                  shadowOpacity: 0.08,
                  shadowRadius: 6,
                  elevation: 3,
                }}
              >
                <Ionicons name="location" size={16} color={COLORS.textPrimary} />
                <Text numberOfLines={1} style={{ flex: 1, fontSize: 12, fontWeight: '600', color: COLORS.textPrimary }}>
                  {formattedAddress}
                </Text>
                <TouchableOpacity onPress={() => setIsAddressModalOpen(true)}>
                  <Text style={{ fontSize: 12, fontWeight: '700', textDecorationLine: 'underline' }}>
                    Change
                  </Text>
                </TouchableOpacity>
              </View>

              <View style={{ alignItems: 'center', marginBottom: 30 }}>
                <View
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 24,
                    backgroundColor: '#171717',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderWidth: 2,
                    borderColor: '#FFFFFF',
                  }}
                >
                  <Ionicons name="home" size={22} color="#FFFFFF" />
                </View>
                <View
                  style={{
                    marginTop: 10,
                    backgroundColor: '#171717',
                    paddingHorizontal: 14,
                    paddingVertical: 7,
                    borderRadius: 999,
                  }}
                >
                  <Text style={{ color: '#FFFFFF', fontSize: 11, fontWeight: '600' }}>
                    {city || 'Location'} pin confirmed
                  </Text>
                </View>
              </View>
            </View>
          </View>
        )}

        {/* STEP 6: LOCATION VISIBILITY */}
        {step === 6 && (
          <View>
            <Text style={{ fontSize: 24, fontWeight: '700', color: COLORS.textPrimary }}>
              Choose how guests see your location on a map
            </Text>
            <Text style={{ fontSize: 14, color: '#717171', marginTop: 6, marginBottom: 18 }}>
              We only share your address after guests book. Until then, they&apos;ll see an approximate location.
            </Text>

            <View
              style={{
                borderRadius: 24,
                borderWidth: 1,
                borderColor: '#E5E5E5',
                backgroundColor: '#EBECE7',
                height: 220,
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 16,
              }}
            >
              {isPreciseLocation ? (
                <View
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 24,
                    backgroundColor: '#171717',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderWidth: 2,
                    borderColor: '#FFFFFF',
                  }}
                >
                  <Ionicons name="home" size={22} color="#FFFFFF" />
                </View>
              ) : (
                <View
                  style={{
                    width: 150,
                    height: 150,
                    borderRadius: 75,
                    backgroundColor: 'rgba(225, 29, 72, 0.14)',
                    borderWidth: 2,
                    borderStyle: 'dashed',
                    borderColor: '#E11D48',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Ionicons name="home" size={22} color="#E11D48" />
                </View>
              )}
            </View>

            <View
              style={{
                borderRadius: 16,
                borderWidth: 1,
                borderColor: '#E5E5E5',
                padding: 16,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 16, fontWeight: '600', color: COLORS.textPrimary }}>
                  Show precise location
                </Text>
                <Text style={{ fontSize: 12, color: '#717171', marginTop: 3 }}>
                  Let guests see your home&apos;s exact location on the map before they book.
                </Text>
              </View>
              <Switch
                value={isPreciseLocation}
                onValueChange={setIsPreciseLocation}
                trackColor={{ false: '#D4D4D4', true: '#171717' }}
                thumbColor="#FFFFFF"
              />
            </View>
          </View>
        )}

        {/* STEP 7: CAPACITY BASICS */}
        {step === 7 && (
          <View>
            <Text style={{ fontSize: 24, fontWeight: '700', color: COLORS.textPrimary }}>
              {placeType === 'ROOM'
                ? "Let's start with the basics"
                : 'Share some basics about your place'}
            </Text>
            <Text style={{ fontSize: 14, color: '#717171', marginTop: 6, marginBottom: 18 }}>
              {placeType === 'ROOM'
                ? 'How many people can stay here?'
                : "You'll add more details later, such as bed types."}
            </Text>

            {[
              { label: 'Overnight guests', val: guests, set: setGuests, min: 1, stepVal: 1, show: true },
              { label: 'Bedrooms', val: bedrooms, set: setBedrooms, min: placeType === 'ROOM' ? 1 : 0, stepVal: 1, show: placeType !== 'SHARED_ROOM' },
              { label: 'Beds', val: beds, set: setBeds, min: 1, stepVal: 1, show: true },
              { label: 'Bathrooms', val: bathrooms, set: setBathrooms, min: 0.5, stepVal: 0.5, show: placeType !== 'ROOM' },
            ]
              .filter((r) => r.show)
              .map((row) => (
                <View
                  key={row.label}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingVertical: 16,
                    borderBottomWidth: 1,
                    borderBottomColor: '#EBEBEB',
                  }}
                >
                  <Text style={{ fontSize: 16, color: COLORS.textPrimary }}>{row.label}</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
                    <TouchableOpacity
                      onPress={() => row.set(Math.max(row.min, row.val - row.stepVal))}
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: 17,
                        borderWidth: 1,
                        borderColor: '#D4D4D4',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Ionicons name="remove" size={18} color={COLORS.textPrimary} />
                    </TouchableOpacity>
                    <Text style={{ fontSize: 16, fontWeight: '600', minWidth: 28, textAlign: 'center' }}>
                      {row.val}
                    </Text>
                    <TouchableOpacity
                      onPress={() => row.set(row.val + row.stepVal)}
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: 17,
                        borderWidth: 1,
                        borderColor: '#D4D4D4',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Ionicons name="add" size={18} color={COLORS.textPrimary} />
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
          </View>
        )}

        {/* STEP 8: OVERVIEW - MAKE YOUR PLACE STAND OUT */}
        {step === 8 && (
          <View style={{ paddingTop: 16 }}>
            <Text style={{ fontSize: 16, fontWeight: '600', color: COLORS.textPrimary }}>Step 2</Text>
            <Text style={{ fontSize: 30, fontWeight: '700', color: COLORS.textPrimary, marginTop: 8, lineHeight: 36 }}>
              Make your place stand out
            </Text>
            <Text style={{ fontSize: 15, color: '#525252', marginTop: 14, lineHeight: 23 }}>
              In this step, you&apos;ll add some of the amenities your place offers, plus 5 or more photos. Then you&apos;ll create a title and description.
            </Text>
            <View
              style={{
                marginTop: 28,
                height: 200,
                borderRadius: 24,
                backgroundColor: '#FFF1F2',
                alignItems: 'center',
                justifyContent: 'center',
                borderWidth: 1,
                borderColor: '#FFE4E6',
              }}
            >
              <Ionicons name="images-outline" size={64} color="#E51D53" />
            </View>
          </View>
        )}

        {/* STEP 9: AMENITIES (All 15 Web Amenities) */}
        {step === 9 && (
          <View>
            <Text style={{ fontSize: 24, fontWeight: '700', color: COLORS.textPrimary }}>
              Tell guests what your place has to offer
            </Text>
            <Text style={{ fontSize: 14, color: '#717171', marginTop: 6, marginBottom: 18 }}>
              Select all amenities available at your stay
            </Text>

            <View style={{ gap: 10 }}>
              {AMENITY_ITEMS.map((item) => {
                const selected = amenities.includes(item.id);
                return (
                  <TouchableOpacity
                    key={item.id}
                    onPress={() => toggleAmenity(item.id)}
                    style={{
                      paddingHorizontal: 18,
                      paddingVertical: 16,
                      borderRadius: 16,
                      borderWidth: selected ? 2 : 1,
                      borderColor: selected ? '#171717' : '#E5E5E5',
                      backgroundColor: selected ? '#FAFAFA' : '#FFFFFF',
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <Text style={{ fontSize: 15, fontWeight: '600', color: COLORS.textPrimary }}>
                      {item.label}
                    </Text>
                    {selected && <Ionicons name="checkmark" size={18} color={COLORS.textPrimary} />}
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        )}

        {/* STEP 10: PHOTOS GALLERY */}
        {step === 10 && (
          <View>
            <Text style={{ fontSize: 24, fontWeight: '700', color: COLORS.textPrimary }}>
              Add some photos of your {category.toLowerCase()}
            </Text>
            <Text style={{ fontSize: 14, color: '#717171', marginTop: 6, marginBottom: 18 }}>
              You&apos;ll need at least 5 photos to get started. ({photos.length} added)
            </Text>

            {photos[0] && (
              <View style={{ borderRadius: 20, overflow: 'hidden', borderWidth: 2, borderColor: '#171717', marginBottom: 12, position: 'relative' }}>
                <Image source={{ uri: photos[0] }} style={{ width: '100%', height: 190 }} />
                <View style={{ position: 'absolute', top: 12, left: 12, backgroundColor: '#FFFFFF', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 }}>
                  <Text style={{ fontSize: 11, fontWeight: '700', color: COLORS.textPrimary }}>Cover Photo</Text>
                </View>
                <TouchableOpacity
                  onPress={() => setPhotos(photos.slice(1))}
                  style={{ position: 'absolute', top: 12, right: 12, width: 32, height: 32, borderRadius: 16, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center' }}
                >
                  <Ionicons name="trash-outline" size={16} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
            )}

            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
              {photos.slice(1).map((url, idx) => (
                <View key={idx} style={{ width: '48%', height: 110, borderRadius: 14, overflow: 'hidden', position: 'relative' }}>
                  <Image source={{ uri: url }} style={{ width: '100%', height: '100%' }} />
                  <TouchableOpacity
                    onPress={() => setPhotos(photos.filter((_, i) => i !== idx + 1))}
                    style={{ position: 'absolute', top: 6, right: 6, width: 26, height: 26, borderRadius: 13, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center' }}
                  >
                    <Ionicons name="trash-outline" size={13} color="#FFFFFF" />
                  </TouchableOpacity>
                </View>
              ))}
              <TouchableOpacity
                onPress={() => setPhotos([...photos, DEFAULT_PHOTOS[photos.length % DEFAULT_PHOTOS.length]])}
                style={{
                  width: '48%',
                  height: 110,
                  borderRadius: 14,
                  borderWidth: 2,
                  borderStyle: 'dashed',
                  borderColor: '#D4D4D4',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Ionicons name="add" size={24} color="#717171" />
                <Text style={{ fontSize: 12, fontWeight: '600', color: '#717171', marginTop: 4 }}>Add more</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* STEP 11: TITLE */}
        {step === 11 && (
          <View>
            <Text style={{ fontSize: 24, fontWeight: '700', color: COLORS.textPrimary }}>
              Now, let&apos;s give your {category.toLowerCase()} a title
            </Text>
            <Text style={{ fontSize: 14, color: '#717171', marginTop: 6, marginBottom: 18 }}>
              Short titles work best. Have fun with it – you can always change it later.
            </Text>

            <TextInput
              style={{
                borderWidth: 1,
                borderColor: '#D4D4D4',
                borderRadius: 16,
                padding: 16,
                minHeight: 120,
                textAlignVertical: 'top',
                fontSize: 16,
                color: COLORS.textPrimary,
              }}
              multiline
              maxLength={50}
              value={title}
              onChangeText={setTitle}
              placeholder="e.g. Lakeside Heritage Villa with Private Pool"
              placeholderTextColor={COLORS.textMuted}
            />
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
              <Text style={{ fontSize: 12, color: '#717171' }}>Catchy and clear (min 5 chars)</Text>
              <Text style={{ fontSize: 12, color: '#717171' }}>{title.length}/50</Text>
            </View>
          </View>
        )}

        {/* STEP 12: HIGHLIGHTS (12 Web Highlights, Max 2) */}
        {step === 12 && (
          <View>
            <Text style={{ fontSize: 24, fontWeight: '700', color: COLORS.textPrimary }}>
              Next, let&apos;s describe your {category.toLowerCase()}
            </Text>
            <Text style={{ fontSize: 14, color: '#717171', marginTop: 6, marginBottom: 18 }}>
              Choose up to 2 highlights. We&apos;ll use these to get your description started.
            </Text>

            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
              {HIGHLIGHT_ITEMS.map((h) => {
                const selected = highlights.includes(h.id);
                return (
                  <TouchableOpacity
                    key={h.id}
                    onPress={() => toggleHighlight(h.id)}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 8,
                      paddingHorizontal: 16,
                      paddingVertical: 11,
                      borderRadius: 999,
                      borderWidth: selected ? 2 : 1,
                      borderColor: selected ? '#171717' : '#D4D4D4',
                      backgroundColor: selected ? '#F5F5F5' : '#FFFFFF',
                    }}
                  >
                    <Ionicons name={h.icon} size={18} color={COLORS.textPrimary} />
                    <Text style={{ fontSize: 14, fontWeight: selected ? '700' : '500', color: COLORS.textPrimary }}>
                      {h.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
            <Text style={{ fontSize: 12, color: '#717171', marginTop: 14 }}>
              Selected: {highlights.length}/2
            </Text>
          </View>
        )}

        {/* STEP 13: DESCRIPTION */}
        {step === 13 && (
          <View>
            <Text style={{ fontSize: 24, fontWeight: '700', color: COLORS.textPrimary }}>
              Create your description
            </Text>
            <Text style={{ fontSize: 14, color: '#717171', marginTop: 6, marginBottom: 18 }}>
              Share what makes your place special.
            </Text>

            <TextInput
              style={{
                borderWidth: 1,
                borderColor: '#D4D4D4',
                borderRadius: 16,
                padding: 16,
                minHeight: 180,
                textAlignVertical: 'top',
                fontSize: 15,
                color: COLORS.textPrimary,
              }}
              multiline
              maxLength={500}
              value={description}
              onChangeText={setDescription}
              placeholder="Reconnect with nature at this unforgettable escape."
              placeholderTextColor={COLORS.textMuted}
            />
            <Text style={{ fontSize: 12, color: '#717171', marginTop: 8 }}>
              {description.length}/500 (min 10 chars)
            </Text>
          </View>
        )}

        {/* STEP 14: OVERVIEW - FINISH UP AND PUBLISH */}
        {step === 14 && (
          <View style={{ paddingTop: 16 }}>
            <Text style={{ fontSize: 16, fontWeight: '600', color: COLORS.textPrimary }}>Step 3</Text>
            <Text style={{ fontSize: 30, fontWeight: '700', color: COLORS.textPrimary, marginTop: 8, lineHeight: 36 }}>
              Finish up and publish
            </Text>
            <Text style={{ fontSize: 15, color: '#525252', marginTop: 14, lineHeight: 23 }}>
              Finally, you&apos;ll choose booking settings, set up pricing and publish your listing.
            </Text>
            <View
              style={{
                marginTop: 28,
                height: 200,
                borderRadius: 24,
                backgroundColor: '#EFF6FF',
                alignItems: 'center',
                justifyContent: 'center',
                borderWidth: 1,
                borderColor: '#DBEAFE',
              }}
            >
              <Ionicons name="checkmark-done-circle-outline" size={68} color="#061F43" />
            </View>
          </View>
        )}

        {/* STEP 15: BOOKING SETTINGS */}
        {step === 15 && (
          <View>
            <Text style={{ fontSize: 24, fontWeight: '700', color: COLORS.textPrimary }}>
              Pick your booking settings
            </Text>
            <Text style={{ fontSize: 14, color: '#717171', marginTop: 6, marginBottom: 18 }}>
              You can change this at any time.
            </Text>

            <TouchableOpacity
              onPress={() => setBookingType('REQUEST')}
              style={{
                padding: 18,
                borderRadius: 16,
                borderWidth: bookingType === 'REQUEST' ? 2 : 1,
                borderColor: bookingType === 'REQUEST' ? '#171717' : '#E5E5E5',
                backgroundColor: bookingType === 'REQUEST' ? '#FAFAFA' : '#FFFFFF',
                flexDirection: 'row',
                justifyContent: 'space-between',
                gap: 12,
                marginBottom: 12,
              }}
            >
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 16, fontWeight: '600', color: COLORS.textPrimary }}>
                  Approve your first 5 bookings
                </Text>
                <Text style={{ fontSize: 12, fontWeight: '700', color: '#047857', marginTop: 2 }}>
                  Recommended
                </Text>
                <Text style={{ fontSize: 13, color: '#717171', marginTop: 6, lineHeight: 18 }}>
                  Start by reviewing reservation requests, then switch to Instant Book so guests can book automatically.
                </Text>
              </View>
              <Ionicons name="calendar-outline" size={26} color={COLORS.textPrimary} />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setBookingType('INSTANT')}
              style={{
                padding: 18,
                borderRadius: 16,
                borderWidth: bookingType === 'INSTANT' ? 2 : 1,
                borderColor: bookingType === 'INSTANT' ? '#171717' : '#E5E5E5',
                backgroundColor: bookingType === 'INSTANT' ? '#FAFAFA' : '#FFFFFF',
                flexDirection: 'row',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 16, fontWeight: '600', color: COLORS.textPrimary }}>
                  Use Instant Book
                </Text>
                <Text style={{ fontSize: 13, color: '#717171', marginTop: 6 }}>
                  Let guests book automatically.
                </Text>
              </View>
              <Ionicons name="flash-outline" size={26} color={COLORS.textPrimary} />
            </TouchableOpacity>
          </View>
        )}

        {/* STEP 16: NIGHTLY PRICING */}
        {step === 16 && (
          <View>
            <Text style={{ fontSize: 24, fontWeight: '700', color: COLORS.textPrimary }}>
              Now, set your prices
            </Text>
            <Text style={{ fontSize: 14, color: '#717171', marginTop: 6, marginBottom: 18 }}>
              These suggestions are based on guest demand for similar listings.
            </Text>

            <TouchableOpacity
              onPress={() => {
                setTempPriceInput(String(basePrice));
                setIsPriceModalOpen(true);
              }}
              style={{
                padding: 20,
                borderRadius: 16,
                borderWidth: 1,
                borderColor: '#E5E5E5',
                marginBottom: 14,
              }}
            >
              <Text style={{ fontSize: 13, color: '#717171' }}>Base price</Text>
              <Text style={{ fontSize: 32, fontWeight: '700', color: COLORS.textPrimary, marginTop: 4 }}>
                ₹{basePrice.toLocaleString('en-IN')}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                setTempWeekendInput(String(weekendRate));
                setIsWeekendModalOpen(true);
              }}
              style={{
                padding: 20,
                borderRadius: 16,
                borderWidth: 1,
                borderColor: '#E5E5E5',
              }}
            >
              <Text style={{ fontSize: 13, color: '#717171' }}>Weekend adjustment</Text>
              <View style={{ flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', marginTop: 4 }}>
                <Text style={{ fontSize: 26, fontWeight: '700', color: COLORS.textPrimary }}>
                  +{weekendRate}%
                </Text>
                <Text style={{ fontSize: 12, color: '#717171' }}>
                  ₹{Math.round(basePrice * (1 + weekendRate / 100)).toLocaleString('en-IN')} for Fri and Sat
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        )}

        {/* STEP 17: DISCOUNTS */}
        {step === 17 && (
          <View>
            <Text style={{ fontSize: 24, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 18 }}>
              Add discounts
            </Text>

            <Text style={{ fontSize: 16, fontWeight: '600', color: COLORS.textPrimary, marginBottom: 10 }}>
              Attract top guests
            </Text>
            <TouchableOpacity
              onPress={() => setDiscounts((d) => ({ ...d, topRated: d.topRated ? 0 : 15 }))}
              style={{
                padding: 16,
                borderRadius: 16,
                borderWidth: 1,
                borderColor: '#E5E5E5',
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                marginBottom: 22,
              }}
            >
              <View style={{ width: 52, paddingVertical: 8, borderRadius: 10, borderWidth: 1, borderColor: '#E5E5E5', backgroundColor: '#FAFAFA', alignItems: 'center' }}>
                <Text style={{ fontWeight: '700', fontSize: 15 }}>15%</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 15, fontWeight: '600', color: COLORS.textPrimary }}>Top-rated guests discount</Text>
                <Text style={{ fontSize: 12, color: '#717171', marginTop: 2 }}>For guests rated 4.8+ with at least 3 reviews</Text>
              </View>
              <View style={{ width: 24, height: 24, borderRadius: 6, borderWidth: 1, borderColor: discounts.topRated ? '#171717' : '#D4D4D4', backgroundColor: discounts.topRated ? '#171717' : '#FFFFFF', alignItems: 'center', justifyContent: 'center' }}>
                {Boolean(discounts.topRated) && <Ionicons name="checkmark" size={16} color="#FFFFFF" />}
              </View>
            </TouchableOpacity>

            <Text style={{ fontSize: 16, fontWeight: '600', color: COLORS.textPrimary, marginBottom: 10 }}>
              Help get more bookings
            </Text>
            <View style={{ borderRadius: 16, borderWidth: 1, borderColor: '#E5E5E5', overflow: 'hidden' }}>
              {(
                [
                  { key: 'newListing' as const, pct: '20%', title: 'New listing promotion', desc: 'Available until your listing has 3 reviews or gets booked 10 times', val: 20 },
                  { key: 'weekly' as const, pct: '10%', title: 'Weekly discount', desc: 'For stays of 7 nights or more', val: 10 },
                  { key: 'lastMinute' as const, pct: '6%', title: 'Last-minute discount', desc: 'For stays booked 14 days or less before arrival', val: 6 },
                ] as const
              ).map((item, idx) => {
                const checked = Boolean(discounts[item.key]);
                return (
                  <TouchableOpacity
                    key={item.key}
                    onPress={() => setDiscounts((d) => ({ ...d, [item.key]: checked ? 0 : item.val }))}
                    style={{
                      padding: 16,
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 12,
                      borderTopWidth: idx > 0 ? 1 : 0,
                      borderTopColor: '#EBEBEB',
                    }}
                  >
                    <View style={{ width: 52, paddingVertical: 8, borderRadius: 10, borderWidth: 1, borderColor: '#E5E5E5', backgroundColor: '#FAFAFA', alignItems: 'center' }}>
                      <Text style={{ fontWeight: '700', fontSize: 15 }}>{item.pct}</Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={{ fontSize: 15, fontWeight: '600', color: COLORS.textPrimary }}>{item.title}</Text>
                      <Text style={{ fontSize: 12, color: '#717171', marginTop: 2 }}>{item.desc}</Text>
                    </View>
                    <View style={{ width: 24, height: 24, borderRadius: 6, borderWidth: 1, borderColor: checked ? '#171717' : '#D4D4D4', backgroundColor: checked ? '#171717' : '#FFFFFF', alignItems: 'center', justifyContent: 'center' }}>
                      {checked && <Ionicons name="checkmark" size={16} color="#FFFFFF" />}
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        )}

        {/* STEP 18: SAFETY */}
        {step === 18 && (
          <View>
            <Text style={{ fontSize: 24, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 18 }}>
              Share safety details
            </Text>
            <Text style={{ fontSize: 16, fontWeight: '600', color: COLORS.textPrimary, marginBottom: 12 }}>
              Does your place have any of these?
            </Text>
            {(
              [
                { key: 'exteriorCamera' as const, label: 'Exterior security camera present' },
                { key: 'noiseDecibel' as const, label: 'Noise decibel monitor present' },
                { key: 'weaponsPresent' as const, label: 'Weapon(s) on the property' },
              ] as const
            ).map((item) => {
              const checked = safety[item.key];
              return (
                <TouchableOpacity
                  key={item.key}
                  onPress={() => setSafety((s) => ({ ...s, [item.key]: !checked }))}
                  style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 14 }}
                >
                  <Text style={{ fontSize: 15, color: COLORS.textPrimary }}>{item.label}</Text>
                  <View style={{ width: 24, height: 24, borderRadius: 6, borderWidth: 1, borderColor: checked ? '#171717' : '#D4D4D4', backgroundColor: checked ? '#171717' : '#FFFFFF', alignItems: 'center', justifyContent: 'center' }}>
                    {checked && <Ionicons name="checkmark" size={16} color="#FFFFFF" />}
                  </View>
                </TouchableOpacity>
              );
            })}

            <View style={{ height: 1, backgroundColor: '#EBEBEB', marginVertical: 18 }} />
            <Text style={{ fontSize: 16, fontWeight: '600', color: COLORS.textPrimary, marginBottom: 8 }}>
              Important things to know
            </Text>
            <Text style={{ fontSize: 13, color: '#525252', lineHeight: 20 }}>
              Security cameras that monitor indoor spaces are not allowed even if they&apos;re turned off. All exterior security cameras must be disclosed.
            </Text>
          </View>
        )}

        {/* STEP 19: REGULATORY DETAILS & SUBMIT */}
        {step === 19 && (
          <View>
            <Text style={{ fontSize: 24, fontWeight: '700', color: COLORS.textPrimary }}>
              Provide a few final details
            </Text>
            <Text style={{ fontSize: 14, color: '#717171', marginTop: 6, marginBottom: 18 }}>
              This is required to comply with financial regulations and helps us prevent fraud.
            </Text>

            <Text style={{ fontSize: 16, fontWeight: '600', color: COLORS.textPrimary }}>
              What&apos;s your residential address?
            </Text>
            <Text style={{ fontSize: 12, color: '#717171', marginTop: 2, marginBottom: 12 }}>
              Guests won&apos;t see this information.
            </Text>

            <View style={{ borderRadius: 14, borderWidth: 1, borderColor: '#D4D4D4', padding: 12, marginBottom: 10 }}>
              <Text style={{ fontSize: 11, color: '#717171' }}>Country/region</Text>
              <Text style={{ fontSize: 15, color: COLORS.textPrimary, marginTop: 2 }}>India</Text>
            </View>

            <View style={{ borderRadius: 14, borderWidth: 1, borderColor: '#D4D4D4', overflow: 'hidden', marginBottom: 20 }}>
              {[
                'Flat, house, etc. (if applicable)',
                'Street address',
                'Nearby landmark (if applicable)',
                'District/locality (if applicable)',
                'City/town',
                'State/union territory',
                'PIN code',
              ].map((placeholder, idx) => (
                <TextInput
                  key={placeholder}
                  style={{
                    paddingHorizontal: 14,
                    paddingVertical: 13,
                    fontSize: 14,
                    color: COLORS.textPrimary,
                    borderTopWidth: idx > 0 ? 1 : 0,
                    borderTopColor: '#D4D4D4',
                  }}
                  placeholder={placeholder}
                  placeholderTextColor="#737373"
                  value={resParts[idx] || ''}
                  onChangeText={(val) => {
                    const next = [...resParts];
                    next[idx] = val;
                    setResParts(next);
                  }}
                />
              ))}
            </View>

            <Text style={{ fontSize: 16, fontWeight: '600', color: COLORS.textPrimary }}>
              Are you hosting as a business?
            </Text>
            <Text style={{ fontSize: 12, color: '#717171', marginTop: 2, marginBottom: 10 }}>
              This means your business is most likely registered with your government.
            </Text>
            <View style={{ flexDirection: 'row', gap: 10, marginBottom: 22 }}>
              {[
                { val: true, label: 'Yes' },
                { val: false, label: 'No' },
              ].map((opt) => (
                <TouchableOpacity
                  key={opt.label}
                  onPress={() => setIsBusinessEntity(opt.val)}
                  style={{
                    flex: 1,
                    paddingVertical: 12,
                    borderRadius: 14,
                    borderWidth: isBusinessEntity === opt.val ? 2 : 1,
                    borderColor: isBusinessEntity === opt.val ? '#171717' : '#D4D4D4',
                    alignItems: 'center',
                  }}
                >
                  <Text style={{ fontSize: 14, fontWeight: '600', color: COLORS.textPrimary }}>{opt.label}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={{ fontSize: 16, fontWeight: '600', color: COLORS.textPrimary, marginBottom: 10 }}>
              Your contact details
            </Text>
            <TextInput
              style={[sharedStyles.input, { borderRadius: 12 }]}
              placeholder="Full Name"
              value={applicantName}
              onChangeText={setApplicantName}
              placeholderTextColor={COLORS.textMuted}
            />
            <TextInput
              style={[sharedStyles.input, { borderRadius: 12 }]}
              placeholder="Email Address"
              value={applicantEmail}
              onChangeText={setApplicantEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor={COLORS.textMuted}
            />
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                borderWidth: 1,
                borderColor: COLORS.border,
                borderRadius: 12,
                paddingHorizontal: 14,
                minHeight: 48,
              }}
            >
              <Text style={{ fontSize: 14, color: COLORS.textMuted, marginRight: 8 }}>+91</Text>
              <TextInput
                style={{ flex: 1, fontSize: 14, color: COLORS.textPrimary }}
                placeholder="9876543210"
                value={applicantPhone}
                onChangeText={(v) => setApplicantPhone(v.replace(/\D/g, '').slice(0, 10))}
                keyboardType="number-pad"
                maxLength={10}
                placeholderTextColor={COLORS.textMuted}
              />
            </View>
          </View>
        )}
      </ScrollView>

      {/* 3-Segment Progress Bar + Web-Matched WizardFooter */}
      <View style={{ backgroundColor: '#FFFFFF', borderTopWidth: 1, borderTopColor: '#EBEBEB' }}>
        <View style={{ flexDirection: 'row', gap: 4, height: 4 }}>
          <View style={{ flex: 1, backgroundColor: '#E5E5E5', overflow: 'hidden' }}>
            <View style={{ height: 4, backgroundColor: '#171717', width: `${seg1Progress}%` }} />
          </View>
          <View style={{ flex: 1, backgroundColor: '#E5E5E5', overflow: 'hidden' }}>
            <View style={{ height: 4, backgroundColor: '#171717', width: `${seg2Progress}%` }} />
          </View>
          <View style={{ flex: 1, backgroundColor: '#E5E5E5', overflow: 'hidden' }}>
            <View style={{ height: 4, backgroundColor: '#171717', width: `${seg3Progress}%` }} />
          </View>
        </View>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingHorizontal: 20,
            paddingVertical: 12,
          }}
        >
          <TouchableOpacity
            onPress={() => (step > 1 ? setStep(step - 1) : onExit())}
            style={{ paddingVertical: 8, paddingHorizontal: 4 }}
          >
            <Text style={{ fontSize: 15, fontWeight: '600', textDecorationLine: 'underline', color: COLORS.textPrimary }}>
              Back
            </Text>
          </TouchableOpacity>

          {step < 19 ? (
            <TouchableOpacity
              disabled={!isCurrentStepValid()}
              onPress={() => setStep(step + 1)}
              style={{
                backgroundColor: isCurrentStepValid() ? '#222222' : '#E5E5E5',
                paddingHorizontal: 26,
                minHeight: 46,
                borderRadius: 12,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={{ fontSize: 15, fontWeight: '600', color: isCurrentStepValid() ? '#FFFFFF' : '#A3A3A3' }}>
                Next
              </Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              disabled={!isCurrentStepValid() || isSubmitting}
              onPress={handlePublish}
              style={{
                backgroundColor: isCurrentStepValid() ? '#E51D53' : '#E5E5E5',
                paddingHorizontal: 26,
                minHeight: 46,
                borderRadius: 12,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {isSubmitting ? (
                <ExperienceStaysLoader size="xs" light />
              ) : (
                <Text style={{ fontSize: 15, fontWeight: '600', color: isCurrentStepValid() ? '#FFFFFF' : '#A3A3A3' }}>
                  Create listing
                </Text>
              )}
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* ADDRESS CONFIRMATION MODAL (Matching Web AddressModal) */}
      <Modal visible={isAddressModalOpen} transparent animationType="slide">
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'flex-end' }}>
          <View style={{ backgroundColor: '#FFFFFF', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 22 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <TouchableOpacity onPress={() => setIsAddressModalOpen(false)}>
                <Ionicons name="close" size={22} color={COLORS.textPrimary} />
              </TouchableOpacity>
              <Text style={{ fontSize: 16, fontWeight: '700', color: COLORS.textPrimary }}>Confirm your address</Text>
              <View style={{ width: 22 }} />
            </View>

            <TextInput
              style={[sharedStyles.input, { borderRadius: 12 }]}
              placeholder="Flat, house, etc. (optional)"
              value={flatHouse}
              onChangeText={setFlatHouse}
              placeholderTextColor={COLORS.textMuted}
            />
            <TextInput
              style={[sharedStyles.input, { borderRadius: 12 }]}
              placeholder="Street address"
              value={streetAddress}
              onChangeText={setStreetAddress}
              placeholderTextColor={COLORS.textMuted}
            />
            <TextInput
              style={[sharedStyles.input, { borderRadius: 12 }]}
              placeholder="City / town (e.g. Jaipur)"
              value={city}
              onChangeText={setCity}
              placeholderTextColor={COLORS.textMuted}
            />
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <TextInput
                style={[sharedStyles.input, { flex: 1, borderRadius: 12 }]}
                placeholder="State (e.g. Rajasthan)"
                value={stateName}
                onChangeText={setStateName}
                placeholderTextColor={COLORS.textMuted}
              />
              <TextInput
                style={[sharedStyles.input, { flex: 1, borderRadius: 12 }]}
                placeholder="PIN code"
                value={postalCode}
                onChangeText={(v) => setPostalCode(v.replace(/\D/g, '').slice(0, 6))}
                keyboardType="number-pad"
                maxLength={6}
                placeholderTextColor={COLORS.textMuted}
              />
            </View>

            <TouchableOpacity
              onPress={handleConfirmAddress}
              disabled={!city.trim() || !stateName.trim()}
              style={[
                sharedStyles.primaryBtn,
                {
                  backgroundColor: city.trim() && stateName.trim() ? '#222222' : '#E5E5E5',
                  borderRadius: 12,
                  marginTop: 6,
                },
              ]}
            >
              <Text style={{ fontSize: 15, fontWeight: '600', color: city.trim() && stateName.trim() ? '#FFFFFF' : '#A3A3A3' }}>
                Looks good
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* BASE PRICE MODAL */}
      <Modal visible={isPriceModalOpen} transparent animationType="fade">
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'center', padding: 22 }}>
          <View style={{ backgroundColor: '#FFFFFF', borderRadius: 24, padding: 22 }}>
            <Text style={{ fontSize: 20, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 14 }}>
              Set your base price (INR)
            </Text>
            <TextInput
              style={[sharedStyles.input, { borderRadius: 12, fontSize: 22, fontWeight: '700' }]}
              value={tempPriceInput}
              onChangeText={(v) => setTempPriceInput(v.replace(/\D/g, ''))}
              keyboardType="number-pad"
              autoFocus
            />
            <TouchableOpacity
              onPress={() => {
                const parsed = Number(tempPriceInput);
                if (parsed > 0) setBasePrice(parsed);
                setIsPriceModalOpen(false);
              }}
              style={[sharedStyles.primaryBtn, { backgroundColor: '#222222', borderRadius: 12 }]}
            >
              <Text style={sharedStyles.primaryBtnText}>Save</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* WEEKEND ADJUSTMENT MODAL */}
      <Modal visible={isWeekendModalOpen} transparent animationType="fade">
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'center', padding: 22 }}>
          <View style={{ backgroundColor: '#FFFFFF', borderRadius: 24, padding: 22 }}>
            <Text style={{ fontSize: 20, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 14 }}>
              Weekend adjustment (%)
            </Text>
            <TextInput
              style={[sharedStyles.input, { borderRadius: 12, fontSize: 22, fontWeight: '700' }]}
              value={tempWeekendInput}
              onChangeText={(v) => setTempWeekendInput(v.replace(/\D/g, '').slice(0, 2))}
              keyboardType="number-pad"
              autoFocus
            />
            <TouchableOpacity
              onPress={() => {
                const parsed = Number(tempWeekendInput);
                if (!Number.isNaN(parsed)) setWeekendRate(parsed);
                setIsWeekendModalOpen(false);
              }}
              style={[sharedStyles.primaryBtn, { backgroundColor: '#222222', borderRadius: 12 }]}
            >
              <Text style={sharedStyles.primaryBtnText}>Save</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
};
