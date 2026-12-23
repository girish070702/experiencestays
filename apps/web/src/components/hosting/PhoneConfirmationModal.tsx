'use client';

import React, { useState } from 'react';
import { X, ChevronDown, Check } from 'lucide-react';
import { COUNTRIES } from '@/lib/countries';
import { showAppAlert } from '@/components/common/AppDialogProvider';

interface PhoneConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (confirmedPhone: string, otp: string) => Promise<void> | void;
}

/**
 * Phone Number Confirmation Modal (Image 2 Parity + Real Server OTP Flow)
 */
export const PhoneConfirmationModal: React.FC<PhoneConfirmationModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [step, setStep] = useState<'input' | 'otp'>('input');
  const [countryCode, setCountryCode] = useState<string>('+91');
  const [countryName, setCountryName] = useState<string>('India');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [otp, setOtp] = useState<string>('');
  const [isSending, setIsSending] = useState<boolean>(false);
  const [isVerifying, setIsVerifying] = useState<boolean>(false);
  const [otpError, setOtpError] = useState<string>('');

  if (!isOpen) return null;

  const cleanFullPhone = () => `${countryCode}${phoneNumber.trim()}`.replace(/[\s()-]/g, '');

  const requestServerOtp = async () => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    const res = await fetch(`${apiUrl}/auth/otp-request`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identifier: cleanFullPhone() }),
    });
    if (!res.ok) {
      const json = await res.json().catch(() => null);
      throw new Error(json?.message || 'Could not send verification code.');
    }
  };

  const handleContinue = async () => {
    if (phoneNumber.trim().length < 10) return;
    setIsSending(true);
    setOtpError('');
    try {
      await requestServerOtp();
      setStep('otp');
    } catch (err: any) {
      void showAppAlert({
        variant: 'error',
        title: 'OTP Error',
        message: err?.message || 'Could not send verification code.',
      });
    } finally {
      setIsSending(false);
    }
  };

  const handleVerifyOtp = async () => {
    const trimmedOtp = otp.trim();
    if (!/^\d{6}$/.test(trimmedOtp)) {
      setOtpError('Please enter the 6-digit verification code.');
      return;
    }
    setIsVerifying(true);
    setOtpError('');
    try {
      await onSuccess(`${countryCode} ${phoneNumber.trim()}`, trimmedOtp);
      setStep('input');
      setOtp('');
      onClose();
    } catch (err: any) {
      setOtpError(err?.message || 'Invalid or expired verification code.');
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/40 backdrop-blur-2xs flex items-center justify-center p-4 font-sans animate-fade-in">
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl p-6 sm:p-10 text-left border border-neutral-200">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-5 right-5 p-2 rounded-full hover:bg-neutral-100 text-neutral-700 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5 stroke-[2]" />
        </button>

        {step === 'input' ? (
          /* ================= IMAGE 2: PHONE NUMBER ENTRY ================= */
          <div className="animate-fade-in">
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight mb-2">
              Which number can guests use to contact you?
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 font-normal leading-relaxed mb-8 max-w-lg">
              We&apos;ll send you booking requests, reminders, and other notifications. This number should be able to receive texts or calls.
            </p>

            {/* Form Container (Image 2 Parity) */}
            <div className="space-y-0 rounded-2xl border border-neutral-300 overflow-hidden focus-within:ring-2 focus-within:ring-neutral-900 focus-within:border-neutral-900 transition-all mb-3">
              {/* Country / Region Selector */}
              <div className="relative border-b border-neutral-200 p-3 bg-white">
                <label className="text-[10px] font-semibold text-neutral-500 block uppercase tracking-wider mb-0.5">
                  Country/Region
                </label>
                <div className="relative">
                  <select
                    value={`${countryName}|${countryCode}`}
                    onChange={(e) => {
                      const [name, code] = e.target.value.split('|');
                      setCountryName(name || 'India');
                      setCountryCode(code || '+91');
                    }}
                    className="w-full bg-transparent text-sm font-medium text-neutral-900 focus:outline-none appearance-none cursor-pointer pr-8"
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c.code} value={`${c.name}|${c.dialCode}`}>
                        {c.name} ({c.dialCode})
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-neutral-500 absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              {/* Phone Number Input */}
              <div className="p-3 bg-white">
                <label className="text-[10px] font-semibold text-neutral-500 block uppercase tracking-wider mb-0.5">
                  Phone number
                </label>
                <input
                  type="tel"
                  placeholder="Phone number"
                  value={phoneNumber}
                  maxLength={10}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/[^0-9]/g, '').slice(0, 10))}
                  className="w-full bg-transparent text-sm font-medium text-neutral-900 focus:outline-none placeholder:text-neutral-400"
                />
              </div>
            </div>

            <p className="text-xs text-neutral-500 font-normal leading-relaxed mb-8">
              We&apos;ll call or text you to confirm your number. Standard message and data rates apply.
            </p>

            {/* Continue Button */}
            <button
              type="button"
              disabled={phoneNumber.trim().length < 10}
              onClick={handleContinue}
              className="w-full py-3.5 rounded-xl bg-neutral-900 hover:bg-black text-white text-sm font-semibold transition-all disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer shadow-sm mb-6"
            >
              Continue
            </button>

            <button
              type="button"
              onClick={onClose}
              className="text-sm font-semibold text-neutral-800 hover:underline cursor-pointer"
            >
              &lt; Back
            </button>
          </div>
        ) : (
          /* ================= OTP VERIFICATION ================= */
          <div className="animate-fade-in">
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight mb-2">
              Confirm your number
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 font-normal leading-relaxed mb-4">
              Enter the 6-digit verification code we just sent via SMS to{' '}
              <span className="font-semibold text-neutral-900">{countryCode} {phoneNumber}</span>.
            </p>

            <div className="mb-6">
              <label className="text-xs font-semibold text-neutral-600 block mb-2">
                6-digit OTP code
              </label>
              <input
                type="text"
                maxLength={6}
                value={otp}
                placeholder="123456"
                onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, ''))}
                className="w-full tracking-[0.5em] text-center text-2xl font-bold py-3 px-4 rounded-xl border border-neutral-300 focus:border-neutral-900 focus:outline-none focus:ring-1 focus:ring-neutral-900"
              />
              {otpError && (
                <p className="text-xs text-rose-600 font-medium mt-2">{otpError}</p>
              )}
            </div>

            <div className="flex items-center justify-between text-xs text-neutral-600 mb-8">
              <span>Didn&apos;t receive code?</span>
              <button
                type="button"
                disabled={isSending}
                onClick={async () => {
                  try {
                    await requestServerOtp();
                    void showAppAlert({
                      variant: 'success',
                      title: 'Code resent',
                      message: 'A new 6-digit verification code has been sent.',
                    });
                  } catch (err: any) {
                    setOtpError(err?.message || 'Could not resend code.');
                  }
                }}
                className="font-semibold text-neutral-900 underline hover:text-black cursor-pointer disabled:opacity-50"
              >
                Resend code
              </button>
            </div>

            <button
              type="button"
              disabled={isVerifying || otp.trim().length === 0}
              onClick={handleVerifyOtp}
              className="w-full py-3.5 rounded-xl bg-neutral-900 hover:bg-black text-white text-sm font-semibold transition-all disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer shadow-sm mb-6 flex items-center justify-center gap-2"
            >
              {isVerifying ? (
                <>
                  <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                  <span>Verifying...</span>
                </>
              ) : (
                <span>Confirm</span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setStep('input')}
              className="text-sm font-semibold text-neutral-800 hover:underline cursor-pointer"
            >
              &lt; Back
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
