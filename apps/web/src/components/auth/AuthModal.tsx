'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  X,
  ShieldCheck,
  Check,
  AlertTriangle,
  Globe,
  HelpCircle,
  Eye,
  EyeOff,
  Loader2,
  ArrowLeft,
  Lock,
  ChevronRight,
  Mail,
  Phone,
} from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (user: any, isNewAccount?: boolean) => void;
  initialMode?: 'login' | 'register';
}

type ModalStep =
  | 'INITIAL'             // Phone or email (Images 3 & 4)
  | 'OTP'                 // Confirm code (Image 2)
  | 'PASSWORD'            // Enter password
  | 'CREATE_ACCOUNT'      // Let's create your account (Images 6 & 7)
  | 'COMMUNITY_COMMIT'    // Everyone belongs here (Image 8)
  | 'DECLINE_CONFIRM';    // Are you sure? (Image 10)

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const router = useRouter();
  const [step, setStep] = useState<ModalStep>('INITIAL');
  const [identifier, setIdentifier] = useState('');

  // Enforce Universal 10-Digit Mobile Number Constraint on Numeric Input
  const handleIdentifierChange = (val: string) => {
    const hasLettersOrSymbols = /[a-zA-Z@]/.test(val);
    if (!hasLettersOrSymbols) {
      const digitsOnly = val.replace(/[^0-9]/g, '').slice(0, 10);
      setIdentifier(digitsOnly);
      return;
    }
    setIdentifier(val);
  };
  const [otpCode, setOtpCode] = useState('');
  const [isOtpFocused, setIsOtpFocused] = useState(true);
  const [devOtp, setDevOtp] = useState<string | null>(null);
  const [accountExists, setAccountExists] = useState(false);

  // Password Login state
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [tryAnotherWayModal, setTryAnotherWayModal] = useState<'NONE' | 'FROM_OTP' | 'FROM_PASSWORD'>('NONE');
  const [resendSuccess, setResendSuccess] = useState<string | null>(null);

  // Registration fields
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [dob, setDob] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [marketingOptIn, setMarketingOptIn] = useState(false);

  // States
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [rateLimitError, setRateLimitError] = useState<string | null>(null); // Image 9
  const otpInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setStep('INITIAL');
      setIdentifier('');
      setOtpCode('');
      setDevOtp(null);
      setAccountExists(false);
      setLoginPassword('');
      setShowLoginPassword(false);
      setTryAnotherWayModal('NONE');
      setResendSuccess(null);
      setFirstName('');
      setLastName('');
      setDob('');
      setPhone('');
      setPassword('');
      setErrorMessage(null);
      setRateLimitError(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

  // Password strength check (matches RegisterGuestDto: min 8 chars, 1 uppercase, 1 lowercase, 1 number or special char)
  const hasMinLength = password.length >= 8;
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasNumberOrSymbol = /[\d\W_]/.test(password);
  const isPasswordGood = hasMinLength && hasUppercase && hasLowercase && hasNumberOrSymbol;

  // Step 1: Request OTP
  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setRateLimitError(null);

    const cleanId = identifier.trim();
    if (!cleanId) {
      setErrorMessage('Please enter a valid phone number or email.');
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch(`${apiUrl}/auth/otp-request`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: cleanId }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to send confirmation code.');
      }

      setAccountExists(data.data.exists);
      if (data.data.devOtp) {
        setDevOtp(data.data.devOtp);
        console.log('[Dev] Confirmation code:', data.data.devOtp);
      }
      setStep('OTP');
    } catch (err: any) {
      setErrorMessage(err.message || 'Network error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  // Step 2: Trigger Verify OTP (auto or manual)
  const triggerVerifyOtp = async (codeToVerify: string) => {
    setErrorMessage(null);
    setIsLoading(true);
    try {
      const res = await fetch(`${apiUrl}/auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          identifier: identifier.trim(),
          code: codeToVerify.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        if (
          res.status === 403 ||
          data.error === 'ACCOUNT_SUSPENDED' ||
          (data.message && data.message.toLowerCase().includes('suspended'))
        ) {
          if (data.appealToken) {
            sessionStorage.setItem('es_appeal_token', data.appealToken);
          }
          onClose();
          router.push('/account-suspended');
          return;
        }
        throw new Error(data.message || 'Invalid confirmation code.');
      }

      if (data.data.exists && data.data.accessToken) {
        // User already exists and is logged in (NOT a new account)
        localStorage.setItem('accessToken', data.data.accessToken);
        localStorage.setItem('currentUser', JSON.stringify(data.data.user));
        onSuccess(data.data.user, false);
        onClose();
      } else {
        // User does not exist yet -> Advance to Account Creation Form
        if (identifier.includes('@')) {
          // email
        } else {
          setPhone(identifier.replace(/[^0-9]/g, '').slice(0, 10));
        }
        setStep('CREATE_ACCOUNT');
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Verification failed.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleOtpChange = (val: string) => {
    const digits = val.replace(/[^0-9]/g, '').slice(0, 6);
    setOtpCode(digits);
    if (digits.length === 6) {
      triggerVerifyOtp(digits);
    }
  };

  const handleResendCode = async () => {
    setIsLoading(true);
    setErrorMessage(null);
    setResendSuccess(null);
    try {
      const res = await fetch(`${apiUrl}/auth/otp-request`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: identifier.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to resend confirmation code.');
      }
      if (data.data?.devOtp) {
        setDevOtp(data.data.devOtp);
        console.log('[Dev] Resent confirmation code:', data.data.devOtp);
      }
      setResendSuccess('A new code has been sent.');
      setTimeout(() => setResendSuccess(null), 4000);
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to resend code.');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    if (!loginPassword.trim()) {
      setErrorMessage('Please enter your password.');
      return;
    }
    setIsLoading(true);
    try {
      const res = await fetch(`${apiUrl}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          identifier: identifier.trim(),
          password: loginPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (
          res.status === 403 ||
          data.error === 'ACCOUNT_SUSPENDED' ||
          (data.message && data.message.toLowerCase().includes('suspended'))
        ) {
          if (data.appealToken) {
            sessionStorage.setItem('es_appeal_token', data.appealToken);
          }
          onClose();
          router.push('/account-suspended');
          return;
        }
        throw new Error(data.message || 'Authentication failed. Please check your password.');
      }
      if (data.data?.accessToken) {
        localStorage.setItem('accessToken', data.data.accessToken);
        localStorage.setItem('currentUser', JSON.stringify(data.data.user));
        onSuccess(data.data.user, false);
        onClose();
      } else {
        throw new Error('Authentication succeeded but session token is missing.');
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Authentication failed.');
    } finally {
      setIsLoading(false);
    }
  };

  // Step 3: Account form completed -> proceed to Community Commitment
  const handleCreateAccountSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!firstName.trim() || !lastName.trim()) {
      setErrorMessage('First and last name are required.');
      return;
    }

    if (!hasMinLength) {
      setErrorMessage('Password must be at least 8 characters long.');
      return;
    }

    if (!hasUppercase || !hasLowercase || !hasNumberOrSymbol) {
      setErrorMessage('Password must contain at least 1 uppercase letter, 1 lowercase letter, and 1 number or special character.');
      return;
    }

    // Advance to Community Commitment
    setStep('COMMUNITY_COMMIT');
  };

  // Step 4: Agree to Community Commitment -> Register Guest
  const handleAgreeAndRegister = async () => {
    setIsLoading(true);
    setErrorMessage(null);
    setRateLimitError(null);

    const email = identifier.includes('@') ? identifier.trim() : `${firstName.toLowerCase().replace(/[^a-z]/g, '')}.${Date.now()}@experiencestays.local`;
    const cleanPhone = phone.replace(/[^0-9]/g, '').slice(0, 10);

    try {
      const res = await fetch(`${apiUrl}/auth/register-guest`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.toLowerCase(),
          phone: cleanPhone.length === 10 ? cleanPhone : undefined,
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          dob: dob || undefined,
          password,
          agreedToCommunityCommitment: true,
        }),
      });

      const data = await res.json();

      if (res.status === 429) {
        // Image 9: Anti-Abuse Rate Limit Triggered!
        setRateLimitError(data.message || "You've created too many accounts within a short period of time.");
        return;
      }

      if (!res.ok) {
        throw new Error(data.message || 'Registration failed.');
      }

      // Successful registration (NEW ACCOUNT CREATION)!
      localStorage.setItem('accessToken', data.data.accessToken);
      localStorage.setItem('currentUser', JSON.stringify(data.data.user));
      onSuccess(data.data.user, true);
      onClose();
    } catch (err: any) {
      setErrorMessage(err.message || 'Registration failed.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-md bg-white rounded-t-[28px] sm:rounded-3xl min-h-[82vh] sm:min-h-0 shadow-2xl border border-neutral-100 overflow-hidden transform transition-all flex flex-col justify-center sm:block">
        {/* Top-Right Close Button on INITIAL (matches mobile sheet UI) */}
        {step === 'INITIAL' && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sign in"
            className="absolute right-5 top-5 w-9 h-9 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-700 hover:text-neutral-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}
        
        {/* Top Header - Hidden on INITIAL, OTP and PASSWORD to match Image 1 cleanly */}
        {step !== 'INITIAL' && step !== 'OTP' && step !== 'PASSWORD' && (
          <div className="relative px-6 pt-5 pb-4 border-b border-neutral-100 flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                if (step === 'CREATE_ACCOUNT') setStep('OTP');
                else if (step === 'COMMUNITY_COMMIT') setStep('CREATE_ACCOUNT');
                else if (step === 'DECLINE_CONFIRM') setStep('COMMUNITY_COMMIT');
              }}
              className="w-8 h-8 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-500 hover:text-neutral-900 transition-colors"
              title="Back"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            <span className="text-sm font-semibold text-neutral-800">
              {step === 'CREATE_ACCOUNT' && 'Finish signing up'}
              {step === 'COMMUNITY_COMMIT' && ''}
              {step === 'DECLINE_CONFIRM' && 'Are you sure?'}
            </span>

            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-500 hover:text-neutral-900 transition-colors"
              title="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Security / Rate Limit Alert Banner (Image 9) */}
        {rateLimitError && (
          <div className="mx-6 mt-4 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm flex items-start gap-2.5">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="font-medium leading-relaxed">
              {rateLimitError}
            </div>
          </div>
        )}

        {/* Generic Error Message */}
        {errorMessage && (
          <div className="mx-6 mt-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm font-medium">
            {errorMessage}
          </div>
        )}

        {/* STEP 1: INITIAL (Matching Image 1 Exactly) */}
        {step === 'INITIAL' && (
          <div className="p-8 sm:p-10 flex flex-col items-center">
            {/* Circular Brand Logo */}
            <div className="w-16 h-16 rounded-full border border-neutral-200/90 p-2.5 flex items-center justify-center bg-white shadow-2xs mb-5">
              <Image
                src="/images/half-logo.png"
                alt="Experience Stays"
                width={40}
                height={40}
                className="object-contain"
              />
            </div>

            {/* Title */}
            <h2 className="text-2xl font-bold text-neutral-900 tracking-tight mb-6 text-center">
              Log in or sign up
            </h2>

            {/* Form */}
            <form onSubmit={handleRequestOtp} className="w-full space-y-3">
              <div>
                <input
                  type="text"
                  maxLength={!/[a-zA-Z@]/.test(identifier) ? 10 : 100}
                  value={identifier}
                  onChange={(e) => handleIdentifierChange(e.target.value)}
                  placeholder="Phone number or email"
                  required
                  className="w-full px-4 py-3.5 rounded-xl border border-neutral-300 focus:outline-none focus:border-[#e51d53] focus:ring-1 focus:ring-[#e51d53] text-neutral-900 text-sm outline-none transition-all placeholder:text-neutral-400"
                />
                {identifier.length > 0 && (
                  <p className="mt-2.5 text-[11.5px] leading-relaxed text-neutral-500 transition-all">
                    We&apos;ll send a confirmation code by text or email. Message and data rates apply.{' '}
                    <span className="underline cursor-pointer hover:text-neutral-800 font-medium">Privacy Policy</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 rounded-xl bg-[#e51d53] hover:bg-rose-700 text-white font-semibold text-sm shadow-md shadow-rose-600/20 transition-all hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2"
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Continue'}
              </button>
            </form>

            {/* Social Divider */}
            <div className="relative my-6 w-full text-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-neutral-200" />
              </div>
              <span className="relative px-3 bg-white text-xs text-neutral-500 font-medium">
                or
              </span>
            </div>

            {/* Google / Apple Social Buttons */}
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setErrorMessage('Google SSO is disabled in preview. Please continue with email or phone.')}
                className="w-12 h-12 rounded-xl border border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50 flex items-center justify-center transition-all shadow-2xs"
                title="Continue with Google"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.65v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.14z"/>
                  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"/>
                  <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"/>
                  <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
                </svg>
              </button>

              <button
                type="button"
                onClick={() => setErrorMessage('Apple ID is disabled in preview. Please continue with email or phone.')}
                className="w-12 h-12 rounded-xl border border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50 flex items-center justify-center transition-all shadow-2xs"
                title="Continue with Apple"
              >
                <svg className="w-5 h-5 fill-neutral-900" viewBox="0 0 24 24">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.63-.77 1.06-1.85.94-2.93-.93.04-2.03.62-2.68 1.39-.58.67-1.08 1.76-.94 2.82 1.03.08 2.05-.51 2.68-1.28z"/>
                </svg>
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: OTP CONFIRMATION (Image 2 - Clean Airbnb Standard) */}
        {step === 'OTP' && (
          <div className="p-8 sm:p-10 relative animate-fade-in">
            {/* Top Back & Close Buttons */}
            <div className="flex items-center justify-between mb-6">
              <button
                type="button"
                onClick={() => {
                  setStep('INITIAL');
                  setOtpCode('');
                  setErrorMessage(null);
                }}
                className="w-9 h-9 -ml-2 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-800 transition-colors"
                title="Go back"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 -mr-2 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-500 hover:text-neutral-900 transition-colors"
                title="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h2 className="text-2xl font-bold text-neutral-900 tracking-tight text-center mb-2">
              Confirm it's you
            </h2>
            <p className="text-sm text-neutral-600 text-center mb-8">
              We sent a code to <span className="text-neutral-900 font-medium">{identifier}</span>.
            </p>

            {/* Clean 6-Digit Dash Box (Matching Reference Image 2 with Blinking Active Caret) */}
            <div
              onClick={() => otpInputRef.current?.focus()}
              className="relative w-full max-w-[280px] mx-auto cursor-text"
            >
              <input
                ref={otpInputRef}
                type="tel"
                inputMode="numeric"
                pattern="[0-9]*"
                autoComplete="one-time-code"
                maxLength={6}
                value={otpCode}
                onChange={(e) => handleOtpChange(e.target.value)}
                onFocus={() => setIsOtpFocused(true)}
                onBlur={() => setIsOtpFocused(false)}
                autoFocus
                className="absolute inset-0 w-full h-full opacity-0 cursor-text z-20"
                aria-label="6-digit confirmation code"
              />
              <div className="w-full py-3.5 px-4 rounded-xl border border-neutral-900 flex items-center justify-center gap-3.5 sm:gap-4 font-mono text-xl sm:text-2xl text-neutral-900 select-none bg-white">
                {[0, 1, 2, 3, 4, 5].map((idx) => {
                  const char = otpCode[idx];
                  const isActive = isOtpFocused && idx === otpCode.length && otpCode.length < 6;

                  return (
                    <span key={idx} className="relative w-4 h-7 flex items-center justify-center font-medium">
                      {char ? (
                        <span>{char}</span>
                      ) : isActive ? (
                        <span className="w-[2px] h-5 sm:h-6 bg-neutral-900 rounded-full animate-caret inline-block" />
                      ) : (
                        <span className="text-neutral-400 font-normal">-</span>
                      )}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Resend Code Link */}
            <div className="text-center mt-4 text-xs sm:text-sm text-neutral-900">
              Didn't get it?{' '}
              <button
                type="button"
                onClick={handleResendCode}
                disabled={isLoading}
                className="font-semibold underline hover:text-rose-600 transition-colors"
              >
                Send a new code
              </button>
            </div>

            {resendSuccess && (
              <div className="mt-3 text-center text-xs text-emerald-600 font-medium animate-fade-in">
                {resendSuccess}
              </div>
            )}

            {/* Try another way Button */}
            <div className="mt-10">
              <button
                type="button"
                onClick={() => {
                  setErrorMessage(null);
                  setTryAnotherWayModal('FROM_OTP');
                }}
                className="w-full py-3.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-900 font-semibold text-sm transition-colors touch-target"
              >
                Try another way
              </button>
            </div>
          </div>
        )}

        {/* STEP: PASSWORD LOGIN */}
        {step === 'PASSWORD' && (
          <div className="p-8 sm:p-10 relative animate-fade-in">
            {/* Top Back & Close Buttons */}
            <div className="flex items-center justify-between mb-6">
              <button
                type="button"
                onClick={() => {
                  setStep('OTP');
                  setErrorMessage(null);
                }}
                className="w-9 h-9 -ml-2 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-800 transition-colors"
                title="Go back"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 -mr-2 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-500 hover:text-neutral-900 transition-colors"
                title="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h2 className="text-2xl font-bold text-neutral-900 tracking-tight text-center mb-6">
              Enter your password
            </h2>

            <form onSubmit={handlePasswordLogin} className="space-y-4">
              <div className="relative">
                <input
                  type={showLoginPassword ? 'text' : 'password'}
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Password"
                  required
                  autoFocus
                  className="w-full px-4 py-3.5 rounded-xl border border-neutral-300 focus:border-neutral-900 text-neutral-900 text-sm outline-none transition-all placeholder:text-neutral-500 pr-16"
                />
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => setShowLoginPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-10 px-2 py-1 text-xs font-semibold text-neutral-900 underline hover:text-neutral-600 transition-colors cursor-pointer"
                >
                  {showLoginPassword ? 'Hide' : 'Show'}
                </button>
              </div>

              <button
                type="submit"
                disabled={isLoading || !loginPassword.trim()}
                className="w-full py-3.5 rounded-xl bg-neutral-900 hover:bg-black text-white font-semibold text-sm transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 touch-target mt-2"
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Continue'}
              </button>

              <button
                type="button"
                onClick={() => {
                  setErrorMessage(null);
                  setTryAnotherWayModal('FROM_PASSWORD');
                }}
                className="w-full py-3.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-900 font-semibold text-sm transition-colors touch-target mt-3"
              >
                Try another way
              </button>
            </form>
          </div>
        )}

        {/* STEP 3: CREATE ACCOUNT FORM (Images 6 & 7) */}
        {step === 'CREATE_ACCOUNT' && (
          <div className="p-6 max-h-[80vh] overflow-y-auto">
            <h2 className="text-xl font-bold text-neutral-900 tracking-tight mb-1">
              Let's create your account
            </h2>
            <p className="text-xs text-neutral-500 mb-5">
              Enter your official details as they appear on your government-issued ID.
            </p>

            <form onSubmit={handleCreateAccountSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    First name
                  </label>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                    placeholder="Girish"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 focus:border-rose-500 text-neutral-900 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    Last name
                  </label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                    placeholder="Goswami"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 focus:border-rose-500 text-neutral-900 text-sm outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  Date of birth
                </label>
                <input
                  type="date"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 focus:border-rose-500 text-neutral-900 text-sm outline-none"
                />
                <p className="text-[10px] text-neutral-400 mt-1">
                  To sign up, you need to be at least 18. Your birthday won't be shared publicly.
                </p>
              </div>

              {/* Mobile Number - Mandatory Max 10 digits per UI Guideline */}
              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  Phone number (Max 10 digits)
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-2.5 text-neutral-400 text-sm font-medium">
                    +91
                  </span>
                  <input
                    type="tel"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, '').slice(0, 10))}
                    placeholder="9876543210"
                    className="w-full pl-12 pr-3.5 py-2.5 rounded-xl border border-neutral-300 focus:border-rose-500 text-neutral-900 text-sm outline-none"
                  />
                </div>
              </div>

              {/* Password with Strength Indicator (Images 6 & 7) */}
              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="Enter strong password"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 focus:border-rose-500 text-neutral-900 text-sm outline-none pr-10"
                  />
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 flex items-center justify-center text-neutral-500 hover:text-neutral-800 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                {/* Password Strength Pill */}
                {password.length > 0 && (
                  <div className="mt-2 flex items-center gap-2">
                    {isPasswordGood ? (
                      <span className="inline-flex items-center gap-1.5 text-xs text-emerald-700 font-medium">
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        Password strength: good
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs text-amber-700 font-medium">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                        Password strength: weak (needs 8+ chars & numbers)
                      </span>
                    )}
                  </div>
                )}
              </div>

              <div className="flex items-start gap-2.5 pt-1">
                <input
                  type="checkbox"
                  id="marketingOptIn"
                  checked={marketingOptIn}
                  onChange={(e) => setMarketingOptIn(e.target.checked)}
                  className="mt-0.5 rounded border-neutral-300 text-rose-600 focus:ring-rose-500"
                />
                <label htmlFor="marketingOptIn" className="text-xs text-neutral-600 leading-normal">
                  I'd like to receive travel inspirations, marketing promotions, and policy updates via email.
                </label>
              </div>

              <button
                type="submit"
                disabled={!isPasswordGood || !firstName.trim() || !lastName.trim()}
                className="w-full py-3.5 mt-2 rounded-xl bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-700 hover:to-rose-800 text-white font-semibold text-sm shadow-md transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed touch-target"
              >
                Agree and continue
              </button>
            </form>
          </div>
        )}

        {/* STEP 4: COMMUNITY COMMITMENT (Image 3) */}
        {step === 'COMMUNITY_COMMIT' && (
          <div className="p-6">
            <div className="flex flex-col items-center mb-4">
              <div className="w-14 h-14 rounded-full border border-neutral-200 p-2 flex items-center justify-center bg-white shadow-xs mb-3">
                <Image
                  src="/images/half-logo.png"
                  alt="Experience Stays"
                  width={36}
                  height={36}
                  className="object-contain"
                />
              </div>
              <h2 className="text-2xl font-bold text-neutral-900 tracking-tight text-center">
                Everyone belongs here
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-neutral-700 text-center mb-4 leading-relaxed font-normal">
              When you join Experience Stays, we ask you to agree to our{' '}
              <Link
                href="/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline cursor-pointer hover:text-neutral-900"
              >
                Privacy Policy
              </Link>
              :
            </p>

            <p className="text-xs sm:text-sm text-neutral-800 text-center leading-relaxed mb-6 font-normal">
              I will treat everyone in the community – regardless of their race, religion, national origin, ethnicity, skin colour, disability, sex, gender identity, sexual orientation or age – with respect and without judgement or bias.
            </p>

            <div className="space-y-3 flex flex-col items-center">
              <button
                type="button"
                onClick={handleAgreeAndRegister}
                disabled={isLoading}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-700 hover:to-rose-800 text-white font-semibold text-sm shadow-md transition-all hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 touch-target"
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Agree and continue'}
              </button>

              <button
                type="button"
                onClick={() => setStep('DECLINE_CONFIRM')}
                disabled={isLoading}
                className="py-2 text-sm font-semibold text-neutral-800 hover:text-neutral-950 transition-colors"
              >
                Decline
              </button>
            </div>
          </div>
        )}

        {/* STEP 5: DECLINE CONFIRMATION (Image 10) */}
        {step === 'DECLINE_CONFIRM' && (
          <div className="p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-neutral-100 text-neutral-600 flex items-center justify-center mx-auto mb-3">
              <AlertTriangle className="w-6 h-6 text-amber-600" />
            </div>
            <h2 className="text-xl font-bold text-neutral-900 mb-2">
              Are you sure?
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 mb-6 leading-relaxed">
              If you decline the privacy policy, you won&apos;t be able to create an account or host/book on Experience Stays.
            </p>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => setStep('COMMUNITY_COMMIT')}
                className="w-full py-3 rounded-xl bg-neutral-900 hover:bg-black text-white font-semibold text-sm transition-all"
              >
                No, go back
              </button>

              <button
                type="button"
                onClick={onClose}
                className="w-full py-3 rounded-xl border border-neutral-300 text-neutral-700 hover:bg-neutral-50 font-medium text-sm transition-colors"
              >
                Yes, cancel sign-up
              </button>
            </div>
          </div>
        )}

        {/* Try Another Way Modal (Matching Reference Images 3 and 5) */}
        {tryAnotherWayModal !== 'NONE' && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fade-in">
            <div className="bg-white rounded-3xl w-full max-w-md p-6 sm:p-8 shadow-2xl border border-neutral-100 relative animate-scale-up">
              <div className="flex items-center justify-between pb-4 border-b border-neutral-100">
                <h3 className="text-xl font-bold text-neutral-900">Try another way</h3>
                <button
                  type="button"
                  onClick={() => setTryAnotherWayModal('NONE')}
                  className="w-8 h-8 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-500 hover:text-neutral-900 transition-colors"
                  title="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-4 space-y-3">
                {tryAnotherWayModal === 'FROM_OTP' ? (
                  /* Option from OTP: Enter Password (Image 3) */
                  <button
                    type="button"
                    onClick={() => {
                      setTryAnotherWayModal('NONE');
                      setStep('PASSWORD');
                      setErrorMessage(null);
                    }}
                    className="w-full flex items-center justify-between p-4 rounded-2xl border border-neutral-200 hover:border-neutral-900 hover:bg-neutral-50/80 transition-all group"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-full bg-neutral-100 group-hover:bg-neutral-200 flex items-center justify-center text-neutral-900 transition-colors">
                        <Lock className="w-5 h-5" />
                      </div>
                      <div className="text-left">
                        <span className="block text-sm font-semibold text-neutral-900">
                          Enter your password
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-neutral-400 group-hover:text-neutral-900 transition-colors" />
                  </button>
                ) : (
                  /* Option from Password: Get a code via email/SMS (Image 5) */
                  <button
                    type="button"
                    onClick={() => {
                      setTryAnotherWayModal('NONE');
                      setStep('OTP');
                      setErrorMessage(null);
                    }}
                    className="w-full flex items-center justify-between p-4 rounded-2xl border border-neutral-200 hover:border-neutral-900 hover:bg-neutral-50/80 transition-all group"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-full bg-neutral-100 group-hover:bg-neutral-200 flex items-center justify-center text-neutral-900 transition-colors">
                        {identifier.includes('@') ? <Mail className="w-5 h-5" /> : <Phone className="w-5 h-5" />}
                      </div>
                      <div className="text-left">
                        <span className="block text-sm font-semibold text-neutral-900">
                          Send a code to {identifier}
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-neutral-400 group-hover:text-neutral-900 transition-colors" />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
