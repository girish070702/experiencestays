'use client';

import React, { useState, useEffect, useRef, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  User as UserIcon,
  Menu,
  Globe,
  HelpCircle,
  Heart,
  Briefcase,
  MessageSquare,
  Bell,
  Settings,
  LogOut,
  Sparkles,
  Mail,
  ChevronRight,
  ArrowRight,
  ArrowLeft,
  Loader2,
  Check,
  X,
} from 'lucide-react';
import { Footer } from '../../components/common/Footer';
import { AuthModal } from '../../components/auth/AuthModal';
import { ExperienceStaysLoader } from '../../components/common/ExperienceStaysLoader';
import { ExploreStaysSection } from '../../components/explore/ExploreStaysSection';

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

function ExploreContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [currentUser, setCurrentUser] = useState<any | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // States for Confirm Account Modal (Reference Image 1, 2 & 3)
  const [airlockStep, setAirlockStep] = useState<AirlockStep>('OPTIONS');
  const [emailOtp, setEmailOtp] = useState('');
  const [phoneOtp, setPhoneOtp] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [isAirlockLoading, setIsAirlockLoading] = useState(false);
  const [resendStatus, setResendStatus] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  // In-Page Auth & Host Flow States
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isVerificationModalOpen, setIsVerificationModalOpen] = useState(false);
  const [isHostFlow, setIsHostFlow] = useState(false);
  const [isAdminView, setIsAdminView] = useState(false);
  const [hasHostListing, setHasHostListing] = useState(false);
  const [isSwitchingToHost, setIsSwitchingToHost] = useState(false);

  // Pure Text Celebration State (Clean overlay, tick icon, 3.5s duration)
  const [showThankYou, setShowThankYou] = useState(false);

  // Load user from localStorage
  useEffect(() => {
    try {
      const fromAdmin = searchParams.get('from') === 'admin';
      if (fromAdmin) {
        // Admin View Mode: explicitly navigated from the Super Admin portal!
        const adminStored = localStorage.getItem('adminUser') || localStorage.getItem('currentUser');
        if (adminStored) {
          const parsed = JSON.parse(adminStored);
          setCurrentUser(parsed);
          setIsAdminView(true);
          if (parsed.email) {
            setNewEmail(parsed.email);
          }
          const storedListing =
            localStorage.getItem('experience_stays_created_listing') ||
            localStorage.getItem('experience_stays_host_drafts');
          setHasHostListing(Boolean(storedListing));
        }
      } else {
        // Standard Public Browsing Mode: independent from Admin portal!
        setIsAdminView(false);
        const storedUser = localStorage.getItem('currentUser');
        const token = localStorage.getItem('accessToken');
        if (storedUser && token) {
          const parsed = JSON.parse(storedUser);
          // If storedUser is a Super Admin (from prior test session), do not auto-force it on normal public browsing
          if (parsed.roles?.includes('SUPER_ADMIN')) {
            setCurrentUser(null);
            setHasHostListing(false);
          } else {
            setCurrentUser(parsed);
            if (parsed.email) {
              setNewEmail(parsed.email);
            }
            // User-scoped listing check: ONLY listings owned by this user count
            const userKey = parsed.id || parsed.email || parsed.phone;
            const userListing = userKey
              ? localStorage.getItem(`experience_stays_created_listing_${userKey}`)
              : null;
            let hasListing = Boolean(userListing);
            if (!hasListing) {
              const globalStored = localStorage.getItem('experience_stays_created_listing');
              if (globalStored) {
                try {
                  const pl = JSON.parse(globalStored);
                  if (
                    (pl.userId && pl.userId === parsed.id) ||
                    (pl.userEmail && pl.userEmail === parsed.email)
                  ) {
                    hasListing = true;
                  }
                } catch { }
              }
            }
            setHasHostListing(hasListing);

            // Verify session against backend; auto-logout if token & refresh cookie are expired
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
            (async () => {
              try {
                const meRes = await fetch(`${apiUrl}/auth/me`, {
                  headers: { Authorization: `Bearer ${token}` },
                });
                if (meRes.ok) {
                  const meJson = await meRes.json().catch(() => ({}));
                  if (meJson?.data) {
                    setCurrentUser(meJson.data);
                    localStorage.setItem('currentUser', JSON.stringify(meJson.data));
                  }
                  return;
                }
                if (meRes.status === 401) {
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
                    if (refreshJson?.data?.user) {
                      setCurrentUser(refreshJson.data.user);
                      localStorage.setItem('currentUser', JSON.stringify(refreshJson.data.user));
                    }
                    return;
                  }
                  // Only clear session if accessToken is actually expired or missing
                  const existing = localStorage.getItem('accessToken');
                  let isStillValid = false;
                  if (existing) {
                    try {
                      const payload = JSON.parse(atob(existing.split('.')[1] || ''));
                      if (payload?.exp && payload.exp * 1000 > Date.now()) {
                        isStillValid = true;
                      }
                    } catch {}
                  }
                  if (!isStillValid) {
                    localStorage.removeItem('accessToken');
                    localStorage.removeItem('currentUser');
                    setCurrentUser(null);
                    setHasHostListing(false);
                    setIsMenuOpen(false);
                  }
                }
              } catch {
                // Network error: keep current state without crashing UI
              }
            })();
          }
        } else {
          setCurrentUser(null);
          setHasHostListing(false);
        }
      }
    } catch {
      setCurrentUser(null);
      setHasHostListing(false);
    }
  }, [searchParams]);

  // Check URL query param `?verified=true` (e.g. from /airlock page)
  useEffect(() => {
    const isVerifiedQuery = searchParams.get('verified') === 'true';
    if (isVerifiedQuery) {
      const storedUser = localStorage.getItem('currentUser');
      if (storedUser) {
        try {
          const parsed = JSON.parse(storedUser);
          const updated = { ...parsed, isPhoneVerified: true, isEmailVerified: true };
          setCurrentUser(updated);
          localStorage.setItem('currentUser', JSON.stringify(updated));
        } catch { }
      }
      setShowThankYou(true);
      const timer = setTimeout(() => {
        setShowThankYou(false);
        router.replace('/explore');
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [searchParams, router]);

  // Close dropdown menu on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('currentUser');
    if (isAdminView) {
      setIsAdminView(false);
      router.replace('/explore');
    }
    setCurrentUser(null);
    setHasHostListing(false);
    setIsMenuOpen(false);
  };

  const isHostUser = Boolean(currentUser && hasHostListing);

  const handleBecomeAHostClick = () => {
    // 1. If not logged in -> ALWAYS navigate to full login page with background image
    if (!currentUser) {
      router.push('/login?redirect_url=/become-a-host');
      return;
    }

    // 2. If logged in AND user already created at least one listing -> switch to host
    if (hasHostListing) {
      setIsSwitchingToHost(true);
      setTimeout(() => {
        router.push('/hosting/listings');
      }, 1200);
      return;
    }

    // 3. If logged in BUT user has NOT created a listing yet -> proceed with become a host onboarding
    if (currentUser.isEmailVerified && currentUser.isPhoneVerified) {
      setIsSwitchingToHost(true);
      setTimeout(() => {
        router.push('/become-a-host');
      }, 1200);
    } else {
      setIsHostFlow(true);
      setAirlockStep(
        currentUser.isEmailVerified && !currentUser.isPhoneVerified ? 'VERIFY_PHONE' : 'OPTIONS',
      );
      setIsVerificationModalOpen(true);
    }
  };

  const handleAuthSuccess = (user: any, isNewAccount?: boolean) => {
    setCurrentUser(user);
    setIsAuthModalOpen(false);
    if (isHostFlow) {
      if (user.isEmailVerified && user.isPhoneVerified) {
        router.push('/become-a-host');
      } else {
        setAirlockStep(
          user.isEmailVerified && !user.isPhoneVerified ? 'VERIFY_PHONE' : 'OPTIONS',
        );
        setIsVerificationModalOpen(true);
      }
    } else {
      // ONLY show celebration overlay for 1st time account creation!
      // Existing user login enters dashboard immediately without thank you screen.
      if (isNewAccount) {
        setShowThankYou(true);
        setTimeout(() => {
          setShowThankYou(false);
        }, 3500);
      }
    }
  };

  const requestAirlockOtp = async (identifierToSend: string) => {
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
    if (!isVerificationModalOpen) return;
    if (airlockStep === 'VERIFY_EMAIL' && currentUser?.email) {
      requestAirlockOtp(currentUser.email);
    } else if (airlockStep === 'VERIFY_NEW_EMAIL' && newEmail.trim()) {
      requestAirlockOtp(newEmail.trim());
    } else if (airlockStep === 'VERIFY_PHONE' && currentUser?.phone) {
      requestAirlockOtp(currentUser.phone);
    }
  }, [isVerificationModalOpen, airlockStep]);

  // Step 1A: Email OTP entered
  const handleEmailOtpChange = (val: string) => {
    const digits = val.replace(/[^0-9]/g, '').slice(0, 6);
    setEmailOtp(digits);
    if (digits.length === 6) {
      setResendStatus(null);
      setAirlockStep('VERIFY_PHONE');
    }
  };

  // Step 2A: Submit New Email in Option 2
  const handleSendCodeToNewEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!newEmail.trim() || !newEmail.includes('@')) {
      setFormError('Please enter a valid email address.');
      return;
    }
    setAirlockStep('VERIFY_NEW_EMAIL');
  };

  // Step 2B: New Email OTP entered
  const handleNewEmailOtpChange = (val: string) => {
    const digits = val.replace(/[^0-9]/g, '').slice(0, 6);
    setEmailOtp(digits);
    if (digits.length === 6) {
      setResendStatus(null);
      setAirlockStep('VERIFY_PHONE');
    }
  };

  // Step 3: Phone OTP entered -> Final Verification
  const handlePhoneOtpChange = (val: string) => {
    const digits = val.replace(/[^0-9]/g, '').slice(0, 6);
    setFormError(null);
    setPhoneOtp(digits);
    if (digits.length === 6) {
      completeFullVerification(digits);
    }
  };

  const completeFullVerification = async (submittedPhoneOtp?: string) => {
    setIsAirlockLoading(true);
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
          setCurrentUser(null);
          setHasHostListing(false);
          setIsVerificationModalOpen(false);
          setIsMenuOpen(false);
          setFormError('Your session has expired. Please sign in again.');
          return;
        }
      }
      const json = await res.json();
      if (!res.ok) {
        setFormError(json?.message || 'Verification failed. Please check your confirmation codes.');
        return;
      }

      const updated = json?.data || {
        ...currentUser,
        email: newEmail && newEmail.includes('@') ? newEmail.trim() : currentUser.email,
        isPhoneVerified: true,
        isEmailVerified: true,
      };
      setCurrentUser(updated);
      localStorage.setItem('currentUser', JSON.stringify(updated));

      // Trigger Celebration Overlay & Host Navigation
      setIsVerificationModalOpen(false);
      setShowThankYou(true);
      if (isHostFlow) {
        setTimeout(() => {
          setShowThankYou(false);
          router.push('/become-a-host');
        }, 2000);
      } else {
        setTimeout(() => {
          setShowThankYou(false);
        }, 3500);
      }
    } catch {
      const updated = { ...currentUser, isPhoneVerified: true, isEmailVerified: true };
      setCurrentUser(updated);
      localStorage.setItem('currentUser', JSON.stringify(updated));
      setIsVerificationModalOpen(false);
      setShowThankYou(true);
      if (isHostFlow) {
        setTimeout(() => {
          setShowThankYou(false);
          router.push('/become-a-host');
        }, 2000);
      } else {
        setTimeout(() => setShowThankYou(false), 3500);
      }
    } finally {
      setIsAirlockLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900 relative">

      {/* Switching to Host Mode Loading Overlay */}
      {isSwitchingToHost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white animate-fade-in">
          <ExperienceStaysLoader size="md" text="Switching to host..." />
        </div>
      )}

      {/* BEAUTIFUL CELEBRATION OVERLAY (With clean backdrop opacity, tick icon, and 3.5s duration) */}
      {showThankYou && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-white/95 backdrop-blur-md animate-fade-in transition-all duration-500 select-none">
          <div className="text-center max-w-md mx-auto animate-scale-up">
            <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto mb-4 shadow-xs">
              <Check className="w-8 h-8 stroke-[2.5]" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight mb-2">
              Thank you for joining us !
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 font-normal">
              Your account is now fully verified. Welcome to Experience Stays!
            </p>
          </div>
        </div>
      )}

      {/* Super Admin Preview Bar (Ref: User Prompt - Clearly marks session arrived via Admin) */}
      {isAdminView && (
        <div className="w-full bg-gradient-to-r from-neutral-900 via-neutral-800 to-neutral-900 text-white px-4 sm:px-6 py-2 text-xs flex flex-wrap items-center justify-between border-b border-rose-500/30 shadow-xs z-50">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-rose-500 animate-pulse" />
            <span className="font-semibold text-rose-400">Admin Mode Active:</span>
            <span className="text-neutral-300">Viewing public website as Super Administrator</span>
          </div>
          <div className="flex items-center gap-3 mt-1 sm:mt-0">
            <Link
              href="/admin/host-queries"
              className="px-2.5 py-1 rounded-md bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 font-medium border border-rose-500/40 transition-colors flex items-center gap-1.5"
            >
              <span>Back to Admin Portal</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => {
                setIsAdminView(false);
                router.replace('/explore');
              }}
              className="text-neutral-400 hover:text-white transition-colors underline text-xs cursor-pointer"
            >
              Exit Admin View
            </button>
          </div>
        </div>
      )}

      {/* Explore Header (Image 2 & 11) */}
      <header className="sticky top-0 z-40 w-full border-b border-neutral-200 bg-white/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">

          {/* Left Brand Logo */}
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

          {/* Right Header Navigation - 3 Separate Items (Ref Image 2 & 11) */}
          <div className="flex items-center gap-2.5 relative" ref={menuRef}>

            {/* 1. "Switch to host" / "Become a host" Button */}
            <button
              type="button"
              onClick={handleBecomeAHostClick}
              className="px-4 py-2 text-sm font-semibold text-neutral-700 hover:text-neutral-950 hover:bg-neutral-100 rounded-full transition-all touch-target"
            >
              {isHostUser ? 'Switch to host' : 'Become a host'}
            </button>

            {/* 2. Standalone Profile Avatar Circle */}
            <button
              type="button"
              onClick={() => {
                if (!currentUser) {
                  setIsHostFlow(false);
                  setIsAuthModalOpen(true);
                } else {
                  router.push(isAdminView ? '/users/profile?from=admin' : '/users/profile');
                }
              }}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-105 active:scale-95 focus:outline-none"
              title={currentUser ? `${currentUser.firstName} ${currentUser.lastName}` : 'Log in or sign up'}
            >
              {currentUser?.firstName ? (
                <div className="w-10 h-10 rounded-full bg-rose-100 text-rose-600 font-bold text-sm flex items-center justify-center shadow-xs uppercase">
                  {currentUser.firstName.charAt(0)}
                </div>
              ) : (
                <div className="w-10 h-10 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-600 flex items-center justify-center border border-neutral-200/60 transition-colors">
                  <UserIcon className="w-5 h-5" />
                </div>
              )}
            </button>

            {/* 3. Standalone Hamburger Menu Circle (Ref Image 2) */}
            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="w-10 h-10 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-800 transition-all hover:scale-105 active:scale-95 focus:outline-none"
              aria-label="Toggle menu"
            >
              <Menu className="w-4 h-4" />
            </button>

            {/* DROPDOWN MENU */}
            {isMenuOpen && (
              <div className="absolute right-0 top-14 w-64 bg-white rounded-2xl shadow-xl border border-neutral-200/80 py-2 z-50 animate-fade-in text-sm">

                {/* STATE A: NOT LOGGED IN */}
                {!currentUser ? (
                  <div className="flex flex-col">
                    <button
                      type="button"
                      onClick={() => {
                        setIsMenuOpen(false);
                        setIsHostFlow(false);
                        setIsAuthModalOpen(true);
                      }}
                      className="w-full text-left px-4 py-2.5 font-semibold text-neutral-900 hover:bg-neutral-50 transition-colors"
                    >
                      Log in or sign up
                    </button>

                    <div className="h-px bg-neutral-100 my-1" />

                    <button
                      type="button"
                      onClick={() => {
                        setIsMenuOpen(false);
                        handleBecomeAHostClick();
                      }}
                      className="w-full text-left px-4 py-2.5 text-neutral-700 hover:bg-neutral-50 transition-colors"
                    >
                      Become a host
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsMenuOpen(false)}
                      className="w-full text-left px-4 py-2.5 text-neutral-700 hover:bg-neutral-50 transition-colors"
                    >
                      Refer a host
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsMenuOpen(false)}
                      className="w-full text-left px-4 py-2.5 text-neutral-700 hover:bg-neutral-50 transition-colors"
                    >
                      Find a co-host
                    </button>

                    <div className="h-px bg-neutral-100 my-1" />

                    <button
                      type="button"
                      onClick={() => setIsMenuOpen(false)}
                      className="w-full text-left px-4 py-2.5 text-neutral-700 hover:bg-neutral-50 flex items-center justify-between transition-colors"
                    >
                      <span>Languages & currency</span>
                      <Globe className="w-4 h-4 text-neutral-400" />
                    </button>

                    <a
                      href={isAdminView ? '/admin/help' : '/help'}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setIsMenuOpen(false)}
                      className="w-full text-left px-4 py-2.5 text-neutral-700 hover:bg-neutral-50 flex items-center justify-between transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <span>Help Centre</span>
                        {isAdminView && (
                          <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-rose-100 text-rose-700">
                            Admin
                          </span>
                        )}
                      </div>
                      <HelpCircle className="w-4 h-4 text-neutral-400" />
                    </a>
                  </div>
                ) : (
                  /* STATE B: LOGGED IN GUEST */
                  <div className="flex flex-col">
                    <div className="px-4 py-2 border-b border-neutral-100">
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-neutral-400">Signed in as</p>
                        {isAdminView && (
                          <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-rose-100 text-rose-700">
                            Super Admin
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-semibold text-neutral-900 truncate">
                        {currentUser.firstName} {currentUser.lastName}
                      </p>
                    </div>

                    {isAdminView && (
                      <div className="py-1 border-b border-neutral-100 bg-rose-50/50">
                        <Link
                          href="/admin/host-queries"
                          onClick={() => setIsMenuOpen(false)}
                          className="w-full text-left px-4 py-2 text-rose-600 hover:bg-rose-100/60 font-semibold text-xs flex items-center justify-between transition-colors"
                        >
                          <span>Go to Admin Dashboard</span>
                          <ArrowRight className="w-3.5 h-3.5 text-rose-500" />
                        </Link>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setIsMenuOpen(false);
                        router.push(isAdminView ? '/users/profile?from=admin' : '/users/profile');
                      }}
                      className="w-full text-left px-4 py-2 text-neutral-800 hover:bg-neutral-50 font-medium flex items-center gap-2.5"
                    >
                      <UserIcon className="w-4 h-4 text-neutral-400" />
                      <span>Profile</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsMenuOpen(false)}
                      className="w-full text-left px-4 py-2 text-neutral-800 hover:bg-neutral-50 font-medium flex items-center gap-2.5"
                    >
                      <Heart className="w-4 h-4 text-neutral-400" />
                      <span>Wishlists</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsMenuOpen(false)}
                      className="w-full text-left px-4 py-2 text-neutral-800 hover:bg-neutral-50 font-medium flex items-center gap-2.5"
                    >
                      <Briefcase className="w-4 h-4 text-neutral-400" />
                      <span>Trips</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsMenuOpen(false)}
                      className="w-full text-left px-4 py-2 text-neutral-800 hover:bg-neutral-50 font-medium flex items-center gap-2.5"
                    >
                      <MessageSquare className="w-4 h-4 text-neutral-400" />
                      <span>Messages</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsMenuOpen(false)}
                      className="w-full text-left px-4 py-2 text-neutral-800 hover:bg-neutral-50 font-medium flex items-center gap-2.5"
                    >
                      <Bell className="w-4 h-4 text-neutral-400" />
                      <span>Notifications</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsMenuOpen(false)}
                      className="w-full text-left px-4 py-2 text-neutral-800 hover:bg-neutral-50 font-medium flex items-center gap-2.5"
                    >
                      <Settings className="w-4 h-4 text-neutral-400" />
                      <span>Account settings</span>
                    </button>

                    <div className="h-px bg-neutral-100 my-1" />

                    <button
                      type="button"
                      onClick={() => {
                        setIsMenuOpen(false);
                        handleBecomeAHostClick();
                      }}
                      className="w-full text-left px-4 py-2 text-neutral-700 hover:bg-neutral-50"
                    >
                      {isHostUser ? 'Switch to host' : 'Become a host'}
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsMenuOpen(false)}
                      className="w-full text-left px-4 py-2 text-neutral-700 hover:bg-neutral-50"
                    >
                      Refer a host
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsMenuOpen(false)}
                      className="w-full text-left px-4 py-2 text-neutral-700 hover:bg-neutral-50"
                    >
                      Find a co-host
                    </button>

                    <div className="h-px bg-neutral-100 my-1" />

                    <a
                      href={isAdminView ? '/admin/help' : '/help'}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setIsMenuOpen(false)}
                      className="w-full text-left px-4 py-2 text-neutral-700 hover:bg-neutral-50 flex items-center justify-between transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <HelpCircle className="w-4 h-4 text-neutral-400" />
                        <span>Help Centre</span>
                      </div>
                      {isAdminView && (
                        <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-rose-100 text-rose-700">
                          Admin
                        </span>
                      )}
                    </a>

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-rose-600 hover:bg-rose-50 font-medium flex items-center gap-2.5 transition-colors"
                    >
                      <LogOut className="w-4 h-4 text-rose-600" />
                      <span>Log out</span>
                    </button>
                  </div>
                )}

              </div>
            )}

          </div>

        </div>
      </header>

      {/* Main Approved Stays Explore Section */}
      <main className="flex-1 flex flex-col bg-white min-h-[60vh]">
        <ExploreStaysSection />
      </main>

      {/* MANDATORY CONFIRM ACCOUNT MODAL (Matching Reference Image 1) - Zero Cross Button */}
      {/* CONDITIONAL HOST VERIFICATION MODAL (Image 4) */}
      {isVerificationModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in select-none">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl border border-neutral-100 overflow-hidden relative animate-scale-up">

            {/* Modal Header: "Confirm account" with Dismiss Cross Button */}
            <div className="px-6 py-4 border-b border-neutral-100 flex items-center justify-between relative">
              {airlockStep !== 'OPTIONS' ? (
                <button
                  type="button"
                  onClick={() => {
                    setFormError(null);
                    setResendStatus(null);
                    if (airlockStep === 'VERIFY_PHONE') {
                      setAirlockStep('OPTIONS');
                    } else if (airlockStep === 'VERIFY_NEW_EMAIL') {
                      setAirlockStep('UPDATE_EMAIL_INPUT');
                    } else {
                      setAirlockStep('OPTIONS');
                    }
                  }}
                  className="w-8 h-8 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-600 hover:text-neutral-900 transition-colors"
                  title="Go back"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
              ) : (
                <div className="w-8" />
              )}
              <h2 className="text-sm font-semibold text-neutral-800">
                Confirm account
              </h2>
              <button
                type="button"
                onClick={() => {
                  setIsVerificationModalOpen(false);
                  setIsHostFlow(false);
                }}
                className="w-8 h-8 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-500 hover:text-neutral-900 transition-colors"
                title="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8">
              {/* STEP 1: OPTIONS (Reference Image 1) */}
              {airlockStep === 'OPTIONS' && (
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight mb-2">
                    Let us know it's really you
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 mb-6 leading-relaxed">
                    To continue, you'll need to confirm your account through one of the following options.
                  </p>

                  <div className="border-t border-neutral-200">
                    {/* Option 1: Verify email and phone */}
                    <button
                      type="button"
                      onClick={() => {
                        setEmailOtp('');
                        setPhoneOtp('');
                        setResendStatus(null);
                        setAirlockStep('VERIFY_EMAIL');
                      }}
                      className="w-full flex items-center justify-between py-4 border-b border-neutral-200 hover:bg-neutral-50 px-2 text-left transition-colors group cursor-pointer"
                    >
                      <div className="flex items-center gap-3.5">
                        <Mail className="w-5 h-5 text-neutral-800 shrink-0" strokeWidth={1.5} />
                        <span className="text-sm font-medium text-neutral-900 group-hover:text-black">
                          Verify email and phone
                        </span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-neutral-500 group-hover:text-neutral-900 transition-colors" />
                    </button>

                    {/* Option 2: Update email, verify phone */}
                    <button
                      type="button"
                      onClick={() => {
                        setFormError(null);
                        setResendStatus(null);
                        setAirlockStep('UPDATE_EMAIL_INPUT');
                      }}
                      className="w-full flex items-center justify-between py-4 border-b border-neutral-200 hover:bg-neutral-50 px-2 text-left transition-colors group cursor-pointer"
                    >
                      <div className="flex items-center gap-3.5">
                        <svg className="w-5 h-5 text-neutral-800 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                          <circle cx="5" cy="8" r="1.5" />
                          <circle cx="12" cy="8" r="1.5" />
                          <circle cx="19" cy="8" r="1.5" />
                          <circle cx="5" cy="16" r="1.5" />
                          <circle cx="12" cy="16" r="1.5" />
                          <circle cx="19" cy="16" r="1.5" />
                        </svg>
                        <span className="text-sm font-medium text-neutral-900 group-hover:text-black">
                          Update email, verify phone
                        </span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-neutral-500 group-hover:text-neutral-900 transition-colors" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: VERIFY EMAIL (Reference Image 3) */}
              {airlockStep === 'VERIFY_EMAIL' && (
                <div className="animate-fade-in">
                  <span className="text-[11px] font-bold text-rose-600 uppercase tracking-wider block mb-1">
                    Step 1 of 2: Email Verification
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight mb-2">
                    Enter your verification code
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 mb-6 leading-relaxed">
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
                      aria-label="6-digit email verification code"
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

                  <div className="mt-4 text-xs sm:text-sm text-neutral-900">
                    Haven't received an email?{' '}
                    <button
                      type="button"
                      onClick={() => {
                        if (currentUser?.email) {
                          requestAirlockOtp(currentUser.email);
                        }
                        setFormError(null);
                        setResendStatus('A new email confirmation code has been sent.');
                        setTimeout(() => setResendStatus(null), 3500);
                      }}
                      className="font-semibold underline hover:text-rose-600 transition-colors"
                    >
                      Try again
                    </button>
                  </div>

                  {resendStatus && (
                    <div className="mt-2 text-xs text-emerald-600 font-medium">
                      {resendStatus}
                    </div>
                  )}

                  {isAirlockLoading && (
                    <div className="mt-5 flex items-center gap-2 text-xs text-neutral-500">
                      <Loader2 className="w-4 h-4 animate-spin text-rose-600" />
                      <span>Verifying email code...</span>
                    </div>
                  )}
                </div>
              )}

              {/* STEP 3: UPDATE EMAIL INPUT (Option 2 - Step A) */}
              {airlockStep === 'UPDATE_EMAIL_INPUT' && (
                <div className="animate-fade-in">
                  <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight mb-2">
                    Update your email address
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 mb-6 leading-relaxed">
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
                      <p className="text-xs text-rose-600 font-medium">
                        {formError}
                      </p>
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

              {/* STEP 4: VERIFY NEW EMAIL (Option 2 - Step B) */}
              {airlockStep === 'VERIFY_NEW_EMAIL' && (
                <div className="animate-fade-in">
                  <span className="text-[11px] font-bold text-rose-600 uppercase tracking-wider block mb-1">
                    Step 1 of 2: New Email Verification
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight mb-2">
                    Verify your new email
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 mb-6 leading-relaxed">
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

                  <div className="mt-4 text-xs sm:text-sm text-neutral-900">
                    Haven't received an email?{' '}
                    <button
                      type="button"
                      onClick={() => {
                        if (newEmail.trim()) {
                          requestAirlockOtp(newEmail.trim());
                        }
                        setFormError(null);
                        setResendStatus('A new code has been sent to your updated email.');
                        setTimeout(() => setResendStatus(null), 3500);
                      }}
                      className="font-semibold underline hover:text-rose-600 transition-colors"
                    >
                      Try again
                    </button>
                  </div>

                  {resendStatus && (
                    <div className="mt-2 text-xs text-emerald-600 font-medium">
                      {resendStatus}
                    </div>
                  )}

                  {isAirlockLoading && (
                    <div className="mt-5 flex items-center gap-2 text-xs text-neutral-500">
                      <Loader2 className="w-4 h-4 animate-spin text-rose-600" />
                      <span>Verifying new email code...</span>
                    </div>
                  )}
                </div>
              )}

              {/* STEP 5: VERIFY PHONE (Both Option 1 & Option 2 Step B) */}
              {airlockStep === 'VERIFY_PHONE' && (
                <div className="animate-fade-in">
                  <span className="text-[11px] font-bold text-rose-600 uppercase tracking-wider block mb-1">
                    Step 2 of 2: Mobile Number Verification
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight mb-2">
                    Confirm your phone number
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 mb-6 leading-relaxed">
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

                  <div className="mt-4 text-xs sm:text-sm text-neutral-900">
                    Haven't received an SMS?{' '}
                    <button
                      type="button"
                      onClick={() => {
                        if (currentUser?.phone) {
                          requestAirlockOtp(currentUser.phone);
                        }
                        setFormError(null);
                        setResendStatus('A new SMS verification code has been sent.');
                        setTimeout(() => setResendStatus(null), 3500);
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

                  {resendStatus && (
                    <div className="mt-2 text-xs text-emerald-600 font-medium">
                      {resendStatus}
                    </div>
                  )}

                  {isAirlockLoading && (
                    <div className="mt-5 flex items-center gap-2 text-xs text-neutral-500">
                      <Loader2 className="w-4 h-4 animate-spin text-rose-600" />
                      <span>Verifying code & confirming account...</span>
                    </div>
                  )}
                </div>
              )}
            </div>

          </div>
        </div>
      )}

      {/* IN-PAGE GUEST AUTH MODAL (Image 2 & 3) */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => {
          setIsAuthModalOpen(false);
          setIsHostFlow(false);
        }}
        onSuccess={handleAuthSuccess}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense fallback={<ExperienceStaysLoader size="lg" fullScreen text="Loading stays & experiences..." />}>
      <ExploreContent />
    </Suspense>
  );
}
