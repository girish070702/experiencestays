'use client';

import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface RoomAvailabilityCalendarProps {
  city: string;
  checkIn: string;
  checkOut: string;
  minNights?: number;
  maxNights?: number;
  blockedDates?: string[];
  onDatesChange: (nextCheckIn: string, nextCheckOut: string) => void;
}

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

function toIsoDate(year: number, monthIndex: number, day: number): string {
  const m = String(monthIndex + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${year}-${m}-${d}`;
}

function formatDisplayDate(iso: string): string {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return new Date(y, m - 1, d).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function getMonthGrid(year: number, monthIndex: number): Array<string | null> {
  const firstDay = new Date(year, monthIndex, 1).getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const cells: Array<string | null> = Array.from({ length: firstDay }, () => null);
  for (let d = 1; d <= daysInMonth; d += 1) {
    cells.push(toIsoDate(year, monthIndex, d));
  }
  return cells;
}

export const RoomAvailabilityCalendar: React.FC<RoomAvailabilityCalendarProps> = ({
  city,
  checkIn,
  checkOut,
  minNights = 1,
  maxNights = 365,
  blockedDates = [],
  onDatesChange,
}) => {
  const todayIso = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const todayYear = Number(todayIso.slice(0, 4));
  const todayMonth = Number(todayIso.slice(5, 7)) - 1;

  const [viewMonth, setViewMonth] = useState(() => ({
    year: todayYear,
    month: todayMonth,
  }));

  const blockedSet = useMemo(() => new Set(blockedDates), [blockedDates]);

  const months = useMemo(() => {
    const first = new Date(viewMonth.year, viewMonth.month, 1);
    const second = new Date(viewMonth.year, viewMonth.month + 1, 1);
    return [
      { year: first.getFullYear(), month: first.getMonth() },
      { year: second.getFullYear(), month: second.getMonth() },
    ];
  }, [viewMonth]);

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn).getTime();
    const end = new Date(checkOut).getTime();
    if (Number.isNaN(start) || Number.isNaN(end) || end <= start) return 0;
    return Math.round((end - start) / (1000 * 60 * 60 * 24));
  }, [checkIn, checkOut]);

  const canGoPrev =
    viewMonth.year > todayYear ||
    (viewMonth.year === todayYear && viewMonth.month > todayMonth);

  const shiftMonth = (delta: number) => {
    const next = new Date(viewMonth.year, viewMonth.month + delta, 1);
    if (
      next.getFullYear() < todayYear ||
      (next.getFullYear() === todayYear && next.getMonth() < todayMonth)
    ) {
      return;
    }
    setViewMonth({ year: next.getFullYear(), month: next.getMonth() });
  };

  const handleDayClick = (iso: string) => {
    if (iso < todayIso || blockedSet.has(iso)) return;
    if (!checkIn || (checkIn && checkOut) || iso <= checkIn) {
      onDatesChange(iso, '');
      return;
    }
    const diffDays = Math.round(
      (new Date(iso).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24),
    );
    if (diffDays < minNights || diffDays > maxNights) {
      onDatesChange(iso, '');
      return;
    }
    const hasBlockedInside = blockedDates.some((b) => b > checkIn && b < iso);
    if (hasBlockedInside) {
      onDatesChange(iso, '');
      return;
    }
    onDatesChange(checkIn, iso);
  };

  const heading =
    nights > 0
      ? `${nights} ${nights === 1 ? 'night' : 'nights'} in ${city}`
      : checkIn
        ? 'Select checkout date'
        : 'Select check-in date';

  const subtitle =
    nights > 0
      ? `${formatDisplayDate(checkIn)} - ${formatDisplayDate(checkOut)}`
      : minNights > 1
        ? `Minimum stay: ${minNights} nights`
        : 'Add your travel dates for exact pricing';

  return (
    <section className="pt-8 border-t border-neutral-200 space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-neutral-900">{heading}</h2>
        <p className="text-sm text-neutral-500 mt-1">{subtitle}</p>
      </div>

      <div className="relative">
        <div className="flex items-center justify-between mb-4">
          <button
            type="button"
            disabled={!canGoPrev}
            onClick={() => shiftMonth(-1)}
            aria-label="Previous month"
            className="w-9 h-9 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-700 disabled:opacity-30 cursor-pointer disabled:cursor-default"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => shiftMonth(1)}
            aria-label="Next month"
            className="w-9 h-9 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-700 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {months.map(({ year, month }) => {
            const label = new Date(year, month, 1).toLocaleDateString('en-US', {
              month: 'long',
              year: 'numeric',
            });
            const cells = getMonthGrid(year, month);
            return (
              <div key={`${year}-${month}`} className="space-y-3">
                <h3 className="text-center text-sm font-semibold text-neutral-900 -mt-10 mb-4 pointer-events-none">
                  {label}
                </h3>
                <div className="grid grid-cols-7 text-center text-xs font-medium text-neutral-500">
                  {WEEKDAYS.map((d, i) => (
                    <span key={`${d}-${i}`} className="py-1.5">
                      {d}
                    </span>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-y-1 text-center">
                  {cells.map((iso, idx) => {
                    if (!iso) return <span key={`empty-${idx}`} className="h-10" />;
                    const isDisabled = iso < todayIso || blockedSet.has(iso);
                    const isStart = iso === checkIn;
                    const isEnd = iso === checkOut;
                    const isSelected = isStart || isEnd;
                    const inRange =
                      Boolean(checkIn && checkOut) && iso > checkIn && iso < checkOut;

                    return (
                      <div
                        key={iso}
                        className={`h-10 flex items-center justify-center ${
                          inRange
                            ? 'bg-neutral-100'
                            : isStart && checkOut
                              ? 'bg-gradient-to-r from-transparent via-neutral-100 to-neutral-100'
                              : isEnd && checkIn
                                ? 'bg-gradient-to-l from-transparent via-neutral-100 to-neutral-100'
                                : ''
                        }`}
                      >
                        <button
                          type="button"
                          disabled={isDisabled}
                          onClick={() => handleDayClick(iso)}
                          aria-label={iso}
                          aria-pressed={isSelected}
                          className={`w-10 h-10 rounded-full text-xs font-medium transition-colors ${
                            isDisabled
                              ? 'text-neutral-300 line-through cursor-not-allowed'
                              : isSelected
                                ? 'bg-neutral-900 text-white font-semibold cursor-pointer'
                                : 'text-neutral-900 hover:border hover:border-neutral-900 cursor-pointer'
                          }`}
                        >
                          {Number(iso.slice(8, 10))}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between pt-2">
        <span className="text-xs text-neutral-500">
          {blockedDates.length === 0
            ? 'All upcoming dates currently available'
            : `${blockedDates.length} unavailable dates marked`}
        </span>
        {(checkIn || checkOut) && (
          <button
            type="button"
            onClick={() => onDatesChange('', '')}
            className="text-xs font-semibold text-neutral-900 underline cursor-pointer hover:text-neutral-700"
          >
            Clear dates
          </button>
        )}
      </div>
    </section>
  );
};
