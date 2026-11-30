'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { WizardHeader } from '../../components/wizard/WizardHeader';
import { WizardFooter } from '../../components/wizard/WizardFooter';
import { CelebrationModal } from '../../components/wizard/CelebrationModal';
import { SimilarListingsModal } from '../../components/wizard/SimilarListingsModal';
import { AddressModal } from '../../components/wizard/AddressModal';
import {
  Search,
  MapPin,
  Home,
  Building,
  Warehouse,
  Compass,
  Plus,
  Minus,
  Check,
  Upload,
  Camera,
  Trash2,
  Sparkles,
  ShieldAlert,
  Info,
  IndianRupee,
  CalendarCheck,
  Zap,
  Loader2,
} from 'lucide-react';

export default function BecomeAHostPage() {
  const router = useRouter();
  const [isAuthChecking, setIsAuthChecking] = useState(true);

  // Authentication Guard: Unauthenticated users must log in before accessing host wizard
  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    const token = localStorage.getItem('accessToken');
    if (!storedUser || !token) {
      router.replace('/login?redirect_url=/become-a-host');
      return;
    }
    try {
      const parsed = JSON.parse(storedUser);
      const fullName = [parsed?.firstName, parsed?.lastName].filter(Boolean).join(' ').trim();
      setApplicant({
        name: fullName || '',
        email: parsed?.email || '',
        phone: parsed?.phone || '',
      });
    } catch {
      // Leave applicant empty if storedUser cannot be parsed
    }
    setIsAuthChecking(false);
  }, [router]);

  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 16;

  // Modals state
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [isSimilarModalOpen, setIsSimilarModalOpen] = useState(false);
  const [celebrationData, setCelebrationData] = useState<{
    isOpen: boolean;
    applicationNumber: string;
  }>({
    isOpen: false,
    applicationNumber: '',
  });

  // State: Phase 02.1 Basics
  const [address, setAddress] = useState({
    formattedAddress: 'Sanganer, Jaipur, Rajasthan, India',
    city: 'Jaipur',
    state: 'Rajasthan',
    postalCode: '302029',
  });

  const [category, setCategory] = useState('House');
  const [placeType, setPlaceType] = useState<'ENTIRE_PLACE' | 'ROOM' | 'SHARED_ROOM'>('ENTIRE_PLACE');
  const [isPreciseLocation, setIsPreciseLocation] = useState(true);

  const [capacity, setCapacity] = useState({
    guests: 4,
    bedrooms: 2,
    beds: 2,
    bathrooms: 2,
  });

  const [amenities, setAmenities] = useState<string[]>([
    'wifi',
    'kitchen',
    'air_conditioning',
    'parking_free',
    'smoke_alarm',
    'first_aid',
  ]);

  // State: Phase 02.2 Details & Media
  const [photos, setPhotos] = useState<Array<{ url: string; isCover: boolean; orderIndex: number }>>([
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
  ]);

  const [title, setTitle] = useState('Lakeside Heritage Villa with Private Pool');
  const [highlights, setHighlights] = useState<string[]>(['Peaceful', 'Spacious']);
  const [description, setDescription] = useState(
    'Enjoy an unforgettable stay at our serene luxury villa located in the heart of Jaipur. Featuring a private pool, lush green courtyards, and warm heritage hospitality.'
  );

  const [bookingType, setBookingType] = useState<'MANUAL_REVIEW' | 'INSTANT_BOOK'>('MANUAL_REVIEW');
  const [basePrice, setBasePrice] = useState(2201);
  const [hasWeekendSurcharge, setHasWeekendSurcharge] = useState(true);
  const [discounts, setDiscounts] = useState({
    topRated: false,
    newListing: true,
    weekly: true,
    lastMinute: false,
  });

  const [safety, setSafety] = useState({
    exteriorCameras: true,
    noiseMonitors: false,
    weapons: false,
  });

  // State: Phase 02.3 Regulatory Details
  const [residentialAddress, setResidentialAddress] = useState({
    country: 'India',
    flatHouse: 'Flat 402, Royal Palms Residency',
    streetAddress: 'MG Road, Civil Lines',
    landmark: 'Near City Central Park',
    districtLocality: 'Civil Lines',
    city: 'Jaipur',
    state: 'Rajasthan',
    pinCode: '302006',
  });

  const [isBusinessEntity, setIsBusinessEntity] = useState(false);

  // Applicant Contact (populated from signed-in user)
  const [applicant, setApplicant] = useState({
    name: '',
    email: '',
    phone: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Step validation logic
  const isCurrentStepValid = (): boolean => {
    switch (currentStep) {
      case 1:
        return Boolean(address.formattedAddress && address.city);
      case 2:
        return Boolean(category);
      case 3:
        return Boolean(placeType);
      case 7:
        return photos.length >= 5;
      case 8:
        return title.trim().length >= 5 && title.length <= 50;
      case 10:
        return description.trim().length >= 10 && description.length <= 500;
      case 13:
        return basePrice >= 500;
      case 16:
        return (
          residentialAddress.streetAddress.trim().length >= 5 &&
          residentialAddress.city.trim().length >= 2 &&
          residentialAddress.state.trim().length >= 2 &&
          /^[1-9][0-9]{5}$/.test(residentialAddress.pinCode.trim()) &&
          applicant.name.trim().length >= 2 &&
          /^\S+@\S+\.\S+$/.test(applicant.email.trim())
        );
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Submission handler
  const handleSubmit = async () => {
    setIsSubmitting(true);
    setSubmitError(null);

    const payload = {
      category,
      placeType,
      propertyTitle: title,
      propertyDescription: description,
      highlights,
      formattedAddress: address.formattedAddress,
      city: address.city,
      state: address.state,
      country: 'India',
      postalCode: address.postalCode,
      isPreciseLocation,
      guestCapacity: capacity.guests,
      bedrooms: capacity.bedrooms,
      beds: capacity.beds,
      bathrooms: capacity.bathrooms,
      amenityIds: amenities,
      photos,
      bookingType,
      basePricePaise: Math.round(basePrice * 100),
      hasWeekendSurcharge,
      weekendSurchargeRate: 6,
      discounts,
      safetyDisclosures: safety,
      residentialAddress,
      isBusinessEntity,
      applicantName: applicant.name,
      applicantEmail: applicant.email,
      applicantPhone: applicant.phone,
    };

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
      const res = await fetch(`${apiUrl}/host-applications/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.message || 'Failed to submit application.');
      }

      const appNum = json.data?.applicationNumber || 'EXP-20261126-0042';
      setCelebrationData({
        isOpen: true,
        applicationNumber: appNum,
      });
    } catch (err: any) {
      setSubmitError(err.message || 'A network error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Toggle helper for highlights
  const toggleHighlight = (item: string) => {
    if (highlights.includes(item)) {
      setHighlights(highlights.filter((h) => h !== item));
    } else {
      if (highlights.length < 2) {
        setHighlights([...highlights, item]);
      }
    }
  };

  // Toggle helper for amenities
  const toggleAmenity = (id: string) => {
    if (amenities.includes(id)) {
      setAmenities(amenities.filter((a) => a !== id));
    } else {
      setAmenities([...amenities, id]);
    }
  };

  // Categories list
  const categories = [
    { id: 'House', label: 'House', icon: Home },
    { id: 'Flat', label: 'Flat', icon: Building },
    { id: 'Barn', label: 'Barn', icon: Warehouse },
    { id: 'Bed & breakfast', label: 'Bed & breakfast', icon: Home },
    { id: 'Boat', label: 'Boat', icon: Compass },
    { id: 'Cabin', label: 'Cabin', icon: Home },
    { id: 'Farm', label: 'Farm', icon: Warehouse },
    { id: 'Guest house', label: 'Guest house', icon: Building },
    { id: 'Hotel', label: 'Hotel', icon: Building },
    { id: 'Villa', label: 'Villa', icon: Home },
    { id: 'Tent', label: 'Tent', icon: Compass },
    { id: 'Tiny home', label: 'Tiny home', icon: Home },
  ];

  if (isAuthChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <Loader2 className="w-8 h-8 animate-spin text-neutral-800" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900 pb-28">
      <WizardHeader />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col items-center">
        {submitError && (
          <div className="w-full mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-center justify-between">
            <span>{submitError}</span>
            <button
              type="button"
              onClick={() => setSubmitError(null)}
              className="text-xs font-bold underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* ================= STEP 1: WELCOME & ADDRESS SEARCH ================= */}
        {currentStep === 1 && (
          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-10 items-center animate-fade-in">
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-neutral-900 tracking-tight leading-tight">
                Set up your <br />
                <span className="text-rose-600">Experience Stays</span> listing
              </h1>
              <p className="mt-4 text-neutral-600 text-base leading-relaxed">
                It&apos;s easy to create a great listing &ndash; let&apos;s start with your address.
              </p>

              <div className="mt-8 relative max-w-md">
                <button
                  type="button"
                  onClick={() => setIsAddressModalOpen(true)}
                  className="w-full pl-12 pr-4 py-3.5 rounded-full border border-neutral-300 hover:border-neutral-900 text-left text-sm text-neutral-800 bg-white shadow-sm flex items-center gap-3 transition-colors"
                >
                  <Search className="w-5 h-5 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
                  <span className="truncate">{address.formattedAddress || 'Enter your address'}</span>
                </button>
              </div>

              <p className="mt-4 text-xs text-neutral-400">
                Not listing a home? Host an <span className="underline cursor-pointer">experience or service</span>.
              </p>
            </div>

            <div className="rounded-3xl overflow-hidden shadow-xl border border-neutral-100 aspect-square relative bg-neutral-100">
              <Image
                src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80"
                alt="Experience Stays Home"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        )}

        {/* ================= STEP 2: CATEGORY SELECTION ================= */}
        {currentStep === 2 && (
          <div className="w-full max-w-2xl animate-fade-in text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900">
              Which of these best describes your place?
            </h2>
            <p className="text-sm text-neutral-500 mt-1">Select one property category</p>

            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-4 text-left">
              {categories.map((c) => {
                const isSelected = category === c.id;
                const IconComponent = c.icon;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setCategory(c.id)}
                    className={`p-4 rounded-2xl border transition-all flex flex-col gap-3 ${
                      isSelected
                        ? 'border-neutral-900 bg-neutral-50/80 shadow-md ring-2 ring-neutral-900'
                        : 'border-neutral-200 hover:border-neutral-400 bg-white'
                    }`}
                  >
                    <IconComponent className={`w-7 h-7 ${isSelected ? 'text-neutral-900' : 'text-neutral-600'}`} />
                    <span className="font-semibold text-sm text-neutral-900">{c.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ================= STEP 3: PLACE TYPE ================= */}
        {currentStep === 3 && (
          <div className="w-full max-w-xl animate-fade-in">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 text-center">
              What type of place will guests have?
            </h2>

            <div className="mt-8 space-y-4">
              {[
                {
                  id: 'ENTIRE_PLACE',
                  title: 'An entire place',
                  desc: 'Guests have the whole place to themselves. This usually includes a bedroom, a bathroom, and a kitchen.',
                },
                {
                  id: 'ROOM',
                  title: 'A room',
                  desc: 'Guests have their own room in a home, plus access to shared spaces like kitchen or living room.',
                },
                {
                  id: 'SHARED_ROOM',
                  title: 'A shared room',
                  desc: 'Guests sleep in a room or a common area that may be shared with other people.',
                },
              ].map((pt) => {
                const isSelected = placeType === pt.id;
                return (
                  <button
                    key={pt.id}
                    type="button"
                    onClick={() => setPlaceType(pt.id as any)}
                    className={`w-full p-6 rounded-2xl border transition-all text-left flex items-start justify-between gap-4 ${
                      isSelected
                        ? 'border-neutral-900 bg-neutral-50/80 shadow-md ring-2 ring-neutral-900'
                        : 'border-neutral-200 hover:border-neutral-400 bg-white'
                    }`}
                  >
                    <div>
                      <h4 className="font-bold text-base text-neutral-900">{pt.title}</h4>
                      <p className="text-xs sm:text-sm text-neutral-500 mt-1 leading-relaxed">{pt.desc}</p>
                    </div>
                    {isSelected && (
                      <div className="w-6 h-6 rounded-full bg-neutral-900 text-white flex items-center justify-center shrink-0 mt-1">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ================= STEP 4: LOCATION PIN & MAP ================= */}
        {currentStep === 4 && (
          <div className="w-full max-w-xl animate-fade-in text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900">
              Where&apos;s your place located?
            </h2>
            <p className="text-sm text-neutral-500 mt-1">
              Your address is only shared with guests after they&apos;ve made a reservation.
            </p>

            <div className="mt-6 p-4 rounded-2xl border border-neutral-200 bg-neutral-50 flex items-center justify-between text-left">
              <div className="flex items-center gap-3 truncate">
                <MapPin className="w-5 h-5 text-rose-600 shrink-0" />
                <span className="font-semibold text-sm text-neutral-800 truncate">
                  {address.formattedAddress}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsAddressModalOpen(true)}
                className="text-xs font-bold underline px-3 py-1 text-neutral-800 hover:text-black shrink-0"
              >
                Change
              </button>
            </div>

            {/* Map Simulation Box */}
            <div className="mt-6 rounded-3xl overflow-hidden border border-neutral-200 h-64 bg-slate-100 relative flex items-center justify-center">
              <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#94a3b8_1px,transparent_1px)] [background-size:16px_16px]" />
              <div className="relative flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-xl animate-pulse">
                  <MapPin className="w-6 h-6 fill-white" />
                </div>
                <div className="mt-2 px-3 py-1 rounded-full bg-white/90 shadow text-[11px] font-bold text-neutral-800">
                  Exact location pinned
                </div>
              </div>
            </div>

            {/* Precise location toggle */}
            <div className="mt-6 p-4 rounded-2xl border border-neutral-200 flex items-center justify-between text-left">
              <div>
                <h4 className="font-bold text-sm text-neutral-900">Show your specific location</h4>
                <p className="text-xs text-neutral-500">
                  Make it clear to guests where your place is located before they book.
                </p>
              </div>
              <input
                type="checkbox"
                checked={isPreciseLocation}
                onChange={(e) => setIsPreciseLocation(e.target.checked)}
                className="w-5 h-5 accent-neutral-900 rounded cursor-pointer"
              />
            </div>
          </div>
        )}

        {/* ================= STEP 5: CAPACITY BASICS ================= */}
        {currentStep === 5 && (
          <div className="w-full max-w-lg animate-fade-in">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 text-center">
              Share some basics about your place
            </h2>
            <p className="text-sm text-neutral-500 text-center mt-1">
              You&apos;ll add more details later, like bed types.
            </p>

            <div className="mt-8 divide-y divide-neutral-200">
              {[
                {
                  key: 'guests',
                  label: 'Guests',
                  min: 1,
                  max: 30,
                  val: capacity.guests,
                },
                {
                  key: 'bedrooms',
                  label: 'Bedrooms',
                  min: 0,
                  max: 20,
                  val: capacity.bedrooms,
                },
                {
                  key: 'beds',
                  label: 'Beds',
                  min: 1,
                  max: 30,
                  val: capacity.beds,
                },
                {
                  key: 'bathrooms',
                  label: 'Bathrooms',
                  min: 0.5,
                  max: 15,
                  val: capacity.bathrooms,
                  step: 0.5,
                },
              ].map((item) => (
                <div key={item.key} className="py-5 flex items-center justify-between">
                  <span className="font-semibold text-base text-neutral-900">{item.label}</span>
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        const stepVal = item.step ?? 1;
                        setCapacity((prev) => ({
                          ...prev,
                          [item.key]: Math.max(item.min, (prev as any)[item.key] - stepVal),
                        }));
                      }}
                      disabled={item.val <= item.min}
                      className="w-9 h-9 rounded-full border border-neutral-300 hover:border-neutral-900 flex items-center justify-center text-neutral-700 disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center font-bold text-base">{item.val}</span>
                    <button
                      type="button"
                      onClick={() => {
                        const stepVal = item.step ?? 1;
                        setCapacity((prev) => ({
                          ...prev,
                          [item.key]: Math.min(item.max, (prev as any)[item.key] + stepVal),
                        }));
                      }}
                      disabled={item.val >= item.max}
                      className="w-9 h-9 rounded-full border border-neutral-300 hover:border-neutral-900 flex items-center justify-center text-neutral-700 disabled:opacity-30"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= STEP 6: AMENITIES ================= */}
        {currentStep === 6 && (
          <div className="w-full max-w-2xl animate-fade-in text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900">
              Tell guests what your place has to offer
            </h2>
            <p className="text-sm text-neutral-500 mt-1">Select all amenities available at your stay</p>

            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-3 text-left">
              {[
                { id: 'wifi', label: 'Wifi' },
                { id: 'tv', label: 'TV' },
                { id: 'kitchen', label: 'Kitchen' },
                { id: 'washing_machine', label: 'Washing machine' },
                { id: 'parking_free', label: 'Free parking on premises' },
                { id: 'air_conditioning', label: 'Air conditioning' },
                { id: 'dedicated_workspace', label: 'Dedicated workspace' },
                { id: 'pool', label: 'Pool' },
                { id: 'hot_tub', label: 'Hot tub' },
                { id: 'patio', label: 'Patio or balcony' },
                { id: 'bbq_grill', label: 'BBQ grill' },
                { id: 'fire_pit', label: 'Fire pit' },
                { id: 'smoke_alarm', label: 'Smoke alarm' },
                { id: 'first_aid', label: 'First aid kit' },
                { id: 'fire_extinguisher', label: 'Fire extinguisher' },
              ].map((am) => {
                const isSelected = amenities.includes(am.id);
                return (
                  <button
                    key={am.id}
                    type="button"
                    onClick={() => toggleAmenity(am.id)}
                    className={`p-4 rounded-2xl border transition-all flex items-center justify-between ${
                      isSelected
                        ? 'border-neutral-900 bg-neutral-50 ring-1 ring-neutral-900 font-semibold'
                        : 'border-neutral-200 hover:border-neutral-400 bg-white'
                    }`}
                  >
                    <span className="text-sm text-neutral-800">{am.label}</span>
                    {isSelected && <Check className="w-4 h-4 text-neutral-900 shrink-0 ml-2" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ================= STEP 7: PHOTOS GALLERY ================= */}
        {currentStep === 7 && (
          <div className="w-full max-w-2xl animate-fade-in text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900">
              Add some photos of your house
            </h2>
            <p className="text-sm text-neutral-500 mt-1">
              You&apos;ll need at least 5 photos to get started. ({photos.length} added)
            </p>

            <div className="mt-8 space-y-4">
              {/* Cover Photo Slot */}
              {photos.length > 0 && photos[0] && (
                <div className="relative rounded-3xl overflow-hidden border-2 border-neutral-900 aspect-video shadow-md group">
                  <Image
                    src={photos[0].url}
                    alt="Cover Photo"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-white/95 px-3 py-1 rounded-full text-xs font-extrabold text-neutral-900 shadow">
                    Cover Photo
                  </div>
                  <button
                    type="button"
                    onClick={() => setPhotos(photos.slice(1))}
                    className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-black transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Grid of Remaining Photos */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {photos.slice(1).map((p, idx) => (
                  <div
                    key={idx}
                    className="relative rounded-2xl overflow-hidden border border-neutral-200 aspect-video group"
                  >
                    <Image src={p.url} alt={`Photo ${idx + 2}`} fill className="object-cover" />
                    <button
                      type="button"
                      onClick={() => setPhotos(photos.filter((_, i) => i !== idx + 1))}
                      className="absolute top-2 right-2 p-1.5 rounded-full bg-black/60 text-white hover:bg-black opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}

                {/* Add Photo Button */}
                <button
                  type="button"
                  onClick={() => {
                    const sampleUrls = [
                      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
                      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
                      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
                    ];
                    const randomUrl: string =
                      sampleUrls[Math.floor(Math.random() * sampleUrls.length)] ??
                      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80';
                    setPhotos((prev) => [
                      ...prev,
                      { url: randomUrl, isCover: false, orderIndex: prev.length },
                    ]);
                  }}
                  className="rounded-2xl border-2 border-dashed border-neutral-300 hover:border-neutral-900 p-4 aspect-video flex flex-col items-center justify-center text-neutral-500 hover:text-neutral-900 transition-colors"
                >
                  <Plus className="w-6 h-6 mb-1" />
                  <span className="text-xs font-semibold">Add more</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================= STEP 8: TITLE ================= */}
        {currentStep === 8 && (
          <div className="w-full max-w-xl animate-fade-in">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 text-center">
              Now, let&apos;s give your house a title
            </h2>
            <p className="text-sm text-neutral-500 text-center mt-1">
              Short titles work best. Have fun with it &ndash; you can always change it later.
            </p>

            <div className="mt-8">
              <input
                type="text"
                value={title}
                maxLength={50}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Lakeside Heritage Villa with Private Pool"
                className="w-full p-4 rounded-2xl border border-neutral-300 focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900 text-base font-semibold text-neutral-900"
              />
              <div className="mt-2 flex justify-between text-xs text-neutral-400">
                <span>Catchy and clear</span>
                <span className={title.length > 45 ? 'text-amber-600 font-bold' : ''}>
                  {title.length}/50
                </span>
              </div>
            </div>
          </div>
        )}

        {/* ================= STEP 9: HIGHLIGHTS ================= */}
        {currentStep === 9 && (
          <div className="w-full max-w-xl animate-fade-in text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900">
              Next, let&apos;s describe your house
            </h2>
            <p className="text-sm text-neutral-500 mt-1">
              Choose up to 2 highlights. We&apos;ll use these to get your description started.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {['Peaceful', 'Unique', 'Family-friendly', 'Stylish', 'Central', 'Spacious'].map(
                (h) => {
                  const isSelected = highlights.includes(h);
                  return (
                    <button
                      key={h}
                      type="button"
                      onClick={() => toggleHighlight(h)}
                      className={`px-6 py-3 rounded-full text-sm font-semibold border transition-all ${
                        isSelected
                          ? 'bg-neutral-900 text-white border-neutral-900 shadow-md'
                          : 'bg-white text-neutral-700 border-neutral-300 hover:border-neutral-500'
                      }`}
                    >
                      {h}
                    </button>
                  );
                }
              )}
            </div>
            <p className="text-xs text-neutral-400 mt-4">Selected: {highlights.length}/2</p>
          </div>
        )}

        {/* ================= STEP 10: DESCRIPTION ================= */}
        {currentStep === 10 && (
          <div className="w-full max-w-xl animate-fade-in">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 text-center">
              Create your description
            </h2>
            <p className="text-sm text-neutral-500 text-center mt-1">
              Share what makes your place special.
            </p>

            <div className="mt-8">
              <textarea
                rows={5}
                value={description}
                maxLength={500}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full p-4 rounded-2xl border border-neutral-300 focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900 text-sm text-neutral-900 leading-relaxed"
              />
              <div className="mt-2 flex justify-between text-xs text-neutral-400">
                <span>Warm and inviting</span>
                <span>{description.length}/500</span>
              </div>
            </div>
          </div>
        )}

        {/* ================= STEP 11: FINISH UP INTRO ================= */}
        {currentStep === 11 && (
          <div className="w-full max-w-lg animate-fade-in text-center">
            <div className="w-16 h-16 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto mb-6">
              <Sparkles className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-extrabold text-neutral-900">Step 3: Finish up and publish</h2>
            <p className="text-sm text-neutral-600 mt-3 leading-relaxed">
              Finally, you&apos;ll choose booking settings, set up pricing, and publish your listing.
            </p>

            <div className="mt-8 p-6 rounded-3xl bg-neutral-50 border border-neutral-200 text-left space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-neutral-900 text-white flex items-center justify-center font-bold text-xs">
                  1
                </div>
                <span className="text-sm font-semibold text-neutral-800">
                  Choose how guests book (Manual review or Instant Book)
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-neutral-900 text-white flex items-center justify-center font-bold text-xs">
                  2
                </div>
                <span className="text-sm font-semibold text-neutral-800">
                  Set competitive nightly price in Indian Rupees (₹)
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-neutral-900 text-white flex items-center justify-center font-bold text-xs">
                  3
                </div>
                <span className="text-sm font-semibold text-neutral-800">
                  Provide regulatory residential details for compliance
                </span>
              </div>
            </div>
          </div>
        )}

        {/* ================= STEP 12: BOOKING SETTINGS ================= */}
        {currentStep === 12 && (
          <div className="w-full max-w-xl animate-fade-in text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900">
              Choose how you want to welcome your guests
            </h2>

            <div className="mt-8 space-y-4 text-left">
              <button
                type="button"
                onClick={() => setBookingType('MANUAL_REVIEW')}
                className={`w-full p-6 rounded-2xl border transition-all ${
                  bookingType === 'MANUAL_REVIEW'
                    ? 'border-neutral-900 bg-neutral-50 ring-2 ring-neutral-900'
                    : 'border-neutral-200 bg-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CalendarCheck className="w-5 h-5 text-neutral-800" />
                    <h4 className="font-bold text-base text-neutral-900">
                      Approve your first 5 bookings
                    </h4>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                    Recommended
                  </span>
                </div>
                <p className="text-xs text-neutral-500 mt-2 leading-relaxed">
                  Review booking inquiries and guest profiles manually before accepting reservations.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setBookingType('INSTANT_BOOK')}
                className={`w-full p-6 rounded-2xl border transition-all ${
                  bookingType === 'INSTANT_BOOK'
                    ? 'border-neutral-900 bg-neutral-50 ring-2 ring-neutral-900'
                    : 'border-neutral-200 bg-white'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-amber-500" />
                  <h4 className="font-bold text-base text-neutral-900">Use Instant Book</h4>
                </div>
                <p className="text-xs text-neutral-500 mt-2 leading-relaxed">
                  Guests who meet your requirements can book automatically without waiting for host approval.
                </p>
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 13: NIGHTLY PRICING ================= */}
        {currentStep === 13 && (
          <div className="w-full max-w-lg animate-fade-in text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900">
              Now, set your price
            </h2>
            <p className="text-sm text-neutral-500 mt-1">You can change it anytime.</p>

            <div className="mt-8 flex items-center justify-center gap-2">
              <span className="text-4xl font-extrabold text-neutral-900">₹</span>
              <input
                type="number"
                value={basePrice}
                onChange={(e) => setBasePrice(Math.max(0, parseInt(e.target.value) || 0))}
                className="text-5xl font-extrabold text-neutral-900 text-center w-52 border-b-2 border-neutral-300 focus:border-neutral-900 focus:outline-none"
              />
            </div>
            <p className="text-xs text-neutral-400 mt-2">per night</p>

            {/* Weekend Surcharge */}
            <div className="mt-8 p-4 rounded-2xl border border-neutral-200 flex items-center justify-between text-left">
              <div>
                <span className="font-semibold text-sm text-neutral-900 block">
                  +6% on weekends (₹{Math.round(basePrice * 1.06).toLocaleString('en-IN')})
                </span>
                <span className="text-xs text-neutral-500">
                  Automatically adjust rate on Friday and Saturday nights.
                </span>
              </div>
              <input
                type="checkbox"
                checked={hasWeekendSurcharge}
                onChange={(e) => setHasWeekendSurcharge(e.target.checked)}
                className="w-5 h-5 accent-neutral-900 rounded cursor-pointer"
              />
            </div>

            <button
              type="button"
              onClick={() => setIsSimilarModalOpen(true)}
              className="mt-6 text-xs font-bold text-neutral-800 underline hover:text-black"
            >
              Show similar listings in Jaipur
            </button>
          </div>
        )}

        {/* ================= STEP 14: DISCOUNTS MATRIX ================= */}
        {currentStep === 14 && (
          <div className="w-full max-w-xl animate-fade-in text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900">
              Add discounts to help your place stand out
            </h2>

            <div className="mt-8 space-y-3 text-left">
              {[
                {
                  key: 'newListing',
                  title: 'New listing promotion',
                  pct: '20%',
                  desc: 'Offer 20% off your first 3 bookings to gather early reviews.',
                },
                {
                  key: 'weekly',
                  title: 'Weekly discount',
                  pct: '10%',
                  desc: 'For stays of 7 nights or longer.',
                },
                {
                  key: 'topRated',
                  title: 'Top-rated host discount',
                  pct: '15%',
                  desc: 'Attract high-reputation travelers.',
                },
                {
                  key: 'lastMinute',
                  title: 'Last-minute discount',
                  pct: '6%',
                  desc: 'For bookings made within 2 days of arrival.',
                },
              ].map((d) => {
                const isChecked = (discounts as any)[d.key];
                return (
                  <label
                    key={d.key}
                    className="p-4 rounded-2xl border border-neutral-200 hover:border-neutral-300 flex items-center justify-between cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-neutral-900">{d.title}</span>
                        <span className="px-2 py-0.5 rounded-full bg-neutral-100 font-bold text-xs text-neutral-800">
                          {d.pct}
                        </span>
                      </div>
                      <p className="text-xs text-neutral-500 mt-1">{d.desc}</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={(e) =>
                        setDiscounts({
                          ...discounts,
                          [d.key]: e.target.checked,
                        })
                      }
                      className="w-5 h-5 accent-neutral-900 rounded"
                    />
                  </label>
                );
              })}
            </div>
          </div>
        )}

        {/* ================= STEP 15: SAFETY DISCLOSURES ================= */}
        {currentStep === 15 && (
          <div className="w-full max-w-xl animate-fade-in text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900">
              Just a few final safety details
            </h2>
            <p className="text-sm text-neutral-500 mt-1">
              Do you have any of these on your property?
            </p>

            <div className="mt-8 space-y-3 text-left">
              {[
                {
                  key: 'exteriorCameras',
                  title: 'Exterior security cameras',
                  desc: 'Devices that record or transmit images or audio of property surroundings.',
                },
                {
                  key: 'noiseMonitors',
                  title: 'Noise decibel monitors',
                  desc: 'Devices that measure sound levels without recording audio.',
                },
                {
                  key: 'weapons',
                  title: 'Weapons on property',
                  desc: 'Any weapons legally secured on the premises.',
                },
              ].map((s) => (
                <label
                  key={s.key}
                  className="p-4 rounded-2xl border border-neutral-200 hover:border-neutral-300 flex items-center justify-between cursor-pointer"
                >
                  <div>
                    <h4 className="font-bold text-sm text-neutral-900">{s.title}</h4>
                    <p className="text-xs text-neutral-500 mt-1">{s.desc}</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={(safety as any)[s.key]}
                    onChange={(e) =>
                      setSafety({
                        ...safety,
                        [s.key]: e.target.checked,
                      })
                    }
                    className="w-5 h-5 accent-neutral-900 rounded"
                  />
                </label>
              ))}
            </div>
          </div>
        )}

        {/* ================= STEP 16: REGULATORY DETAILS & SUBMIT ================= */}
        {currentStep === 16 && (
          <div className="w-full max-w-xl animate-fade-in">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 text-center">
              Provide a few final details
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 text-center mt-1">
              This is required to comply with financial regulations and helps us prevent fraud.
            </p>

            {/* Residential Address Form (Private) */}
            <div className="mt-8">
              <h3 className="font-bold text-base text-neutral-900">What&apos;s your residential address?</h3>
              <p className="text-xs text-neutral-400 mt-0.5">Guests won&apos;t see this information.</p>

              <div className="mt-4 rounded-2xl border border-neutral-300 overflow-hidden divide-y divide-neutral-200">
                <div className="p-3 bg-neutral-50">
                  <label className="text-[10px] uppercase font-bold text-neutral-400 block">
                    Country/region
                  </label>
                  <select
                    value={residentialAddress.country}
                    onChange={(e) =>
                      setResidentialAddress({ ...residentialAddress, country: e.target.value })
                    }
                    className="w-full bg-transparent font-medium text-sm text-neutral-900 focus:outline-none"
                  >
                    <option value="India">India</option>
                  </select>
                </div>

                <div className="p-3">
                  <input
                    type="text"
                    placeholder="Flat, house, etc. (if applicable)"
                    value={residentialAddress.flatHouse}
                    onChange={(e) =>
                      setResidentialAddress({ ...residentialAddress, flatHouse: e.target.value })
                    }
                    className="w-full text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none"
                  />
                </div>

                <div className="p-3">
                  <input
                    type="text"
                    placeholder="Street address *"
                    value={residentialAddress.streetAddress}
                    onChange={(e) =>
                      setResidentialAddress({ ...residentialAddress, streetAddress: e.target.value })
                    }
                    className="w-full text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none"
                  />
                </div>

                <div className="p-3">
                  <input
                    type="text"
                    placeholder="Nearby landmark (if applicable)"
                    value={residentialAddress.landmark}
                    onChange={(e) =>
                      setResidentialAddress({ ...residentialAddress, landmark: e.target.value })
                    }
                    className="w-full text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none"
                  />
                </div>

                <div className="p-3">
                  <input
                    type="text"
                    placeholder="City / town *"
                    value={residentialAddress.city}
                    onChange={(e) =>
                      setResidentialAddress({ ...residentialAddress, city: e.target.value })
                    }
                    className="w-full text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none"
                  />
                </div>

                <div className="p-3">
                  <input
                    type="text"
                    placeholder="State / union territory *"
                    value={residentialAddress.state}
                    onChange={(e) =>
                      setResidentialAddress({ ...residentialAddress, state: e.target.value })
                    }
                    className="w-full text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none"
                  />
                </div>

                <div className="p-3">
                  <input
                    type="text"
                    maxLength={6}
                    placeholder="PIN code (6 digits) *"
                    value={residentialAddress.pinCode}
                    onChange={(e) =>
                      setResidentialAddress({ ...residentialAddress, pinCode: e.target.value })
                    }
                    className="w-full text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none font-mono"
                  />
                </div>
              </div>
            </div>

            {/* Business Hosting Declaration */}
            <div className="mt-8">
              <h3 className="font-bold text-base text-neutral-900">Are you hosting as a business?</h3>
              <p className="text-xs text-neutral-400 mt-0.5">
                This means your business is most likely registered with your government.
              </p>

              <div className="mt-4 grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setIsBusinessEntity(true)}
                  className={`p-4 rounded-2xl border font-bold text-sm transition-all ${
                    isBusinessEntity
                      ? 'border-neutral-900 bg-neutral-900 text-white shadow-md'
                      : 'border-neutral-300 bg-white text-neutral-800 hover:border-neutral-500'
                  }`}
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => setIsBusinessEntity(false)}
                  className={`p-4 rounded-2xl border font-bold text-sm transition-all ${
                    !isBusinessEntity
                      ? 'border-neutral-900 bg-neutral-900 text-white shadow-md'
                      : 'border-neutral-300 bg-white text-neutral-800 hover:border-neutral-500'
                  }`}
                >
                  No
                </button>
              </div>
            </div>

            {/* Applicant Contact Info */}
            <div className="mt-8 p-4 rounded-2xl bg-neutral-50 border border-neutral-200 space-y-3">
              <h3 className="font-bold text-sm text-neutral-900">Your Contact Details</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Full Name *"
                  value={applicant.name}
                  onChange={(e) => setApplicant({ ...applicant, name: e.target.value })}
                  className="p-3 rounded-xl border border-neutral-300 text-sm"
                />
                <input
                  type="email"
                  placeholder="Email Address *"
                  value={applicant.email}
                  onChange={(e) => setApplicant({ ...applicant, email: e.target.value })}
                  className="p-3 rounded-xl border border-neutral-300 text-sm"
                />
              </div>
              <input
                type="text"
                placeholder="Phone Number"
                value={applicant.phone}
                onChange={(e) => setApplicant({ ...applicant, phone: e.target.value })}
                className="w-full p-3 rounded-xl border border-neutral-300 text-sm"
              />
            </div>
          </div>
        )}
      </main>

      {/* Footer Navigation */}
      <WizardFooter
        currentStep={currentStep}
        totalSteps={totalSteps}
        onBack={handleBack}
        onNext={handleNext}
        isNextDisabled={!isCurrentStepValid()}
        isSubmitting={isSubmitting}
        isLastStep={currentStep === totalSteps}
      />

      {/* Modals */}
      <AddressModal
        isOpen={isAddressModalOpen}
        onClose={() => setIsAddressModalOpen(false)}
        onSelectAddress={(addr) => setAddress({ ...address, ...addr })}
      />

      <SimilarListingsModal
        isOpen={isSimilarModalOpen}
        onClose={() => setIsSimilarModalOpen(false)}
        basePrice={basePrice}
      />

      <CelebrationModal
        isOpen={celebrationData.isOpen}
        applicantName={applicant.name}
        applicationNumber={celebrationData.applicationNumber}
        propertyTitle={title}
        applicantEmail={applicant.email}
      />
    </div>
  );
}
