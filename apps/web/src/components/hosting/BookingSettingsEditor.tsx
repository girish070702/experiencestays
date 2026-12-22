'use client';

import React, { useEffect, useState } from 'react';
import { ArrowLeft, ChevronRight, HelpCircle, Sparkles } from 'lucide-react';
import { showAppAlert } from '@/components/common/AppDialogProvider';
import {
  BOOKING_SETTING_OPTIONS,
  BookingSettingMode,
  MAX_PRE_BOOKING_MESSAGE_LEN,
  requiresConfirmationModal,
} from './booking-settings.types';
import { BookingConfirmModal } from './BookingConfirmModal';

interface BookingSettingsEditorProps {
  savedMode: BookingSettingMode;
  savedPreBookingMessage: string;
  instantBookEnabled: boolean;
  isEditingMessage: boolean;
  onToggleEditMessage: (editing: boolean) => void;
  onSaveBookingSettings: (payload: {
    bookingType?: BookingSettingMode;
    preBookingMessage?: string;
  }) => Promise<boolean>;
}

export const BookingSettingsEditor: React.FC<BookingSettingsEditorProps> = ({
  savedMode,
  savedPreBookingMessage,
  instantBookEnabled,
  isEditingMessage,
  onToggleEditMessage,
  onSaveBookingSettings,
}) => {
  const [selectedMode, setSelectedMode] = useState<BookingSettingMode>(savedMode);
  const [pendingConfirmMode, setPendingConfirmMode] = useState<BookingSettingMode | null>(null);
  const [draftMessage, setDraftMessage] = useState<string>(savedPreBookingMessage);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setSelectedMode(savedMode);
  }, [savedMode]);

  useEffect(() => {
    setDraftMessage(savedPreBookingMessage);
  }, [savedPreBookingMessage]);

  const handleModeCardClick = (targetMode: BookingSettingMode) => {
    if (requiresConfirmationModal(savedMode, targetMode)) {
      setPendingConfirmMode(targetMode);
      return;
    }
    setSelectedMode(targetMode);
  };

  const handleConfirmModalUpdate = async () => {
    if (!pendingConfirmMode || isSaving) return;
    setIsSaving(true);
    try {
      const ok = await onSaveBookingSettings({ bookingType: pendingConfirmMode });
      if (ok) {
        setSelectedMode(pendingConfirmMode);
        setPendingConfirmMode(null);
      }
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveSelectedMode = async () => {
    if (selectedMode === savedMode || isSaving) return;
    setIsSaving(true);
    try {
      await onSaveBookingSettings({ bookingType: selectedMode });
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveMessage = async () => {
    if (isSaving || draftMessage.length > MAX_PRE_BOOKING_MESSAGE_LEN) return;
    if (draftMessage.trim() === savedPreBookingMessage.trim()) return;
    setIsSaving(true);
    try {
      const ok = await onSaveBookingSettings({ preBookingMessage: draftMessage });
      if (ok) {
        onToggleEditMessage(false);
      }
    } finally {
      setIsSaving(false);
    }
  };

  const visibleOptions = instantBookEnabled
    ? BOOKING_SETTING_OPTIONS
    : BOOKING_SETTING_OPTIONS.filter((opt) => opt.mode === 'MANUAL_REVIEW');
  const displaySelectedMode: BookingSettingMode = instantBookEnabled ? selectedMode : 'MANUAL_REVIEW';

  const renderSettingsList = () => (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-semibold text-neutral-900 tracking-tight">
            Booking settings
          </h2>
          <p className="text-sm text-neutral-500 mt-1.5">
            {instantBookEnabled
              ? 'Use Instant Book to accept bookings automatically. Or, you can review each request in advance.'
              : 'Instant Book is currently turned off portal-wide by Super Admin. All booking requests require your approval.'}
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            void showAppAlert({
              variant: 'info',
              title: 'How booking settings work',
              message: instantBookEnabled
                ? 'Instant Book confirms eligible reservations automatically. Request-to-Book lets you review each request within a 24-hour response window before confirming.'
                : 'Super Admin has currently disabled Instant Book portal-wide, so only manual booking request approval is active.',
            })
          }
          aria-label="Booking settings help"
          className="w-10 h-10 rounded-full border border-neutral-200 hover:bg-neutral-100 flex items-center justify-center text-neutral-700 shrink-0 cursor-pointer"
        >
          <HelpCircle className="w-4 h-4" />
        </button>
      </div>

      <div className="pt-2 space-y-3">
        {visibleOptions.map((opt) => {
          const isSelected = displaySelectedMode === opt.mode;
          return (
            <div
              key={opt.mode}
              role="radio"
              aria-checked={isSelected}
              tabIndex={0}
              onClick={() => handleModeCardClick(opt.mode)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleModeCardClick(opt.mode);
                }
              }}
              className={`rounded-2xl bg-white p-5 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 ${
                isSelected
                  ? 'border-2 border-neutral-900'
                  : 'border border-neutral-200 hover:border-neutral-400'
              }`}
            >
              <p className="text-sm sm:text-base font-semibold text-neutral-900">{opt.title}</p>
              <p className="text-xs sm:text-sm text-neutral-500 mt-1 leading-relaxed">
                {opt.description}{' '}
                {opt.hasLearnMore && (
                  <button
                    type="button"
                    onKeyDown={(e) => e.stopPropagation()}
                    onClick={(e) => {
                      e.stopPropagation();
                      void showAppAlert({
                        variant: 'info',
                        title: 'Good track record criteria',
                        message:
                          'Guests must have verified contact details, at least one completed Experience Stays reservation, and zero unresolved safety or policy incidents.',
                      });
                    }}
                    className="text-neutral-900 underline font-medium hover:text-black cursor-pointer"
                  >
                    Learn more
                  </button>
                )}
              </p>
              {opt.highlightNote && isSelected && (
                <div className="mt-3.5 rounded-xl bg-neutral-100 px-3.5 py-2.5 flex items-center gap-2.5 text-xs sm:text-sm text-neutral-800 font-medium">
                  <Sparkles className="w-4 h-4 text-neutral-700 shrink-0" />
                  <span>{opt.highlightNote}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="pt-2 border-t border-neutral-200">
        <button
          type="button"
          onClick={() => onToggleEditMessage(true)}
          className={`w-full rounded-2xl px-3 py-4 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer min-h-[56px] ${
            isEditingMessage ? 'bg-neutral-100' : 'hover:bg-neutral-50'
          }`}
        >
          <div className="min-w-0">
            <p className="text-sm sm:text-base font-medium text-neutral-900">
              {savedPreBookingMessage ? 'Pre-booking message' : 'Add a custom message'}
            </p>
            <p className="text-xs sm:text-sm text-neutral-500 mt-0.5 truncate">
              {savedPreBookingMessage || 'Guests must read this before booking.'}
            </p>
          </div>
          <ChevronRight className="w-4 h-4 text-neutral-700 shrink-0" />
        </button>
      </div>
    </div>
  );

  // Mode A — Overview (Image 1)
  if (!isEditingMessage) {
    return (
      <div className="max-w-2xl flex flex-col min-h-[calc(100vh-8rem)]">
        <div className="flex-1">{renderSettingsList()}</div>

        <div className="sticky bottom-0 bg-white border-t border-neutral-200 pt-4 pb-2 mt-8 flex justify-end">
          <button
            type="button"
            disabled={selectedMode === savedMode || isSaving}
            onClick={handleSaveSelectedMode}
            className="min-h-[44px] px-6 rounded-xl bg-neutral-900 hover:bg-black text-white text-sm font-semibold disabled:bg-neutral-200 disabled:text-neutral-400 disabled:cursor-not-allowed cursor-pointer transition-colors"
          >
            {isSaving ? 'Saving...' : 'Save'}
          </button>
        </div>

        <BookingConfirmModal
          pendingMode={pendingConfirmMode}
          isSaving={isSaving}
          onCancel={() => setPendingConfirmMode(null)}
          onConfirm={handleConfirmModalUpdate}
        />
      </div>
    );
  }

  // Mode B — Split View with Pre-booking message (Image 2)
  const msgChanged = draftMessage.trim() !== savedPreBookingMessage.trim();
  const msgTooLong = draftMessage.length > MAX_PRE_BOOKING_MESSAGE_LEN;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 min-h-[calc(100vh-5rem)]">
      {/* Left Column: Back Arrow + Booking settings list */}
      <div className="lg:col-span-6 flex flex-col">
        <div className="flex items-start gap-4">
          <button
            type="button"
            onClick={() => {
              setDraftMessage(savedPreBookingMessage);
              onToggleEditMessage(false);
            }}
            aria-label="Back to listing editor"
            className="w-11 h-11 rounded-full border border-neutral-200 hover:bg-neutral-100 flex items-center justify-center text-neutral-800 shrink-0 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="flex-1 min-w-0">{renderSettingsList()}</div>
        </div>
      </div>

      {/* Right Column: Pre-booking message textarea (Image 2 Parity) */}
      <div className="lg:col-span-6 lg:border-l lg:border-neutral-200 lg:pl-10 flex flex-col">
        <div className="flex-1 flex flex-col">
          <h3 className="text-2xl font-semibold text-neutral-900">Pre-booking message</h3>
          <p className="text-xs font-medium text-neutral-500 mt-4 tabular-nums">
            {draftMessage.length}/{MAX_PRE_BOOKING_MESSAGE_LEN} available
          </p>

          <textarea
            rows={6}
            maxLength={MAX_PRE_BOOKING_MESSAGE_LEN}
            value={draftMessage}
            onChange={(e) =>
              setDraftMessage(e.target.value.slice(0, MAX_PRE_BOOKING_MESSAGE_LEN))
            }
            placeholder="E.g.: Hello! Please let me know a little about your trip and when you plan to check in."
            aria-label="Pre-booking message"
            className="mt-2 w-full rounded-2xl border border-neutral-200 focus:border-neutral-900 bg-white p-4 text-sm sm:text-base text-neutral-900 placeholder:text-neutral-400 focus:outline-none resize-none"
          />
        </div>

        <div className="sticky bottom-0 bg-white border-t border-neutral-200 pt-4 pb-2 mt-6 flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              setDraftMessage(savedPreBookingMessage);
              onToggleEditMessage(false);
            }}
            className="min-h-[44px] px-3 text-sm font-semibold text-neutral-900 hover:underline cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!msgChanged || msgTooLong || isSaving}
            onClick={handleSaveMessage}
            className="min-h-[44px] px-6 rounded-xl bg-neutral-900 hover:bg-black text-white text-sm font-semibold disabled:bg-neutral-200 disabled:text-neutral-400 disabled:cursor-not-allowed cursor-pointer transition-colors"
          >
            {isSaving ? 'Saving...' : 'Save'}
          </button>
        </div>
      </div>

      <BookingConfirmModal
        pendingMode={pendingConfirmMode}
        isSaving={isSaving}
        onCancel={() => setPendingConfirmMode(null)}
        onConfirm={handleConfirmModalUpdate}
      />
    </div>
  );
};
