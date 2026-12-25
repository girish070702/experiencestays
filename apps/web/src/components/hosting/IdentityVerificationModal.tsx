'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { getValidAccessToken, refreshAccessToken } from '@/lib/auth-session';
import { showAppAlert } from '@/components/common/AppDialogProvider';
import {
  X,
  ChevronDown,
  ArrowLeft,
  Car,
  Globe,
  CreditCard,
  Camera,
  Upload,
  Smartphone,
  Check,
  Lock,
  Calendar,
  AlertCircle,
} from 'lucide-react';

interface IdentityVerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

type StepType =
  | 'choose_method' // Image 5
  | 'aadhaar_form' // Image 6
  | 'digilocker_popup' // Image 7
  | 'gov_id_intro' // Image 8
  | 'gov_id_upload_method' // Image 9
  | 'doc_type_select' // Image 10
  | 'upload_photos' // Image 11
  | 'webcam_capture' // Webcam mode
  | 'mobile_app_qr'; // Image 12

/**
 * Identity Verification Modal (Images 5 to 12 Parity)
 * Comprehensive multi-step flow for Aadhaar DigiLocker & Government ID verification.
 */
export const IdentityVerificationModal: React.FC<IdentityVerificationModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [currentStep, setCurrentStep] = useState<StepType>('choose_method');
  const [identityMethod, setIdentityMethod] = useState<'aadhaar' | 'id'>('aadhaar');
  const [uploadOption, setUploadOption] = useState<'upload' | 'webcam' | 'app'>('upload');
  const [docType, setDocType] = useState<'Driving licence' | 'Passport' | 'PAN card'>('Driving licence');

  // Aadhaar form state (Image 6)
  const [firstName, setFirstName] = useState<string>('Girish');
  const [lastName, setLastName] = useState<string>('Goswami');
  const [preferredName, setPreferredName] = useState<string>('');
  const [dob, setDob] = useState<string>('2000-01-01');
  const [aadhaarNumber, setAadhaarNumber] = useState<string>('');

  // Document upload state (Image 11)
  const [frontImage, setFrontImage] = useState<string | null>(null);
  const [backImage, setBackImage] = useState<string | null>(null);

  // Webcam state
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isWebcamActive, setIsWebcamActive] = useState<boolean>(false);
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);

  const [isLoading, setIsLoading] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleStartWebcam = async () => {
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play();
          setIsWebcamActive(true);
        }
      }
    } catch {
      setIsWebcamActive(false);
    }
  };

  const handleStopWebcam = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
      videoRef.current.srcObject = null;
      setIsWebcamActive(false);
    }
  };

  const readFileAsDataUrl = (file: File, onDone: (dataUrl: string) => void) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onDone(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const submitVerificationToApi = async (payload: {
    docType: string;
    aadhaarNumber?: string;
    legalFirstName?: string;
    legalLastName?: string;
    preferredName?: string;
    dateOfBirth?: string;
    frontImage?: string | null;
    backImage?: string | null;
  }) => {
    const token = await getValidAccessToken({ allowRefreshWithoutHint: true });
    if (!token) {
      await showAppAlert({
        variant: 'session_expired',
        message: 'Your session has expired. Please sign in again to submit identity verification.',
      });
      return;
    }

    setIsLoading(true);
    try {
      const apiUrl =
        process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
      const sendReq = (bearer: string) =>
        fetch(`${apiUrl}/user-verifications`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${bearer}`,
          },
          body: JSON.stringify(payload),
        });
      let res = await sendReq(token);
      if (res.status === 401) {
        const fresh = await refreshAccessToken({ force: true });
        if (fresh) {
          res = await sendReq(fresh);
        } else {
          await showAppAlert({
            variant: 'session_expired',
            message: 'Your session has expired. Please sign in again to submit identity verification.',
          });
          return;
        }
      }
      if (!res.ok) {
        const err = await res.json().catch(() => null);
        await showAppAlert({
          variant: 'error',
          title: 'Verification failed',
          message: err?.message || 'Failed to submit verification.',
        });
        return;
      }
      onSuccess();
      onClose();
    } catch {
      await showAppAlert({
        variant: 'error',
        title: 'Network error',
        message: 'Network error while submitting verification.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDigiLockerVerify = async () => {
    const cleaned = aadhaarNumber.replace(/\s+/g, '');
    if (!/^\d{12}$/.test(cleaned)) {
      await showAppAlert({
        variant: 'error',
        title: 'Invalid Aadhaar number',
        message: 'Please enter a valid 12-digit Aadhaar card number.',
      });
      return;
    }
    await submitVerificationToApi({
      docType: 'Aadhaar',
      aadhaarNumber: cleaned,
      legalFirstName: firstName,
      legalLastName: lastName,
      preferredName,
      dateOfBirth: dob,
    });
  };

  const handleCompleteUploadVerification = async () => {
    handleStopWebcam();
    await submitVerificationToApi({
      docType,
      legalFirstName: firstName,
      legalLastName: lastName,
      preferredName,
      dateOfBirth: dob,
      frontImage,
      backImage,
    });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-white flex flex-col font-sans animate-fade-in">
      {/* Top Header Bar (Images 5, 8, 9, 10 Parity) */}
      <header className="w-full border-b border-neutral-200 px-6 sm:px-12 py-3.5 flex items-center justify-between bg-white shrink-0">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center group">
            <Image
              src="/images/full-logo.png"
              alt="Experience Stays"
              width={160}
              height={40}
              className="h-8 sm:h-9 w-auto object-contain transition-transform group-hover:scale-105"
              priority
            />
          </Link>
          <span className="text-xs sm:text-sm font-semibold text-neutral-500 pl-2 border-l border-neutral-200 hidden sm:inline">
            Update your listing
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            handleStopWebcam();
            onClose();
          }}
          className="text-xs sm:text-sm font-semibold text-neutral-800 hover:text-black underline cursor-pointer"
        >
          Save &amp; exit
        </button>
      </header>

      {/* Main Container */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-6 py-8 sm:py-12 flex flex-col justify-center">
        {/* ================= STEP 1: CHOOSE METHOD (Image 5 Parity) ================= */}
        {currentStep === 'choose_method' && (
          <div className="max-w-xl mx-auto w-full text-left animate-fade-in">
            <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight mb-8">
              How do you want to verify your identity?
            </h1>

            <div className="space-y-4 mb-6">
              {/* Option 1: Confirm your Aadhaar details (Recommended) */}
              <button
                type="button"
                onClick={() => setIdentityMethod('aadhaar')}
                className={`w-full p-5 sm:p-6 rounded-2xl border text-left transition-all cursor-pointer ${
                  identityMethod === 'aadhaar'
                    ? 'border-2 border-neutral-900 bg-neutral-50/50 ring-1 ring-neutral-900 shadow-xs'
                    : 'border-neutral-200 hover:border-neutral-900 bg-white'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-base font-bold text-neutral-900">
                    Confirm your Aadhaar details
                  </h4>
                </div>
                <p className="text-xs sm:text-sm text-neutral-600 mb-3">
                  You&apos;ll confirm your legal information with DigiLocker
                </p>
                <span className="inline-block px-2.5 py-1 rounded-md bg-neutral-100 text-neutral-800 text-[11px] font-semibold">
                  Recommended
                </span>
              </button>

              {/* Option 2: Use your ID */}
              <button
                type="button"
                onClick={() => setIdentityMethod('id')}
                className={`w-full p-5 sm:p-6 rounded-2xl border text-left transition-all cursor-pointer ${
                  identityMethod === 'id'
                    ? 'border-2 border-neutral-900 bg-neutral-50/50 ring-1 ring-neutral-900 shadow-xs'
                    : 'border-neutral-200 hover:border-neutral-900 bg-white'
                }`}
              >
                <h4 className="text-base font-bold text-neutral-900 mb-1">Use your ID</h4>
                <p className="text-xs sm:text-sm text-neutral-600">
                  You&apos;ll use an official document like a PAN card, passport, or driver&apos;s license.
                </p>
              </button>
            </div>

            <p className="text-xs text-neutral-500 font-normal leading-relaxed mb-10">
              Your information is handled according to our{' '}
              <span className="text-neutral-900 font-semibold underline cursor-pointer">
                Privacy Policy
              </span>{' '}
              and isn&apos;t shared with hosts or guests. Learn more about{' '}
              <span className="text-neutral-900 font-semibold underline cursor-pointer">
                identity verification
              </span>
              .
            </p>

            <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
              <button
                type="button"
                onClick={onClose}
                className="text-sm font-semibold text-neutral-900 underline hover:text-black cursor-pointer"
              >
                Finish Later
              </button>
              <button
                type="button"
                onClick={() => {
                  if (identityMethod === 'aadhaar') {
                    setCurrentStep('aadhaar_form');
                  } else {
                    setCurrentStep('gov_id_intro');
                  }
                }}
                className="px-8 py-3 rounded-xl bg-neutral-900 hover:bg-black text-white text-sm font-semibold transition-all cursor-pointer shadow-sm"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 2A: CONFIRM LEGAL NAME & DOB (Image 6 Parity) ================= */}
        {currentStep === 'aadhaar_form' && (
          <div className="max-w-xl mx-auto w-full text-left animate-fade-in">
            <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight mb-2">
              Confirm your legal name and date of birth
            </h1>
            <p className="text-xs sm:text-sm text-neutral-500 mb-8">
              These will be matched to the name and date of birth in your e-Aadhaar.
            </p>

            {/* Legal name container */}
            <div className="mb-6">
              <label className="text-sm font-bold text-neutral-900 block mb-2">Legal name</label>
              <div className="rounded-2xl border border-neutral-300 overflow-hidden focus-within:ring-2 focus-within:ring-neutral-900 focus-within:border-neutral-900 transition-all">
                <div className="p-3 border-b border-neutral-200">
                  <label className="text-[10px] font-semibold text-neutral-500 block uppercase tracking-wider mb-0.5">
                    First name
                  </label>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full bg-transparent text-sm font-medium text-neutral-900 focus:outline-none"
                  />
                </div>
                <div className="p-3">
                  <label className="text-[10px] font-semibold text-neutral-500 block uppercase tracking-wider mb-0.5">
                    Last name
                  </label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full bg-transparent text-sm font-medium text-neutral-900 focus:outline-none"
                  />
                </div>
              </div>
              <p className="text-xs text-neutral-500 mt-2">
                Enter your name exactly as it appears on your Aadhaar card. This will be saved as the legal name on your Experience Stays account.
              </p>
            </div>

            {/* Preferred name */}
            <div className="mb-6">
              <label className="text-sm font-bold text-neutral-900 block mb-2">Preferred name</label>
              <div className="rounded-2xl border border-neutral-300 p-3 focus-within:ring-2 focus-within:ring-neutral-900 focus-within:border-neutral-900 transition-all">
                <input
                  type="text"
                  placeholder="Preferred first name (optional)"
                  value={preferredName}
                  onChange={(e) => setPreferredName(e.target.value)}
                  className="w-full bg-transparent text-sm font-medium text-neutral-900 focus:outline-none placeholder:text-neutral-400"
                />
              </div>
              <p className="text-xs text-neutral-500 mt-2">
                This is how your first name will appear to hosts and guests &ndash; for example, on any public reviews you write.{' '}
                <span className="text-neutral-900 underline font-medium cursor-pointer">Learn more</span>
              </p>
            </div>

            {/* Date of birth */}
            <div className="mb-10">
              <label className="text-sm font-bold text-neutral-900 block mb-2">Date of birth</label>
              <div className="rounded-2xl border border-neutral-300 p-3 flex items-center justify-between focus-within:ring-2 focus-within:ring-neutral-900 focus-within:border-neutral-900 transition-all">
                <div className="flex-1">
                  <label className="text-[10px] font-semibold text-neutral-500 block uppercase tracking-wider mb-0.5">
                    Select a date
                  </label>
                  <input
                    type="date"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="w-full bg-transparent text-sm font-medium text-neutral-900 focus:outline-none"
                  />
                </div>
              </div>
              <p className="text-xs text-neutral-500 mt-2">
                Enter your date of birth as it appears on your Aadhaar card.
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
              <button
                type="button"
                onClick={() => setCurrentStep('choose_method')}
                className="text-sm font-semibold text-neutral-900 underline hover:text-black cursor-pointer"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => setCurrentStep('digilocker_popup')}
                className="px-8 py-3 rounded-xl bg-neutral-900 hover:bg-black text-white text-sm font-semibold transition-all cursor-pointer shadow-sm"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 2B: DIGILOCKER MODAL POPUP (Image 7 Parity) ================= */}
        {currentStep === 'digilocker_popup' && (
          <div className="fixed inset-0 z-60 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in font-sans">
            <div className="relative w-full max-w-lg bg-white rounded-3xl p-8 sm:p-10 shadow-2xl text-center border border-neutral-200">
              <button
                type="button"
                onClick={() => setCurrentStep('aadhaar_form')}
                aria-label="Close"
                className="absolute top-5 left-5 p-2 rounded-full hover:bg-neutral-100 text-neutral-700 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5 stroke-[2]" />
              </button>

              {/* Overlapping Brand + DigiLocker Icons */}
              <div className="flex items-center justify-center -space-x-3 mb-6 mt-2">
                <div className="w-16 h-16 rounded-full bg-[#FF385C] text-white flex items-center justify-center shadow-md z-10 border-2 border-white">
                  <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8 text-white">
                    <path
                      d="M16 1c2.008 0 3.463.963 4.751 3.269l.533 1.025c1.954 3.83 4.613 9.497 4.613 14.288 0 6.586-4.35 11.418-9.897 11.418S6.103 26.168 6.103 19.582c0-4.791 2.659-10.458 4.613-14.288l.533-1.025C12.537 1.963 13.992 1 16 1zm0 2c-1.396 0-2.457.65-3.535 2.57l-.547 1.054C10.02 10.36 7.603 15.65 7.603 19.582c0 5.485 3.513 9.418 8.397 9.418s8.397-3.933 8.397-9.418c0-3.932-2.417-9.222-4.315-12.958l-.547-1.054C18.457 3.65 17.396 3 16 3zm0 10c2.485 0 4.5 2.015 4.5 4.5S18.485 22 16 22s-4.5-2.015-4.5-4.5S13.515 13 16 13zm0 2a2.5 2.5 0 100 5 2.5 2.5 0 000-5z"
                      fill="currentColor"
                    />
                  </svg>
                </div>
                <div className="w-16 h-16 rounded-full bg-[#185ADB] text-white flex items-center justify-center shadow-md z-0 border-2 border-white">
                  <CreditCard className="w-7 h-7 text-white" />
                </div>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight mb-2">
                Enter your Aadhaar card number
              </h3>

              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-6">
                Enter your 12-digit Aadhaar number. It will be sent to Super Admin along with your legal name and date of birth for verification.
              </p>

              <div className="mb-6 text-left">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                  Aadhaar Card Number
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={14}
                  value={aadhaarNumber}
                  onChange={(e) => setAadhaarNumber(e.target.value.replace(/[^\d\s]/g, ''))}
                  placeholder="1234 5678 9012"
                  className="w-full px-4 py-3 rounded-xl border border-neutral-300 text-sm font-mono tracking-widest text-neutral-900 focus:outline-none focus:border-neutral-900"
                />
              </div>

              <button
                type="button"
                disabled={isLoading}
                onClick={handleDigiLockerVerify}
                className="w-full py-3.5 rounded-xl bg-neutral-900 hover:bg-black text-white text-sm font-semibold transition-all shadow-sm cursor-pointer flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <span>Submit</span>
                )}
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 3A: LET'S ADD YOUR GOV ID (Image 8 Parity) ================= */}
        {currentStep === 'gov_id_intro' && (
          <div className="max-w-4xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-8 text-left animate-fade-in items-start">
            <div className="md:col-span-7 flex flex-col justify-between">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight mb-3">
                  Let&apos;s add your government ID
                </h1>
                <p className="text-sm text-neutral-700 leading-relaxed mb-4 font-normal">
                  We&apos;ll need you to add an official government ID. This step helps make sure you&apos;re really you.
                </p>
                <p className="text-xs text-neutral-500 leading-relaxed mb-8">
                  Depending on what country you&apos;re from, you can add a driving licence, passport or national identity card.
                </p>
              </div>

              <div className="flex items-center gap-6 mt-6">
                <button
                  type="button"
                  onClick={() => setCurrentStep('choose_method')}
                  className="text-sm font-semibold text-neutral-900 hover:underline cursor-pointer"
                >
                  &larr; Back
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentStep('gov_id_upload_method')}
                  className="px-8 py-3 rounded-xl bg-neutral-900 hover:bg-black text-white text-sm font-semibold transition-all cursor-pointer shadow-sm"
                >
                  Add an ID
                </button>
              </div>
            </div>

            {/* Right Card: Your privacy (Image 8 Parity) */}
            <div className="md:col-span-5 bg-white rounded-2xl border border-neutral-200 p-6 shadow-2xs">
              <h4 className="text-sm font-bold text-neutral-900 mb-2">Your privacy</h4>
              <p className="text-xs text-neutral-600 leading-relaxed mb-4">
                We aim to keep the data you share during this process private, safe, and secure. Learn more in our{' '}
                <span className="text-neutral-900 underline font-medium cursor-pointer">
                  Privacy Policy
                </span>
                .
              </p>
              <button
                type="button"
                className="text-xs font-semibold text-neutral-900 underline hover:text-black cursor-pointer"
              >
                How identity verification works
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 3B: UPLOAD METHOD (Image 9 Parity) ================= */}
        {currentStep === 'gov_id_upload_method' && (
          <div className="max-w-xl mx-auto w-full text-left animate-fade-in">
            <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight mb-8">
              How would you like to add your government ID?
            </h1>

            <div className="space-y-4 mb-8">
              {/* Option 1: Upload an existing photo (Recommended) */}
              <button
                type="button"
                onClick={() => setUploadOption('upload')}
                className={`w-full p-5 rounded-2xl border text-left transition-all cursor-pointer ${
                  uploadOption === 'upload'
                    ? 'border-2 border-neutral-900 bg-neutral-50/50 ring-1 ring-neutral-900 shadow-xs'
                    : 'border-neutral-200 hover:border-neutral-900 bg-white'
                }`}
              >
                <h4 className="text-base font-bold text-neutral-900 mb-1">
                  Upload an existing photo
                </h4>
                <span className="inline-block px-2 py-0.5 rounded-md bg-neutral-100 text-neutral-700 text-[11px] font-semibold">
                  Recommended
                </span>
              </button>

              {/* Option 2: Take photo with webcam */}
              <button
                type="button"
                onClick={() => setUploadOption('webcam')}
                className={`w-full p-5 rounded-2xl border text-left transition-all cursor-pointer ${
                  uploadOption === 'webcam'
                    ? 'border-2 border-neutral-900 bg-neutral-50/50 ring-1 ring-neutral-900 shadow-xs'
                    : 'border-neutral-200 hover:border-neutral-900 bg-white'
                }`}
              >
                <h4 className="text-base font-bold text-neutral-900">Take photo with webcam</h4>
              </button>

              {/* Option 3: Take photo with the Experience Stays mobile app */}
              <button
                type="button"
                onClick={() => setUploadOption('app')}
                className={`w-full p-5 rounded-2xl border text-left transition-all cursor-pointer ${
                  uploadOption === 'app'
                    ? 'border-2 border-neutral-900 bg-neutral-50/50 ring-1 ring-neutral-900 shadow-xs'
                    : 'border-neutral-200 hover:border-neutral-900 bg-white'
                }`}
              >
                <h4 className="text-base font-bold text-neutral-900">
                  Take photo with the Experience Stays mobile app
                </h4>
              </button>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
              <button
                type="button"
                onClick={() => setCurrentStep('gov_id_intro')}
                className="text-sm font-semibold text-neutral-900 hover:underline cursor-pointer"
              >
                &larr; Back
              </button>
              <button
                type="button"
                onClick={() => {
                  if (uploadOption === 'upload') {
                    setCurrentStep('doc_type_select');
                  } else if (uploadOption === 'webcam') {
                    setCurrentStep('doc_type_select');
                  } else {
                    setCurrentStep('mobile_app_qr');
                  }
                }}
                className="px-8 py-3 rounded-xl bg-neutral-900 hover:bg-black text-white text-sm font-semibold transition-all cursor-pointer shadow-sm"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 4A: WHICH DOCUMENT (Image 10 Parity) ================= */}
        {currentStep === 'doc_type_select' && (
          <div className="max-w-xl mx-auto w-full text-left animate-fade-in">
            <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight mb-2">
              Which method would you like to use?
            </h1>
            <p className="text-xs sm:text-sm text-neutral-500 mb-8">
              We won&apos;t share this information with hosts or guests.
            </p>

            {/* Issuing Country Dropdown */}
            <div className="rounded-2xl border border-neutral-300 p-3 mb-6 relative">
              <label className="text-[10px] font-semibold text-neutral-500 block uppercase tracking-wider mb-0.5">
                Issuing country/region
              </label>
              <div className="relative">
                <select className="w-full bg-transparent text-sm font-medium text-neutral-900 focus:outline-none appearance-none cursor-pointer pr-8">
                  <option value="India">India</option>
                  <option value="United States">United States</option>
                  <option value="United Kingdom">United Kingdom</option>
                </select>
                <ChevronDown className="w-4 h-4 text-neutral-500 absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Document Options */}
            <div className="space-y-3 mb-6">
              {[
                { id: 'Driving licence' as const, icon: Car },
                { id: 'Passport' as const, icon: Globe },
                { id: 'PAN card' as const, icon: CreditCard },
              ].map((doc) => {
                const isSelected = docType === doc.id;
                const Icon = doc.icon;
                return (
                  <button
                    key={doc.id}
                    type="button"
                    onClick={() => setDocType(doc.id)}
                    className={`w-full p-4 sm:p-5 rounded-2xl border text-left flex items-center gap-4 transition-all cursor-pointer ${
                      isSelected
                        ? 'border-2 border-neutral-900 bg-neutral-50/50 ring-1 ring-neutral-900 shadow-xs'
                        : 'border-neutral-200 hover:border-neutral-900 bg-white'
                    }`}
                  >
                    <Icon className="w-5 h-5 text-neutral-800 shrink-0 stroke-[1.8]" />
                    <span className="text-sm sm:text-base font-semibold text-neutral-900">
                      {doc.id}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Statutory Aadhaar Protection Notice (Image 10 Parity) */}
            <p className="text-xs text-neutral-600 leading-relaxed mb-4">
              To help protect your personal info, don&apos;t submit your Aadhaar or your UIDAI ID card or number. Instead, you can submit a driving licence, PAN ID or passport.{' '}
              <span className="text-neutral-900 underline font-medium cursor-pointer">Learn more</span>
            </p>

            <p className="text-xs text-neutral-500 leading-relaxed mb-8">
              Your info is handled according to our{' '}
              <span className="text-neutral-900 underline font-medium cursor-pointer">
                Privacy Policy
              </span>
              . Your ID isn&apos;t shared with your Host. Learn more about{' '}
              <span className="text-neutral-900 underline font-medium cursor-pointer">
                identity verification
              </span>
              .
            </p>

            <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
              <button
                type="button"
                onClick={() => setCurrentStep('gov_id_upload_method')}
                className="text-sm font-semibold text-neutral-900 hover:underline cursor-pointer"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => {
                  if (uploadOption === 'upload') {
                    setCurrentStep('upload_photos');
                  } else {
                    setCurrentStep('webcam_capture');
                    handleStartWebcam();
                  }
                }}
                className="px-8 py-3 rounded-xl bg-neutral-900 hover:bg-black text-white text-sm font-semibold transition-all cursor-pointer shadow-sm"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 4B: UPLOAD IMAGES (Image 11 Parity) ================= */}
        {currentStep === 'upload_photos' && (
          <div className="max-w-2xl mx-auto w-full text-left animate-fade-in">
            <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight mb-2">
              Upload images of your {docType.toLowerCase()}
            </h1>
            <p className="text-xs sm:text-sm text-neutral-500 mb-8 max-w-xl">
              Make sure your photos aren&apos;t blurry and the front of your {docType.toLowerCase()} clearly shows your face.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {/* Front Box */}
              <label className="rounded-2xl border-2 border-dashed border-neutral-300 hover:border-neutral-900 p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-colors bg-[#FAFAFA] min-h-[180px]">
                <input
                  type="file"
                  accept="image/png, image/jpeg"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      readFileAsDataUrl(file, setFrontImage);
                    }
                  }}
                />
                <CreditCard className="w-8 h-8 text-neutral-700 mb-2 stroke-[1.8]" />
                <span className="text-sm font-bold text-neutral-900">
                  {frontImage ? '✓ Front image selected' : 'Upload front'}
                </span>
                <span className="text-xs text-neutral-400 mt-1">JPEG or PNG only</span>
              </label>

              {/* Back Box */}
              <label className="rounded-2xl border-2 border-dashed border-neutral-300 hover:border-neutral-900 p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-colors bg-[#FAFAFA] min-h-[180px]">
                <input
                  type="file"
                  accept="image/png, image/jpeg"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      readFileAsDataUrl(file, setBackImage);
                    }
                  }}
                />
                <CreditCard className="w-8 h-8 text-neutral-700 mb-2 stroke-[1.8]" />
                <span className="text-sm font-bold text-neutral-900">
                  {backImage ? '✓ Back image selected' : 'Upload back'}
                </span>
                <span className="text-xs text-neutral-400 mt-1">JPEG or PNG only</span>
              </label>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
              <button
                type="button"
                onClick={() => setCurrentStep('doc_type_select')}
                className="text-sm font-semibold text-neutral-900 hover:underline cursor-pointer"
              >
                &larr; Back
              </button>
              <button
                type="button"
                disabled={isLoading}
                onClick={handleCompleteUploadVerification}
                className="px-8 py-3 rounded-xl bg-neutral-900 hover:bg-black text-white text-sm font-semibold transition-all cursor-pointer shadow-sm flex items-center gap-2"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                    <span>Verifying ID...</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-3.5 h-3.5" />
                    <span>Continue</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 4C: WEBCAM CAPTURE ================= */}
        {currentStep === 'webcam_capture' && (
          <div className="max-w-xl mx-auto w-full text-left animate-fade-in">
            <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight mb-2">
              Take photo of your {docType.toLowerCase()}
            </h1>
            <p className="text-xs sm:text-sm text-neutral-500 mb-6">
              Position your {docType.toLowerCase()} inside the frame and click capture.
            </p>

            <div className="relative rounded-2xl overflow-hidden bg-black aspect-video mb-6 flex items-center justify-center border-2 border-neutral-800 shadow-md">
              <video
                ref={videoRef}
                playsInline
                autoPlay
                muted
                className="w-full h-full object-cover"
              />
              {!isWebcamActive && (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-neutral-900 text-white">
                  <Camera className="w-12 h-12 text-neutral-400 mb-3" />
                  <p className="text-xs text-neutral-300 max-w-xs mb-4">
                    Camera preview inactive or permission denied. You can capture a photo or proceed.
                  </p>
                  <button
                    type="button"
                    onClick={handleStartWebcam}
                    className="px-4 py-2 rounded-lg bg-white text-neutral-900 font-semibold text-xs"
                  >
                    Enable Webcam
                  </button>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
              <button
                type="button"
                onClick={() => {
                  handleStopWebcam();
                  setCurrentStep('doc_type_select');
                }}
                className="text-sm font-semibold text-neutral-900 hover:underline cursor-pointer"
              >
                &larr; Back
              </button>
              <button
                type="button"
                disabled={isLoading}
                onClick={handleCompleteUploadVerification}
                className="px-8 py-3 rounded-xl bg-neutral-900 hover:bg-black text-white text-sm font-semibold transition-all cursor-pointer shadow-sm flex items-center gap-2"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                    <span>Verifying...</span>
                  </>
                ) : (
                  <>
                    <Camera className="w-4 h-4" />
                    <span>Capture & Verify</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 4D: DOWNLOAD APP QR (Image 12 Parity) ================= */}
        {currentStep === 'mobile_app_qr' && (
          <div className="max-w-xl mx-auto w-full text-left animate-fade-in">
            <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight mb-2">
              Download or open the app
            </h1>
            <p className="text-xs sm:text-sm text-neutral-500 mb-10 max-w-md">
              Point your phone&apos;s camera at this code, tap the link and we&apos;ll take you where you need to go.
            </p>

            {/* Large Centered Scannable QR Code */}
            <div className="flex justify-center mb-10">
              <div className="p-6 rounded-3xl bg-white border border-neutral-200 shadow-md">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=208x208&data=${encodeURIComponent(
                    process.env.NEXT_PUBLIC_APP_URL || 'https://experiencestays.in',
                  )}`}
                  alt="Scan QR code to open Experience Stays"
                  width={208}
                  height={208}
                  className="w-52 h-52 select-none"
                />
              </div>
            </div>

            <p className="text-xs text-neutral-500 mb-8">
              Need help? Get tips or contact us from our{' '}
              <span className="text-neutral-900 underline font-semibold cursor-pointer">
                Help Centre
              </span>
              .
            </p>

            <div className="pt-4 border-t border-neutral-200">
              <button
                type="button"
                onClick={() => setCurrentStep('gov_id_upload_method')}
                className="text-sm font-semibold text-neutral-900 hover:underline cursor-pointer"
              >
                &larr; Back
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
