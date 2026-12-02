'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { getSafeRedirectUrl } from '@/lib/safe-redirect';
import { Mail, ChevronRight, ArrowLeft, Loader2 } from 'lucide-react';

function maskEmail(email?: string) {
  if (!email || typeof email !== 'string' || !email.includes('@')) {
    return 'ga•••••@ds•••••.com';
  }
  const parts = email.split('@');
  const user = parts[0] ?? '';
  const domain = parts[1] ?? 'example.com';
  const userMask = user.length <= 2 ? user : user.slice(0, 2) + '•••••';
  const domainParts = domain.split('.');
  const dName = domainParts[0] ?? 'com';
  const dRest = domainParts.slice(1).join('.');
  const domainMask = dName.length <= 2 ? dName : dName.slice(0, 2) + '•••••';
  return `${userMask}@${domainMask}.${dRest || 'com'}`;
}

function maskPhone(phone?: string) {
  if (!phone || typeof phone !== 'string') {
    return '+91 98••••••10';
  }
  const clean = phone.replace(/[^0-9]/g, '');
  if (clean.length < 4) return '+91 ' + clean;
  const start = clean.slice(0, 2);
  const end = clean.slice(-2);
  return `+91 ${start}••••••${end}`;
}

type AirlockStep =
  | 'OPTIONS'
  | 'VERIFY_EMAIL'
  | 'VERIFY_PHONE'
  | 'UPDATE_EMAIL_INPUT'
  | 'VERIFY_NEW_EMAIL';

function AirlockContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = getSafeRedirectUrl(searchParams.get('redirect_url'));

  const [currentUser, setCurrentUser] = useState<any | null>(null);
  const [step, setStep] = useState<AirlockStep>('OPTIONS');
  const [emailOtp, setEmailOtp] = useState('');
  const [phoneOtp, setPhoneOtp] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [resendText, setResendText] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('currentUser');
      if (stored) {
        const parsed = JSON.parse(stored);
        setCurrentUser(parsed);
        if (parsed.email) {
          setNewEmail(parsed.email);
        }
        if (parsed.isEmailVerified && !parsed.isPhoneVerified) {
          setStep('VERIFY_PHONE');
        }
      }
    } catch {
      // Ignored
    }
  }, []);

  const requestVerificationOtp = async (identifierToSend: string) => {
    if (!identifierToSend) return;
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
      const res = await fetch(`${apiUrl}/auth/otp-request`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: identifierToSend }),
      });
      const json = await res.json();
      if (json?.data?.devOtp) {
        console.log(`[Dev] Verification code for ${identifierToSend}:`, json.data.devOtp);
      }
    } catch {
      // Handled on verify
    }
  };

  useEffect(() => {
    if (step === 'VERIFY_EMAIL' && currentUser?.email) {
      requestVerificationOtp(currentUser.email);
    } else if (step === 'VERIFY_NEW_EMAIL' && newEmail.trim()) {
      requestVerificationOtp(newEmail.trim());
    } else if (step === 'VERIFY_PHONE' && currentUser?.phone) {
      requestVerificationOtp(currentUser.phone);
    }
  }, [step]);

  const handleEmailOtpChange = (val: string) => {
    const digits = val.replace(/[^0-9]/g, '').slice(0, 6);
    setEmailOtp(digits);
    if (digits.length === 6) {
      setResendText(null);
      setStep('VERIFY_PHONE');
    }
  };

  const handleSendCodeToNewEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!newEmail.trim() || !newEmail.includes('@')) {
      setFormError('Please enter a valid email address.');
      return;
    }
    setStep('VERIFY_NEW_EMAIL');
  };

  const handleNewEmailOtpChange = (val: string) => {
    const digits = val.replace(/[^0-9]/g, '').slice(0, 6);
    setEmailOtp(digits);
    if (digits.length === 6) {
      setResendText(null);
      setStep('VERIFY_PHONE');
    }
  };

  const handlePhoneOtpChange = (val: string) => {
    const digits = val.replace(/[^0-9]/g, '').slice(0, 6);
    setFormError(null);
    setPhoneOtp(digits);
    if (digits.length === 6) {
      completeVerification(digits);
    }
  };

  const completeVerification = async (submittedPhoneOtp?: string) => {
    setIsLoading(true);
    setFormError(null);
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
      const token = localStorage.getItem('accessToken');
      if (!token) {
        setFormError('Please sign in again to complete verification.');
        return;
      }

      const sendConfirm = (bearerToken: string) =>
        fetch(`${apiUrl}/auth/airlock-confirm`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${bearerToken}`,
          },
          body: JSON.stringify({
            email: newEmail && newEmail.includes('@') ? newEmail.trim() : undefined,
            emailOtp: emailOtp.length === 6 ? emailOtp : undefined,
            phoneOtp: (submittedPhoneOtp || phoneOtp).length === 6 ? (submittedPhoneOtp || phoneOtp) : undefined,
          }),
        });

      let res = await sendConfirm(token);
      if (res.status === 401) {
        const refreshRes = await fetch(`${apiUrl}/auth/refresh`, {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({}),
        });
        const refreshJson = await refreshRes.json().catch(() => ({}));
        const freshToken = refreshJson?.data?.accessToken;
        if (refreshRes.ok && freshToken) {
          localStorage.setItem('accessToken', freshToken);
          res = await sendConfirm(freshToken);
        } else {
          localStorage.removeItem('accessToken');
          localStorage.removeItem('currentUser');
          router.replace('/login?redirect_url=/airlock');
          return;
        }
      }
      const json = await res.json();
      if (!res.ok) {
        setFormError(json?.message || 'Verification failed. Please check your confirmation codes.');
        return;
      }

      if (json?.data) {
        localStorage.setItem('currentUser', JSON.stringify(json.data));
      } else if (currentUser) {
        const updated = {
          ...currentUser,
          email: newEmail && newEmail.includes('@') ? newEmail.trim() : currentUser.email,
          isPhoneVerified: true,
          isEmailVerified: true,
        };
        localStorage.setItem('currentUser', JSON.stringify(updated));
      }
      const destination = redirectUrl || '/explore';
      const separator = destination.includes('?') ? '&' : '?';
      router.push(`${destination}${separator}verified=true`);
    } catch {
      setFormError('Network error while verifying account.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      {/* Top Header */}
      <header className="w-full border-b border-neutral-200/80 bg-white sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center group">
            <Image
              src="/images/full-logo.png"
              alt="Experience Stays"
              width={180}
              height={44}
              className="h-10 w-auto object-contain transition-transform group-hover:scale-105"
              priority
            />
          </Link>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-6 sm:px-8 pt-12 sm:pt-16 pb-24">
        {step === 'OPTIONS' && (
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight mb-2.5">
              Let us know it's really you
            </h1>
            <p className="text-sm sm:text-base text-neutral-600 mb-10 leading-relaxed font-normal">
              To continue, you'll need to confirm your account through one of the following options.
            </p>

            <div className="border-t border-neutral-200">
              {/* Option 1 */}
              <button
                type="button"
                onClick={() => {
                  setEmailOtp('');
                  setPhoneOtp('');
                  setResendText(null);
                  setStep('VERIFY_EMAIL');
                }}
                className="w-full flex items-center justify-between py-5 border-b border-neutral-200 hover:bg-neutral-50/80 px-2 sm:px-3 text-left transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <Mail className="w-6 h-6 text-neutral-800 shrink-0" strokeWidth={1.5} />
                  <span className="text-base text-neutral-900 font-normal group-hover:text-black">
                    Verify email and phone
                  </span>
                </div>
                <ChevronRight className="w-5 h-5 text-neutral-500 group-hover:text-neutral-900 transition-colors" />
              </button>

              {/* Option 2 */}
              <button
                type="button"
                onClick={() => {
                  setFormError(null);
                  setResendText(null);
                  setStep('UPDATE_EMAIL_INPUT');
                }}
                className="w-full flex items-center justify-between py-5 border-b border-neutral-200 hover:bg-neutral-50/80 px-2 sm:px-3 text-left transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <svg className="w-6 h-6 text-neutral-800 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                    <circle cx="5" cy="8" r="1.5" />
                    <circle cx="12" cy="8" r="1.5" />
                    <circle cx="19" cy="8" r="1.5" />
                    <circle cx="5" cy="16" r="1.5" />
                    <circle cx="12" cy="16" r="1.5" />
                    <circle cx="19" cy="16" r="1.5" />
                  </svg>
                  <span className="text-base text-neutral-900 font-normal group-hover:text-black">
                    Update email, verify phone
                  </span>
                </div>
                <ChevronRight className="w-5 h-5 text-neutral-500 group-hover:text-neutral-900 transition-colors" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: VERIFY EMAIL */}
        {step === 'VERIFY_EMAIL' && (
          <div className="animate-fade-in max-w-lg">
            <button
              type="button"
              onClick={() => setStep('OPTIONS')}
              className="w-9 h-9 -ml-2 mb-6 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-800 transition-colors"
              title="Go back"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            <span className="text-[11px] font-bold text-rose-600 uppercase tracking-wider block mb-1">
              Step 1 of 2: Email Verification
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight mb-2.5">
              Enter your verification code
            </h1>
            <p className="text-sm sm:text-base text-neutral-700 mb-8 leading-relaxed font-normal">
              Enter the code we've emailed to{' '}
              <span className="font-semibold text-neutral-900">
                {maskEmail(currentUser?.email)}
              </span>
              .
            </p>

            <div className="relative w-full max-w-[280px]">
              <input
                type="tel"
                inputMode="numeric"
                maxLength={6}
                value={emailOtp}
                onChange={(e) => handleEmailOtpChange(e.target.value)}
                autoFocus
                className="absolute inset-0 w-full h-full opacity-0 cursor-text z-10"
                aria-label="6-digit verification code"
              />
              <div className="w-full py-3.5 px-4 rounded-xl border border-neutral-900 flex items-center justify-center gap-3.5 sm:gap-4 font-mono text-xl sm:text-2xl text-neutral-900 select-none bg-white">
                {[0, 1, 2, 3, 4, 5].map((idx) => {
                  const char = emailOtp[idx];
                  const isCursor = idx === emailOtp.length && emailOtp.length < 6;
                  return (
                    <span key={idx} className="relative w-4 h-7 flex items-center justify-center font-medium">
                      {char ? (
                        <span>{char}</span>
                      ) : isCursor ? (
                        <span className="w-[2px] h-5 sm:h-6 bg-neutral-900 rounded-full animate-caret inline-block" />
                      ) : (
                        <span className="text-neutral-400 font-normal">-</span>
                      )}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 text-xs sm:text-sm text-neutral-900">
              Haven't received an email?{' '}
              <button
                type="button"
                onClick={() => {
                  if (currentUser?.email) {
                    requestVerificationOtp(currentUser.email);
                  }
                  setFormError(null);
                  setResendText('A new verification code has been sent.');
                  setTimeout(() => setResendText(null), 3500);
                }}
                className="font-semibold underline hover:text-rose-600 transition-colors"
              >
                Try again
              </button>
            </div>

            {resendText && (
              <div className="mt-2 text-xs text-emerald-600 font-medium">
                {resendText}
              </div>
            )}

            {isLoading && (
              <div className="mt-6 flex items-center gap-2 text-xs text-neutral-500">
                <Loader2 className="w-4 h-4 animate-spin text-rose-600" />
                <span>Verifying email code...</span>
              </div>
            )}
          </div>
        )}

        {/* STEP 3: UPDATE EMAIL INPUT */}
        {step === 'UPDATE_EMAIL_INPUT' && (
          <div className="animate-fade-in max-w-lg">
            <button
              type="button"
              onClick={() => setStep('OPTIONS')}
              className="w-9 h-9 -ml-2 mb-6 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-800 transition-colors"
              title="Go back"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight mb-2.5">
              Update your email address
            </h1>
            <p className="text-sm sm:text-base text-neutral-600 mb-8 leading-relaxed font-normal">
              Enter your updated email address. We'll send a confirmation code to make sure it's yours.
            </p>

            <form onSubmit={handleSendCodeToNewEmail} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  New email address
                </label>
                <input
                  type="email"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  placeholder="name@example.com"
                  required
                  autoFocus
                  className="w-full px-4 py-3 rounded-xl border border-neutral-300 focus:border-neutral-900 text-neutral-900 text-sm outline-none transition-all"
                />
              </div>

              {formError && (
                <p className="text-xs text-rose-600 font-medium">{formError}</p>
              )}

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-neutral-900 hover:bg-black text-white font-semibold text-sm transition-all"
              >
                Send code to new email
              </button>
            </form>
          </div>
        )}

        {/* STEP 4: VERIFY NEW EMAIL */}
        {step === 'VERIFY_NEW_EMAIL' && (
          <div className="animate-fade-in max-w-lg">
            <button
              type="button"
              onClick={() => setStep('UPDATE_EMAIL_INPUT')}
              className="w-9 h-9 -ml-2 mb-6 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-800 transition-colors"
              title="Go back"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            <span className="text-[11px] font-bold text-rose-600 uppercase tracking-wider block mb-1">
              Step 1 of 2: New Email Verification
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight mb-2.5">
              Verify your new email
            </h1>
            <p className="text-sm sm:text-base text-neutral-600 mb-8 leading-relaxed font-normal">
              Enter the code we've emailed to{' '}
              <span className="font-semibold text-neutral-900">
                {maskEmail(newEmail)}
              </span>
              .
            </p>

            <div className="relative w-full max-w-[280px]">
              <input
                type="tel"
                inputMode="numeric"
                maxLength={6}
                value={emailOtp}
                onChange={(e) => handleNewEmailOtpChange(e.target.value)}
                autoFocus
                className="absolute inset-0 w-full h-full opacity-0 cursor-text z-10"
                aria-label="6-digit new email verification code"
              />
              <div className="w-full py-3.5 px-4 rounded-xl border border-neutral-900 flex items-center justify-center gap-3.5 sm:gap-4 font-mono text-xl sm:text-2xl text-neutral-900 select-none bg-white">
                {[0, 1, 2, 3, 4, 5].map((idx) => {
                  const char = emailOtp[idx];
                  const isCursor = idx === emailOtp.length && emailOtp.length < 6;
                  return (
                    <span key={idx} className="relative w-4 h-7 flex items-center justify-center font-medium">
                      {char ? (
                        <span>{char}</span>
                      ) : isCursor ? (
                        <span className="w-[2px] h-5 sm:h-6 bg-neutral-900 rounded-full animate-caret inline-block" />
                      ) : (
                        <span className="text-neutral-400 font-normal">-</span>
                      )}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 text-xs sm:text-sm text-neutral-900">
              Haven't received an email?{' '}
              <button
                type="button"
                onClick={() => {
                  if (newEmail.trim()) {
                    requestVerificationOtp(newEmail.trim());
                  }
                  setFormError(null);
                  setResendText('A new verification code has been sent to your new email.');
                  setTimeout(() => setResendText(null), 3500);
                }}
                className="font-semibold underline hover:text-rose-600 transition-colors"
              >
                Try again
              </button>
            </div>

            {resendText && (
              <div className="mt-2 text-xs text-emerald-600 font-medium">
                {resendText}
              </div>
            )}

            {isLoading && (
              <div className="mt-6 flex items-center gap-2 text-xs text-neutral-500">
                <Loader2 className="w-4 h-4 animate-spin text-rose-600" />
                <span>Verifying new email code...</span>
              </div>
            )}
          </div>
        )}

        {/* STEP 5: VERIFY PHONE NUMBER */}
        {step === 'VERIFY_PHONE' && (
          <div className="animate-fade-in max-w-lg">
            <button
              type="button"
              onClick={() => setStep('OPTIONS')}
              className="w-9 h-9 -ml-2 mb-6 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-800 transition-colors"
              title="Go back"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            <span className="text-[11px] font-bold text-rose-600 uppercase tracking-wider block mb-1">
              Step 2 of 2: Mobile Number Verification
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight mb-2.5">
              Confirm your phone number
            </h1>
            <p className="text-sm sm:text-base text-neutral-600 mb-8 leading-relaxed font-normal">
              Enter the 6-digit confirmation code we sent via SMS to{' '}
              <span className="font-semibold text-neutral-900">
                {maskPhone(currentUser?.phone)}
              </span>
              .
            </p>

            <div className="relative w-full max-w-[280px]">
              <input
                type="tel"
                inputMode="numeric"
                maxLength={6}
                value={phoneOtp}
                onChange={(e) => handlePhoneOtpChange(e.target.value)}
                autoFocus
                className="absolute inset-0 w-full h-full opacity-0 cursor-text z-10"
                aria-label="6-digit mobile verification code"
              />
              <div className="w-full py-3.5 px-4 rounded-xl border border-neutral-900 flex items-center justify-center gap-3.5 sm:gap-4 font-mono text-xl sm:text-2xl text-neutral-900 select-none bg-white">
                {[0, 1, 2, 3, 4, 5].map((idx) => {
                  const char = phoneOtp[idx];
                  const isCursor = idx === phoneOtp.length && phoneOtp.length < 6;
                  return (
                    <span key={idx} className="relative w-4 h-7 flex items-center justify-center font-medium">
                      {char ? (
                        <span>{char}</span>
                      ) : isCursor ? (
                        <span className="w-[2px] h-5 sm:h-6 bg-neutral-900 rounded-full animate-caret inline-block" />
                      ) : (
                        <span className="text-neutral-400 font-normal">-</span>
                      )}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 text-xs sm:text-sm text-neutral-900">
              Haven't received an SMS?{' '}
              <button
                type="button"
                onClick={() => {
                  if (currentUser?.phone) {
                    requestVerificationOtp(currentUser.phone);
                  }
                  setFormError(null);
                  setResendText('A new SMS verification code has been sent.');
                  setTimeout(() => setResendText(null), 3500);
                }}
                className="font-semibold underline hover:text-rose-600 transition-colors"
              >
                Send again
              </button>
            </div>

            {formError && (
              <div className="mt-3 text-xs text-rose-600 font-medium">
                {formError}
              </div>
            )}

            {resendText && (
              <div className="mt-2 text-xs text-emerald-600 font-medium">
                {resendText}
              </div>
            )}

            {isLoading && (
              <div className="mt-6 flex items-center gap-2 text-xs text-neutral-500">
                <Loader2 className="w-4 h-4 animate-spin text-rose-600" />
                <span>Verifying code & confirming account...</span>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default function AirlockPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-rose-600" />
        </div>
      }
    >
      <AirlockContent />
    </Suspense>
  );
}
