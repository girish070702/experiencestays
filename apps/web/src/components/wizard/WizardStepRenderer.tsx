'use client';

import React, { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import {
  MapPin,
  Plus,
  Minus,
  Check,
  Sparkles,
  CalendarCheck,
  Zap,
  ChevronDown,
} from 'lucide-react';
import { HostListingDraft } from './wizard-types';
import { StepPhotosUpload } from './StepPhotosUpload';
import { CountrySelect } from '../common/CountrySelect';
import { CountryOption, DEFAULT_COUNTRY } from '@/lib/countries';
import { ExperienceStaysLoader } from '../common/ExperienceStaysLoader';
import { BasePriceModal } from './BasePriceModal';
import { WeekendAdjustmentModal } from './WeekendAdjustmentModal';
import { showAppAlert } from '../common/AppDialogProvider';
import {
  HouseIcon,
  ApartmentIcon,
  BarnIcon,
  BedAndBreakfastIcon,
  BoatIcon,
  CabinIcon,
  CampervanIcon,
  CasaParticularIcon,
  CastleIcon,
  CaveIcon,
  ContainerIcon,
  CycladicIcon,
  DammusoIcon,
  DomeIcon,
  EarthHomeIcon,
  FarmIcon,
  GuestHouseIcon,
  HotelIcon,
  HouseboatIcon,
  MinsuIcon,
  RiadIcon,
  RyokanIcon,
  ShepherdsHutIcon,
  TentIcon,
  TinyHomeIcon,
  TowerIcon,
  TreeHouseIcon,
  TrulloIcon,
  WindmillIcon,
  YurtIcon,
  VillaIcon,
  EntirePlaceIcon,
  PrivateRoomIcon,
  SharedRoomIcon,
} from './category-icons';
import {
  AirConditioningIcon,
  EssentialsIcon,
  FridgeIcon,
  HeatingIcon,
  HotWaterIcon,
  KitchenOvenIcon,
  TvDisplayIcon,
  TumbleDryerIcon,
  WashingMachineIcon,
  WifiSignalIcon,
  CoffeeMakerIcon,
  CookingBasicsIcon,
  HairdryerIcon,
  HangersIcon,
  IronIcon,
  ShampooIcon,
  CotCribIcon,
  DedicatedWorkspaceIcon,
  EvChargerIcon,
  FreeParkingCarIcon,
  GymDumbbellIcon,
  HotTubIcon,
  IndoorFireplaceIcon,
  OutdoorFurnitureIcon,
  PoolSwimIcon,
  BeachAccessIcon,
  WaterfrontIcon,
  CarbonMonoxideAlarmIcon,
  SmokeAlarmIcon,
} from './amenity-icons';
import {
  RareIcon,
  RusticIcon,
  InNatureIcon,
  MemorableIcon,
  RomanticIcon,
  HistoricIcon,
  PeacefulIcon,
  UniqueIcon,
  FamilyFriendlyIcon,
  StylishIcon,
  CentralIcon,
  SpaciousIcon,
} from './highlight-icons';

// Airbnb-Matched Map Pin Icon (Image 6 & 9 Parity: Solid Pink Teardrop Pin)
const AirbnbMapPinIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 2C7.58 2 4 5.58 4 10c0 5.25 8 12 8 12s8-6.75 8-12c0-4.42-3.58-8-8-8z"
      fill="#E51D54"
    />
  </svg>
);

interface WizardStepRendererProps {
  currentStep: number;
  draft: HostListingDraft;
  instantBookEnabled?: boolean;
  updateDraft: (updates: Partial<HostListingDraft>) => void;
  onOpenAddressModal: () => void;
  onOpenSimilarModal: () => void;
}

