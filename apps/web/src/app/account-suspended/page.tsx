'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  Lock,
  Clock,
  AlertTriangle,
  Ban,
  CheckCircle2,
  Loader2,
  ArrowLeft,
} from 'lucide-react';
import { ExperienceStaysLoader } from '../../components/common/ExperienceStaysLoader';

function AccountSuspendedContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tokenParam = searchParams.get('token') || '';

  const [appealToken, setAppealToken] = useState('');
  const [view, setView] = useState<'NOTICE' | 'STATEMENT'>('NOTICE');
  const [statement, setStatement] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const [appealData, setAppealData] = useState<{
    userId?: string;
    email?: string;
    phone?: string;
    firstName?: string;
    lastName?: string;
    isSuspended: boolean;
    appealCount: number;
    canSubmitAppeal: boolean;
    latestAppeal: any | null;
    appeals: any[];
  } | null>(null);

  const fetchAppealStatus = async (tokenToUse: string) => {
    if (!tokenToUse) {
      setErrorMsg('Please sign in to verify your identity and view your appeal status.');
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
      const res = await fetch(`${apiUrl}/auth/appeals/status`, {
        headers: {
          Authorization: `Bearer ${tokenToUse}`,
        },
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.message || 'Failed to retrieve account appeal status.');
      }
      setAppealData(json.data);
    } catch (err: any) {
      setErrorMsg(err.message || 'Could not verify account appeal status.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const storedToken =
      tokenParam ||
      (typeof window !== 'undefined' ? sessionStorage.getItem('es_appeal_token') || '' : '');
    if (storedToken) {
      setAppealToken(storedToken);
      fetchAppealStatus(storedToken);
    } else {
      setErrorMsg('Please sign in to verify your identity and view your appeal status.');
      setIsLoading(false);
    }
  }, [tokenParam]);

  const handleSubmitAppeal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!appealToken) {
      setErrorMsg('Your appeal session has expired. Please sign in again to verify your identity.');
      return;
    }
    if (!statement.trim() || statement.trim().length < 10) {
      setErrorMsg('Please write a statement explaining your situation (minimum 10 characters).');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg(null);
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
      const res = await fetch(`${apiUrl}/auth/appeals`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${appealToken}`,
        },
        body: JSON.stringify({
          statement: statement.trim(),
        }),
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.message || 'Failed to submit appeal.');
      }

      setSuccessMsg(json.message || 'Your appeal has been submitted successfully.');
      setStatement('');
      setView('NOTICE');
      await fetchAppealStatus(appealToken);
    } catch (err: any) {
      setErrorMsg(err.message || 'Appeal submission failed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Determine Appeal States
  const appealCount = appealData?.appealCount || 0;
  const latestAppeal = appealData?.latestAppeal;
  const isLatestPending = latestAppeal?.status === 'PENDING';
  const isFirstRejected = appealCount === 1 && latestAppeal?.status === 'REJECTED';
  const isSecondRejected = appealCount >= 2 && latestAppeal?.status === 'REJECTED';
  const canSubmit = appealData ? appealData.canSubmitAppeal : true;

  return (
    <div className="min-h-screen bg-white flex flex-col text-neutral-900 font-sans antialiased">
      {/* Top Header */}
      <header className="h-20 border-b border-neutral-200/80 px-6 sm:px-12 flex items-center justify-between bg-white shrink-0">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/images/full-logo.png"
            alt="Experience Stays Logo"
            width={160}
            height={40}
            className="h-9 w-auto object-contain"
            priority
          />
        </Link>

        {view === 'STATEMENT' ? (
          <button
            type="button"
            onClick={() => setView('NOTICE')}
            className="text-xs sm:text-sm font-semibold text-neutral-600 hover:text-neutral-900 transition-colors"
          >
            Save and exit
          </button>
        ) : (
          <Link
            href="/"
            className="text-xs sm:text-sm font-semibold text-neutral-600 hover:text-neutral-900 transition-colors"
          >
            Return to Home
          </Link>
        )}
      </header>

      {/* Main Body */}
      <main className="flex-1 max-w-2xl w-full mx-auto px-6 py-10 sm:py-16">
        {isLoading ? (
          <div className="py-24 flex flex-col items-center justify-center">
            <ExperienceStaysLoader size="md" text="Checking account status..." />
          </div>
        ) : view === 'NOTICE' ? (
          /* Image 2: Your account has been removed Notice */
          <div className="space-y-8 animate-fade-in">
            {/* Header Title */}
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
                Your account has been removed
              </h1>
              <p className="mt-4 text-sm sm:text-base text-neutral-700 leading-relaxed">
                We have an important update to share about your Experience Stays account. We&apos;ve
                removed your account from the Experience Stays platform because you haven&apos;t
                followed our{' '}
                <span className="underline font-medium cursor-pointer hover:text-neutral-900">
                  policy on interacting honestly
                </span>
                . This means you&apos;ll no longer be able to make reservations or use Experience
                Stays.
              </p>
            </div>

            {/* Why we made this decision */}
            <div>
              <h2 className="text-base sm:text-lg font-bold text-neutral-900">
                Why we made this decision
              </h2>
              <p className="mt-2 text-sm text-neutral-700 leading-relaxed">
                Your account has been suspended following a review of activity that may violate
                Experience Stays platform or community policies. You can submit an appeal below if
                you believe this decision was made in error.
              </p>
            </div>

            {/* What this means for your account */}
            <div>
              <h2 className="text-base sm:text-lg font-bold text-neutral-900">
                What this means for your account
              </h2>
              <ul className="mt-2 space-y-2 text-sm text-neutral-700">
                <li className="flex items-start gap-2">
                  <span className="text-neutral-400">•</span>
                  <span>
                    Any future reservations have been cancelled and fully refunded. Refund timing
                    will depend on{' '}
                    <span className="underline font-medium cursor-pointer hover:text-neutral-900">
                      processing times for your payment method
                    </span>
                    .
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-neutral-400">•</span>
                  <span>
                    You can still access your privacy settings and{' '}
                    <span className="underline font-medium cursor-pointer hover:text-neutral-900">
                      manage your personal data
                    </span>
                    .
                  </span>
                </li>
              </ul>
            </div>

            {/* Success Banner if appeal was just submitted */}
            {successMsg && (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-semibold flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            {/* Conditional Status Messages based on Appeals History */}
            {isLatestPending && (
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm font-medium flex items-center gap-3">
                <Clock className="w-5 h-5 text-amber-600 shrink-0" />
                <div>
                  <span className="font-bold">Appeal Under Review: </span>
                  Your appeal #{latestAppeal?.appealNumber || 1} has been submitted and is currently
                  under review by our platform governance team. You will be notified once a decision
                  is reached.
                </div>
              </div>
            )}

            {isFirstRejected && (
              <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-xs sm:text-sm font-medium flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
                <div>
                  <span className="font-bold">1st Appeal Rejected: </span>
                  Your first appeal was reviewed and rejected by the admin team. You may submit a
                  2nd and final statement for reconsideration.
                </div>
              </div>
            )}

            {isSecondRejected && (
              <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-900 text-xs sm:text-sm font-medium flex items-center gap-3">
                <Ban className="w-5 h-5 text-red-600 shrink-0" />
                <div>
                  <span className="font-bold">Maximum Appeals Reached: </span>
                  Your 2nd appeal was rejected. You have reached the maximum number of appeals
                  permitted for this account. This decision is final.
                </div>
              </div>
            )}

            {/* Did we make a mistake? & Action Button */}
            {!isSecondRejected && (
              <div className="pt-2 space-y-4">
                <h2 className="text-base sm:text-lg font-bold text-neutral-900">
                  Did we make a mistake?
                </h2>
                <p className="text-sm text-neutral-700 leading-relaxed">
                  We understand that the information we have may not tell the full story. Please
                  submit an appeal if anything appears incorrect or if you&apos;d like to share more
                  details that we should consider.
                </p>

                {canSubmit && (
                  <button
                    type="button"
                    onClick={() => setView('STATEMENT')}
                    className="inline-block px-6 py-3 rounded-xl border border-neutral-900 bg-white hover:bg-neutral-50 text-neutral-900 text-sm font-bold shadow-2xs transition-colors"
                  >
                    {isFirstRejected ? 'Submit second appeal' : 'Submit an appeal'}
                  </button>
                )}
              </div>
            )}
          </div>
        ) : (
          /* Image 3: Write your statement Screen */
          <div className="space-y-6 animate-fade-in">
            <button
              type="button"
              onClick={() => setView('NOTICE')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-500 hover:text-neutral-900 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to notice</span>
            </button>

            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
                Write your statement
              </h1>
              <p className="mt-2 text-sm sm:text-base text-neutral-600 leading-relaxed">
                Tell us more about the situation. You&apos;ll be able to add photos or other files
                in the next step.
              </p>
            </div>

            {errorMsg && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmitAppeal} className="space-y-4">
              <div className="space-y-2">
                <textarea
                  value={statement}
                  onChange={(e) => setStatement(e.target.value)}
                  rows={8}
                  placeholder="Explain what happened or why you believe your account should be reinstated..."
                  className="w-full p-4 rounded-2xl border border-neutral-300 focus:outline-none focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900 text-sm text-neutral-900 placeholder:text-neutral-400 resize-none shadow-xs"
                />
              </div>

              {/* Privacy Notice with Lock Icon */}
              <div className="p-3.5 rounded-xl bg-neutral-100/80 text-xs text-neutral-600 flex items-center gap-2.5">
                <Lock className="w-4 h-4 text-neutral-700 shrink-0" />
                <span>
                  We won&apos;t share your appeal with anyone other than the team reviewing it.{' '}
                  <span className="underline font-medium cursor-pointer hover:text-neutral-900">
                    Review our Privacy Policy
                  </span>
                  .
                </span>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-neutral-900 text-white font-bold text-sm hover:bg-black transition-colors shadow-xs disabled:opacity-50"
                >
                  {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>{isSubmitting ? 'Submitting statement...' : 'Submit statement'}</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}

export default function AccountSuspendedPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs text-neutral-400">Loading...</div>}>
      <AccountSuspendedContent />
    </Suspense>
  );
}