'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Check, Loader2, Pencil, Settings } from 'lucide-react';
import { SleepingArrangementsCard } from './SleepingArrangementsCard';
import { PricingSummaryCard } from './PricingSummaryCard';
import { DiscountsSummaryCard } from './DiscountsSummaryCard';
import { BookingSettingsSummaryCard } from './BookingSettingsSummaryCard';
import { BookingSettingMode } from './booking-settings.types';
import { AvailabilitySummaryCard } from './AvailabilitySummaryCard';
import { AvailabilitySettings } from './availability-editor.types';
import { MaximumGuestsSummaryCard } from './MaximumGuestsSummaryCard';
import { DescriptionSummaryCard } from './DescriptionSummaryCard';
import { AmenitiesSummaryCard } from './AmenitiesSummaryCard';
import { AccessibilitySummaryCard } from './AccessibilitySummaryCard';
import { AccessibilityFeatureId } from './accessibility-editor.types';
import { LocationSummaryCard } from './LocationSummaryCard';
import { LocationEditorState } from './location-editor.types';
import { HouseRulesSummaryCard } from './HouseRulesSummaryCard';
import { HouseRulesState } from './house-rules.types';
import { GuestSafetySummaryCard } from './GuestSafetySummaryCard';
import { GuestSafetyState } from './guest-safety.types';
import { CancellationPolicySummaryCard } from './CancellationPolicySummaryCard';
import { CancellationPolicyState } from './cancellation-policy.types';
import { SleepingRoomArrangement } from './sleeping-arrangements.types';
import { SafeImage } from '@/components/common/SafeImage';

export type EditorSection =
  | 'photo-tour'
  | 'property-type'
  | 'sleeping-arrangements'
  | 'pricing'
  | 'discounts'
  | 'booking-settings'
  | 'availability'
  | 'max-guests'
  | 'description'
  | 'amenities'
  | 'accessibility'
  | 'location'
  | 'house-rules'
  | 'guest-safety'
  | 'cancellation-policy';

interface ListingEditorSidebarProps {
  activeTab: 'space' | 'arrival';
  onTabChange: (tab: 'space' | 'arrival') => void;
  activeSection: EditorSection;
  onSelectSection: (section: EditorSection) => void;
  saveState: 'idle' | 'saving' | 'saved';
  bedrooms: number;
  beds: number;
  bathrooms: number;
  allPhotos: string[];
  title: string;
  onTitleChange: (next: string) => void;
  isEditingTitle: boolean;
  onToggleEditTitle: () => void;
  onSaveTitle: () => void;
  placeType?: string;
  category?: string;
  showSleepingCard: boolean;
  sleepingRooms: SleepingRoomArrangement[];
  pricingSubtitle: string;
  discountLines: string[];
  bookingMode: BookingSettingMode;
  hasPreBookingMessage: boolean;
  availabilitySettings: AvailabilitySettings;
  guestCapacity: number;
  propertyDescription: string;
  amenityIds: string[];
  accessibilityFeatures: AccessibilityFeatureId[];
  locationState: LocationEditorState;
  houseRules: HouseRulesState;
  guestSafety: GuestSafetyState;
  cancellationPolicy: CancellationPolicyState;
  resolvePhotoUrl: (url: unknown) => string;
}

