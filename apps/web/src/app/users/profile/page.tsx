'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  getValidAccessToken,
  logoutSession,
  refreshAccessToken,
} from '@/lib/auth-session';
import { showAppAlert } from '@/components/common/AppDialogProvider';
import {
  X,
  ArrowLeft,
  Home,
  Briefcase,
  Globe,
  Wand2,
  PawPrint,
  Hourglass,
  GraduationCap,
  Clock,
  Music,
  Lightbulb,
  BookOpen,
  Languages as LanguagesIcon,
  Heart,
  MapPin,
  Camera,
  Check,
  Lock,
  Loader2,
  Sparkles,
  Plane,
  Sun,
  Luggage,
  Plus,
  ArrowRight,
  ShieldCheck,
  User as UserIcon,
  Eye,
  UtensilsCrossed,
  Trees,
  Clapperboard,
  Coffee,
  ChefHat,
  ShoppingBag,
  Dumbbell,
  Landmark,
  Waves,
  Car,
  Trophy,
} from 'lucide-react';
import { Footer } from '../../../components/common/Footer';
import { ExperienceStaysLoader } from '../../../components/common/ExperienceStaysLoader';
import { MobileProfileHub } from '../../../components/profile/MobileProfileHub';
import { ProfileVisibility, UserProfileData } from '@experiencestays/types';

// Available prompt definitions mapping to reference images 5 & 6
interface PromptConfig {
  key: string;
  label: string;
  modalTitle: string;
  modalSubtitle: string;
  placeholder: string;
  maxLength: number;
  icon: React.ReactNode;
}

const PROMPT_CONFIGS: PromptConfig[] = [
  {
    key: 'work',
    label: 'My work',
    modalTitle: 'What do you do for work?',
    modalSubtitle: "Tell us what your profession is. If you don't have a traditional job, tell us your life's calling. Example: Nurse, parent to four kids, or retired surfer.",
    placeholder: 'Nurse, Engineer, Teacher...',
    maxLength: 20,
    icon: <Briefcase className="w-5 h-5 text-neutral-600" />,
  },
  {
    key: 'dreamDestination',
    label: "Where I've always wanted to go",
    modalTitle: "Where have you always wanted to go?",
    modalSubtitle: "Tell us about a place you've been daydreaming of visiting.",
    placeholder: 'Kyoto, Switzerland, Amalfi Coast...',
    maxLength: 50,
    icon: <Globe className="w-5 h-5 text-neutral-600" />,
  },
  {
    key: 'uselessSkill',
    label: 'My most useless skill',
    modalTitle: 'What is your most useless skill?',
    modalSubtitle: 'Everyone has a secret talent that solves zero world problems.',
    placeholder: 'Wiggling ears, juggling pens...',
    maxLength: 50,
    icon: <Wand2 className="w-5 h-5 text-neutral-600" />,
  },
  {
    key: 'pets',
    label: 'Pets',
    modalTitle: 'Do you have any pets?',
    modalSubtitle: 'Tell hosts and fellow travelers about your companions.',
    placeholder: 'Golden retriever named Milo, 2 rescue cats...',
    maxLength: 50,
    icon: <PawPrint className="w-5 h-5 text-neutral-600" />,
  },
  {
    key: 'birthDecade',
    label: 'Decade I was born',
    modalTitle: 'Which decade were you born?',
    modalSubtitle: 'Share your era to connect with people from your generation.',
    placeholder: '90s, 80s, 2000s...',
    maxLength: 30,
    icon: <Hourglass className="w-5 h-5 text-neutral-600" />,
  },
  {
    key: 'school',
    label: 'Where I went to school',
    modalTitle: 'Where did you go to school?',
    modalSubtitle: 'Whether university, high school, or trade school, share your alma mater.',
    placeholder: 'University of Rajasthan, IIT Delhi...',
    maxLength: 50,
    icon: <GraduationCap className="w-5 h-5 text-neutral-600" />,
  },
  {
    key: 'timeSpentOn',
    label: 'I spend too much time',
    modalTitle: 'What do you spend too much time doing?',
    modalSubtitle: 'Share a hobby, guilty pleasure, or passion project.',
    placeholder: 'Reading fantasy novels, brewing specialty coffee...',
    maxLength: 50,
    icon: <Clock className="w-5 h-5 text-neutral-600" />,
  },
  {
    key: 'favSong',
    label: 'My favourite song in secondary school',
    modalTitle: 'What was your favourite song in secondary school?',
    modalSubtitle: 'Bring back the soundtrack of your youth.',
    placeholder: 'Wonderwall, Kun Faya Kun, Yellow...',
    maxLength: 50,
    icon: <Music className="w-5 h-5 text-neutral-600" />,
  },
  {
    key: 'funFact',
    label: 'My fun fact',
    modalTitle: 'What is your fun fact?',
    modalSubtitle: 'Share an unexpected or quirky truth about yourself.',
    placeholder: 'I have visited 14 countries solo...',
    maxLength: 50,
    icon: <Lightbulb className="w-5 h-5 text-neutral-600" />,
  },
  {
    key: 'biographyTitle',
    label: 'My biography title would be',
    modalTitle: 'What would your biography title be?',
    modalSubtitle: 'If your life were a bestseller, what would be on the front cover?',
    placeholder: 'Coffee First, Logic Later...',
    maxLength: 50,
    icon: <BookOpen className="w-5 h-5 text-neutral-600" />,
  },
  {
    key: 'languages',
    label: 'Languages I speak',
    modalTitle: 'Which languages do you speak?',
    modalSubtitle: 'Listing your languages helps hosts communicate comfortably.',
    placeholder: 'English, Hindi, French...',
    maxLength: 50,
    icon: <LanguagesIcon className="w-5 h-5 text-neutral-600" />,
  },
  {
    key: 'obsessedWith',
    label: "I'm obsessed with",
    modalTitle: 'What are you obsessed with?',
    modalSubtitle: 'Share whatever has been completely captivating your mind lately.',
    placeholder: 'Sourdough baking, minimalist interior design...',
    maxLength: 50,
    icon: <Heart className="w-5 h-5 text-neutral-600" />,
  },
  {
    key: 'location',
    label: 'Where I live',
    modalTitle: 'Where do you live?',
    modalSubtitle: 'Tell others your hometown, base city, or country.',
    placeholder: 'Jaipur, Rajasthan, India',
    maxLength: 50,
    icon: <MapPin className="w-5 h-5 text-neutral-600" />,
  },
];

