'use client';

import React from 'react';
import {
  Building2,
  FileText,
  IndianRupee,
  Lock,
  MapPin,
  Shield,
  Sparkles,
  Tag,
  User,
} from 'lucide-react';

interface ApplicationDetailSectionsProps {
  application: any;
}

export const ApplicationDetailSections: React.FC<ApplicationDetailSectionsProps> = ({
  application,
}) => {
  const highlights = Array.isArray(application.highlights) ? application.highlights : [];
  const amenityIds = Array.isArray(application.amenityIds) ? application.amenityIds : [];
  const resAddr = application.residentialAddress || {};
  const discounts = application.discounts || {};
  const safety = application.safetyDisclosures || {};

  const discountTags = [
    discounts.newListingPercent ? `New listing: ${discounts.newListingPercent}% off` : null,
    discounts.weeklyPercent ? `Weekly: ${discounts.weeklyPercent}% off` : null,
    discounts.monthlyPercent ? `Monthly: ${discounts.monthlyPercent}% off` : null,
    discounts.lastMinutePercent ? `Last-minute: ${discounts.lastMinutePercent}% off` : null,
    discounts.topRatedPercent ? `Top-rated: ${discounts.topRatedPercent}% off` : null,
  ].filter(Boolean) as string[];

  const safetyFlags = [
    safety.hasExteriorCameras ? 'Exterior security cameras present' : null,
    safety.hasNoiseMonitors ? 'Noise decibel monitors present' : null,
    safety.hasWeaponsOnProperty ? 'Weapons on property' : null,
  ].filter(Boolean) as string[];

  const basePriceRupees = Math.round(
    application.basePriceRupees || (Number(application.basePricePaise) || 0) / 100,
  );

  return (
    <div className="space-y-4">
      {/* Section 1: Property Overview & Capacity */}
      <div className="rounded-2xl border border-neutral-200 bg-white p-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-500 mb-3">
          <Building2 className="w-3.5 h-3.5 text-neutral-600" />
          <span>1. Property Overview &amp; Capacity</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
          <div className="rounded-xl bg-neutral-50 p-3">
            <span className="text-[11px] text-neutral-500 block">Category</span>
            <span className="font-semibold text-neutral-900">{application.category || '—'}</span>
          </div>
          <div className="rounded-xl bg-neutral-50 p-3">
            <span className="text-[11px] text-neutral-500 block">Place Type</span>
            <span className="font-semibold text-neutral-900">{application.placeType || '—'}</span>
          </div>
          <div className="rounded-xl bg-neutral-50 p-3">
            <span className="text-[11px] text-neutral-500 block">Guests / Beds</span>
            <span className="font-semibold text-neutral-900">
              {application.guestCapacity ?? 1} Guests • {application.beds ?? 1} Beds
            </span>
          </div>
          <div className="rounded-xl bg-neutral-50 p-3">
            <span className="text-[11px] text-neutral-500 block">Rooms / Baths</span>
            <span className="font-semibold text-neutral-900">
              {application.bedrooms ?? 1} Bedrm • {application.bathrooms ?? 1} Bath
            </span>
          </div>
        </div>
      </div>

      {/* Section 2: Description & Highlights */}
      <div className="rounded-2xl border border-neutral-200 bg-white p-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-500 mb-3">
          <FileText className="w-3.5 h-3.5 text-neutral-600" />
          <span>2. Description &amp; Highlights</span>
        </div>
        {highlights.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {highlights.map((h: string) => (
              <span
                key={h}
                className="px-2.5 py-1 rounded-full bg-neutral-100 text-neutral-800 text-xs font-medium"
              >
                {h}
              </span>
            ))}
          </div>
        )}
        <p className="text-sm text-neutral-700 leading-relaxed whitespace-pre-line bg-neutral-50 rounded-xl p-3">
          {application.propertyDescription || 'No description provided.'}
        </p>
      </div>

      {/* Section 3: Location Details */}
      <div className="rounded-2xl border border-neutral-200 bg-white p-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-500 mb-3">
          <MapPin className="w-3.5 h-3.5 text-neutral-600" />
          <span>3. Property Location</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
          <div className="sm:col-span-2 rounded-xl bg-neutral-50 p-3">
            <span className="text-[11px] text-neutral-500 block">Formatted Address</span>
            <span className="font-medium text-neutral-900">{application.formattedAddress || '—'}</span>
          </div>
          <div className="rounded-xl bg-neutral-50 p-3">
            <span className="text-[11px] text-neutral-500 block">City / State / PIN</span>
            <span className="font-medium text-neutral-900">
              {application.city}, {application.state} {application.postalCode ? `• ${application.postalCode}` : ''}
            </span>
          </div>
        </div>
        {(application.latitude != null && application.longitude != null) || application.formattedAddress ? (
          <div className="mt-3 rounded-xl overflow-hidden border border-neutral-200 bg-neutral-100 h-48">
            <iframe
              title="Property location map"
              width="100%"
              height="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={
                application.latitude != null && application.longitude != null
                  ? `https://maps.google.com/maps?q=${application.latitude},${application.longitude}&z=15&output=embed`
                  : `https://maps.google.com/maps?q=${encodeURIComponent(application.formattedAddress)}&z=15&output=embed`
              }
            />
          </div>
        ) : null}
      </div>

      {/* Section 4: Pricing, Booking & Discounts */}
      <div className="rounded-2xl border border-neutral-200 bg-white p-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-500 mb-3">
          <IndianRupee className="w-3.5 h-3.5 text-neutral-600" />
          <span>4. Pricing, Booking &amp; Discounts</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
          <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-3">
            <span className="text-[11px] text-emerald-700 block">Base Nightly Price</span>
            <span className="font-bold text-emerald-800">₹{basePriceRupees.toLocaleString('en-IN')} / night</span>
          </div>
          <div className="rounded-xl bg-neutral-50 p-3">
            <span className="text-[11px] text-neutral-500 block">Weekend Surcharge</span>
            <span className="font-semibold text-neutral-900">
              {application.hasWeekendSurcharge ? `+${application.weekendSurchargeRate ?? 0}%` : 'Disabled'}
            </span>
          </div>
          <div className="rounded-xl bg-neutral-50 p-3">
            <span className="text-[11px] text-neutral-500 block">Booking Mode</span>
            <span className="font-semibold text-neutral-900">{application.bookingType || 'MANUAL_REVIEW'}</span>
          </div>
        </div>
        {discountTags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {discountTags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-medium"
              >
                <Tag className="w-3 h-3" />
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Section 5: Amenities & Safety Disclosures */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-neutral-200 bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-500 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-neutral-600" />
            <span>5. Amenities ({amenityIds.length})</span>
          </div>
          {amenityIds.length === 0 ? (
            <p className="text-xs text-neutral-400">No amenities selected.</p>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {amenityIds.map((id: string) => (
                <span key={id} className="px-2.5 py-1 rounded-lg bg-neutral-100 text-neutral-800 text-xs font-medium">
                  {id}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-neutral-200 bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-500 mb-3">
            <Shield className="w-3.5 h-3.5 text-neutral-600" />
            <span>6. Safety Disclosures</span>
          </div>
          {safetyFlags.length === 0 ? (
            <p className="text-xs text-neutral-500">No cameras, noise monitors, or weapons declared.</p>
          ) : (
            <ul className="space-y-1.5 text-xs text-amber-800">
              {safetyFlags.map((flag) => (
                <li key={flag} className="rounded-lg bg-amber-50 border border-amber-200 px-2.5 py-1.5 font-medium">
                  {flag}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Section 7: Host & Confidential Residential Details */}
      <div className="rounded-2xl border border-neutral-200 bg-neutral-50/80 p-4">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-600">
            <User className="w-3.5 h-3.5" />
            <span>7. Host &amp; Regulatory Information</span>
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-neutral-500">
            <Lock className="w-3 h-3" /> Confidential
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl bg-white border border-neutral-200 p-3">
            <span className="text-neutral-500 block">Host Name</span>
            <span className="font-semibold text-neutral-900">{application.applicantName || '—'}</span>
          </div>
          <div className="rounded-xl bg-white border border-neutral-200 p-3">
            <span className="text-neutral-500 block">Email</span>
            <span className="font-semibold text-neutral-900 break-all">{application.applicantEmail || '—'}</span>
          </div>
          <div className="rounded-xl bg-white border border-neutral-200 p-3">
            <span className="text-neutral-500 block">Phone &amp; Entity</span>
            <span className="font-semibold text-neutral-900">
              {application.applicantPhone || '—'} • {application.isBusinessEntity ? 'Business' : 'Individual'}
            </span>
          </div>
        </div>
        {(resAddr.streetAddress || resAddr.city) && (
          <div className="mt-3 rounded-xl bg-white border border-neutral-200 p-3 text-xs text-neutral-700">
            <span className="text-neutral-500 block mb-0.5">Residential Address</span>
            {[resAddr.flatHouse, resAddr.streetAddress, resAddr.landmark, resAddr.locality, resAddr.city, resAddr.state, resAddr.pinCode]
              .filter(Boolean)
              .join(', ')}
          </div>
        )}
      </div>
    </div>
  );
};
