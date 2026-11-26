'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, CheckCircle, Home, Mail, Clock, ArrowRight } from 'lucide-react';

interface CelebrationModalProps {
  isOpen: boolean;
  applicantName: string;
  applicationNumber: string;
  propertyTitle: string;
  applicantEmail: string;
}

export const CelebrationModal: React.FC<CelebrationModalProps> = ({
  isOpen,
  applicantName,
  applicationNumber,
  propertyTitle,
  applicantEmail,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-10 shadow-2xl border border-neutral-100 flex flex-col items-center text-center relative overflow-hidden transform transition-all animate-scale-up">
        {/* Decorative Top Ambient Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-2 bg-gradient-to-r from-rose-500 via-amber-400 to-emerald-500 rounded-b-full" />

        {/* Celebratory Icon with radiant sparkles */}
        <div className="relative mb-6">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-white flex items-center justify-center shadow-lg shadow-emerald-500/30">
            <CheckCircle className="w-10 h-10" />
          </div>
          <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-amber-400 text-neutral-900 flex items-center justify-center shadow animate-bounce">
            <Sparkles className="w-4 h-4" />
          </div>
        </div>

        {/* Main Heading */}
        <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
          Thank You, {applicantName || 'Host'}!
        </h2>

        {/* Refined and Warm Confirmation Copy */}
        <div className="mt-4 text-sm sm:text-base text-neutral-600 leading-relaxed space-y-3">
          <p className="font-medium text-neutral-800">
            Your listing for <span className="font-semibold text-neutral-900">&ldquo;{propertyTitle || 'Your Property'}&rdquo;</span> has been successfully submitted!
          </p>
          <p className="text-neutral-500 text-xs sm:text-sm">
            Thank you for submitting your listing. Our team will review your application and send your approval update soon to your email address at{' '}
            <span className="font-semibold text-neutral-800">{applicantEmail}</span>.
          </p>
        </div>

        {/* Application Details Card */}
        <div className="mt-6 w-full rounded-2xl bg-neutral-50 border border-neutral-200/80 p-4 text-left space-y-2 text-xs sm:text-sm">
          <div className="flex items-center justify-between py-1 border-b border-neutral-200/50">
            <span className="text-neutral-500">Application Number</span>
            <span className="font-mono font-bold text-neutral-900">{applicationNumber || 'EXP-20261126-0042'}</span>
          </div>

          <div className="flex items-center justify-between py-1 border-b border-neutral-200/50">
            <span className="text-neutral-500 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-amber-500" />
              <span>Review Time</span>
            </span>
            <span className="font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200 text-xs">
              24 &ndash; 48 Hours
            </span>
          </div>

          <div className="flex items-center justify-between py-1">
            <span className="text-neutral-500 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-neutral-500" />
              <span>Updates Sent To</span>
            </span>
            <span className="font-medium text-neutral-800 truncate max-w-[200px]">{applicantEmail}</span>
          </div>
        </div>

        {/* Action Button: Return to Home */}
        <div className="mt-8 w-full">
          <Link
            href="/"
            className="w-full py-4 rounded-xl bg-neutral-900 text-white font-bold text-sm hover:bg-black transition-all hover:scale-[1.02] active:scale-[0.98] shadow-md flex items-center justify-center gap-2 touch-target"
          >
            <Home className="w-4 h-4" />
            <span>Back to Homepage</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>
      </div>
    </div>
  );
};
