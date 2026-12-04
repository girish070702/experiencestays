'use client';

import React, { useState } from 'react';
import { X, ChevronDown, ChevronUp, Pencil, HelpCircle } from 'lucide-react';

interface BasePriceModalProps {
  isOpen: boolean;
  onClose: () => void;
  basePrice: number;
  onSavePrice: (newPrice: number) => void;
  onOpenSimilarModal: () => void;
}

/**
 * Base Price Edit Popup (Images 3 & 4 Parity)
 * Real interactive modal for adjusting nightly base price with live fee breakdown.
 */
export const BasePriceModal: React.FC<BasePriceModalProps> = ({
  isOpen,
  onClose,
  basePrice,
  onSavePrice,
  onOpenSimilarModal,
}) => {
  const [priceInput, setPriceInput] = useState<number>(basePrice || 2034);
  const [isBreakdownOpen, setIsBreakdownOpen] = useState<boolean>(false);
  const [isEditing, setIsEditing] = useState<boolean>(false);

  if (!isOpen) return null;

  const hostFee = Math.round(priceInput * 0.155);
  const hostEarn = Math.max(0, priceInput - hostFee);

  const handleDone = () => {
    onSavePrice(priceInput);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-[32px] max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-neutral-100 flex flex-col relative animate-scale-up">
        {/* Top Header Bar (Image 3 Parity) */}
        <div className="flex items-center justify-between pb-2">
          <button
            type="button"
            onClick={() =>
              alert(
                'Base price is the nightly rate guests pay before taxes. You can change it anytime.'
              )
            }
            aria-label="Price help"
            className="w-8 h-8 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-700 hover:bg-neutral-100 transition-colors cursor-pointer"
          >
            <HelpCircle className="w-4 h-4" />
          </button>

          <h3 className="text-base sm:text-lg font-bold text-neutral-900">Base price</h3>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close base price popup"
            className="w-8 h-8 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-600 hover:text-black transition-colors cursor-pointer"
          >
            <X className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

        {/* Center Price Display & Edit Input (Image 3 & 4 Parity) */}
        <div className="my-8 sm:my-10 flex flex-col items-center justify-center">
          <div className="flex items-center justify-center gap-1">
            <span className="text-4xl sm:text-5xl font-extrabold text-neutral-900 select-none">
              ₹
            </span>
            <input
              type="number"
              value={priceInput || ''}
              autoFocus
              onChange={(e) => {
                const val = parseInt(e.target.value, 10);
                setPriceInput(isNaN(val) ? 0 : Math.max(0, val));
              }}
              className="text-4xl sm:text-5xl font-extrabold text-neutral-900 border-b-2 border-neutral-900 focus:outline-none p-0 w-36 sm:w-44 text-center tracking-tight"
            />
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="w-8 h-8 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-400 hover:text-neutral-900 transition-colors ml-1"
            >
              <Pencil className="w-4 h-4" />
            </button>
          </div>

          {/* Fee Breakdown Dropdown Toggle (Image 3 & 4 Parity) */}
          <div className="mt-4 w-full flex flex-col items-center">
            {!isBreakdownOpen ? (
              <button
                type="button"
                onClick={() => setIsBreakdownOpen(true)}
                className="flex items-center gap-1.5 text-sm sm:text-base font-medium text-neutral-800 hover:text-black transition-colors cursor-pointer"
              >
                <span>You earn ₹{hostEarn.toLocaleString('en-IN')}</span>
                <ChevronDown className="w-4 h-4 text-neutral-600" />
              </button>
            ) : (
              <div className="w-full max-w-sm mt-3 animate-fade-in flex flex-col items-center">
                {/* Bordered Card matching Image 4 */}
                <div className="w-full rounded-2xl border border-neutral-300 p-4 sm:p-5 bg-white text-left space-y-3 shadow-sm">
                  <div className="flex items-center justify-between text-sm sm:text-base text-neutral-800 font-normal">
                    <span>Guest price before taxes</span>
                    <span>₹{priceInput.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm sm:text-base text-neutral-800 font-normal">
                    <span>Host service fee</span>
                    <span>-₹{hostFee.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="pt-2 border-t border-neutral-200 flex items-center justify-between text-sm sm:text-base font-semibold text-neutral-900">
                    <span>You earn</span>
                    <span>₹{hostEarn.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsBreakdownOpen(false)}
                  className="mt-3.5 flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-neutral-800 hover:text-black cursor-pointer"
                >
                  <span>Show less</span>
                  <ChevronUp className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Modal Bottom Bar (Image 3 & 4 Parity) */}
        <div className="pt-4 border-t border-neutral-100 flex items-center justify-between mt-auto">
          <button
            type="button"
            onClick={() => {
              handleDone();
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
