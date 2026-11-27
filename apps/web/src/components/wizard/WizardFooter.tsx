'use client';

import React from 'react';
import { Loader2 } from 'lucide-react';

interface WizardFooterProps {
  currentStep: number;
  totalSteps: number;
  onBack: () => void;
  onNext: () => void;
  isNextDisabled?: boolean;
  isSubmitting?: boolean;
  isLastStep?: boolean;
}

export const WizardFooter: React.FC<WizardFooterProps> = ({
  currentStep,
  totalSteps,
  onBack,
  onNext,
  isNextDisabled = false,
  isSubmitting = false,
  isLastStep = false,
}) => {
  // 3-Phase segmented progress matching Airbnb (Image 1 & 2 Parity)
  // Phase 1 (About your place): Steps 2-7
  const segment1Progress =
    currentStep < 2
      ? 0
      : currentStep === 2
      ? 0
      : currentStep <= 7
      ? Math.min(100, Math.round(((currentStep - 2) / 5) * 100))
      : 100;

  // Phase 2 (Stand out): Steps 8-13 (Step 8 is the Video Intro)
  const segment2Progress =
    currentStep < 8
      ? 0
      : currentStep === 8
      ? 0
      : currentStep <= 13
      ? Math.min(100, Math.round(((currentStep - 8) / 5) * 100))
      : 100;

  // Phase 3 (Publish): Steps 14-19
  const segment3Progress =
    currentStep < 14
      ? 0
      : currentStep === 14
      ? 0
      : Math.min(100, Math.round(((currentStep - 14) / 5) * 100));

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-30 bg-white">
      {/* 3-Segment Progress Bar (Airbnb Parity matching Image 1 & 2) */}
      <div className="w-full flex items-center gap-2 px-6 sm:px-10 pt-2 bg-white">
        <div className="flex-1 h-1 bg-neutral-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-neutral-900 transition-all duration-300 ease-out"
            style={{ width: `${segment1Progress}%` }}
          />
        </div>
        <div className="flex-1 h-1 bg-neutral-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-neutral-900 transition-all duration-300 ease-out"
            style={{ width: `${segment2Progress}%` }}
          />
        </div>
        <div className="flex-1 h-1 bg-neutral-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-neutral-900 transition-all duration-300 ease-out"
            style={{ width: `${segment3Progress}%` }}
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-10 h-20 flex items-center justify-between">
        {/* Back Button: Hidden on Step 2 intro to match Image 1; visible from Step 3 (Image 2) onwards */}
        {currentStep === 2 ? (
          <div />
        ) : (
          <button
            type="button"
            onClick={onBack}
            disabled={currentStep === 1 || isSubmitting}
            className={`text-sm font-semibold underline underline-offset-4 px-4 py-2 rounded-lg transition-colors touch-target ${
              currentStep === 1 || isSubmitting
                ? 'text-neutral-300 cursor-not-allowed no-underline'
                : 'text-neutral-900 hover:text-black hover:bg-neutral-100'
            }`}
          >
            Back
          </button>
        )}

        {/* Action Button: "Next" or strictly "Submit Listing" on last step */}
        <button
          type="button"
          onClick={onNext}
          disabled={isNextDisabled || isSubmitting}
          className={`min-w-[120px] px-7 py-3 rounded-xl font-bold text-sm shadow-sm transition-all flex items-center justify-center gap-2 touch-target ${
            isNextDisabled || isSubmitting
              ? 'bg-neutral-200 text-neutral-400 cursor-not-allowed shadow-none'
              : isLastStep
              ? 'bg-rose-600 hover:bg-rose-700 text-white hover:scale-[1.02] active:scale-[0.98]'
              : 'bg-neutral-900 hover:bg-black text-white hover:scale-[1.02] active:scale-[0.98]'
          }`}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-white" />
              <span>Submitting...</span>
            </>
          ) : isLastStep ? (
            <span>Submit Listing</span>
          ) : (
            <span>Next</span>
          )}
        </button>
      </div>
    </footer>
  );
};
