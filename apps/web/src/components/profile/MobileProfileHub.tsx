'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { showAppAlert } from '@/components/common/AppDialogProvider';
import {
  ArrowLeft,
  ArrowLeftRight,
  Bell,
  BookOpen,
  Briefcase,
  Camera,
  Check,
  ChevronRight,
  Compass,
  Globe,
  Hand,
  HelpCircle,
  Heart,
  Home,
  LogOut,
  MessageSquare,
  Plane,
  Search,
  Settings,
  Sparkles,
  Sun,
  User,
  UserPlus,
  Users,
  Wrench,
  X,
} from 'lucide-react';

export interface MobilePromptItem {
  key: string;
  label: string;
  icon: React.ReactNode;
}

export interface MobileInterestItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

interface MobileProfileHubProps {
  currentUser: any;
  profile: any;
  userInitial: string;
  prompts: MobilePromptItem[];
  allInterests: MobileInterestItem[];
  saveError: string | null;
  onDismissError: () => void;
  onOpenPrivacy: () => void;
  onOpenPrompt: (key: string) => void;
  onOpenIntro: () => void;
  onToggleTravelStamps: () => void;
  onOpenStamps: () => void;
  onOpenInterests: () => void;
  onLogout: () => void;
}

type MobileViewMode = 'HUB' | 'VIEW_PROFILE' | 'EDIT_PROFILE' | 'UNDER_DEV';

