'use client';

import React, { useMemo, useState } from 'react';
import { Calendar, Minus, Plus, Shield, Users, Zap, Clock } from 'lucide-react';

interface RoomBookingWidgetProps {
  basePriceRupees: number;
  hasWeekendSurcharge?: boolean;
  weekendSurchargeRate?: number;
  discounts?: Record<string, number> | null;
  guestCapacity: number;
  minNights?: number;
  maxNights?: number;
  bookingType: string;
  applicationNumber: string;
  checkIn?: string;
  checkOut?: string;
  onDatesChange?: (nextCheckIn: string, nextCheckOut: string) => void;
}

function addDaysIso(base: Date, days: number): string {
  const next = new Date(base);
  next.setDate(next.getDate() + days);
  return next.toISOString().slice(0, 10);
}

export const RoomBookingWidget: React.FC<RoomBookingWidgetProps> = ({
  basePriceRupees,
  hasWeekendSurcharge,
  weekendSurchargeRate = 0,
  discounts = {},
  guestCapacity,
  minNights = 1,
  maxNights = 365,
  bookingType,
  applicationNumber,
  checkIn: controlledCheckIn,
  checkOut: controlledCheckOut,
  onDatesChange,
}) => {
  const [localCheckIn, setLocalCheckIn] = useState(() => addDaysIso(new Date(), 3));
  const [localCheckOut, setLocalCheckOut] = useState(() =>
    addDaysIso(new Date(), 3 + Math.max(1, minNights)),
  );
  const checkIn = controlledCheckIn !== undefined ? controlledCheckIn : localCheckIn;
  const checkOut = controlledCheckOut !== undefined ? controlledCheckOut : localCheckOut;

  const updateDates = (nextIn: string, nextOut: string) => {
    if (onDatesChange) {
      onDatesChange(nextIn, nextOut);
    } else {
      setLocalCheckIn(nextIn);
      setLocalCheckOut(nextOut);
    }
  };

  const [guests, setGuests] = useState(1);
  const [notice, setNotice] = useState<string | null>(null);

  const hasValidRange = Boolean(checkIn && checkOut);
  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return Math.max(1, minNights);
    const start = new Date(checkIn).getTime();
    const end = new Date(checkOut).getTime();
    if (Number.isNaN(start) || Number.isNaN(end) || end <= start) return Math.max(1, minNights);
    return Math.round((end - start) / (1000 * 60 * 60 * 24));
  }, [checkIn, checkOut, minNights]);

  const stayError = !hasValidRange
    ? 'Select check-in and checkout dates.'
    : nights < minNights
      ? `Minimum stay is ${minNights} ${minNights === 1 ? 'night' : 'nights'}.`
      : nights > maxNights
        ? `Maximum stay is ${maxNights} nights.`
        : null;

  const safeDiscounts = discounts || {};
  const subtotal = nights * basePriceRupees;
  const activeDiscountPct =
    nights >= 28 && (safeDiscounts.monthly || 0) > 0
      ? Number(safeDiscounts.monthly)
      : nights >= 7 && (safeDiscounts.weekly || 0) > 0
        ? Number(safeDiscounts.weekly)
        : (safeDiscounts.newListing || 0) > 0
          ? Number(safeDiscounts.newListing)
          : 0;
  const discountAmount = Math.round((subtotal * activeDiscountPct) / 100);
  const totalBeforeTaxes = Math.max(0, subtotal - discountAmount);

  const isInstant = bookingType === 'INSTANT_BOOK';

  return (
    <aside className="lg:sticky lg:top-24 rounded-3xl bg-white border border-neutral-200/90 p-6 sm:p-7 shadow-[0_12px_36px_rgba(0,0,0,0.08)] space-y-5">
      <div className="flex items-baseline justify-between gap-2">
        <div>
          <span className="text-2xl font-bold text-neutral-900">
            &#8377;{basePriceRupees.toLocaleString('en-IN')}
          </span>
          <span className="text-sm text-neutral-500"> night</span>
        </div>
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-neutral-100 text-xs font-semibold text-neutral-800">
          {isInstant ? <Zap className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
          {isInstant ? 'Instant Book' : 'Host Review'}
        </span>
      </div>

      <div className="rounded-2xl border border-neutral-300 overflow-hidden divide-y divide-neutral-300">
        <div className="grid grid-cols-2 divide-x divide-neutral-300">
          <label className="p-3 block">
            <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-neutral-700">
              <Calendar className="w-3 h-3" /> Check-in
            </span>
            <input
              type="date"
              value={checkIn}
              min={addDaysIso(new Date(), 0)}
              onChange={(e) => updateDates(e.target.value, checkOut)}
              className="mt-1 w-full text-xs font-medium text-neutral-900 bg-transparent focus:outline-none"
            />
          </label>
          <label className="p-3 block">
            <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-neutral-700">
              <Calendar className="w-3 h-3" /> Checkout
            </span>
            <input
              type="date"
              value={checkOut}
              min={checkIn || addDaysIso(new Date(), 1)}
              onChange={(e) => updateDates(checkIn, e.target.value)}
              className="mt-1 w-full text-xs font-medium text-neutral-900 bg-transparent focus:outline-none"
            />
          </label>
        </div>

        <div className="p-3 flex items-center justify-between">
          <div>
            <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-neutral-700">
              <Users className="w-3 h-3" /> Guests
            </span>
            <span className="text-xs font-medium text-neutral-900">
              {guests} {guests === 1 ? 'guest' : 'guests'} (max {guestCapacity})
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setGuests((g) => Math.max(1, g - 1))}
              disabled={guests <= 1}
              aria-label="Decrease guests"
              className="w-7 h-7 rounded-full border border-neutral-300 flex items-center justify-center disabled:opacity-35 cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setGuests((g) => Math.min(guestCapacity, g + 1))}
              disabled={guests >= guestCapacity}
              aria-label="Increase guests"
              className="w-7 h-7 rounded-full border border-neutral-300 flex items-center justify-center disabled:opacity-35 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {stayError && <p className="text-xs font-medium text-rose-600">{stayError}</p>}

      <button
        type="button"
        disabled={Boolean(stayError)}
        onClick={() =>
          setNotice('Booking & checkout backend not available yet. Reservation flow will be wired soon.')
        }
        className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#FF385C] to-[#E00B41] hover:brightness-105 text-white text-sm font-semibold shadow-sm hover:shadow-md transition-all cursor-pointer disabled:opacity-50"
      >
        {isInstant ? 'Reserve' : 'Request to book'}
      </button>

      <p className="text-center text-xs text-neutral-500">You won&apos;t be charged yet</p>

      {notice && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900">
          {notice}
        </div>
      )}

      <div className="space-y-2.5 pt-2 border-t border-neutral-100 text-sm">
        <div className="flex justify-between text-neutral-700">
          <span>
            &#8377;{basePriceRupees.toLocaleString('en-IN')} &times; {nights}{' '}
            {nights === 1 ? 'night' : 'nights'}
          </span>
          <span>&#8377;{subtotal.toLocaleString('en-IN')}</span>
        </div>
        {discountAmount > 0 && (
          <div className="flex justify-between text-emerald-700">
            <span>Stay discount ({activeDiscountPct}%)</span>
            <span>-&#8377;{discountAmount.toLocaleString('en-IN')}</span>
          </div>
        )}
        <div className="flex justify-between font-semibold text-neutral-900 pt-2.5 border-t border-neutral-200">
          <span>Total before taxes</span>
          <span>&#8377;{totalBeforeTaxes.toLocaleString('en-IN')}</span>
        </div>
      </div>

      {hasWeekendSurcharge && (
        <p className="text-xs text-neutral-500">
          Weekend surcharge: +{weekendSurchargeRate}% applies on Fri &amp; Sat nights.
        </p>
      )}

      <div className="flex items-start gap-2.5 text-xs text-neutral-500 bg-neutral-50 p-3 rounded-xl">
        <Shield className="w-4 h-4 text-neutral-700 shrink-0 mt-0.5" />
        <span>Listing #{applicationNumber} &mdash; Verified by Experience Stays.</span>
      </div>
    </aside>
  );
};
