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
  const progressPercent = Math.min(100, Math.round((currentStep / totalSteps) * 100));

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-neutral-200">
      {/* Animated continuous bottom progress bar line */}
      <div className="w-full h-1 bg-neutral-100">
        <div
          className="h-full bg-neutral-900 transition-all duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-10 h-20 flex items-center justify-between">
        {/* Back Button */}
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