// Available lifestyle interests (Image 11) - strictly Lucide SVG outline icons per UI_Guid.md
interface LifestyleInterest {
  id: string;
  label: string;
  icon: React.ReactNode;
}

const ALL_INTERESTS: LifestyleInterest[] = [
  { id: 'Food scenes', label: 'Food scenes', icon: <UtensilsCrossed className="w-4 h-4 text-neutral-700" /> },
  { id: 'Outdoors', label: 'Outdoors', icon: <Trees className="w-4 h-4 text-neutral-700" /> },
  { id: 'Live music', label: 'Live music', icon: <Music className="w-4 h-4 text-neutral-700" /> },
  { id: 'Photography', label: 'Photography', icon: <Camera className="w-4 h-4 text-neutral-700" /> },
  { id: 'Films', label: 'Films', icon: <Clapperboard className="w-4 h-4 text-neutral-700" /> },
  { id: 'Coffee', label: 'Coffee', icon: <Coffee className="w-4 h-4 text-neutral-700" /> },
  { id: 'Cooking', label: 'Cooking', icon: <ChefHat className="w-4 h-4 text-neutral-700" /> },
  { id: 'Nightlife', label: 'Nightlife', icon: <Sparkles className="w-4 h-4 text-neutral-700" /> },
  { id: 'Shopping', label: 'Shopping', icon: <ShoppingBag className="w-4 h-4 text-neutral-700" /> },
  { id: 'Fitness', label: 'Fitness', icon: <Dumbbell className="w-4 h-4 text-neutral-700" /> },
  { id: 'Animals', label: 'Animals', icon: <PawPrint className="w-4 h-4 text-neutral-700" /> },
  { id: 'Local culture', label: 'Local culture', icon: <Landmark className="w-4 h-4 text-neutral-700" /> },
  { id: 'Swimming', label: 'Swimming', icon: <Waves className="w-4 h-4 text-neutral-700" /> },
  { id: 'Reading', label: 'Reading', icon: <BookOpen className="w-4 h-4 text-neutral-700" /> },
  { id: 'Cars', label: 'Cars', icon: <Car className="w-4 h-4 text-neutral-700" /> },
  { id: 'Live sports', label: 'Live sports', icon: <Trophy className="w-4 h-4 text-neutral-700" /> },
];

function ProfileContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isAdminView = searchParams.get('from') === 'admin';

  // User & Profile State
  const [currentUser, setCurrentUser] = useState<any | null>(null);
  const [profile, setProfile] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // Privacy Onboarding Sequence States (Images 1, 2, 4)
  const [onboardingStep, setOnboardingStep] = useState<number | null>(null); // 1 = Image 1, 2 = Image 2/3, 4 = Image 4, null = completed
  const [selectedVisibility, setSelectedVisibility] = useState<ProfileVisibility>('ANYONE');
  const [previewTab, setPreviewTab] = useState<'FULL' | 'LIMITED'>('FULL');

  // Single-Prompt Edit Modal State (Image 9)
  const [activePrompt, setActivePrompt] = useState<PromptConfig | null>(null);
  const [promptInputValue, setPromptInputValue] = useState('');

  // "About me" Edit Modal State
  const [isIntroModalOpen, setIsIntroModalOpen] = useState(false);
  const [introValue, setIntroValue] = useState('');

  // Interests Modal State (Image 11)
  const [isInterestsModalOpen, setIsInterestsModalOpen] = useState(false);
  const [tempInterests, setTempInterests] = useState<string[]>([]);
  const [isStampsModalOpen, setIsStampsModalOpen] = useState(false);
  const [tempStamps, setTempStamps] = useState<string[]>([]);
  const [saveError, setSaveError] = useState<string | null>(null);

  // Load User & Profile (supports 7-day rolling cookie restoration seamlessly)
  useEffect(() => {
    let isCancelled = false;

    const initProfile = async () => {
      const fromAdmin = searchParams.get('from') === 'admin';
      let token: string | null = null;
      let user: any = null;

      if (fromAdmin) {
        token = localStorage.getItem('adminAccessToken') || localStorage.getItem('accessToken');
        const adminStored = localStorage.getItem('adminUser') || localStorage.getItem('currentUser');
        if (adminStored) {
          try {
            user = JSON.parse(adminStored);
          } catch {}
        }
      } else {
        token = await getValidAccessToken({ allowRefreshWithoutHint: true });
        if (isCancelled) return;
        const stored = localStorage.getItem('currentUser');
        if (stored) {
          try {
            const parsed = JSON.parse(stored);
            if (!parsed.roles?.includes('SUPER_ADMIN')) {
              user = parsed;
            }
          } catch {}
        }
      }

      if (!user || !token) {
        router.push('/login?redirect_url=/users/profile');
        return;
      }
      setCurrentUser(user);

      fetchProfile(token, fromAdmin);
    };

    initProfile();
    return () => {
      isCancelled = true;
    };
  }, [router, searchParams]);

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

  const fetchProfile = async (token: string, fromAdmin = false) => {
    setIsLoading(true);
    setSaveError(null);
    try {
      let res = await fetch(`${apiUrl}/users/profile/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401 && !fromAdmin) {
        const fresh = await refreshAccessToken({ force: true });
        if (fresh) {
          res = await fetch(`${apiUrl}/users/profile/me`, {
            headers: { Authorization: `Bearer ${fresh}` },
          });
        } else {
          router.push('/login?redirect_url=/users/profile');
          return;
        }
      }
      const json = await res.json();
      if (res.ok && json.success && json.data) {
        setProfile(json.data);
        setSelectedVisibility(json.data.visibility || 'ANYONE');
        if (!json.data.hasSeenOnboarding) {
          // Trigger first-time onboarding modal sequence (Image 1)
          setOnboardingStep(1);
        }
      } else {
        setSaveError(json.message || 'Could not load profile.');
      }
    } catch {
      setSaveError('Network error while loading profile. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateProfile = async (partial: Record<string, any>): Promise<boolean> => {
    setIsSaving(true);
    setSaveError(null);
    const isAdminContext = typeof window !== 'undefined' && window.location.search.includes('from=admin');
    let token =
      typeof window !== 'undefined'
        ? isAdminContext
          ? localStorage.getItem('adminAccessToken') || localStorage.getItem('accessToken')
          : await getValidAccessToken({ allowRefreshWithoutHint: true })
        : null;
    if (!token) {
      setIsSaving(false);
      await showAppAlert({
        variant: 'session_expired',
        message: 'Your session has expired. Please sign in again.',
      });
      return false;
    }

    try {
      const sendPut = (bearer: string) =>
        fetch(`${apiUrl}/users/profile/me`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${bearer}`,
          },
          body: JSON.stringify(partial),
        });
      let res = await sendPut(token);
      if (res.status === 401 && !isAdminContext) {
        const fresh = await refreshAccessToken({ force: true });
        if (fresh) {
          token = fresh;
          res = await sendPut(fresh);
        }
      }
      const json = await res.json();
      if (!res.ok || !json.success || !json.data) {
        setSaveError(json.message || 'Failed to save profile changes.');
        return false;
      }
      setProfile(json.data);
      return true;
    } catch {
      setSaveError('Network error while saving profile changes. Please try again.');
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  // Open prompt editor
  const handleOpenPromptModal = (config: PromptConfig) => {
    setSaveError(null);
    setActivePrompt(config);
    const currentVal = profile?.[config.key] || '';
    setPromptInputValue(Array.isArray(currentVal) ? currentVal.join(', ') : currentVal);
  };

  // Save prompt
  const handleSavePrompt = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePrompt) return;
    const value = promptInputValue.trim();
    const ok =
      activePrompt.key === 'languages'
        ? await handleUpdateProfile({
            languages: value
              ? value
                  .split(',')
                  .map((s) => s.trim())
                  .filter(Boolean)
              : [],
          })
        : await handleUpdateProfile({ [activePrompt.key]: value || null });
    if (ok) {
      setActivePrompt(null);
    }
  };

  // Save "About me"
  const handleSaveIntro = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await handleUpdateProfile({ aboutMe: introValue.trim() || null });
    if (ok) {
      setIsIntroModalOpen(false);
    }
  };

  // Toggle Travel Stamps (Image 7 & 10)
  const handleToggleTravelStamps = async () => {
    const nextState = !profile?.showTravelStamps;
    await handleUpdateProfile({ showTravelStamps: nextState });
  };

  // Open Interests Modal (Image 11)
  const handleOpenInterests = () => {
    setSaveError(null);
    setTempInterests(profile?.interests || []);
    setIsInterestsModalOpen(true);
  };

  // Toggle Interest Pill Selection (Max 16 per user request)
  const handleToggleInterest = (id: string) => {
    if (tempInterests.includes(id)) {
      setTempInterests(tempInterests.filter((item) => item !== id));
    } else {
      if (tempInterests.length < 16) {
        setTempInterests([...tempInterests, id]);
      }
    }
  };

  // Save Interests (Image 12)
  const handleSaveInterests = async () => {
    const ok = await handleUpdateProfile({ interests: tempInterests });
    if (ok) {
      setIsInterestsModalOpen(false);
    }
  };

  // Finish Onboarding Sequence
  const handleFinishOnboarding = async () => {
    setOnboardingStep(null);
    await handleUpdateProfile({
      hasSeenOnboarding: true,
      visibility: selectedVisibility,
    });
  };

  const handleLogout = async () => {
    await logoutSession();
    router.push('/explore');
  };

  const userInitial = currentUser?.firstName?.charAt(0)?.toUpperCase() || 'B';

  if (isLoading) {
    return <ExperienceStaysLoader size="lg" fullScreen text="Loading profile..." />;
  }

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans select-none">
      
      {/* Admin Mode Profile Banner */}
      {isAdminView && (
        <div className="w-full bg-gradient-to-r from-neutral-900 via-neutral-800 to-neutral-900 text-white px-4 sm:px-6 py-2.5 text-xs flex flex-wrap items-center justify-between border-b border-rose-500/30 shadow-xs z-40">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-rose-500 animate-pulse" />
            <span className="font-semibold text-rose-400">Super Admin Profile:</span>
            <span className="text-neutral-300">Viewing administrator account profile via Admin Portal navigation</span>
          </div>
          <Link
            href="/admin/host-queries"
            className="px-2.5 py-1 rounded-md bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 font-medium border border-rose-500/40 transition-colors flex items-center gap-1.5"
          >
            <span>Back to Admin Portal</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}

      {/* Mobile Profile Hub & Complete/Edit Flow (< 768px) */}
      <MobileProfileHub
        currentUser={currentUser}
        profile={profile}
        userInitial={userInitial}
        prompts={PROMPT_CONFIGS.map((p) => ({ key: p.key, label: p.label, icon: p.icon }))}
        allInterests={ALL_INTERESTS}
        saveError={saveError}
        onDismissError={() => setSaveError(null)}
        onOpenPrivacy={() => setOnboardingStep(2)}
        onOpenPrompt={(key) => {
          const found = PROMPT_CONFIGS.find((p) => p.key === key);
          if (found) handleOpenPromptModal(found);
        }}
        onOpenIntro={() => {
          setIntroValue(profile?.aboutMe || '');
          setIsIntroModalOpen(true);
        }}
        onToggleTravelStamps={handleToggleTravelStamps}
        onOpenStamps={() => {
          setSaveError(null);
          setTempStamps(Array.isArray(profile?.travelStamps) ? profile.travelStamps : []);
          setIsStampsModalOpen(true);
        }}
        onOpenInterests={handleOpenInterests}
        onLogout={handleLogout}
      />

      {/* Sticky Header (Desktop >= 768px) */}
      <header className="hidden md:block w-full border-b border-neutral-200/80 bg-white sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link href="/explore" className="flex items-center group">
            <Image
              src="/images/full-logo.png"
              alt="Experience Stays"
              width={180}
              height={44}
              className="h-10 w-auto object-contain transition-transform group-hover:scale-105"
              priority
            />
          </Link>

          <div className="flex items-center gap-4">
            <Link
              href={currentUser?.roles?.includes('HOST') ? '/hosting/listings' : '/become-a-host'}
              className="hidden sm:inline-flex px-4 py-2 text-sm font-semibold text-neutral-700 hover:text-neutral-950 hover:bg-neutral-100 rounded-full transition-all"
            >
              {currentUser?.roles?.includes('HOST') ? 'Switch to host' : 'Become a host'}
            </Link>
            
            <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-800 font-bold text-sm flex items-center justify-center uppercase shadow-xs">
              {userInitial}
            </div>
          </div>
        </div>
      </header>

      {saveError && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[70] max-w-md w-[90%] px-4 py-3 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium shadow-lg flex items-center justify-between gap-3">
          <span>{saveError}</span>
          <button
            type="button"
            onClick={() => setSaveError(null)}
            className="text-red-500 hover:text-red-800 font-bold text-xs shrink-0"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Main Studio Layout (Desktop >= 768px) */}
      <main className="hidden md:block flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {/* Page Top Navigation: Home / Back Button */}
        <div className="mb-6 sm:mb-8">
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-neutral-800 hover:text-black bg-neutral-100 hover:bg-neutral-200/90 rounded-full transition-all cursor-pointer shadow-2xs active:scale-95 group w-fit"
            title="Back to explore"
            aria-label="Back to explore"
          >
            <ArrowLeft className="w-4 h-4 text-neutral-600 group-hover:text-black transition-transform group-hover:-translate-x-0.5" />
            <span>Home</span>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16">
          
          {/* Left Column: Large Avatar */}
          <div className="md:col-span-4 flex flex-col items-center md:items-start">
            <div className="relative">
              <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-full bg-blue-100/90 text-blue-700 font-bold text-7xl sm:text-8xl flex items-center justify-center shadow-xs">
                {userInitial}
              </div>
              <button
                type="button"
                onClick={() =>
                  void showAppAlert({
                    variant: 'info',
                    title: 'Profile photo upload',
                    message: 'Photo upload requires Cloudflare R2 bucket credentials.',
                  })
                }
                className="absolute bottom-2 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-full bg-white border border-neutral-300 text-neutral-800 hover:bg-neutral-50 shadow-md text-xs font-semibold flex items-center gap-1.5 transition-transform hover:scale-105 active:scale-95 touch-target"
              >
                <Camera className="w-3.5 h-3.5 text-neutral-600" />
                <span>Add</span>
              </button>
            </div>
          </div>

          {/* Right Column: "My profile" and Interactive Prompts */}
          <div className="md:col-span-8 space-y-10">
            
            {/* Header Description */}
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight mb-2">
                My profile
              </h1>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-normal">
                Hosts and guests can see your profile and it may appear across Experience Stays to help us build trust in our community.{' '}
                <button
                  type="button"
                  onClick={() => setOnboardingStep(2)}
                  className="font-semibold underline text-neutral-900 hover:text-black cursor-pointer"
                >
                  Learn more
                </button>
              </p>
            </div>

            {/* 2-Column Interactive Prompts Grid (Images 5 & 6) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
              {PROMPT_CONFIGS.map((cfg) => {
                const currentVal = profile?.[cfg.key];
                const displayVal = Array.isArray(currentVal) ? currentVal.join(', ') : currentVal;

                return (
                  <button
                    key={cfg.key}
                    type="button"
                    onClick={() => handleOpenPromptModal(cfg)}
                    className="w-full text-left py-3.5 border-b border-neutral-200/90 hover:border-neutral-900 flex items-center gap-3.5 group transition-colors touch-target"
                  >
                    <div className="text-neutral-500 group-hover:text-neutral-900 transition-colors">
                      {cfg.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      {displayVal ? (
                        <div className="space-y-0.5">
                          <p className="text-[11px] font-medium text-neutral-400 uppercase tracking-wider">
                            {cfg.label}
                          </p>
                          <p className="text-sm font-semibold text-neutral-900 truncate">
                            {displayVal}
                          </p>
                        </div>
                      ) : (
                        <p className="text-sm font-normal text-neutral-700 group-hover:text-neutral-950 transition-colors">
                          {cfg.label}
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Section: About Me */}
            <div className="pt-4 space-y-3">
              <h2 className="text-xl font-bold text-neutral-900 tracking-tight">
                About me
              </h2>
              <div className="p-5 rounded-2xl border border-dashed border-neutral-300 hover:border-neutral-400 bg-neutral-50/50 transition-colors">
                {profile?.aboutMe ? (
                  <div className="space-y-2">
                    <p className="text-sm text-neutral-800 leading-relaxed font-normal whitespace-pre-wrap">
                      {profile.aboutMe}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setIntroValue(profile.aboutMe || '');
                        setIsIntroModalOpen(true);
                      }}
                      className="text-xs font-semibold text-neutral-900 underline hover:text-black"
                    >
                      Edit intro
                    </button>
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <p className="text-sm text-neutral-500 font-normal">
                      Write something fun and punchy.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setIntroValue('');
                        setIsIntroModalOpen(true);
                      }}
                      className="text-sm font-semibold text-neutral-900 underline hover:text-black"
                    >
                      Add intro
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Section: Where I've been (Travel Stamps - Images 7 & 10) */}
            <div className="pt-4 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-neutral-900 tracking-tight">
                    Where I've been
                  </h2>
                  <p className="text-xs text-neutral-500 font-normal">
                    Pick the stamps you want other people to see on your profile.
                  </p>
                </div>

                {/* Interactive Toggle Switch (Image 7 vs 10) */}
                <button
                  type="button"
                  onClick={handleToggleTravelStamps}
                  className={`w-14 h-8 rounded-full p-1 transition-colors relative flex items-center ${
                    profile?.showTravelStamps ? 'bg-neutral-900' : 'bg-neutral-300'
                  }`}
                  aria-label="Toggle travel stamps"
                >
                  <div
                    className={`w-6 h-6 rounded-full bg-white shadow-md transform transition-transform flex items-center justify-center ${
                      profile?.showTravelStamps ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  >
                    {profile?.showTravelStamps && (
                      <Check className="w-3.5 h-3.5 text-neutral-900 stroke-[3]" />
                    )}
                  </div>
                </button>
              </div>

              {/* Stamp Cards Carousel (Image 7 vs 10) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                {[
                  { icon: <Globe className="w-7 h-7" />, title: 'Next destination' },
                  { icon: <Sun className="w-7 h-7" />, title: 'Next destination' },
                  { icon: <Plane className="w-7 h-7" />, title: 'Next destination' },
                  { icon: <Luggage className="w-7 h-7" />, title: 'Next destination' },
                ].map((stamp, i) => (
                  <div
                    key={i}
                    className={`p-5 rounded-2xl flex flex-col items-center justify-center gap-3 text-center border-2 transition-all ${
                      profile?.showTravelStamps
                        ? 'border-blue-500 text-blue-600 bg-blue-50/40 shadow-xs'
                        : 'border-neutral-200 text-neutral-400 bg-neutral-50/50'
                    }`}
                  >
                    {stamp.icon}
                    <span className="text-[11px] font-medium text-neutral-500">
                      {stamp.title}
                    </span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                disabled={!profile?.showTravelStamps}
                onClick={() => {
                  setSaveError(null);
                  setTempStamps(Array.isArray(profile?.travelStamps) ? profile.travelStamps : []);
                  setIsStampsModalOpen(true);
                }}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-neutral-100 text-neutral-700 hover:bg-neutral-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Edit travel stamps
              </button>
            </div>

            {/* Section: My interests (Images 8, 11 & 12) */}
            <div className="pt-4 space-y-4">
              <div>
                <h2 className="text-xl font-bold text-neutral-900 tracking-tight">
                  My interests
                </h2>
                <p className="text-xs text-neutral-500 font-normal">
                  Find common ground with other guests and hosts by adding interests to your profile.
                </p>
              </div>

              {/* Interest Pills Container */}
              {profile?.interests && profile.interests.length > 0 ? (
                <div className="flex flex-wrap gap-2.5">
                  {profile.interests.map((itId: string) => {
                    const match = ALL_INTERESTS.find((item) => item.id === itId);
                    return (
                      <div
                        key={itId}
                        className="px-4 py-2 rounded-full border border-neutral-300 text-neutral-900 text-sm font-medium flex items-center gap-2 bg-white"
                      >
                        <span>{match?.icon || <Sparkles className="w-4 h-4 text-neutral-600" />}</span>
                        <span>{match?.label || itId}</span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  {[1, 2, 3].map((n) => (
                    <div
                      key={n}
                      className="w-16 h-10 rounded-full border-2 border-dashed border-neutral-300 flex items-center justify-center text-neutral-400 text-lg"
                    >
                      +
                    </div>
                  ))}
                </div>
              )}

              <div>
                <button
                  type="button"
                  onClick={handleOpenInterests}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-neutral-100 text-neutral-900 hover:bg-neutral-200 transition-colors"
                >
                  {profile?.interests?.length > 0 ? 'Edit interests' : 'Add interests'}
                </button>
              </div>
            </div>

            {/* Bottom Done Action Button */}
            <div className="pt-10 border-t border-neutral-200 flex justify-end">
              <Link
                href="/explore"
                className="px-8 py-3 rounded-xl bg-neutral-900 hover:bg-black text-white font-semibold text-sm shadow-sm transition-all"
              >
                Done
              </Link>
            </div>

          </div>

        </div>
      </main>

      {/* ========================================================================= */}
      {/* MODAL 1: FIRST TIME ANNOUNCEMENT ("Choose who can see your profile" - Image 1) */}
      {/* ========================================================================= */}
      {onboardingStep === 1 && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl border border-neutral-100 overflow-hidden relative p-8 text-center animate-scale-up">
            <button
              type="button"
              onClick={() => setOnboardingStep(null)}
              className="absolute right-5 top-5 w-8 h-8 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-500 hover:text-neutral-900 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* ID Card Graphic (Image 1) */}
            <div className="w-28 h-36 mx-auto mb-6 rounded-2xl border-2 border-neutral-200/90 bg-neutral-50/60 p-3 flex flex-col items-center justify-between shadow-xs">
              <div className="w-10 h-10 rounded-full bg-neutral-200 flex items-center justify-center text-neutral-500">
                <UserIcon className="w-5 h-5 text-neutral-500" />
              </div>
              <div className="w-full space-y-1.5">
                <div className="h-2 w-3/4 bg-neutral-200 rounded-full mx-auto" />
                <div className="h-1.5 w-1/2 bg-neutral-200 rounded-full mx-auto" />
              </div>
              <div className="grid grid-cols-2 gap-1 w-full">
                <div className="h-6 bg-neutral-200/70 rounded-md" />
                <div className="h-6 bg-neutral-200/70 rounded-md" />
              </div>
            </div>

            <h2 className="text-2xl font-bold text-neutral-900 tracking-tight mb-2.5">
              Choose who can see your profile
            </h2>
            <p className="text-xs text-neutral-600 mb-8 leading-relaxed font-normal">
              We've added new ways for you to manage your profile's privacy.{' '}
              <span className="underline font-semibold cursor-pointer">Learn more</span>
            </p>

            <button
              type="button"
              onClick={() => setOnboardingStep(2)}
              className="w-full py-3.5 rounded-xl bg-neutral-900 hover:bg-black text-white font-semibold text-sm transition-all"
            >
              Continue
            </button>
            <button
              type="button"
              onClick={() => setOnboardingStep(null)}
              className="mt-3 text-xs font-semibold text-neutral-600 hover:text-neutral-900 underline"
            >
              Learn more
            </button>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 2: PROFILE VISIBILITY & PREVIEW (Images 2 & 3) */}
      {/* ========================================================================= */}
      {onboardingStep === 2 && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl border border-neutral-100 overflow-hidden relative p-6 sm:p-8 animate-scale-up max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setOnboardingStep(null)}
              className="absolute right-5 top-5 w-8 h-8 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-500 hover:text-neutral-900 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-2xl font-bold text-neutral-900 tracking-tight mb-1.5">
              Profile visibility
            </h2>
            <p className="text-xs text-neutral-600 mb-6 leading-relaxed font-normal">
              Select which group can see your full guest profile. Everyone else will see a limited profile.{' '}
              <span className="underline font-semibold cursor-pointer">Learn more</span>
            </p>

            {/* 3 Radio Options (Image 2) */}
            <div role="radiogroup" aria-label="Profile visibility" className="space-y-4 mb-6">
              {[
                {
                  id: 'ANYONE' as ProfileVisibility,
                  title: 'Anyone on Experience Stays',
                  desc: "Hosts, connections and people you travel and plan with can view your profile at any time. Anyone else on Experience Stays can view your profile through any reviews you've written.",
                },
                {
                  id: 'TRAVEL_COMPANIONS' as ProfileVisibility,
                  title: 'People you travel and plan with',
                  desc: "People you've planned, shared or joined a trip with on Experience Stays. Plus, hosts and connections.",
                },
                {
                  id: 'ONLY_HOSTS_CONNECTIONS' as ProfileVisibility,
                  title: 'Only hosts and connections',
                  desc: 'Hosts and anyone you choose to connect with can always see your full profile.',
                },
              ].map((opt) => (
                <label
                  key={opt.id}
                  className="flex items-start gap-3.5 p-3.5 rounded-2xl border border-neutral-200 hover:border-neutral-300 focus-within:ring-2 focus-within:ring-neutral-900 cursor-pointer transition-all"
                >
                  <input
                    type="radio"
                    name="profile-visibility"
                    value={opt.id}
                    checked={selectedVisibility === opt.id}
                    onChange={() => setSelectedVisibility(opt.id)}
                    className="sr-only"
                  />
                  <div className="pt-0.5">
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                        selectedVisibility === opt.id
                          ? 'border-neutral-900 bg-neutral-900'
                          : 'border-neutral-300'
                      }`}
                    >
                      {selectedVisibility === opt.id && (
                        <div className="w-2 h-2 rounded-full bg-white" />
                      )}
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-neutral-900">
                      {opt.title}
                    </p>
                    <p className="text-xs text-neutral-500 leading-relaxed font-normal mt-0.5">
                      {opt.desc}
                    </p>
                  </div>
                </label>
              ))}
            </div>

            {/* "Preview your profile" (Image 3) */}
            <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-100 mb-6">
              <h3 className="text-xs font-bold text-neutral-800 uppercase tracking-wider text-center mb-3">
                Preview your profile
              </h3>

              <div className="grid grid-cols-2 gap-3">
                {/* Full View Card */}
                <div
                  onClick={() => setPreviewTab('FULL')}
                  className={`p-3.5 rounded-xl border-2 text-center cursor-pointer transition-all bg-white ${
                    previewTab === 'FULL'
                      ? 'border-neutral-900 shadow-xs'
                      : 'border-neutral-200'
                  }`}
                >
                  <div className="w-12 h-16 rounded-lg bg-neutral-100 mx-auto p-2 flex flex-col items-center justify-between mb-2">
                    <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-800 text-[10px] font-bold flex items-center justify-center">
                      {userInitial}
                    </div>
                    <div className="w-full space-y-1">
                      <div className="h-1 bg-neutral-300 rounded" />
                      <div className="h-1 bg-neutral-300 rounded" />
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-neutral-900">
                    Full view
                  </span>
                </div>

                {/* Limited View Card */}
                <div
                  onClick={() => setPreviewTab('LIMITED')}
                  className={`p-3.5 rounded-xl border-2 text-center cursor-pointer transition-all bg-white ${
                    previewTab === 'LIMITED'
                      ? 'border-neutral-900 shadow-xs'
                      : 'border-neutral-200'
                  }`}
                >
                  <div className="w-12 h-16 rounded-lg bg-neutral-100 mx-auto p-2 flex flex-col items-center justify-between mb-2">
                    <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-800 text-[10px] font-bold flex items-center justify-center">
                      {userInitial}
                    </div>
                    <Lock className="w-3.5 h-3.5 text-neutral-400" />
                  </div>
                  <span className="text-xs font-semibold text-neutral-900">
                    Limited view
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOnboardingStep(4)}
              className="w-full py-3.5 rounded-xl bg-neutral-900 hover:bg-black text-white font-semibold text-sm transition-all"
            >
              Done
            </button>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 3: ABOUT YOUR PROFILE (Image 4) */}
      {/* ========================================================================= */}
      {onboardingStep === 4 && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl border border-neutral-100 overflow-hidden relative p-8 text-center animate-scale-up">
            <button
              type="button"
              onClick={handleFinishOnboarding}
              className="absolute right-5 top-5 w-8 h-8 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-500 hover:text-neutral-900 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* 3 Friendly People Graphic (Image 4) - clean vector illustration */}
            <div className="flex items-center justify-center -space-x-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-neutral-100 border-2 border-white flex items-center justify-center text-neutral-700 shadow-sm">
                <UserIcon className="w-6 h-6" />
              </div>
              <div className="w-12 h-12 rounded-full bg-rose-50 border-2 border-white flex items-center justify-center text-rose-600 shadow-sm">
                <Sparkles className="w-6 h-6" />
              </div>
              <div className="w-12 h-12 rounded-full bg-emerald-50 border-2 border-white flex items-center justify-center text-emerald-600 shadow-sm">
                <ShieldCheck className="w-6 h-6" />
              </div>
            </div>

            <h2 className="text-2xl font-bold text-neutral-900 tracking-tight mb-6">
              About your profile
            </h2>

            <div className="space-y-4 text-left mb-8">
              <div className="flex items-start gap-3.5">
                <UserIcon className="w-5 h-5 text-neutral-700 shrink-0 mt-0.5" />
                <p className="text-xs text-neutral-600 leading-relaxed font-normal">
                  Your profile is how you introduce yourself on Experience Stays.
                </p>
              </div>

              <div className="flex items-start gap-3.5">
                <Eye className="w-5 h-5 text-neutral-700 shrink-0 mt-0.5" />
                <p className="text-xs text-neutral-600 leading-relaxed font-normal">
                  Hosts and other guests can access your profile when you book, join a trip or leave a review.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleFinishOnboarding}
              className="w-full py-3.5 rounded-xl bg-neutral-900 hover:bg-black text-white font-semibold text-sm transition-all"
            >
              Create your profile
            </button>

            <button
              type="button"
              onClick={handleFinishOnboarding}
              className="mt-3 text-xs font-semibold text-neutral-600 hover:text-neutral-900 underline"
            >
              Learn more
            </button>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TRAVEL STAMPS MODAL */}
      {/* ========================================================================= */}
      {isStampsModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl border border-neutral-100 overflow-hidden relative p-6 sm:p-8 animate-scale-up">
            <button
              type="button"
              onClick={() => setIsStampsModalOpen(false)}
              className="absolute left-6 top-6 w-8 h-8 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="pt-8 space-y-4">
              <h2 className="text-2xl font-bold text-neutral-900 tracking-tight">
                Edit travel stamps
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600">
                Choose the destinations you&apos;ve visited to display on your profile.
              </p>

              <div className="grid grid-cols-2 gap-2.5 pt-2">
                {[
                  'Jaipur, India',
                  'Goa, India',
                  'Manali, India',
                  'Udaipur, India',
                  'Rishikesh, India',
                  'Kerala, India',
                  'Mumbai, India',
                  'Bengaluru, India',
                ].map((place) => {
                  const selected = tempStamps.includes(place);
                  return (
                    <button
                      key={place}
                      type="button"
                      onClick={() =>
                        setTempStamps((prev) =>
                          prev.includes(place) ? prev.filter((p) => p !== place) : [...prev, place],
                        )
                      }
                      className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold border text-left transition-all flex items-center justify-between ${
                        selected
                          ? 'border-neutral-900 bg-neutral-900 text-white'
                          : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400'
                      }`}
                    >
                      <span>{place}</span>
                      {selected && <Check className="w-3.5 h-3.5" />}
                    </button>
                  );
                })}
              </div>

              <div className="pt-3 flex justify-end">
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={async () => {
                    const ok = await handleUpdateProfile({ travelStamps: tempStamps });
                    if (ok) {
                      setIsStampsModalOpen(false);
                    }
                  }}
                  className="px-6 py-2.5 rounded-xl bg-neutral-900 hover:bg-black text-white text-sm font-semibold disabled:opacity-60"
                >
                  {isSaving ? 'Saving...' : 'Save stamps'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* CONTEXTUAL PROMPT EDIT MODAL (Image 9) */}
      {/* ========================================================================= */}
      {activePrompt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl border border-neutral-100 overflow-hidden relative p-6 sm:p-8 animate-scale-up">
            <button
              type="button"
              onClick={() => setActivePrompt(null)}
              className="absolute left-6 top-6 w-8 h-8 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="pt-8 space-y-4">
              <h2 className="text-2xl font-bold text-neutral-900 tracking-tight">
                {activePrompt.modalTitle}
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-normal">
                {activePrompt.modalSubtitle}{' '}
                <span className="font-semibold underline cursor-pointer">Where is this shown?</span>
              </p>

              <form onSubmit={handleSavePrompt} className="space-y-4 pt-2">
                <div>
                  <div className="p-3.5 rounded-2xl border border-neutral-300 focus-within:border-neutral-900 transition-colors">
                    <label className="block text-xs font-semibold text-neutral-500 mb-1">
                      {activePrompt.label}:
                    </label>
                    <input
                      type="text"
                      maxLength={activePrompt.maxLength}
                      value={promptInputValue}
                      onChange={(e) => setPromptInputValue(e.target.value)}
                      placeholder={activePrompt.placeholder}
                      autoFocus
                      className="w-full text-sm font-normal text-neutral-900 outline-none placeholder:text-neutral-400 bg-transparent"
                    />
                  </div>
                  <div className="mt-1.5 flex justify-end">
                    <span className="text-[11px] text-neutral-400 font-mono">
                      {activePrompt.maxLength - promptInputValue.length} characters available
                    </span>
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="px-6 py-2.5 rounded-xl bg-neutral-900 hover:bg-black text-white font-semibold text-sm transition-all"
                  >
                    {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Save'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* "ABOUT ME" INTRO MODAL */}
      {/* ========================================================================= */}
      {isIntroModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl border border-neutral-100 overflow-hidden relative p-6 sm:p-8 animate-scale-up">
            <button
              type="button"
              onClick={() => setIsIntroModalOpen(false)}
              className="absolute left-6 top-6 w-8 h-8 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="pt-8 space-y-4">
              <h2 className="text-2xl font-bold text-neutral-900 tracking-tight">
                About you
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-normal">
                Tell hosts and other guests about yourself and why you love traveling.
              </p>

              <form onSubmit={handleSaveIntro} className="space-y-4 pt-2">
                <div>
                  <textarea
                    rows={5}
                    maxLength={500}
                    value={introValue}
                    onChange={(e) => setIntroValue(e.target.value)}
                    placeholder="Write something fun, welcoming, and punchy..."
                    autoFocus
                    className="w-full p-4 rounded-2xl border border-neutral-300 focus:border-neutral-900 text-sm font-normal text-neutral-900 outline-none resize-none"
                  />
                  <div className="mt-1 flex justify-end">
                    <span className="text-[11px] text-neutral-400 font-mono">
                      {500 - introValue.length} characters available
                    </span>
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="px-6 py-2.5 rounded-xl bg-neutral-900 hover:bg-black text-white font-semibold text-sm transition-all"
                  >
                    {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Save'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* LIFESTYLE INTERESTS SELECTOR MODAL (Image 11) */}
      {/* ========================================================================= */}
      {isInterestsModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl border border-neutral-100 overflow-hidden relative p-6 sm:p-8 animate-scale-up max-h-[90vh] flex flex-col">
            <button
              type="button"
              onClick={() => setIsInterestsModalOpen(false)}
              className="absolute left-6 top-6 w-8 h-8 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="pt-8 pb-4">
              <h2 className="text-2xl font-bold text-neutral-900 tracking-tight">
                What are you into?
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-normal mt-1">
                Pick some interests that you enjoy and that you want to show on your profile.
              </p>
            </div>

            {/* Interest Tag Grid (Image 11) */}
            <div className="flex-1 overflow-y-auto py-2">
              <div className="flex flex-wrap gap-2.5">
                {ALL_INTERESTS.map((it) => {
                  const isSelected = tempInterests.includes(it.id);
                  return (
                    <button
                      key={it.id}
                      type="button"
                      onClick={() => handleToggleInterest(it.id)}
                      className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium flex items-center gap-2 border transition-all ${
                        isSelected
                          ? 'border-neutral-900 bg-white text-neutral-900 shadow-sm border-2'
                          : 'border-neutral-200 text-neutral-700 hover:border-neutral-300 bg-white'
                      }`}
                    >
                      <span>{it.icon}</span>
                      <span>{it.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Bar with Counter and Save (Image 11) */}
            <div className="pt-4 border-t border-neutral-200 flex items-center justify-between">
              <span className="text-xs font-semibold text-neutral-800">
                {tempInterests.length}/16 selected
              </span>
              <button
                type="button"
                onClick={handleSaveInterests}
                disabled={isSaving}
                className="px-6 py-2.5 rounded-xl bg-neutral-900 hover:bg-black text-white font-semibold text-sm transition-all"
              >
                {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Save'}
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Footer (Desktop >= 768px) */}
      <div className="hidden md:block">
        <Footer />
      </div>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <Suspense fallback={<ExperienceStaysLoader size="lg" fullScreen text="Loading profile..." />}>
      <ProfileContent />
    </Suspense>
  );
}
