'use client';

import React, { useEffect } from 'react';
import { Clock, MessageSquare, X } from 'lucide-react';
import { BookingSettingMode } from './booking-settings.types';

interface BookingConfirmModalProps {
  pendingMode: BookingSettingMode | null;
  isSaving: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export const BookingConfirmModal: React.FC<BookingConfirmModalProps> = ({
  pendingMode,
  isSaving,
  onCancel,
  onConfirm,
}) => {
  useEffect(() => {
    if (!pendingMode) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isSaving) onCancel();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [pendingMode, isSaving, onCancel]);

  if (!pendingMode) return null;

  const isTrackRecord = pendingMode === 'INSTANT_TRACK_RECORD';

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-2xs animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget && !isSaving) onCancel();
      }}
    >
      <div className="w-full max-w-md rounded-3xl bg-white border border-neutral-200 shadow-2xl p-6 text-left relative animate-scale-up">
        <button
          type="button"
          disabled={isSaving}
          onClick={onCancel}
          aria-label="Close confirmation modal"
          className="w-10 h-10 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-600 hover:text-neutral-900 transition-colors cursor-pointer ml-auto"
        >
          <X className="w-4 h-4" />
        </button>

        <h3 className="text-2xl font-semibold text-neutral-900 tracking-tight -mt-2 pr-8">
          {isTrackRecord ? 'Update Instant Book?' : 'Turn off Instant Book?'}
        </h3>
        <p className="text-sm text-neutral-500 mt-2">
          {isTrackRecord
            ? 'To book your place, guests will be required to have a good track record.'
            : 'Guests will need to send a booking request before confirming.'}
        </p>

        <div className="mt-6 space-y-5">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-neutral-100 flex items-center justify-center text-neutral-700 shrink-0">
              <MessageSquare className="w-5 h-5" strokeWidth={1.7} />
            </div>
            <div>
              <p className="text-sm font-semibold text-neutral-900">
                {isTrackRecord
                  ? 'Some booking requests will need your approval'
                  : 'Every booking request will need your approval'}
              </p>
              <p className="text-xs text-neutral-500 mt-0.5 leading-relaxed">
                {isTrackRecord
                  ? "Certain guests won't be able to book your place automatically."
                  : 'Guests cannot book automatically without your manual approval.'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-neutral-100 flex items-center justify-center text-neutral-700 shrink-0">
              <Clock className="w-5 h-5" strokeWidth={1.7} />
            </div>
            <div>
              <p className="text-sm font-semibold text-neutral-900">
                You&apos;ll need to respond to requests quickly
              </p>
              <p className="text-xs text-neutral-500 mt-0.5 leading-relaxed">
                Booking requests time out after 24 hours.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-7 pt-4 border-t border-neutral-100 flex items-center justify-between">
          <button
            type="button"
            disabled={isSaving}
            onClick={onCancel}
            className="min-h-[44px] px-3 text-sm font-semibold text-neutral-900 hover:underline cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={isSaving}
            onClick={onConfirm}
            className="min-h-[44px] px-6 rounded-xl bg-neutral-900 hover:bg-black text-white text-sm font-semibold cursor-pointer transition-colors disabled:opacity-50"
          >
            {isSaving ? 'Updating...' : 'Update'}
          </button>
        </div>
      </div>
    </div>
  );
};