export const WizardStepRenderer: React.FC<WizardStepRendererProps> = ({
  currentStep,
  draft,
  instantBookEnabled = true,
  updateDraft,
  onOpenAddressModal,
  onOpenSimilarModal,
}) => {
  const [residentialCountry, setResidentialCountry] = useState<CountryOption>(DEFAULT_COUNTRY);
  const categories = [
    { id: 'House', label: 'House', icon: HouseIcon },
    { id: 'Apartment', label: 'Flat/apartment', icon: ApartmentIcon },
    { id: 'Barn', label: 'Barn', icon: BarnIcon },
    { id: 'Bed & breakfast', label: 'Bed & breakfast', icon: BedAndBreakfastIcon },
    { id: 'Boat', label: 'Boat', icon: BoatIcon },
    { id: 'Cabin', label: 'Cabin', icon: CabinIcon },
    { id: 'Campervan/motorhome', label: 'Campervan/motorhome', icon: CampervanIcon },
    { id: 'Casa particular', label: 'Casa particular', icon: CasaParticularIcon },
    { id: 'Castle', label: 'Castle', icon: CastleIcon },
    { id: 'Cave', label: 'Cave', icon: CaveIcon },
    { id: 'Container', label: 'Container', icon: ContainerIcon },
    { id: 'Cycladic home', label: 'Cycladic home', icon: CycladicIcon },
    { id: 'Dammuso', label: 'Dammuso', icon: DammusoIcon },
    { id: 'Dome', label: 'Dome', icon: DomeIcon },
    { id: 'Earth home', label: 'Earth home', icon: EarthHomeIcon },
    { id: 'Farm', label: 'Farm', icon: FarmIcon },
    { id: 'Guest house', label: 'Guest house', icon: GuestHouseIcon },
    { id: 'Hotel', label: 'Hotel', icon: HotelIcon },
    { id: 'Houseboat', label: 'Houseboat', icon: HouseboatIcon },
    { id: 'Minsu', label: 'Minsu', icon: MinsuIcon },
    { id: 'Riad', label: 'Riad', icon: RiadIcon },
    { id: 'Ryokan', label: 'Ryokan', icon: RyokanIcon },
    { id: 'Shepherd’s hut', label: 'Shepherd’s hut', icon: ShepherdsHutIcon },
    { id: 'Tent', label: 'Tent', icon: TentIcon },
    { id: 'Tiny home', label: 'Tiny home', icon: TinyHomeIcon },
    { id: 'Tower', label: 'Tower', icon: TowerIcon },
    { id: 'Tree house', label: 'Tree house', icon: TreeHouseIcon },
    { id: 'Trullo', label: 'Trullo', icon: TrulloIcon },
    { id: 'Windmill', label: 'Windmill', icon: WindmillIcon },
    { id: 'Yurt', label: 'Yurt', icon: YurtIcon },
  ];

  const amenitySections = [
    {
      title: 'Basics',
      items: [
        { id: 'air_conditioning', label: 'Air conditioning', icon: AirConditioningIcon },
        {
          id: 'essentials',
          label: 'Essentials',
          desc: 'Towels, bed sheets, soap and toilet paper',
          icon: EssentialsIcon,
        },
        { id: 'fridge', label: 'Fridge', icon: FridgeIcon },
        { id: 'heating', label: 'Heating', icon: HeatingIcon },
        { id: 'hot_water', label: 'Hot water', icon: HotWaterIcon },
        { id: 'kitchen', label: 'Kitchen', icon: KitchenOvenIcon },
        { id: 'tv', label: 'TV', icon: TvDisplayIcon },
        { id: 'tumble_dryer', label: 'Tumble dryer', icon: TumbleDryerIcon },
        { id: 'washing_machine', label: 'Washing machine', icon: WashingMachineIcon },
        { id: 'wifi', label: 'Wifi', icon: WifiSignalIcon },
      ],
    },
    {
      title: 'Popular',
      items: [
        { id: 'coffee_maker', label: 'Coffee maker', icon: CoffeeMakerIcon },
        {
          id: 'cooking_basics',
          label: 'Cooking basics',
          desc: 'Pots and pans, oil, salt and pepper',
          icon: CookingBasicsIcon,
        },
        { id: 'hairdryer', label: 'Hairdryer', icon: HairdryerIcon },
        { id: 'hangers', label: 'Hangers', icon: HangersIcon },
        { id: 'iron', label: 'Iron', icon: IronIcon },
        { id: 'shampoo', label: 'Shampoo', icon: ShampooIcon },
      ],
    },
    {
      title: 'Features',
      items: [
        { id: 'cot', label: 'Cot', icon: CotCribIcon },
        { id: 'dedicated_workspace', label: 'Dedicated workspace', icon: DedicatedWorkspaceIcon },
        { id: 'ev_charger', label: 'EV charger', icon: EvChargerIcon },
        { id: 'parking_free', label: 'Free parking on premises', icon: FreeParkingCarIcon },
        { id: 'gym', label: 'Gym', icon: GymDumbbellIcon },
        { id: 'hot_tub', label: 'Hot tub', icon: HotTubIcon },
        { id: 'indoor_fireplace', label: 'Indoor fireplace', icon: IndoorFireplaceIcon },
        { id: 'outdoor_furniture', label: 'Outdoor furniture', icon: OutdoorFurnitureIcon },
        { id: 'pool', label: 'Pool', icon: PoolSwimIcon },
      ],
    },
    {
      title: 'Location',
      items: [
        { id: 'beach_access', label: 'Beach access', icon: BeachAccessIcon },
        { id: 'waterfront', label: 'Waterfront', icon: WaterfrontIcon },
      ],
    },
    {
      title: 'Safety',
      items: [
        { id: 'carbon_monoxide_alarm', label: 'Carbon monoxide alarm', icon: CarbonMonoxideAlarmIcon },
        { id: 'smoke_alarm', label: 'Smoke alarm', icon: SmokeAlarmIcon },
      ],
    },
  ];

  const toggleAmenity = (id: string) => {
    if (draft.amenities.includes(id)) {
      updateDraft({ amenities: draft.amenities.filter((a) => a !== id) });
    } else {
      updateDraft({ amenities: [...draft.amenities, id] });
    }
  };

  const toggleHighlight = (h: string) => {
    if (draft.highlights.includes(h)) {
      updateDraft({ highlights: draft.highlights.filter((item) => item !== h) });
    } else if (draft.highlights.length < 2) {
      updateDraft({ highlights: [...draft.highlights, h] });
    }
  };

  const videoRef = useRef<HTMLVideoElement>(null);
  const videoRef2 = useRef<HTMLVideoElement>(null);
  const videoRef3 = useRef<HTMLVideoElement>(null);

  const [isBasePriceModalOpen, setIsBasePriceModalOpen] = useState<boolean>(false);
  const [isWeekendModalOpen, setIsWeekendModalOpen] = useState<boolean>(false);
  const [isVideoReady, setIsVideoReady] = useState<boolean>(false);

  const handleVideoLoadedData = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    setIsVideoReady(true);
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      e.currentTarget.pause();
    }
  };

  useEffect(() => {
    setIsVideoReady(false);
    const timer = setTimeout(() => setIsVideoReady(true), 2500);
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    if (currentStep === 2 && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => { });
    }
    if (currentStep === 8 && videoRef2.current) {
      videoRef2.current.currentTime = 0;
      videoRef2.current.play().catch(() => { });
    }
    if (currentStep === 14 && videoRef3.current) {
      videoRef3.current.currentTime = 0;
      videoRef3.current.play().catch(() => { });
    }
    return () => clearTimeout(timer);
  }, [currentStep]);

  return (
    <div className="w-full flex flex-col items-center">
      {/* ================= STEP 2: OVERVIEW - TELL US ABOUT YOUR PLACE (Image 1 Parity) ================= */}
      {currentStep === 2 && (
        <div className="w-full max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 py-2 sm:py-6 lg:py-8 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center animate-fade-in my-auto">
          {/* Left Text Column */}
          <div className="flex flex-col w-full max-w-xl lg:max-w-2xl">
            <span className="text-base sm:text-lg lg:text-xl font-medium text-neutral-900 tracking-tight">
              Step 1
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-[44px] xl:text-[48px] font-semibold text-neutral-900 tracking-tight mt-2 sm:mt-3 leading-[1.15] sm:whitespace-nowrap">
              Tell us about your place
            </h1>
            <p className="text-base sm:text-lg lg:text-[19px] text-neutral-600 mt-4 sm:mt-5 leading-relaxed font-normal max-w-lg">
              In this step, we’ll ask you which type of property you have and if guests will book the entire place or just a room. Then let us know the location and how many guests can stay.
            </p>
          </div>

          {/* Right Video Column (Matching user's exact specification) */}
          <div className="relative flex items-center justify-center w-full min-h-[280px]">
            {!isVideoReady && (
              <div className="absolute inset-0 flex items-center justify-center rounded-3xl bg-neutral-100 animate-pulse">
                <ExperienceStaysLoader size="md" />
              </div>
            )}
            <video
              ref={videoRef}
              src="/animations/step-1-animation.mp4"
              autoPlay={false}
              muted
              playsInline
              onLoadedData={handleVideoLoadedData}
              onCanPlay={() => setIsVideoReady(true)}
              className={`w-full max-w-[660px] lg:max-w-[760px] xl:max-w-[840px] 2xl:max-w-[900px] h-auto object-contain select-none pointer-events-none transition-opacity duration-300 ${isVideoReady ? 'opacity-100' : 'opacity-0'
                }`}
              onEnded={(e) => {
                const v = e.currentTarget;
                v.pause();
                if (v.duration) {
                  v.currentTime = v.duration;
                }
              }}
            />
          </div>
        </div>
      )}

      {/* ================= STEP 3: CATEGORY SELECTION (Image 1 Parity - 30 Categories) ================= */}
      {currentStep === 3 && (
        <div className="w-full max-w-3xl animate-fade-in text-center my-auto py-2 sm:py-4 flex flex-col items-center">
          <h2 className="text-2xl sm:text-3xl md:text-[32px] font-semibold text-neutral-900 tracking-tight">
            Which of these best describes your place?
          </h2>

          {/* Scrollable Container with custom sleek scrollbar */}
          <div className="mt-6 w-full max-h-[58vh] sm:max-h-[62vh] overflow-y-auto px-1 sm:px-2 py-2 pr-2 scroll-smooth">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 text-left">
              {categories.map((c) => {
                const isSelected =
                  draft.category === c.id ||
                  draft.category === c.label ||
                  (c.id === 'Apartment' && draft.category === 'Flat/apartment');
                const IconComponent = c.icon;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => updateDraft({ category: c.id })}
                    className={`p-4 sm:p-5 rounded-2xl border transition-all flex flex-col justify-between min-h-[105px] sm:min-h-[115px] cursor-pointer text-left ${isSelected
                      ? 'border-neutral-900 border-2 bg-neutral-50/70 shadow-sm ring-1 ring-neutral-900'
                      : 'border-neutral-200 hover:border-neutral-900 bg-white'
                      }`}
                  >
                    <IconComponent
                      className={`w-8 h-8 transition-colors ${isSelected ? 'text-neutral-900' : 'text-neutral-800'
                        }`}
                    />
                    <span className="font-semibold text-sm sm:text-[15px] text-neutral-900 mt-2 leading-snug">
                      {c.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ================= STEP 4: PLACE TYPE (Image 2 Parity) ================= */}
      {currentStep === 4 && (
        <div className="w-full max-w-xl animate-fade-in py-2 sm:py-4 pb-12 sm:pb-16">
          <h2 className="text-2xl sm:text-3xl md:text-[32px] font-semibold text-neutral-900 tracking-tight text-left">
            What type of place will guests have?
          </h2>

          <div className="mt-8 space-y-4">
            {[
              {
                id: 'ENTIRE_PLACE',
                title: 'An entire place',
                desc: 'Guests have the whole place to themselves.',
                icon: EntirePlaceIcon,
              },
              {
                id: 'ROOM',
                title: 'A room',
                desc: 'Guests have their own room in a home, plus access to shared spaces.',
                icon: PrivateRoomIcon,
              },
              {
                id: 'SHARED_ROOM',
                title: 'A shared room in a hostel',
                desc: 'Guests sleep in a shared room in a professionally managed hostel with staff on-site 24/7.',
                icon: SharedRoomIcon,
              },
            ].map((pt) => {
              const isSelected = draft.placeType === pt.id;
              const IconComponent = pt.icon;
              return (
                <button
                  key={pt.id}
                  type="button"
                  onClick={() => updateDraft({ placeType: pt.id as any })}
                  className={`w-full p-5 sm:p-6 rounded-2xl border transition-all text-left flex items-center justify-between gap-4 cursor-pointer ${isSelected
                    ? 'border-neutral-900 border-2 bg-neutral-50/40 shadow-sm ring-1 ring-neutral-900'
                    : 'border-neutral-200 hover:border-neutral-900 bg-white'
                    }`}
                >
                  <div className="pr-4">
                    <h4 className="font-semibold text-base sm:text-lg text-neutral-900">
                      {pt.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-neutral-500 mt-1 font-normal leading-relaxed">
                      {pt.desc}
                    </p>
                  </div>
                  <div className="shrink-0">
                    <IconComponent
                      className={`w-8 h-8 transition-colors ${isSelected ? 'text-neutral-900' : 'text-neutral-800'
                        }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ================= STEP 5: LOCATION PIN & REAL MAP (Image 2 Parity) ================= */}
      {currentStep === 5 && (
        <div className="w-full max-w-2xl animate-fade-in py-2 sm:py-4 pb-12 sm:pb-16 flex flex-col items-center">
          {/* Header (Left-aligned matching Image 2) */}
          <div className="w-full text-left">
            <h2 className="text-2xl sm:text-3xl md:text-[34px] font-semibold text-neutral-900 tracking-tight">
              Is the pin in the right spot?
            </h2>
            <p className="text-sm sm:text-base text-neutral-500 mt-2 font-normal">
              Your address is only shared with guests after they&apos;ve made a reservation.
            </p>
          </div>

          {/* Real Google Map Container */}
          <div className="mt-6 w-full rounded-3xl overflow-hidden border border-neutral-200 shadow-sm relative h-[450px] sm:h-[490px] bg-[#EBECE7] select-none">
            {/* Real Interactive Google Maps Embed */}
            <iframe
              title="Google Map Location Pin"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(
                draft.address.formattedAddress || 'Jaipur, Rajasthan, India'
              )}&t=m&z=16&ie=UTF8&iwloc=&output=embed`}
              className="absolute inset-0 w-full h-full border-0 pointer-events-auto"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Top Floating Address Pill */}
            <div className="absolute top-5 left-4 right-4 sm:left-8 sm:right-8 z-20 mx-auto max-w-lg bg-white rounded-full py-3.5 px-5 shadow-lg border border-neutral-200 flex items-center justify-between gap-3 pointer-events-auto">
              <div className="flex items-center gap-3 truncate">
                <MapPin className="w-4 h-4 text-neutral-900 shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-neutral-800 truncate">
                  {draft.address.formattedAddress || 'dfd, jaipur, sanganer, rajasthan, 302029, India'}
                </span>
              </div>
              <button
                type="button"
                onClick={onOpenAddressModal}
                className="text-xs font-bold underline text-neutral-900 hover:text-black shrink-0 cursor-pointer"
              >
                Change
              </button>
            </div>

            {/* Static Center Pin & Tooltip (Image 2 Parity) */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10">
              {/* Circular Black Pin with White House Icon */}
              <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-neutral-900 text-white flex items-center justify-center shadow-2xl border-2 border-white ring-4 ring-black/10">
                <HouseIcon className="w-6 h-6 text-white stroke-[2.2]" />
              </div>

              {/* Tooltip Badge Directly Below Pin */}
              <div className="mt-3 px-4 py-2 rounded-full bg-neutral-900 text-white text-xs font-semibold shadow-xl tracking-wide">
                Drag the map to reposition the pin
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= STEP 6: LOCATION VISIBILITY (Image 4 Parity) ================= */}
      {currentStep === 6 && (
        <div className="w-full max-w-2xl animate-fade-in py-2 sm:py-4 pb-20 sm:pb-28 flex flex-col items-center">
          {/* Header */}
          <div className="w-full text-left">
            <h2 className="text-2xl sm:text-3xl md:text-[34px] font-semibold text-neutral-900 tracking-tight">
              Choose how guests see your location on a map
            </h2>
            <p className="text-sm sm:text-base text-neutral-500 mt-2 font-normal">
              We only share your address after guests book. Until then, they&apos;ll see an approximate location.
            </p>
          </div>

          {/* Real Google Map Container */}
          <div className="mt-6 w-full rounded-3xl overflow-hidden border border-neutral-200 shadow-sm relative h-[320px] sm:h-[380px] bg-[#EBECE7] select-none">
            {/* Real Interactive Google Maps Embed */}
            <iframe
              title="Google Map Visibility"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(
                draft.address.formattedAddress || 'Jaipur, Rajasthan, India'
              )}&t=m&z=15&ie=UTF8&iwloc=&output=embed`}
              className="absolute inset-0 w-full h-full border-0 pointer-events-auto"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Center Pin or Approximate Area Indicator */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10">
              {draft.isPreciseLocation ? (
                /* Precise Pin */
                <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-neutral-900 text-white flex items-center justify-center shadow-2xl border-2 border-white ring-4 ring-black/10">
                  <HouseIcon className="w-6 h-6 text-white stroke-[2.2]" />
                </div>
              ) : (
                /* Approximate Area Circle */
                <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full bg-rose-500/15 border-2 border-dashed border-rose-500/60 flex items-center justify-center animate-pulse">
                  <div className="w-10 h-10 rounded-full bg-rose-500/30 flex items-center justify-center">
                    <HouseIcon className="w-5 h-5 text-rose-600 stroke-[2.2]" />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Floating Card: Show precise location with Toggle Switch (Image 4 Parity) */}
          <div className="mt-4 w-full rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6 shadow-sm flex items-center justify-between gap-4">
            <div className="flex flex-col pr-4">
              <span className="text-base sm:text-lg font-semibold text-neutral-900">
                Show precise location
              </span>
              <span className="text-xs sm:text-sm text-neutral-500 mt-1 leading-relaxed">
                Let guests see your home&apos;s exact location on the map before they book.{' '}
                <span className="text-neutral-900 underline font-medium cursor-pointer">
                  Learn more
                </span>
              </span>
            </div>

            {/* iOS / Airbnb Style Toggle Switch */}
            <button
              type="button"
              role="switch"
              aria-checked={draft.isPreciseLocation}
              onClick={() => updateDraft({ isPreciseLocation: !draft.isPreciseLocation })}
              className={`relative inline-flex h-8 w-14 shrink-0 cursor-pointer rounded-full p-1 transition-colors duration-200 ease-in-out focus:outline-none ${draft.isPreciseLocation ? 'bg-neutral-900' : 'bg-neutral-200'
                }`}
            >
              <span
                className={`pointer-events-none inline-flex h-6 w-6 transform items-center justify-center rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${draft.isPreciseLocation ? 'translate-x-6' : 'translate-x-0'
                  }`}
              >
                {draft.isPreciseLocation && (
                  <Check className="w-3.5 h-3.5 text-neutral-900 stroke-[3]" />
                )}
              </span>
            </button>
          </div>
        </div>
      )}

      {/* ================= STEP 7: CAPACITY BASICS (Conditioned by placeType: Image 2 / 3 / 4 Parity) ================= */}
      {currentStep === 7 && (
        <div className="w-full max-w-xl animate-fade-in py-2 sm:py-4 pb-16 sm:pb-24 flex flex-col text-left">
          {/* Header */}
          {draft.placeType === 'ROOM' ? (
            /* Image 3: A room Header */
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-[34px] font-semibold text-neutral-900 tracking-tight">
                Let&apos;s start with the basics
              </h2>
              <h3 className="text-base sm:text-lg font-semibold text-neutral-900 mt-6 sm:mt-8">
                How many people can stay here?
              </h3>
            </div>
          ) : (
            /* Image 2 & 4: An entire place OR A shared room Header */
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-[34px] font-semibold text-neutral-900 tracking-tight">
                Share some basics about your place
              </h2>
              <p className="text-sm sm:text-base text-neutral-500 mt-2 font-normal">
                You&apos;ll add more details later, such as bed types.
              </p>
            </div>
          )}

          {/* Counters List */}
          <div className="mt-6 sm:mt-8 divide-y divide-neutral-200">
            {(draft.placeType === 'ROOM'
              ? [
                {
                  key: 'guests' as const,
                  label: 'Overnight guests',
                  min: 1,
                  max: 30,
                  val: draft.capacity.guests,
                },
                {
                  key: 'bedrooms' as const,
                  label: 'Bedrooms',
                  min: 1,
                  max: 20,
                  val: draft.capacity.bedrooms,
                },
                {
                  key: 'beds' as const,
                  label: 'Beds',
                  min: 1,
                  max: 30,
                  val: draft.capacity.beds,
                },
              ]
              : draft.placeType === 'SHARED_ROOM'
                ? [
                  {
                    key: 'guests' as const,
                    label: 'Overnight guests',
                    min: 1,
                    max: 30,
                    val: draft.capacity.guests,
                  },
                  {
                    key: 'beds' as const,
                    label: 'Beds',
                    min: 1,
                    max: 30,
                    val: draft.capacity.beds,
                  },
                  {
                    key: 'bathrooms' as const,
                    label: 'Bathrooms',
                    min: 1,
                    max: 15,
                    val: draft.capacity.bathrooms,
                    step: 1,
                  },
                ]
                : [
                  {
                    key: 'guests' as const,
                    label: 'Overnight guests',
                    min: 1,
                    max: 30,
                    val: draft.capacity.guests,
                  },
                  {
                    key: 'bedrooms' as const,
                    label: 'Bedrooms',
                    min: 0,
                    max: 20,
                    val: draft.capacity.bedrooms,
                  },
                  {
                    key: 'beds' as const,
                    label: 'Beds',
                    min: 1,
                    max: 30,
                    val: draft.capacity.beds,
                  },
                  {
                    key: 'bathrooms' as const,
                    label: 'Bathrooms',
                    min: 1,
                    max: 15,
                    val: draft.capacity.bathrooms,
                    step: 1,
                  },
                ]
            ).map((item) => (
              <div key={item.key} className="py-5 sm:py-6 flex items-center justify-between">
                <span className="text-base sm:text-lg font-normal text-neutral-900">
                  {item.label}
                </span>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      const stepVal = item.step ?? 1;
                      updateDraft({
                        capacity: {
                          ...draft.capacity,
                          [item.key]: Math.max(item.min, draft.capacity[item.key] - stepVal),
                        },
                      });
                    }}
                    disabled={item.val <= item.min}
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-neutral-300 hover:border-neutral-900 flex items-center justify-center text-neutral-700 disabled:opacity-20 disabled:border-neutral-200 disabled:hover:border-neutral-200 disabled:cursor-not-allowed cursor-pointer transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2]" />
                  </button>
                  <span className="w-6 sm:w-8 text-center font-normal text-base sm:text-lg text-neutral-900">
                    {item.val}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const stepVal = item.step ?? 1;
                      updateDraft({
                        capacity: {
                          ...draft.capacity,
                          [item.key]: Math.min(item.max, draft.capacity[item.key] + stepVal),
                        },
                      });
                    }}
                    disabled={item.val >= item.max}
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-neutral-300 hover:border-neutral-900 flex items-center justify-center text-neutral-700 disabled:opacity-20 disabled:hover:border-neutral-200 disabled:cursor-not-allowed cursor-pointer transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2]" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Image 3 Question for 'A room': Does every bedroom have a lock? */}
          {draft.placeType === 'ROOM' && (
            <div className="mt-8 pt-6 border-t border-neutral-200">
              <h3 className="text-base sm:text-lg font-semibold text-neutral-900">
                Does every bedroom have a lock?
              </h3>
              <div className="mt-4 space-y-3">
                <label
                  onClick={() => updateDraft({ hasBedroomLock: true })}
                  className="flex items-center gap-3.5 cursor-pointer group py-1"
                >
                  <div
                    className={`w-6 h-6 rounded-full border flex items-center justify-center transition-all ${draft.hasBedroomLock
                      ? 'border-neutral-900 bg-neutral-900'
                      : 'border-neutral-400 group-hover:border-neutral-600 bg-white'
                      }`}
                  >
                    {draft.hasBedroomLock && (
                      <div className="w-2.5 h-2.5 rounded-full bg-white" />
                    )}
                  </div>
                  <span className="text-base text-neutral-900 font-normal select-none">Yes</span>
                </label>

                <label
                  onClick={() => updateDraft({ hasBedroomLock: false })}
                  className="flex items-center gap-3.5 cursor-pointer group py-1"
                >
                  <div
                    className={`w-6 h-6 rounded-full border flex items-center justify-center transition-all ${!draft.hasBedroomLock
                      ? 'border-neutral-900 bg-neutral-900'
                      : 'border-neutral-400 group-hover:border-neutral-600 bg-white'
                      }`}
                  >
                    {!draft.hasBedroomLock && (
                      <div className="w-2.5 h-2.5 rounded-full bg-white" />
                    )}
                  </div>
                  <span className="text-base text-neutral-900 font-normal select-none">No</span>
                </label>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ================= STEP 8: OVERVIEW - MAKE YOUR PLACE STAND OUT (Phase 2 Video Intro - Image 2 Parity) ================= */}
      {currentStep === 8 && (
        <div className="w-full max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 py-2 sm:py-6 lg:py-8 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center animate-fade-in my-auto">
          {/* Left Text Column */}
          <div className="flex flex-col w-full max-w-xl lg:max-w-2xl">
            <span className="text-base sm:text-lg lg:text-xl font-medium text-neutral-900 tracking-tight">
              Step 2
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-[44px] xl:text-[48px] font-semibold text-neutral-900 tracking-tight mt-2 sm:mt-3 leading-[1.15]">
              Make your place stand out
            </h1>
            <p className="text-base sm:text-lg lg:text-[19px] text-neutral-600 mt-4 sm:mt-5 leading-relaxed font-normal max-w-lg">
              In this step, you’ll add some of the amenities your place offers, plus 5 or more photos. Then you’ll create a title and description.
            </p>
          </div>

          {/* Right Video Column (Large Video with zero controls/borders/loops) */}
          <div className="relative flex items-center justify-center w-full min-h-[280px]">
            {!isVideoReady && (
              <div className="absolute inset-0 flex items-center justify-center rounded-3xl bg-neutral-100 animate-pulse">
                <ExperienceStaysLoader size="md" />
              </div>
            )}
            <video
              ref={videoRef2}
              src="/animations/step-2-animation.mp4"
              autoPlay={false}
              muted
              playsInline
              onLoadedData={handleVideoLoadedData}
              onCanPlay={() => setIsVideoReady(true)}
              className={`w-full max-w-[660px] lg:max-w-[760px] xl:max-w-[840px] 2xl:max-w-[900px] h-auto object-contain select-none pointer-events-none transition-opacity duration-300 ${isVideoReady ? 'opacity-100' : 'opacity-0'
                }`}
              onEnded={(e) => {
                const v = e.currentTarget;
                v.pause();
                if (v.duration) {
                  v.currentTime = v.duration;
                }
              }}
            />
          </div>
        </div>
      )}

      {/* ================= STEP 9: AMENITIES (Image 7 Parity) ================= */}
      {currentStep === 9 && (
        <div className="w-full max-w-3xl animate-fade-in flex flex-col text-center py-2 sm:py-4 pb-16 sm:pb-24 items-center">
          <h2 className="text-2xl sm:text-3xl md:text-[34px] font-semibold text-neutral-900 tracking-tight">
            Tell guests what your place has to offer
          </h2>
          <p className="text-sm sm:text-base text-neutral-500 mt-2 font-normal">
            Select all amenities available at your stay
          </p>

          {/* 3-Column Grid matching Image 7 Parity */}
          <div className="mt-8 w-full grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4 text-left">
            {[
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
            ].map((item) => {
              const isSelected = draft.amenities.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleAmenity(item.id)}
                  className={`min-h-[72px] sm:min-h-[80px] px-5 py-4 rounded-2xl border text-left flex items-center justify-between transition-all duration-150 cursor-pointer ${isSelected
                    ? 'border-2 border-neutral-900 bg-neutral-50/40 ring-1 ring-neutral-900 shadow-sm'
                    : 'border-neutral-200 hover:border-neutral-900 bg-white'
                    }`}
                >
                  <span className="text-sm sm:text-[15px] font-semibold text-neutral-900 leading-snug pr-3">
                    {item.label}
                  </span>
                  {isSelected && (
                    <Check className="w-4 h-4 text-neutral-900 stroke-[2.5] shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ================= STEP 10: PHOTOS GALLERY ================= */}
      {currentStep === 10 && (
        <StepPhotosUpload
          category={draft.category}
          photos={draft.photos}
          onChange={(photos) => updateDraft({ photos })}
        />
      )}

      {/* ================= STEP 11: TITLE (Image 8 Parity) ================= */}
      {currentStep === 11 && (
        <div className="w-full max-w-xl animate-fade-in text-left py-2 sm:py-4 pb-16 sm:pb-24 flex flex-col">
          <h2 className="text-2xl sm:text-3xl md:text-[34px] font-semibold text-neutral-900 tracking-tight">
            Now, let&apos;s give your {draft.category ? draft.category.toLowerCase() : 'house'} a title
          </h2>
          <p className="text-sm sm:text-base text-neutral-500 mt-2 font-normal">
            Short titles work best. Have fun with it &ndash; you can always change it later.
          </p>

          <div className="mt-8">
            <textarea
              rows={3}
              value={draft.title}
              maxLength={100}
              placeholder="e.g. Lakeside Heritage Villa with Private Pool"
              onChange={(e) => updateDraft({ title: e.target.value })}
              className="w-full min-h-[120px] p-4 sm:p-5 rounded-2xl border border-neutral-300 focus:border-neutral-900 focus:outline-none focus:ring-1 focus:ring-neutral-900 text-base sm:text-lg text-neutral-900 resize-none font-normal leading-relaxed placeholder:text-neutral-400"
            />
            <div className="mt-2 flex items-center justify-between text-xs text-neutral-500 font-medium">
              <span>Catchy and clear</span>
              <span>{draft.title.length}/100</span>
            </div>
          </div>
        </div>
      )}

      {/* ================= STEP 12: HIGHLIGHTS (Image 4 Parity) ================= */}
      {currentStep === 12 && (
        <div className="w-full max-w-2xl animate-fade-in text-left py-2 sm:py-4 pb-16 sm:pb-24 flex flex-col">
          <h2 className="text-2xl sm:text-3xl md:text-[34px] font-semibold text-neutral-900 tracking-tight">
            Next, let&apos;s describe your {draft.category ? draft.category.toLowerCase() : 'house'}
          </h2>
          <p className="text-sm sm:text-base text-neutral-500 mt-2 font-normal">
            Choose up to 2 highlights. We&apos;ll use these to get your description started.
          </p>

          <div className="mt-8 flex flex-wrap gap-3 sm:gap-3.5">
            {[
              { id: 'Rare', label: 'Rare', icon: RareIcon },
              { id: 'Rustic', label: 'Rustic', icon: RusticIcon },
              { id: 'In nature', label: 'In nature', icon: InNatureIcon },
              { id: 'Memorable', label: 'Memorable', icon: MemorableIcon },
              { id: 'Romantic', label: 'Romantic', icon: RomanticIcon },
              { id: 'Historic', label: 'Historic', icon: HistoricIcon },
              { id: 'Peaceful', label: 'Peaceful', icon: PeacefulIcon },
              { id: 'Unique', label: 'Unique', icon: UniqueIcon },
              { id: 'Family-friendly', label: 'Family-friendly', icon: FamilyFriendlyIcon },
              { id: 'Stylish', label: 'Stylish', icon: StylishIcon },
              { id: 'Central', label: 'Central', icon: CentralIcon },
              { id: 'Spacious', label: 'Spacious', icon: SpaciousIcon },
            ].map((h) => {
              const isSelected = draft.highlights.includes(h.id);
              const Icon = h.icon;
              return (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => toggleHighlight(h.id)}
                  className={`px-5 py-3 sm:px-6 sm:py-3.5 rounded-full text-sm font-medium border flex items-center gap-2.5 sm:gap-3 transition-all duration-150 cursor-pointer ${isSelected
                    ? 'border-2 border-neutral-900 bg-neutral-100 ring-1 ring-neutral-900 font-semibold text-neutral-900 shadow-sm'
                    : 'border-neutral-300 hover:border-neutral-900 bg-white text-neutral-800'
                    }`}
                >
                  <Icon className="w-5 h-5 text-neutral-900 stroke-[1.8] shrink-0" />
                  <span>{h.label}</span>
                </button>
              );
            })}
          </div>
          <p className="text-xs text-neutral-400 mt-5">Selected: {draft.highlights.length}/2</p>
        </div>
      )}

      {/* ================= STEP 13: DESCRIPTION (Image 6 Parity) ================= */}
      {currentStep === 13 && (
        <div className="w-full max-w-xl animate-fade-in text-left py-2 sm:py-4 pb-16 sm:pb-24 flex flex-col">
          <h2 className="text-2xl sm:text-3xl md:text-[34px] font-semibold text-neutral-900 tracking-tight">
            Create your description
          </h2>
          <p className="text-sm sm:text-base text-neutral-500 mt-2 font-normal">
            Share what makes your place special.
          </p>

          <div className="mt-8">
            <textarea
              rows={6}
              value={draft.description}
              maxLength={500}
              placeholder="Reconnect with nature at this unforgettable escape."
              onChange={(e) => updateDraft({ description: e.target.value })}
              className="w-full min-h-[200px] sm:min-h-[240px] p-4 sm:p-5 rounded-2xl border border-neutral-300 focus:border-neutral-900 focus:outline-none focus:ring-1 focus:ring-neutral-900 text-base sm:text-lg text-neutral-900 resize-none font-normal leading-relaxed"
            />
            <div className="mt-2 text-xs font-semibold text-neutral-500">
              {draft.description.length}/500
            </div>
          </div>

          <div className="mt-6">
            <label className="block text-sm font-semibold text-neutral-900">
              SEO Keywords <span className="font-normal text-neutral-500">(Required, min 1, max 10)</span>
            </label>
            <p className="text-xs text-neutral-500 mt-1">
              Add keywords so guests can discover your place when searching by interest, title, or description.
            </p>
            <div className="mt-2.5 flex gap-2">
              <input
                type="text"
                placeholder="e.g. beachfront, pool, mountain view"
                disabled={(draft.seoKeywords || []).length >= 10}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ',') {
                    e.preventDefault();
                    const val = e.currentTarget.value.replace(/,/g, '').trim();
                    const current = draft.seoKeywords || [];
                    if (val && current.length < 10 && !current.some((k) => k.toLowerCase() === val.toLowerCase())) {
                      updateDraft({ seoKeywords: [...current, val] });
                      e.currentTarget.value = '';
                    }
                  }
                }}
                className="flex-1 min-h-[44px] px-4 rounded-xl border border-neutral-300 focus:border-neutral-900 focus:outline-none focus:ring-1 focus:ring-neutral-900 text-sm text-neutral-900 disabled:bg-neutral-100 disabled:text-neutral-400"
              />
            </div>
            {(draft.seoKeywords || []).length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {(draft.seoKeywords || []).map((kw) => (
                  <span
                    key={kw}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-neutral-100 text-neutral-800 text-xs font-medium border border-neutral-200"
                  >
                    {kw}
                    <button
                      type="button"
                      aria-label={`Remove ${kw}`}
                      onClick={() =>
                        updateDraft({
                          seoKeywords: (draft.seoKeywords || []).filter((item) => item !== kw),
                        })
                      }
                      className="text-neutral-500 hover:text-neutral-900 font-bold leading-none"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
            <div className="mt-2 text-xs font-semibold text-neutral-500">
              {(draft.seoKeywords || []).length}/10 keywords
            </div>
          </div>
        </div>
      )}

      {/* ================= STEP 14: OVERVIEW - FINISH UP AND PUBLISH (Phase 3 Video Intro - Image 7 Parity) ================= */}
      {currentStep === 14 && (
        <div className="w-full max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 py-2 sm:py-6 lg:py-8 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center animate-fade-in my-auto">
          {/* Left Text Column */}
          <div className="flex flex-col w-full max-w-xl lg:max-w-2xl">
            <span className="text-base sm:text-lg lg:text-xl font-medium text-neutral-900 tracking-tight">
              Step 3
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-[44px] xl:text-[48px] font-semibold text-neutral-900 tracking-tight mt-2 sm:mt-3 leading-[1.15]">
              Finish up and publish
            </h1>
            <p className="text-base sm:text-lg lg:text-[19px] text-neutral-600 mt-4 sm:mt-5 leading-relaxed font-normal max-w-lg">
              Finally, you’ll choose booking settings, set up pricing and publish your listing.
            </p>
          </div>

          {/* Right Video Column (Large Video with zero controls/borders/loops) */}
          <div className="relative flex items-center justify-center w-full min-h-[280px]">
            {!isVideoReady && (
              <div className="absolute inset-0 flex items-center justify-center rounded-3xl bg-neutral-100 animate-pulse">
                <ExperienceStaysLoader size="md" />
              </div>
            )}
            <video
              ref={videoRef3}
              src="/animations/step-3-animation.mp4"
              autoPlay={false}
              muted
              playsInline
              onLoadedData={handleVideoLoadedData}
              onCanPlay={() => setIsVideoReady(true)}
              className={`w-full max-w-[660px] lg:max-w-[760px] xl:max-w-[840px] 2xl:max-w-[900px] h-auto object-contain select-none pointer-events-none transition-opacity duration-300 ${isVideoReady ? 'opacity-100' : 'opacity-0'
                }`}
              onEnded={(e) => {
                const v = e.currentTarget;
                v.pause();
                if (v.duration) {
                  v.currentTime = v.duration;
                }
              }}
            />
          </div>
        </div>
      )}

      {/* ================= STEP 15: BOOKING SETTINGS (Image 9 Parity) ================= */}
      {currentStep === 15 && (
        <div className="w-full max-w-xl animate-fade-in text-left py-2 sm:py-4 pb-16 sm:pb-24 flex flex-col">
          <h2 className="text-2xl sm:text-3xl md:text-[34px] font-semibold text-neutral-900 tracking-tight">
            Pick your booking settings
          </h2>
          <p className="text-sm sm:text-base text-neutral-500 mt-2 font-normal">
            You can change this at any time.{' '}
            <span className="text-neutral-900 underline font-medium cursor-pointer">
              Learn more
            </span>
          </p>

          <div className="mt-8 space-y-4">
            <button
              type="button"
              onClick={() => updateDraft({ bookingType: 'REQUEST' })}
              className={`w-full p-5 sm:p-6 rounded-2xl border text-left flex items-start justify-between gap-4 transition-all duration-150 cursor-pointer ${draft.bookingType === 'REQUEST'
                ? 'border-2 border-neutral-900 bg-neutral-50/70 ring-1 ring-neutral-900 shadow-sm'
                : 'border-neutral-200 hover:border-neutral-900 bg-white'
                }`}
            >
              <div className="flex flex-col pr-2">
                <h4 className="text-base sm:text-lg font-semibold text-neutral-900">
                  Approve your first 5 bookings
                </h4>
                <span className="text-emerald-700 text-xs sm:text-sm font-semibold mt-0.5">
                  Recommended
                </span>
                <p className="text-xs sm:text-sm text-neutral-500 mt-1.5 leading-relaxed">
                  Start by reviewing reservation requests, then switch to Instant Book so guests can book automatically.
                </p>
              </div>
              <CalendarCheck className="w-7 h-7 sm:w-8 sm:h-8 text-neutral-900 stroke-[1.8] shrink-0 mt-0.5" />
            </button>

            {instantBookEnabled && (
              <button
                type="button"
                onClick={() => updateDraft({ bookingType: 'INSTANT' })}
                className={`w-full p-5 sm:p-6 rounded-2xl border text-left flex items-start justify-between gap-4 transition-all duration-150 cursor-pointer ${draft.bookingType === 'INSTANT'
                  ? 'border-2 border-neutral-900 bg-neutral-50/70 ring-1 ring-neutral-900 shadow-sm'
                  : 'border-neutral-200 hover:border-neutral-900 bg-white'
                  }`}
              >
                <div className="flex flex-col pr-2">
                  <h4 className="text-base sm:text-lg font-semibold text-neutral-900">
                    Use Instant Book
                  </h4>
                  <p className="text-xs sm:text-sm text-neutral-500 mt-1.5 leading-relaxed">
                    Let guests book automatically.
                  </p>
                </div>
                <Zap className="w-7 h-7 sm:w-8 sm:h-8 text-neutral-900 stroke-[1.8] shrink-0 mt-0.5" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* ================= STEP 16: NIGHTLY PRICING (Image 2 Parity) ================= */}
      {currentStep === 16 && (
        <div className="w-full max-w-xl animate-fade-in text-left py-2 sm:py-4 pb-16 sm:pb-24 flex flex-col">
          <h2 className="text-2xl sm:text-3xl md:text-[34px] font-semibold text-neutral-900 tracking-tight">
            Now, set your prices
          </h2>
          <p className="text-sm sm:text-base text-neutral-500 mt-2 font-normal">
            These suggestions are based on guest demand for similar listings.{' '}
            <span className="text-neutral-900 underline font-medium cursor-pointer">
              Learn more
            </span>
          </p>

          <div className="mt-8 space-y-4">
            {/* Base Price Card (Clickable to open BasePriceModal: Images 3 & 4) */}
            <button
              type="button"
              onClick={() => setIsBasePriceModalOpen(true)}
              className="w-full p-5 sm:p-6 rounded-2xl border border-neutral-200 bg-white hover:border-neutral-900 shadow-sm flex flex-col text-left transition-all duration-150 cursor-pointer group"
            >
              <span className="text-xs sm:text-sm font-normal text-neutral-600">Base price</span>
              <div className="mt-1 flex items-center justify-between w-full">
                <span className="text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight">
                  ₹{(draft.basePrice || 2034).toLocaleString('en-IN')}
                </span>
              </div>
            </button>

            {/* Weekend Adjustment Card (Clickable to open WeekendAdjustmentModal: Image 5) */}
            <button
              type="button"
              onClick={() => setIsWeekendModalOpen(true)}
              className="w-full p-5 sm:p-6 rounded-2xl border border-neutral-200 bg-white hover:border-neutral-900 shadow-sm flex flex-col text-left transition-all duration-150 cursor-pointer group"
            >
              <span className="text-xs sm:text-sm font-normal text-neutral-600">Weekend adjustment</span>
              <div className="mt-1 flex items-center justify-between w-full">
                <span className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">
                  +{draft.weekendSurchargeRate ?? 10}%
                </span>
                <span className="text-xs sm:text-sm text-neutral-500 font-normal">
                  ₹{Math.round((draft.basePrice || 2034) * (1 + (draft.weekendSurchargeRate ?? 10) / 100)).toLocaleString('en-IN')} for Fri and Sat
                </span>
              </div>
            </button>
          </div>

          {/* Show Similar Listings Floating Pill Button (Image 1 & 2 Parity) */}
          <div className="mt-8 flex justify-center w-full">
            <button
              type="button"
              onClick={onOpenSimilarModal}
              className="px-5 py-3 rounded-full border border-neutral-300 shadow-md bg-white hover:bg-neutral-50 flex items-center gap-2.5 text-sm font-semibold text-neutral-900 transition-all cursor-pointer hover:shadow-lg"
            >
              <AirbnbMapPinIcon className="w-4 h-4 shrink-0" />
              <span>Show similar listings</span>
            </button>
          </div>

          {/* Modals for Price & Weekend Adjustment */}
          <BasePriceModal
            isOpen={isBasePriceModalOpen}
            onClose={() => setIsBasePriceModalOpen(false)}
            basePrice={draft.basePrice || 2034}
            onSavePrice={(newPrice, minPrice, maxPrice) =>
              updateDraft({
                basePrice: newPrice,
                ...(minPrice !== undefined ? { minPrice } : {}),
                ...(maxPrice !== undefined ? { maxPrice } : {}),
              })
            }
            onOpenSimilarModal={onOpenSimilarModal}
          />

          <WeekendAdjustmentModal
            isOpen={isWeekendModalOpen}
            onClose={() => setIsWeekendModalOpen(false)}
            basePrice={draft.basePrice || 2034}
            currentRate={draft.weekendSurchargeRate ?? 10}
            onSaveRate={(newRate) => updateDraft({ weekendSurchargeRate: newRate, hasWeekendSurcharge: true })}
            onOpenSimilarModal={onOpenSimilarModal}
          />
        </div>
      )}

      {/* ================= STEP 17: DISCOUNTS (Image 7 Parity) ================= */}
      {currentStep === 17 && (
        <div className="w-full max-w-xl animate-fade-in text-left py-2 sm:py-4 pb-16 sm:pb-24 flex flex-col">
          <h2 className="text-2xl sm:text-3xl md:text-[34px] font-semibold text-neutral-900 tracking-tight">
            Add discounts
          </h2>

          {/* Section 1: Attract top guests */}
          <div className="mt-6 sm:mt-8">
            <h3 className="text-base sm:text-lg font-semibold text-neutral-900 mb-3">
              Attract top guests
            </h3>

            <div className="p-5 sm:p-6 rounded-2xl border border-neutral-200 bg-white shadow-sm flex flex-col">
              <label className="flex items-center justify-between gap-4 cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-16 sm:w-20 py-1.5 sm:py-2 px-2 flex items-center justify-center font-bold text-base sm:text-lg text-neutral-900 rounded-xl border border-neutral-200 bg-neutral-50 shrink-0 focus-within:border-neutral-900 focus-within:bg-white">
                    <input
                      type="number"
                      min={0}
                      max={90}
                      aria-label="Top-rated guests discount percentage"
                      value={draft.discounts.topRated ?? 15}
                      onClick={(e) => e.stopPropagation()}
                      onChange={(e) => {
                        const val = Math.max(0, Math.min(90, Number(e.target.value) || 0));
                        updateDraft({
                          discounts: {
                            ...draft.discounts,
                            topRated: val,
                          },
                        });
                      }}
                      className="w-9 text-right bg-transparent focus:outline-none"
                    />
                    <span>%</span>
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-neutral-900">
                      Top-rated guests discount
                    </h4>
                    <p className="text-xs sm:text-sm text-neutral-500 mt-0.5 leading-relaxed">
                      For guests rated 4.8+ with at least 3 reviews
                    </p>
                  </div>
                </div>

                <div
                  className={`w-6 h-6 rounded-md border flex items-center justify-center transition-all shrink-0 ${draft.discounts.topRated
                    ? 'bg-neutral-900 border-neutral-900 text-white'
                    : 'border-neutral-300 bg-white'
                    }`}
                  onClick={() =>
                    updateDraft({
                      discounts: {
                        ...draft.discounts,
                        topRated: draft.discounts.topRated ? 0 : 15,
                      },
                    })
                  }
                >
                  {Boolean(draft.discounts.topRated) && (
                    <Check className="w-4 h-4 text-white stroke-[3]" />
                  )}
                </div>
              </label>

              <button
                type="button"
                onClick={() =>
                  void showAppAlert({
                    variant: 'info',
                    title: 'Discount stacking',
                    message: 'Top-rated discount stacks with other promotional discounts.',
                  })
                }
                className="text-xs text-neutral-500 underline text-center mt-3 cursor-pointer hover:text-black"
              >
                Combines with other discounts
              </button>
            </div>
          </div>

          {/* Section 2: Help get more bookings */}
          <div className="mt-8">
            <h3 className="text-base sm:text-lg font-semibold text-neutral-900 mb-3">
              Help get more bookings
            </h3>

            <div className="rounded-2xl border border-neutral-200 bg-white shadow-sm divide-y divide-neutral-200 overflow-hidden">
              {[
                {
                  key: 'newListing' as const,
                  pct: '20%',
                  title: 'New listing promotion',
                  desc: 'Available until your listing has 3 reviews or gets booked 10 times',
                  val: 20,
                },
                {
                  key: 'weekly' as const,
                  pct: '10%',
                  title: 'Weekly discount',
                  desc: 'For stays of 7 nights or more',
                  val: 10,
                },
                {
                  key: 'lastMinute' as const,
                  pct: '6%',
                  title: 'Last-minute discount',
                  desc: 'For stays booked 14 days or less before arrival',
                  val: 6,
                },
              ].map((item) => {
                const isChecked = Boolean(draft.discounts[item.key]);
                return (
                  <label
                    key={item.key}
                    onClick={() =>
                      updateDraft({
                        discounts: {
                          ...draft.discounts,
                          [item.key]: isChecked ? 0 : item.val,
                        },
                      })
                    }
                    className="p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer hover:bg-neutral-50/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-14 sm:w-16 py-2 sm:py-2.5 text-center font-bold text-base sm:text-lg text-neutral-900 rounded-xl border border-neutral-200 bg-neutral-50 shrink-0 select-none">
                        {item.pct}
                      </div>
                      <div>
                        <h4 className="text-base font-semibold text-neutral-900">{item.title}</h4>
                        <p className="text-xs sm:text-sm text-neutral-500 mt-0.5 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>

                    <div
                      className={`w-6 h-6 rounded-md border flex items-center justify-center transition-all shrink-0 ${isChecked
                        ? 'bg-neutral-900 border-neutral-900 text-white'
                        : 'border-neutral-300 bg-white'
                        }`}
                    >
                      {isChecked && <Check className="w-4 h-4 text-white stroke-[3]" />}
                    </div>
                  </label>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() =>
                void showAppAlert({
                  variant: 'info',
                  title: 'About discounts',
                  message: 'Discounts help your listing rank higher in search results.',
                })
              }
              className="text-xs text-neutral-600 underline text-center mt-6 cursor-pointer hover:text-black block mx-auto"
            >
              Learn more about discounts
            </button>
          </div>
        </div>
      )}

      {/* ================= STEP 18: SAFETY (Image 9 Parity) ================= */}
      {currentStep === 18 && (
        <div className="w-full max-w-xl animate-fade-in text-left py-2 sm:py-4 pb-16 sm:pb-24 flex flex-col">
          <h2 className="text-2xl sm:text-3xl md:text-[34px] font-semibold text-neutral-900 tracking-tight">
            Share safety details
          </h2>

          <div className="mt-6 sm:mt-8">
            <h3 className="text-base sm:text-lg font-semibold text-neutral-900 flex items-center gap-1.5">
              <span>Does your place have any of these?</span>
              <button
                type="button"
                onClick={() =>
                  void showAppAlert({
                    variant: 'info',
                    title: 'Security devices disclosure',
                    message: 'Guests must be notified about security devices on the premises.',
                  })
                }
                className="w-4 h-4 rounded-full border border-neutral-400 flex items-center justify-center text-[10px] text-neutral-600 hover:bg-neutral-100"
              >
                i
              </button>
            </h3>

            <div className="mt-4 space-y-4">
              {[
                {
                  key: 'exteriorCamera' as const,
                  label: 'Exterior security camera present',
                },
                {
                  key: 'noiseDecibel' as const,
                  label: 'Noise decibel monitor present',
                },
                {
                  key: 'weaponsPresent' as const,
                  label: 'Weapon(s) on the property',
                },
              ].map((item) => {
                const isChecked = draft.safety[item.key];
                return (
                  <label
                    key={item.key}
                    onClick={() =>
                      updateDraft({
                        safety: {
                          ...draft.safety,
                          [item.key]: !isChecked,
                        },
                      })
                    }
                    className="flex items-center justify-between py-2 cursor-pointer group"
                  >
                    <span className="text-base text-neutral-900 font-normal">{item.label}</span>
                    <div
                      className={`w-6 h-6 rounded-md border flex items-center justify-center transition-all ${isChecked
                        ? 'bg-neutral-900 border-neutral-900 text-white'
                        : 'border-neutral-300 group-hover:border-neutral-500 bg-white'
                        }`}
                    >
                      {isChecked && <Check className="w-4 h-4 text-white stroke-[3]" />}
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="border-b border-neutral-200 my-8" />

          {/* Important things to know */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-neutral-900 mb-3">
              Important things to know
            </h3>
            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-normal">
              Security cameras that monitor indoor spaces are not allowed even if they’re turned off. All exterior security cameras must be disclosed.
            </p>
            <p className="text-xs sm:text-sm text-neutral-600 mt-4 leading-relaxed font-normal">
              Be sure to comply with your{' '}
              <span className="underline font-semibold text-neutral-900 cursor-pointer">
                local laws
              </span>{' '}
              and review Airbnb’s{' '}
              <span className="underline font-semibold text-neutral-900 cursor-pointer">
                anti-discrimination policy
              </span>{' '}
              and{' '}
              <span className="underline font-semibold text-neutral-900 cursor-pointer">
                guest and host fees
              </span>
              .
            </p>
          </div>
        </div>
      )}

      {/* ================= STEP 19: REGULATORY DETAILS & SUBMIT (Images 10 & 11 Parity) ================= */}
      {currentStep === 19 && (
        <div className="w-full max-w-xl animate-fade-in text-left py-2 sm:py-4 pb-16 sm:pb-24 flex flex-col">
          <h2 className="text-2xl sm:text-3xl md:text-[34px] font-semibold text-neutral-900 tracking-tight">
            Provide a few final details
          </h2>
          <p className="text-sm sm:text-base text-neutral-500 mt-2 font-normal">
            This is required to comply with financial regulations and helps us prevent fraud.
          </p>

          {/* Question 1: What's your residential address? */}
          <div className="mt-8">
            <h3 className="text-base sm:text-lg font-semibold text-neutral-900">
              What’s your residential address?
            </h3>
            <p className="text-xs sm:text-sm text-neutral-500 mt-0.5 font-normal">
              Guests won’t see this information.
            </p>

            {/* Country / Region Dropdown */}
            <div className="mt-4 p-4 rounded-2xl border border-neutral-300 bg-white text-base font-medium text-neutral-900">
              <CountrySelect
                value={residentialCountry.name}
                onChange={setResidentialCountry}
              />
            </div>

            {/* Stacked Bordered Form (Image 10 Parity) */}
            <div className="mt-3 rounded-2xl border border-neutral-300 bg-white overflow-hidden divide-y divide-neutral-300">
              <input
                type="text"
                placeholder="Flat, house, etc. (if applicable)"
                defaultValue={draft.residentialAddress ? draft.residentialAddress.split('; ')[0] : ''}
                onChange={(e) => {
                  const parts = draft.residentialAddress ? draft.residentialAddress.split('; ') : [];
                  parts[0] = e.target.value;
                  updateDraft({ residentialAddress: parts.join('; ') });
                }}
                className="w-full p-4 text-sm sm:text-base text-neutral-900 placeholder:text-neutral-500 focus:outline-none bg-transparent"
              />
              <input
                type="text"
                placeholder="Street address"
                defaultValue={draft.residentialAddress ? draft.residentialAddress.split('; ')[1] : ''}
                onChange={(e) => {
                  const parts = draft.residentialAddress ? draft.residentialAddress.split('; ') : [];
                  parts[1] = e.target.value;
                  updateDraft({ residentialAddress: parts.join('; ') });
                }}
                className="w-full p-4 text-sm sm:text-base text-neutral-900 placeholder:text-neutral-500 focus:outline-none bg-transparent"
              />
              <input
                type="text"
                placeholder="Nearby landmark (if applicable)"
                defaultValue={draft.residentialAddress ? draft.residentialAddress.split('; ')[2] : ''}
                onChange={(e) => {
                  const parts = draft.residentialAddress ? draft.residentialAddress.split('; ') : [];
                  parts[2] = e.target.value;
                  updateDraft({ residentialAddress: parts.join('; ') });
                }}
                className="w-full p-4 text-sm sm:text-base text-neutral-900 placeholder:text-neutral-500 focus:outline-none bg-transparent"
              />
              <input
                type="text"
                placeholder="District/locality (if applicable)"
                defaultValue={draft.residentialAddress ? draft.residentialAddress.split('; ')[3] : ''}
                onChange={(e) => {
                  const parts = draft.residentialAddress ? draft.residentialAddress.split('; ') : [];
                  parts[3] = e.target.value;
                  updateDraft({ residentialAddress: parts.join('; ') });
                }}
                className="w-full p-4 text-sm sm:text-base text-neutral-900 placeholder:text-neutral-500 focus:outline-none bg-transparent"
              />
              <input
                type="text"
                placeholder="City/town"
                defaultValue={draft.residentialAddress ? draft.residentialAddress.split('; ')[4] : ''}
                onChange={(e) => {
                  const parts = draft.residentialAddress ? draft.residentialAddress.split('; ') : [];
                  parts[4] = e.target.value;
                  updateDraft({ residentialAddress: parts.join('; ') });
                }}
                className="w-full p-4 text-sm sm:text-base text-neutral-900 placeholder:text-neutral-500 focus:outline-none bg-transparent"
              />
              <input
                type="text"
                placeholder="State/union territory"
                defaultValue={draft.residentialAddress ? draft.residentialAddress.split('; ')[5] : ''}
                onChange={(e) => {
                  const parts = draft.residentialAddress ? draft.residentialAddress.split('; ') : [];
                  parts[5] = e.target.value;
                  updateDraft({ residentialAddress: parts.join('; ') });
                }}
                className="w-full p-4 text-sm sm:text-base text-neutral-900 placeholder:text-neutral-500 focus:outline-none bg-transparent"
              />
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                placeholder="PIN code"
                value={draft.residentialAddress ? (draft.residentialAddress.split('; ')[6] ?? '') : ''}
                onChange={(e) => {
                  const parts = draft.residentialAddress ? draft.residentialAddress.split('; ') : [];
                  parts[6] = e.target.value.replace(/\D/g, '').slice(0, 6);
                  updateDraft({ residentialAddress: parts.join('; ') });
                }}
                className="w-full p-4 text-sm sm:text-base text-neutral-900 placeholder:text-neutral-500 focus:outline-none bg-transparent"
              />
            </div>
          </div>

          {/* Question 2: Are you hosting as a business? (Image 11 Parity) */}
          <div className="mt-8 pt-6 border-t border-neutral-200">
            <h3 className="text-base sm:text-lg font-semibold text-neutral-900">
              Are you hosting as a business?
            </h3>
            <p className="text-xs sm:text-sm text-neutral-500 mt-1 font-normal">
              This means your business is most likely registered with your government.{' '}
              <span className="underline font-medium text-neutral-900 cursor-pointer">
                Get details
              </span>
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => updateDraft({ isBusinessEntity: true })}
                className={`py-3.5 px-4 rounded-2xl border text-center text-sm font-semibold transition-all cursor-pointer ${draft.isBusinessEntity
                  ? 'border-2 border-neutral-900 bg-neutral-50/70 ring-1 ring-neutral-900 text-neutral-900 shadow-sm'
                  : 'border-neutral-300 bg-white text-neutral-800 hover:border-neutral-900'
                  }`}
              >
                Yes
              </button>
              <button
                type="button"
                onClick={() => updateDraft({ isBusinessEntity: false })}
                className={`py-3.5 px-4 rounded-2xl border text-center text-sm font-semibold transition-all cursor-pointer ${!draft.isBusinessEntity
                  ? 'border-2 border-neutral-900 bg-neutral-50/70 ring-1 ring-neutral-900 text-neutral-900 shadow-sm'
                  : 'border-neutral-300 bg-white text-neutral-800 hover:border-neutral-900'
                  }`}
              >
                No
              </button>
            </div>
          </div>

          {/* Contact Verification Details */}
          <div className="mt-8 pt-6 border-t border-neutral-200">
            <h3 className="text-base sm:text-lg font-semibold text-neutral-900 mb-3">
              Your contact details
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Full Name"
                value={draft.applicant.name}
                onChange={(e) =>
                  updateDraft({ applicant: { ...draft.applicant, name: e.target.value } })
                }
                className="p-3.5 rounded-xl border border-neutral-300 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-neutral-900"
              />
              <input
                type="email"
                placeholder="Email Address"
                value={draft.applicant.email}
                onChange={(e) =>
                  updateDraft({ applicant: { ...draft.applicant, email: e.target.value } })
                }
                className="p-3.5 rounded-xl border border-neutral-300 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-neutral-900"
              />
            </div>
            <div className="mt-3 flex items-center rounded-xl border border-neutral-300 bg-white focus-within:ring-1 focus-within:ring-neutral-900 overflow-hidden">
              <span className="pl-3.5 pr-2.5 py-3.5 text-neutral-500 text-sm font-medium select-none border-r border-neutral-200 bg-neutral-50/70 shrink-0">
                {residentialCountry.dialCode}
              </span>
              <input
                type="tel"
                inputMode="numeric"
                maxLength={residentialCountry.dialCode === '+91' ? 10 : 15}
                required
                placeholder="Primary Phone Number *"
                value={draft.applicant.phone}
                onChange={(e) => {
                  const maxLen = residentialCountry.dialCode === '+91' ? 10 : 15;
                  updateDraft({
                    applicant: {
                      ...draft.applicant,
                      phone: e.target.value.replace(/\D/g, '').slice(0, maxLen),
                    },
                  });
                }}
                className="w-full px-3.5 py-3.5 text-sm bg-transparent focus:outline-none"
              />
            </div>
            <div className="mt-3 flex items-center rounded-xl border border-neutral-300 bg-white focus-within:ring-1 focus-within:ring-neutral-900 overflow-hidden">
              <span className="pl-3.5 pr-2.5 py-3.5 text-neutral-500 text-sm font-medium select-none border-r border-neutral-200 bg-neutral-50/70 shrink-0">
                {residentialCountry.dialCode}
              </span>
              <input
                type="tel"
                inputMode="numeric"
                maxLength={15}
                required
                placeholder="Alternate Phone Number *"
                value={(draft.applicant as any).alternatePhone || ''}
                onChange={(e) =>
                  updateDraft({
                    applicant: {
                      ...draft.applicant,
                      alternatePhone: e.target.value.replace(/\D/g, '').slice(0, 10),
                    } as any,
                  })
                }
                className="w-full px-3.5 py-3.5 text-sm bg-transparent focus:outline-none"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