export const ListingEditorSidebar: React.FC<ListingEditorSidebarProps> = ({
  activeTab,
  onTabChange,
  activeSection,
  onSelectSection,
  saveState,
  bedrooms,
  beds,
  bathrooms,
  allPhotos,
  title,
  onTitleChange,
  isEditingTitle,
  onToggleEditTitle,
  onSaveTitle,
  placeType,
  category,
  showSleepingCard,
  sleepingRooms,
  pricingSubtitle,
  discountLines,
  bookingMode,
  hasPreBookingMessage,
  availabilitySettings,
  guestCapacity,
  propertyDescription,
  amenityIds,
  accessibilityFeatures,
  locationState,
  houseRules,
  guestSafety,
  cancellationPolicy,
  resolvePhotoUrl,
}) => {
  return (
    <aside className="w-full lg:w-[340px] xl:w-[380px] lg:h-full border-b lg:border-b-0 lg:border-r border-neutral-200 flex flex-col shrink-0 bg-white">
      <div className="p-5 pb-3.5 flex flex-col gap-3.5 shrink-0 bg-white">
        <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            href="/hosting/listings"
            className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-800 transition-colors"
            aria-label="Back to listings"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <h1 className="text-xl font-semibold text-neutral-900">Listing editor</h1>
        </div>
        <div className="flex items-center gap-2">
          {saveState === 'saving' && (
            <span className="text-xs text-neutral-500 flex items-center gap-1">
              <Loader2 className="w-3 h-3 animate-spin" /> Saving
            </span>
          )}
          {saveState === 'saved' && (
            <span className="text-xs text-emerald-600 flex items-center gap-1 font-medium">
              <Check className="w-3 h-3" /> Saved
            </span>
          )}
          <button
            type="button"
            className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-700 cursor-pointer"
            aria-label="Listing settings"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Tabs: Your space / Arrival guide */}
      <div className="bg-neutral-100 p-1 rounded-full grid grid-cols-2">
        <button
          type="button"
          onClick={() => onTabChange('space')}
          className={`py-2 text-sm font-medium rounded-full transition-all cursor-pointer ${
            activeTab === 'space'
              ? 'bg-white text-neutral-900 shadow-xs'
              : 'text-neutral-600 hover:text-neutral-900'
          }`}
        >
          Your space
        </button>
        <button
          type="button"
          onClick={() => onTabChange('arrival')}
          className={`py-2 text-sm font-medium rounded-full transition-all cursor-pointer ${
            activeTab === 'arrival'
              ? 'bg-white text-neutral-900 shadow-xs'
              : 'text-neutral-600 hover:text-neutral-900'
          }`}
        >
          Arrival guide
        </button>
        </div>
      </div>

      <div className="px-5 pt-1 pb-10 flex flex-col gap-3.5 lg:flex-1 lg:overflow-y-auto">
        {/* Photo tour summary card */}
      <div
        onClick={() => onSelectSection('photo-tour')}
        className={`rounded-2xl bg-white p-4 shadow-xs cursor-pointer transition-all ${
          activeSection === 'photo-tour'
            ? 'border-2 border-neutral-900'
            : 'border border-neutral-200 hover:border-neutral-400'
        }`}
      >
        <p className="text-sm font-semibold text-neutral-900">Photo tour</p>
        <p className="text-xs text-neutral-500 mt-0.5">
          {bedrooms} {bedrooms === 1 ? 'bedroom' : 'bedrooms'} · {beds}{' '}
          {beds === 1 ? 'bed' : 'beds'} · {bathrooms}{' '}
          {bathrooms === 1 ? 'bath' : 'baths'}
        </p>
        <div className="mt-4 flex items-center justify-center relative h-24">
          {allPhotos.slice(0, 3).map((url, idx) => (
            <div
              key={url}
              className="w-20 h-20 rounded-xl overflow-hidden border-2 border-white shadow-md bg-neutral-100"
              style={{
                transform:
                  idx === 0
                    ? 'rotate(-6deg) translateX(12px)'
                    : idx === 1
                    ? 'scale(1.08) z-10'
                    : 'rotate(6deg) translateX(-12px)',
                zIndex: idx === 1 ? 10 : 1,
              }}
            >
              <SafeImage src={resolvePhotoUrl(url)} alt="Preview" className="w-full h-full object-cover" />
            </div>
          ))}
          <span className="absolute top-1 bg-white/95 backdrop-blur-xs px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-neutral-900 shadow-xs z-20">
            {allPhotos.length} photos
          </span>
        </div>
      </div>

      {/* Title card */}
      <div className="rounded-2xl border border-neutral-200 bg-white p-4">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-neutral-900">Title</p>
          <button
            type="button"
            onClick={onToggleEditTitle}
            className="p-1 text-neutral-500 hover:text-neutral-900 cursor-pointer"
            aria-label="Edit title"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
        </div>
        {isEditingTitle ? (
          <div className="mt-2 space-y-2">
            <input
              type="text"
              maxLength={100}
              value={title}
              onChange={(e) => onTitleChange(e.target.value.slice(0, 100))}
              className="w-full px-3 py-1.5 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-900"
            />
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={onSaveTitle}
                className="px-3 py-1 rounded-lg bg-neutral-900 text-white text-xs font-medium cursor-pointer"
              >
                Save title
              </button>
              <span className="text-xs text-neutral-500">{title.length}/100</span>
            </div>
          </div>
        ) : (
          <p className="text-sm text-neutral-600 mt-1 line-clamp-2">{title}</p>
        )}
      </div>

      {/* Property type card */}
      <div
        onClick={() => onSelectSection('property-type')}
        className={`rounded-2xl bg-white p-4 cursor-pointer transition-all ${
          activeSection === 'property-type'
            ? 'border-2 border-neutral-900'
            : 'border border-neutral-200 hover:border-neutral-400'
        }`}
      >
        <p className="text-sm font-semibold text-neutral-900">Property type</p>
        <p className="text-sm text-neutral-500 mt-1 capitalize">
          {(placeType || '').replace('_', ' ')}
          {placeType && category ? ' · ' : ''}
          {category || 'Stay'}
        </p>
      </div>

      {/* Sleeping arrangements card (ONLY when Living room & Bedroom both have >= 1 photo) */}
      {showSleepingCard && (
        <SleepingArrangementsCard
          rooms={sleepingRooms}
          isActive={activeSection === 'sleeping-arrangements'}
          onClick={() => onSelectSection('sleeping-arrangements')}
          resolvePhotoUrl={resolvePhotoUrl}
        />
      )}

      {/* Pricing card directly below Sleeping arrangements */}
      <PricingSummaryCard
        subtitle={pricingSubtitle}
        isActive={activeSection === 'pricing'}
        onClick={() => onSelectSection('pricing')}
      />

      {/* Discounts card directly below Pricing */}
      <DiscountsSummaryCard
        lines={discountLines}
        isActive={activeSection === 'discounts'}
        onClick={() => onSelectSection('discounts')}
      />

      {/* Booking settings card directly below Discounts */}
      <BookingSettingsSummaryCard
        mode={bookingMode}
        hasCustomMessage={hasPreBookingMessage}
        isActive={activeSection === 'booking-settings'}
        onClick={() => onSelectSection('booking-settings')}
      />

      {/* Availability card directly below Booking settings */}
      <AvailabilitySummaryCard
        settings={availabilitySettings}
        isActive={activeSection === 'availability'}
        onClick={() => onSelectSection('availability')}
      />

      {/* Maximum overnight guests card directly below Availability */}
      <MaximumGuestsSummaryCard
        guestCapacity={guestCapacity}
        isActive={activeSection === 'max-guests'}
        onClick={() => onSelectSection('max-guests')}
      />

      {/* Description card directly below Maximum overnight guests */}
      <DescriptionSummaryCard
        propertyDescription={propertyDescription}
        isActive={activeSection === 'description'}
        onClick={() => onSelectSection('description')}
      />

      {/* Amenities card directly below Description */}
      <AmenitiesSummaryCard
        amenityIds={amenityIds}
        isActive={activeSection === 'amenities'}
        onClick={() => onSelectSection('amenities')}
      />

      {/* Accessibility features card directly below Amenities */}
      <AccessibilitySummaryCard
        features={accessibilityFeatures}
        isActive={activeSection === 'accessibility'}
        onClick={() => onSelectSection('accessibility')}
      />

      {/* Location card directly below Accessibility features */}
      <LocationSummaryCard
        formattedAddress={locationState.formattedAddress}
        city={locationState.city}
        state={locationState.state}
        isPreciseLocation={locationState.isPreciseLocation}
        isActive={activeSection === 'location'}
        onClick={() => onSelectSection('location')}
      />

      {/* House rules card directly below Location */}
      <HouseRulesSummaryCard
        rules={houseRules}
        guestCapacity={guestCapacity}
        isActive={activeSection === 'house-rules'}
        onClick={() => onSelectSection('house-rules')}
      />

      {/* Guest safety card directly below House rules */}
      <GuestSafetySummaryCard
        safety={guestSafety}
        isActive={activeSection === 'guest-safety'}
        onClick={() => onSelectSection('guest-safety')}
      />

      {/* Cancellation policy card directly below Guest safety */}
      <CancellationPolicySummaryCard
        policy={cancellationPolicy}
        isActive={activeSection === 'cancellation-policy'}
        onClick={() => onSelectSection('cancellation-policy')}
      />
      </div>
    </aside>
  );
};
