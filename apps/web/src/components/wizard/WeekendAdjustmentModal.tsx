'use client';

import React, { useState } from 'react';
import { X, HelpCircle } from 'lucide-react';
import { showAppAlert } from '@/components/common/AppDialogProvider';

interface WeekendAdjustmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  basePrice: number;
  currentRate: number;
  onSaveRate: (newRate: number) => void;
  onOpenSimilarModal: () => void;
}

/**
 * Weekend Adjustment Popup (Image 5 Parity)
 * Range slider control to configure weekend surge pricing.
 */
export const WeekendAdjustmentModal: React.FC<WeekendAdjustmentModalProps> = ({
  isOpen,
  onClose,
  basePrice,
  currentRate,
  onSaveRate,
  onOpenSimilarModal,
}) => {
  const [rate, setRate] = useState<number>(currentRate || 10);

  if (!isOpen) return null;

  const weekendPrice = Math.round(basePrice * (1 + rate / 100));

  const handleDone = () => {
    onSaveRate(rate);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-[32px] max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-neutral-100 flex flex-col relative animate-scale-up">
        {/* Top Header Bar (Image 5 Parity) */}
        <div className="flex items-center justify-between pb-2">
          <button
            type="button"
            onClick={() =>
              void showAppAlert({
                variant: 'info',
                title: 'Weekend adjustment',
                message:
                  'Weekend adjustment increases your nightly rate for Friday and Saturday reservations.',
              })
            }
            aria-label="Weekend rate help"
            className="w-8 h-8 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-700 hover:bg-neutral-100 transition-colors cursor-pointer"
          >
            <HelpCircle className="w-4 h-4" />
          </button>

          <h3 className="text-base sm:text-lg font-bold text-neutral-900">Weekend adjustment</h3>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close weekend adjustment popup"
            className="w-8 h-8 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-600 hover:text-black transition-colors cursor-pointer"
          >
            <X className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

        {/* Center Percentage Display with vertical line (Image 5 Parity) */}
        <div className="my-8 sm:my-10 flex flex-col items-center justify-center">
          <div className="flex items-center justify-center gap-1.5 select-none">
            <span className="text-5xl sm:text-6xl font-extrabold text-neutral-900 tracking-tight">
              +{rate}%
            </span>
            <div className="w-[3px] h-12 bg-neutral-900 ml-1 rounded-full animate-pulse" />
          </div>

          <span className="text-xs sm:text-sm text-neutral-500 font-normal mt-3">
            ₹{weekendPrice.toLocaleString('en-IN')} for Fri and Sat
          </span>

          {/* Clean Range Slider (Image 5 Parity) */}
          <div className="w-full max-w-sm mt-8 px-2">
            <input
              type="range"
              min="0"
              max="50"
              step="1"
              value={rate}
              onChange={(e) => setRate(parseInt(e.target.value, 10) || 0)}
              className="w-full h-2 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-neutral-900"
            />
            <div className="flex justify-between text-[11px] text-neutral-400 font-medium mt-2">
              <span>0%</span>
              <span>+25%</span>
              <span>+50%</span>
            </div>
          </div>
        </div>

        {/* Modal Bottom Bar (Image 5 Parity) */}
        <div className="pt-4 border-t border-neutral-100 flex items-center justify-between mt-auto">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenSimilarModal();
            }}
            className="text-xs sm:text-sm font-semibold text-neutral-900 underline hover:text-neutral-700 cursor-pointer"
          >
            Show similar listings
          </button>

          <button
            type="button"
            onClick={handleDone}
            className="px-6 py-2.5 rounded-xl bg-neutral-900 hover:bg-black text-white text-sm font-semibold transition-all cursor-pointer shadow-sm hover:shadow"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