export const MobileProfileHub: React.FC<MobileProfileHubProps> = ({
  currentUser,
  profile,
  userInitial,
  prompts,
  allInterests,
  saveError,
  onDismissError,
  onOpenPrivacy,
  onOpenPrompt,
  onOpenIntro,
  onToggleTravelStamps,
  onOpenStamps,
  onOpenInterests,
  onLogout,
}) => {
  const router = useRouter();
  const [viewMode, setViewMode] = useState<MobileViewMode>('HUB');
  const [underDevTitle, setUnderDevTitle] = useState('This feature');
  const [hasCreatedListing, setHasCreatedListing] = useState(false);

  const firstName = currentUser?.firstName || 'Guest';

  useEffect(() => {
    try {
      const userKey = currentUser?.id || currentUser?.email || currentUser?.phone;
      const listingKey = userKey ? `experience_stays_created_listing_${userKey}` : null;
      const hasSaved = listingKey ? Boolean(localStorage.getItem(listingKey)) : false;
      const hasHostRole = Array.isArray(currentUser?.roles) && currentUser.roles.includes('HOST');
      setHasCreatedListing(hasSaved || hasHostRole);
    } catch {
      setHasCreatedListing(false);
    }
  }, [currentUser]);

  const openUnderDev = (title: string) => {
    setUnderDevTitle(title);
    setViewMode('UNDER_DEV');
  };

  const handleSwitchToHosting = () => {
    try {
      const userKey = currentUser?.id || currentUser?.email || currentUser?.phone;
      const listingKey = userKey ? `experience_stays_created_listing_${userKey}` : null;
      const hasListing = listingKey ? Boolean(localStorage.getItem(listingKey)) : false;
      router.push(hasListing ? '/hosting/listings' : '/become-a-host');
    } catch {
      router.push('/become-a-host');
    }
  };

  const filledPrompts = prompts.filter((cfg) => {
    const val = profile?.[cfg.key];
    return Array.isArray(val) ? val.length > 0 : Boolean(val);
  });

  return (
    <div className="md:hidden min-h-screen bg-white text-neutral-900 flex flex-col font-sans select-none">
      {/* =================================================================== */}
      {/* VIEW 1: PROFILE HUB (Images 1 & 5)                                  */}
      {/* =================================================================== */}
      {viewMode === 'HUB' && (
        <div className="flex-1 pb-36 px-5 pt-5">
          {/* Header: Profile + Bell */}
          <div className="flex items-center justify-between mb-5">
            <h1 className="text-3xl font-bold tracking-tight text-neutral-900">Profile</h1>
            <button
              type="button"
              onClick={() => openUnderDev('Notifications')}
              aria-label="Notifications"
              className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-800 cursor-pointer"
            >
              <Bell className="w-5 h-5" />
            </button>
          </div>

          {/* Big Profile Card -> Image 2 */}
          <button
            type="button"
            onClick={() => setViewMode('VIEW_PROFILE')}
            className="w-full bg-white rounded-3xl py-7 px-5 border border-neutral-100 shadow-[0_4px_20px_rgba(0,0,0,0.07)] flex flex-col items-center mb-4 cursor-pointer active:scale-[0.99] transition-transform"
          >
            <div className="w-24 h-24 rounded-full bg-rose-100 text-rose-700 font-bold text-4xl flex items-center justify-center mb-3 uppercase">
              {userInitial}
            </div>
            <span className="text-2xl font-bold text-neutral-900">{firstName}</span>
            <span className="text-xs text-neutral-500 mt-0.5">Guest</span>
          </button>

          {/* Past trips & Connections */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <button
              type="button"
              onClick={() => openUnderDev('Past trips')}
              className="relative bg-white rounded-2xl py-5 px-3 border border-neutral-100 shadow-[0_4px_16px_rgba(0,0,0,0.06)] flex flex-col items-center cursor-pointer"
            >
              <span className="absolute top-2.5 right-2.5 bg-[#3B4C66] text-white text-[9px] font-bold px-2 py-0.5 rounded-full">
                NEW
              </span>
              <div className="w-14 h-14 rounded-2xl bg-[#FDF3EB] flex items-center justify-center text-[#9A5B32] mt-2 mb-2.5">
                <Briefcase className="w-7 h-7" />
              </div>
              <span className="text-sm font-semibold text-neutral-900">Past trips</span>
            </button>

            <button
              type="button"
              onClick={() => openUnderDev('Connections')}
              className="relative bg-white rounded-2xl py-5 px-3 border border-neutral-100 shadow-[0_4px_16px_rgba(0,0,0,0.06)] flex flex-col items-center cursor-pointer"
            >
              <span className="absolute top-2.5 right-2.5 bg-[#3B4C66] text-white text-[9px] font-bold px-2 py-0.5 rounded-full">
                NEW
              </span>
              <div className="w-14 h-14 rounded-2xl bg-[#EEF6FF] flex items-center justify-center text-blue-600 mt-2 mb-2.5">
                <Users className="w-7 h-7" />
              </div>
              <span className="text-sm font-semibold text-neutral-900">Connections</span>
            </button>
          </div>

          {/* Become a host -> Real /become-a-host workflow */}
          <button
            type="button"
            onClick={() => router.push('/become-a-host')}
            className="w-full bg-white rounded-2xl p-4 border border-neutral-100 shadow-[0_4px_16px_rgba(0,0,0,0.06)] flex items-center gap-4 text-left mb-6 cursor-pointer"
          >
            <div className="w-14 h-14 rounded-2xl bg-rose-50 flex items-center justify-center text-[#E51D53] shrink-0">
              <Home className="w-7 h-7" />
            </div>
            <div className="flex-1">
              <h3 className="text-base font-bold text-neutral-900">Become a host</h3>
              <p className="text-xs text-neutral-500 mt-0.5 leading-relaxed">
                It&apos;s easy to start hosting and earn extra income.
              </p>
            </div>
          </button>

          {/* Menu Group 1 (Image 5) */}
          <div className="space-y-1">
            {[
              { label: 'Account settings', icon: <Settings className="w-5 h-5" />, onClick: () => openUnderDev('Account settings') },
              { label: 'Get help', icon: <HelpCircle className="w-5 h-5" />, onClick: () => router.push('/help') },
              { label: 'View profile', icon: <User className="w-5 h-5" />, onClick: () => setViewMode('VIEW_PROFILE') },
              { label: 'Privacy', icon: <Hand className="w-5 h-5" />, onClick: onOpenPrivacy },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.onClick}
                className="w-full flex items-center justify-between py-3.5 text-left cursor-pointer"
              >
                <div className="flex items-center gap-3.5 text-neutral-900">
                  {item.icon}
                  <span className="text-[15px] font-normal">{item.label}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-neutral-500" />
              </button>
            ))}
          </div>

          <div className="h-px bg-neutral-200 my-3" />

          {/* Menu Group 2 (Image 5) */}
          <div className="space-y-1">
            {[
              { label: 'Refer a host', icon: <Users className="w-5 h-5" />, onClick: () => openUnderDev('Refer a host') },
              { label: 'Find a co-host', icon: <UserPlus className="w-5 h-5" />, onClick: () => openUnderDev('Find a co-host') },
              { label: 'Refer an experience', icon: <Compass className="w-5 h-5" />, onClick: () => openUnderDev('Refer an experience') },
              { label: 'Legal', icon: <BookOpen className="w-5 h-5" />, onClick: () => openUnderDev('Legal') },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.onClick}
                className="w-full flex items-center justify-between py-3.5 text-left cursor-pointer"
              >
                <div className="flex items-center gap-3.5 text-neutral-900">
                  {item.icon}
                  <span className="text-[15px] font-normal">{item.label}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-neutral-500" />
              </button>
            ))}

            <button
              type="button"
              onClick={onLogout}
              className="w-full flex items-center gap-3.5 py-3.5 text-left text-neutral-900 cursor-pointer"
            >
              <LogOut className="w-5 h-5" />
              <span className="text-[15px] font-normal">Log out</span>
            </button>
          </div>

          {/* Floating Switch to hosting pill (Only shown after 1st listing) */}
          {hasCreatedListing && (
            <div className="fixed bottom-20 left-0 right-0 flex justify-center pointer-events-none z-30">
              <button
                type="button"
                onClick={handleSwitchToHosting}
                className="pointer-events-auto flex items-center gap-2 bg-[#222222] text-white px-5 py-3 rounded-full shadow-xl text-sm font-semibold cursor-pointer"
              >
                <ArrowLeftRight className="w-4 h-4" />
                <span>Switch to hosting</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* =================================================================== */}
      {/* VIEW 2: VIEW / COMPLETE YOUR PROFILE (Image 2)                      */}
      {/* =================================================================== */}
      {viewMode === 'VIEW_PROFILE' && (
        <div className="flex-1 pb-24 px-5 pt-4">
          <div className="flex items-center justify-between mb-5">
            <button
              type="button"
              onClick={() => setViewMode('HUB')}
              className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-900 cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('EDIT_PROFILE')}
              className="px-4 py-2 rounded-full bg-neutral-100 text-xs font-semibold text-neutral-900 cursor-pointer"
            >
              Edit
            </button>
          </div>

          <div className="bg-white rounded-3xl py-7 px-5 border border-neutral-100 shadow-[0_4px_20px_rgba(0,0,0,0.07)] flex flex-col items-center mb-7">
            <div className="w-24 h-24 rounded-full bg-rose-100 text-rose-700 font-bold text-4xl flex items-center justify-center mb-3 uppercase">
              {userInitial}
            </div>
            <span className="text-2xl font-bold text-neutral-900">{firstName}</span>
            <span className="text-xs text-neutral-500 mt-0.5">Guest</span>
          </div>

          <div className="text-center px-3 mb-7">
            <h2 className="text-2xl font-bold text-neutral-900 mb-2">Complete your profile</h2>
            <p className="text-sm text-neutral-600 leading-relaxed mb-5">
              Your Experience Stays profile is an important part of every reservation. Create yours to help other hosts and guests get to know you.
            </p>
            <button
              type="button"
              onClick={() => setViewMode('EDIT_PROFILE')}
              className="px-8 py-3 rounded-xl bg-[#E51D53] hover:bg-[#d11749] text-white font-semibold text-sm cursor-pointer"
            >
              Get started
            </button>
          </div>

          {(profile?.aboutMe || filledPrompts.length > 0) && (
            <div className="border-t border-neutral-200 pt-5 space-y-3">
              {profile?.aboutMe && (
                <div>
                  <h3 className="text-base font-bold text-neutral-900 mb-1">About {firstName}</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">{profile.aboutMe}</p>
                </div>
              )}
              {filledPrompts.map((cfg) => {
                const val = profile?.[cfg.key];
                const text = Array.isArray(val) ? val.join(', ') : String(val);
                return (
                  <div key={cfg.key} className="flex items-center gap-2.5 text-sm text-neutral-800">
                    {cfg.icon}
                    <span>
                      {cfg.label}: <strong className="font-semibold">{text}</strong>
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* =================================================================== */}
      {/* VIEW 3: EDIT PROFILE STUDIO (Images 3 & 4)                          */}
      {/* =================================================================== */}
      {viewMode === 'EDIT_PROFILE' && (
        <div className="flex-1 flex flex-col bg-white min-h-screen">
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-neutral-100 sticky top-0 bg-white z-20">
            <div className="w-8" />
            <h2 className="text-base font-bold text-neutral-900">Edit profile</h2>
            <button
              type="button"
              onClick={() => setViewMode('VIEW_PROFILE')}
              className="w-8 h-8 rounded-full flex items-center justify-center text-neutral-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 px-5 pt-5 pb-24 space-y-6">
            {saveError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center justify-between gap-2">
                <span>{saveError}</span>
                <button type="button" onClick={onDismissError} className="font-bold">
                  Dismiss
                </button>
              </div>
            )}

            <div className="flex justify-center">
              <div className="relative">
                <div className="w-36 h-36 rounded-full bg-rose-100 text-rose-700 font-bold text-6xl flex items-center justify-center uppercase">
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
                  className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-full bg-white border border-neutral-200 shadow-md text-xs font-semibold flex items-center gap-1.5"
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-neutral-900 mb-1.5">My profile</h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Hosts and guests can see your profile, and it may appear across Experience Stays to help us build trust in our community.{' '}
                <button type="button" onClick={onOpenPrivacy} className="font-semibold underline text-neutral-900">
                  Learn more
                </button>
              </p>
            </div>

            <div>
              {prompts.map((cfg) => {
                const val = profile?.[cfg.key];
                const displayVal = Array.isArray(val) ? val.join(', ') : val;
                return (
                  <button
                    key={cfg.key}
                    type="button"
                    onClick={() => onOpenPrompt(cfg.key)}
                    className="w-full flex items-center gap-3.5 py-3.5 border-b border-neutral-200 text-left"
                  >
                    <span className="text-neutral-600">{cfg.icon}</span>
                    <div className="flex-1 min-w-0">
                      {displayVal ? (
                        <>
                          <p className="text-[10px] font-semibold uppercase text-neutral-400">{cfg.label}</p>
                          <p className="text-sm font-semibold text-neutral-900 truncate">{displayVal}</p>
                        </>
                      ) : (
                        <p className="text-sm text-neutral-700">{cfg.label}</p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* About me */}
            <div>
              <h3 className="text-xl font-bold text-neutral-900 mb-2.5">About me</h3>
              <div className="p-4 rounded-2xl border border-dashed border-neutral-300">
                {profile?.aboutMe ? (
                  <>
                    <p className="text-sm text-neutral-800 mb-3">{profile.aboutMe}</p>
                    <button
                      type="button"
                      onClick={onOpenIntro}
                      className="w-full py-2.5 rounded-xl bg-neutral-100 text-sm font-semibold text-neutral-900"
                    >
                      Edit intro
                    </button>
                  </>
                ) : (
                  <>
                    <p className="text-sm text-neutral-500 mb-3">Write something fun and punchy.</p>
                    <button
                      type="button"
                      onClick={onOpenIntro}
                      className="w-full py-2.5 rounded-xl bg-neutral-100 text-sm font-semibold text-neutral-900"
                    >
                      Add intro
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Where I've been */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="pr-3">
                  <h3 className="text-xl font-bold text-neutral-900">Where I&apos;ve been</h3>
                  <p className="text-xs text-neutral-500">
                    Pick the stamps you want other people to see on your profile.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onToggleTravelStamps}
                  className={`w-12 h-7 rounded-full p-0.5 transition-colors flex items-center ${
                    profile?.showTravelStamps ? 'bg-neutral-900' : 'bg-neutral-300'
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-full bg-white shadow transform transition-transform flex items-center justify-center ${
                      profile?.showTravelStamps ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  >
                    {profile?.showTravelStamps && <Check className="w-3.5 h-3.5 text-neutral-900" />}
                  </div>
                </button>
              </div>

              <div className="flex gap-3 overflow-x-auto pb-2">
                {[
                  { icon: <Globe className="w-8 h-8" />, title: profile?.travelStamps?.[0] || 'Next destination' },
                  { icon: <Sun className="w-8 h-8" />, title: profile?.travelStamps?.[1] || 'Next destination' },
                  { icon: <Plane className="w-8 h-8" />, title: profile?.travelStamps?.[2] || 'Next destination' },
                ].map((st, idx) => (
                  <div key={idx} className="shrink-0 w-36 text-center">
                    <div
                      className={`h-24 rounded-2xl border-2 flex items-center justify-center mb-1.5 ${
                        profile?.showTravelStamps
                          ? 'border-blue-500 text-blue-600 bg-blue-50/40'
                          : 'border-neutral-300 text-neutral-400'
                      }`}
                    >
                      {st.icon}
                    </div>
                    <span className="text-xs text-neutral-500">{st.title}</span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                disabled={!profile?.showTravelStamps}
                onClick={onOpenStamps}
                className="mt-2 px-4 py-2 rounded-xl text-xs font-semibold bg-neutral-100 text-neutral-800 disabled:opacity-40"
              >
                Edit travel stamps
              </button>
            </div>

            {/* My interests */}
            <div>
              <h3 className="text-xl font-bold text-neutral-900">My interests</h3>
              <p className="text-xs text-neutral-500 mb-3">
                Find common ground with other guests and hosts by adding interests to your profile.
              </p>
              {profile?.interests?.length > 0 ? (
                <div className="flex flex-wrap gap-2 mb-3">
                  {profile.interests.map((itId: string) => {
                    const match = allInterests.find((i) => i.id === itId);
                    return (
                      <div
                        key={itId}
                        className="px-3.5 py-1.5 rounded-full border border-neutral-300 text-xs font-medium flex items-center gap-1.5"
                      >
                        {match?.icon || <Sparkles className="w-3.5 h-3.5" />}
                        <span>{match?.label || itId}</span>
                      </div>
                    );
                  })}
                </div>
              ) : null}
              <button
                type="button"
                onClick={onOpenInterests}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-neutral-100 text-neutral-900"
              >
                {profile?.interests?.length > 0 ? 'Edit interests' : 'Add interests'}
              </button>
            </div>
          </div>

          {/* Sticky Done Bar */}
          <div className="fixed bottom-0 left-0 right-0 px-5 py-3 bg-white border-t border-neutral-200 z-30">
            <button
              type="button"
              onClick={() => setViewMode('VIEW_PROFILE')}
              className="w-full py-3 rounded-xl bg-[#222222] text-white font-semibold text-sm cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* VIEW 4: UNDER DEVELOPMENT BY GIRISH                                 */}
      {/* =================================================================== */}
      {viewMode === 'UNDER_DEV' && (
        <div className="flex-1 flex flex-col px-5 pt-4 pb-24">
          <button
            type="button"
            onClick={() => setViewMode('HUB')}
            className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-900 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
            <div className="w-16 h-16 rounded-full bg-rose-50 text-[#E51D53] flex items-center justify-center mb-4">
              <Wrench className="w-8 h-8" />
            </div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#E51D53] mb-1.5">
              {underDevTitle}
            </p>
            <h2 className="text-2xl font-bold text-neutral-900 mb-2">
              Under Development by Girish
            </h2>
            <p className="text-sm text-neutral-600 mb-6 leading-relaxed">
              This section is currently under development and will be available in an upcoming update.
            </p>
            <button
              type="button"
              onClick={() => setViewMode('HUB')}
              className="px-6 py-3 rounded-xl bg-[#222222] text-white text-sm font-semibold cursor-pointer"
            >
              Go back
            </button>
          </div>
        </div>
      )}

      {/* Mobile Bottom Nav Bar (hidden during full-screen Edit Profile) */}
      {viewMode !== 'EDIT_PROFILE' && (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-200 px-2 py-2 flex items-center justify-around z-30">
          {[
            { label: 'Explore', icon: <Search className="w-5 h-5" />, active: false, onClick: () => router.push('/explore') },
            { label: 'Wishlists', icon: <Heart className="w-5 h-5" />, active: false, onClick: () => { window.location.href = '/wishlists'; } },
            { label: 'Trips', icon: <Plane className="w-5 h-5" />, active: false, onClick: () => openUnderDev('Trips') },
            { label: 'Messages', icon: <MessageSquare className="w-5 h-5" />, active: false, onClick: () => openUnderDev('Messages') },
            { label: 'Profile', icon: <User className="w-5 h-5" />, active: true, onClick: () => setViewMode('HUB') },
          ].map((tab) => (
            <button
              key={tab.label}
              type="button"
              onClick={tab.onClick}
              className={`flex flex-col items-center gap-0.5 px-2 py-1 text-[11px] cursor-pointer ${
                tab.active ? 'text-[#E51D53] font-semibold' : 'text-neutral-500 font-medium'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>
      )}
    </div>
  );
};
