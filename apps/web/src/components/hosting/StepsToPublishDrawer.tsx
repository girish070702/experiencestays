'use client';

import React from 'react';
import { X, Check } from 'lucide-react';

interface StepsToPublishDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  listingTitle: string;
  isPhoneConfirmed: boolean;
  isIdentityVerified: boolean;
  onStartPhoneConfirmation: () => void;
  onStartIdentityVerification: () => void;
}

/**
 * Steps to Publish Right-Side Sliding Drawer (Images 1 & 3 Parity)
 */
export const StepsToPublishDrawer: React.FC<StepsToPublishDrawerProps> = ({
  isOpen,
  onClose,
  listingTitle,
  isPhoneConfirmed,
  isIdentityVerified,
  onStartPhoneConfirmation,
  onStartIdentityVerification,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      {/* Dimmed backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-2xs transition-opacity animate-fade-in"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10 pointer-events-none">
        <div className="w-screen max-w-[365px] sm:max-w-[375px] pointer-events-auto bg-white shadow-2xl flex flex-col rounded-l-[28px] sm:rounded-l-[32px] overflow-hidden animate-slide-left">
          {/* Header (Image 8 Parity) */}
          <div className="px-5 py-4 border-b border-neutral-100 flex items-center justify-between">
            <div className="flex-1 text-center pr-2">
              <h3 className="text-[15px] font-bold text-neutral-900 tracking-tight">
                Steps to publish
              </h3>
              <p className="text-xs text-neutral-500 font-normal mt-0.5 truncate max-w-[260px] mx-auto">
                {listingTitle}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="p-1.5 -mr-1 rounded-full hover:bg-neutral-100 text-neutral-700 transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4 stroke-[2.2]" />
            </button>
          </div>

          {/* Drawer Body with Cards (Image 8 Parity) */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            {/* If Phone is NOT confirmed yet: Show Image 8 layout */}
            {!isPhoneConfirmed ? (
              <>
                {/* 1. Phone number confirmation card (Image 8 Parity) */}
                <div className="rounded-3xl border border-neutral-200 p-4 bg-white shadow-2xs">
                  <div className="flex items-center justify-between mb-3.5 px-0.5">
                    <span className="text-[13px] font-semibold text-neutral-900">
                      Phone number confirmation
                    </span>
                    <span className="text-xs text-neutral-500 font-normal">Not started</span>
                  </div>

                  {/* Inner card with vintage 3D telephone illustration (Image 8 Parity) */}
                  <div className="rounded-2xl bg-[#F7F7F7] p-5 flex flex-col items-center text-center">
                    {/* Realistic 3D Tan Vintage Telephone Illustration matching Image 8 */}
                    <div className="w-28 h-24 mb-2 flex items-center justify-center">
                      <svg viewBox="0 0 120 90" className="w-24 h-auto drop-shadow-md select-none" aria-hidden="true">
                        <defs>
                          <radialGradient id="bodyGrad" cx="40%" cy="30%" r="70%">
                            <stop offset="0%" stopColor="#F5EFE6" />
                            <stop offset="60%" stopColor="#DFCBB4" />
                            <stop offset="100%" stopColor="#C2AC93" />
                          </radialGradient>
                          <linearGradient id="receiverGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#EDE3D5" />
                            <stop offset="50%" stopColor="#D5C0A8" />
                            <stop offset="100%" stopColor="#B39B81" />
                          </linearGradient>
                          <filter id="shadow" x="-10%" y="-10%" width="130%" height="130%">
                            <feDropShadow dx="0" dy="4" stdDeviation="3" floodOpacity="0.18" />
                          </filter>
                        </defs>

                        {/* Coiled telephone cord shadow */}
                        <path
                          d="M86 64 C96 66 100 74 92 80 C84 84 96 86 102 82"
                          fill="none"
                          stroke="#A89278"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />

                        {/* Telephone base body */}
                        <path
                          d="M26 62 L38 32 C39 30 42 29 45 29 L75 29 C78 29 81 30 82 32 L94 62 C96 68 91 73 84 73 L36 73 C29 73 24 68 26 62 Z"
                          fill="url(#bodyGrad)"
                          filter="url(#shadow)"
                        />

                        {/* Push Button / Rotary Keypad Grid */}
                        <rect x="44" y="38" width="32" height="24" rx="4" fill="#EAE0D2" stroke="#C9B49C" strokeWidth="1" />
                        {/* 9 Keypad Buttons */}
                        <circle cx="50" cy="44" r="2.2" fill="#8C7A68" />
                        <circle cx="60" cy="44" r="2.2" fill="#8C7A68" />
                        <circle cx="70" cy="44" r="2.2" fill="#8C7A68" />
                        <circle cx="50" cy="50" r="2.2" fill="#8C7A68" />
                        <circle cx="60" cy="50" r="2.2" fill="#8C7A68" />
                        <circle cx="70" cy="50" r="2.2" fill="#8C7A68" />
                        <circle cx="50" cy="56" r="2.2" fill="#8C7A68" />
                        <circle cx="60" cy="56" r="2.2" fill="#8C7A68" />
                        <circle cx="70" cy="56" r="2.2" fill="#8C7A68" />

                        {/* Handset Receiver Cradle Cups */}
                        <ellipse cx="38" cy="27" rx="6" ry="3" fill="#BFAF9B" />
                        <ellipse cx="82" cy="27" rx="6" ry="3" fill="#BFAF9B" />

                        {/* Handset Receiver */}
                        <g filter="url(#shadow)">
                          {/* Left earpiece */}
                          <ellipse cx="28" cy="23" rx="10" ry="7" fill="url(#receiverGrad)" />
                          {/* Right mouthpiece */}
                          <ellipse cx="92" cy="23" rx="10" ry="7" fill="url(#receiverGrad)" />
                          {/* Center handle bar */}
                          <path
                            d="M32 23 C42 16 78 16 88 23 C85 27 75 24 60 24 C45 24 35 27 32 23 Z"
                            fill="url(#receiverGrad)"
                          />
                        </g>
                      </svg>
                    </div>

                    <h4 className="text-lg font-bold text-neutral-900 tracking-tight mb-1">
                      Confirm your phone number
                    </h4>
                    <p className="text-xs text-neutral-500 leading-relaxed mb-4 max-w-[230px]">
                      Provide the number where we can send important notifications.
                    </p>

                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onStartPhoneConfirmation();
                      }}
                      className="px-5 py-2.5 rounded-full bg-[#222222] hover:bg-black text-white text-xs font-semibold transition-all shadow-sm cursor-pointer"
                    >
                      Confirm phone number
                    </button>
                  </div>
                </div>

                {/* 2. Date of birth confirmation (Completed) */}
                <div className="rounded-2xl border border-neutral-200 p-4 bg-white shadow-2xs flex items-center justify-between">
                  <div>
                    <h4 className="text-[13px] font-semibold text-neutral-900">
                      Date of birth confirmation
                    </h4>
                    <span className="text-xs text-neutral-500 font-normal">Completed</span>
                  </div>
                  <div className="w-5 h-5 rounded-full bg-[#008A05] text-white flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                </div>
              </>
            ) : (
              /* If Phone IS confirmed: Show Identity verification active */
              <>
                {/* 1. Identity verification card (Image 8 Parity) */}
                <div className="rounded-3xl border border-neutral-200 p-4 bg-white shadow-2xs">
                  <div className="flex items-center justify-between mb-3.5 px-0.5">
                    <span className="text-[13px] font-semibold text-neutral-900">
                      Identity verification
                    </span>
                    <span className="text-xs text-neutral-500 font-normal">
                      {isIdentityVerified ? 'Completed' : 'Not started'}
                    </span>
                  </div>

                  {!isIdentityVerified ? (
                    /* Inner card with 3D Shield character */
                    <div className="rounded-2xl bg-[#F7F7F7] p-5 flex flex-col items-center text-center">
                      {/* Character holding shield vector */}
                      <div className="w-24 h-24 mb-2 flex items-center justify-center">
                        <svg viewBox="0 0 100 100" className="w-20 h-auto" aria-hidden="true">
                          {/* Character head */}
                          <circle cx="50" cy="22" r="9" fill="#E28B6A" />
                          {/* Hair */}
                          <path d="M42 22 C42 12 58 12 58 22 C58 25 55 26 50 26 C45 26 42 25 42 22 Z" fill="#994D2B" />
                          {/* Body */}
                          <rect x="44" y="32" width="12" height="24" rx="4" fill="#C53D58" />
                          {/* Legs */}
                          <rect x="42" y="56" width="6" height="26" rx="2" fill="#758A46" />
                          <rect x="52" y="56" width="6" height="26" rx="2" fill="#758A46" />
                          {/* Shoes */}
                          <rect x="40" y="80" width="9" height="5" rx="2.5" fill="#E8DEC8" />
                          <rect x="51" y="80" width="9" height="5" rx="2.5" fill="#E8DEC8" />
                          {/* Red Shield held in front */}
                          <path
                            d="M50 32 C62 32 66 38 66 48 C66 60 50 68 50 68 C50 68 34 60 34 48 C34 38 38 32 50 32 Z"
                            fill="#E31C5F"
                            stroke="#FFFFFF"
                            strokeWidth="2"
                          />
                          {/* White Check inside shield */}
                          <path
                            d="M44 48 L48 52 L56 44"
                            fill="none"
                            stroke="#FFFFFF"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>

                      <h4 className="text-lg font-bold text-neutral-900 tracking-tight mb-1">
                        Verify your identity
                      </h4>
                      <p className="text-xs text-neutral-500 leading-relaxed mb-4 max-w-[230px]">
                        We&apos;ll gather some information to help confirm you&apos;re you.
                      </p>

                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onStartIdentityVerification();
                        }}
                        className="px-5 py-2.5 rounded-full bg-[#222222] hover:bg-black text-white text-xs font-semibold transition-all shadow-sm cursor-pointer"
                      >
                        Get started
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between p-2">
                      <span className="text-xs text-neutral-600">Identity successfully verified</span>
                      <div className="w-5 h-5 rounded-full bg-[#008A05] text-white flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                    </div>
                  )}
                </div>

                {/* 2. Phone number confirmation (Completed) */}
                <div className="rounded-2xl border border-neutral-200 p-4 bg-white shadow-2xs flex items-center justify-between">
                  <div>
                    <h4 className="text-[13px] font-semibold text-neutral-900">
                      Phone number confirmation
                    </h4>
                    <span className="text-xs text-neutral-500 font-normal">Completed</span>
                  </div>
                  <div className="w-5 h-5 rounded-full bg-[#008A05] text-white flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                </div>

                {/* 3. Date of birth confirmation (Completed) */}
                <div className="rounded-2xl border border-neutral-200 p-4 bg-white shadow-2xs flex items-center justify-between">
                  <div>
                    <h4 className="text-[13px] font-semibold text-neutral-900">
                      Date of birth confirmation
                    </h4>
                    <span className="text-xs text-neutral-500 font-normal">Completed</span>
                  </div>
                  <div className="w-5 h-5 rounded-full bg-[#008A05] text-white flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
