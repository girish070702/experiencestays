import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { ExperienceStaysLoader } from '../components/ExperienceStaysLoader';
import {
  fetchMyProfile,
  MobileUser,
  MobileUserProfile,
  ProfileVisibility,
  updateMyProfile,
} from '../services/auth-api';
import {
  fetchMyMobileListings,
  getSavedMobileListing,
  MobileCreatedListing,
} from '../services/host-api';
import {
  PROMPT_CONFIGS,
  ProfileViewMode,
  PromptConfig,
} from '../components/profile/profile-constants';
import { ProfileHubView } from '../components/profile/ProfileHubView';
import { ViewProfileScreen } from '../components/profile/ViewProfileScreen';
import { EditProfileView } from '../components/profile/EditProfileView';
import { ProfileUnderDevView } from '../components/profile/ProfileUnderDevView';
import { ProfilePrivacyModals } from '../components/profile/ProfilePrivacyModals';
import { ProfileEditModals } from '../components/profile/ProfileEditModals';
import { DeleteAccountModal } from '../components/profile/DeleteAccountModal';
import { BecomeHostWizardScreen } from './BecomeHostWizardScreen';
import { HostListingsScreen } from './HostListingsScreen';

interface GuestHomeScreenProps {
  user: MobileUser;
  onGoExplore: () => void;
  onLogout: () => Promise<void>;
}

export const GuestHomeScreen: React.FC<GuestHomeScreenProps> = ({
  user,
  onLogout,
}) => {
  const [viewMode, setViewMode] = useState<ProfileViewMode>('HUB');
  const [underDevFeature, setUnderDevFeature] = useState<string>('This feature');
  const [savedListing, setSavedListing] = useState<MobileCreatedListing | null>(null);
  const [profile, setProfile] = useState<MobileUserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const [onboardingStep, setOnboardingStep] = useState<number | null>(null);
  const [selectedVisibility, setSelectedVisibility] = useState<ProfileVisibility>('ANYONE');
  const [previewTab, setPreviewTab] = useState<'FULL' | 'LIMITED'>('FULL');

  const [activePrompt, setActivePrompt] = useState<PromptConfig | null>(null);
  const [promptInputValue, setPromptInputValue] = useState('');

  const [isIntroModalOpen, setIsIntroModalOpen] = useState(false);
  const [introValue, setIntroValue] = useState('');

  const [isInterestsModalOpen, setIsInterestsModalOpen] = useState(false);
  const [tempInterests, setTempInterests] = useState<string[]>([]);

  const [isStampsModalOpen, setIsStampsModalOpen] = useState(false);
  const [tempStamps, setTempStamps] = useState<string[]>([]);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const userInitial = user.firstName?.charAt(0)?.toUpperCase() || 'G';
  const displayName = user.firstName || 'Guest';

  useEffect(() => {
    let active = true;
    let timerId: ReturnType<typeof setTimeout> | null = null;
    const userKey = user.id || user.email || user.phone || 'guest';
    (async () => {
      setIsLoading(true);
      setSaveError(null);
      try {
        // Ensure one complete 3.8s ExperienceStaysLoader animation cycle is visible on Profile entry
        const minAnimationCycle = new Promise<void>((resolve) => {
          timerId = setTimeout(resolve, 3800);
        });
        const [data, existingListing, remoteListings] = await Promise.all([
          fetchMyProfile(),
          getSavedMobileListing(userKey),
          fetchMyMobileListings().catch(() => []),
          minAnimationCycle,
        ]);
        if (!active) return;
        setProfile(data);
        setSelectedVisibility(data.visibility || 'ANYONE');
        if (remoteListings.length > 0) {
          const top = remoteListings[0];
          setSavedListing({
            id: top.id,
            userKey,
            title: top.propertyTitle,
            category: top.category,
            placeType: top.placeType,
            city: top.city,
            state: top.state,
            basePrice: Math.round(top.basePriceRupees || (top.basePricePaise || 0) / 100),
            status: top.status,
            createdAt: top.createdAt,
          });
        } else {
          setSavedListing(existingListing);
        }
      } catch (err: any) {
        if (!active) return;
        setSaveError(err?.message || 'Could not load profile.');
      } finally {
        if (active) setIsLoading(false);
      }
    })();
    return () => {
      active = false;
      if (timerId) clearTimeout(timerId);
    };
  }, []);

  const openUnderDev = (featureName: string) => {
    setUnderDevFeature(featureName);
    setViewMode('UNDER_DEV');
  };

  const handleUpdateProfile = async (partial: Record<string, unknown>): Promise<boolean> => {
    setIsSaving(true);
    setSaveError(null);
    try {
      const updated = await updateMyProfile(partial);
      setProfile(updated);
      return true;
    } catch (err: any) {
      setSaveError(err?.message || 'Failed to save profile changes.');
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  const handleOpenPromptModal = (cfg: PromptConfig) => {
    setSaveError(null);
    setActivePrompt(cfg);
    const val = profile?.[cfg.key];
    setPromptInputValue(Array.isArray(val) ? val.join(', ') : typeof val === 'string' ? val : '');
  };

  const handleSavePrompt = async () => {
    if (!activePrompt) return;
    const trimmed = promptInputValue.trim();
    const ok =
      activePrompt.key === 'languages'
        ? await handleUpdateProfile({
            languages: trimmed
              ? trimmed
                  .split(',')
                  .map((s) => s.trim())
                  .filter(Boolean)
              : [],
          })
        : await handleUpdateProfile({ [activePrompt.key]: trimmed || null });
    if (ok) setActivePrompt(null);
  };

  const handleSaveIntro = async () => {
    const ok = await handleUpdateProfile({ aboutMe: introValue.trim() || null });
    if (ok) setIsIntroModalOpen(false);
  };

  const handleToggleTravelStamps = async () => {
    await handleUpdateProfile({ showTravelStamps: !profile?.showTravelStamps });
  };

  const handleToggleInterest = (id: string) => {
    if (tempInterests.includes(id)) {
      setTempInterests(tempInterests.filter((item) => item !== id));
    } else if (tempInterests.length < 16) {
      setTempInterests([...tempInterests, id]);
    }
  };

  const handleSaveInterests = async () => {
    const ok = await handleUpdateProfile({ interests: tempInterests });
    if (ok) setIsInterestsModalOpen(false);
  };

  const handleSaveStamps = async () => {
    const ok = await handleUpdateProfile({ travelStamps: tempStamps });
    if (ok) setIsStampsModalOpen(false);
  };

  const handleFinishOnboarding = async () => {
    setOnboardingStep(null);
    await handleUpdateProfile({
      hasSeenOnboarding: true,
      visibility: selectedVisibility,
    });
  };

  const filledPrompts = PROMPT_CONFIGS.filter((cfg) => {
    const val = profile?.[cfg.key];
    return Array.isArray(val) ? val.length > 0 : Boolean(val);
  });

  if (isLoading) {
    return <ExperienceStaysLoader size="xl" fullScreen text="Loading profile..." />;
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      {viewMode === 'HUB' && (
        <ProfileHubView
          user={user}
          userInitial={userInitial}
          displayName={displayName}
          savedListing={savedListing}
          onOpenUnderDev={openUnderDev}
          onOpenViewProfile={() => setViewMode('VIEW_PROFILE')}
          onOpenBecomeHost={() => setViewMode('BECOME_HOST')}
          onOpenHostListings={() => setViewMode('HOST_LISTINGS')}
          onOpenPrivacy={() => setOnboardingStep(2)}
          onLogout={onLogout}
          onOpenDeleteAccount={() => setIsDeleteModalOpen(true)}
        />
      )}

      {viewMode === 'BECOME_HOST' && (
        <BecomeHostWizardScreen
          user={user}
          onExit={() => setViewMode('HUB')}
          onComplete={(created) => {
            setSavedListing(created);
            setViewMode('HOST_LISTINGS');
          }}
        />
      )}

      {viewMode === 'HOST_LISTINGS' && savedListing && (
        <HostListingsScreen
          user={user}
          listing={savedListing}
          onSwitchToTravelling={() => setViewMode('HUB')}
          onCreateAnother={() => setViewMode('BECOME_HOST')}
        />
      )}

      {viewMode === 'VIEW_PROFILE' && (
        <ViewProfileScreen
          userInitial={userInitial}
          displayName={displayName}
          profile={profile}
          filledPrompts={filledPrompts}
          onBack={() => setViewMode('HUB')}
          onEdit={() => setViewMode('EDIT_PROFILE')}
        />
      )}

      {viewMode === 'EDIT_PROFILE' && (
        <EditProfileView
          userInitial={userInitial}
          profile={profile}
          saveError={saveError}
          onDismissError={() => setSaveError(null)}
          onBack={() => setViewMode('VIEW_PROFILE')}
          onLearnMorePrivacy={() => setOnboardingStep(2)}
          onOpenPromptModal={handleOpenPromptModal}
          onOpenIntroModal={(val) => {
            setIntroValue(val);
            setIsIntroModalOpen(true);
          }}
          onToggleTravelStamps={handleToggleTravelStamps}
          onOpenStampsModal={() => {
            setSaveError(null);
            setTempStamps(Array.isArray(profile?.travelStamps) ? profile.travelStamps : []);
            setIsStampsModalOpen(true);
          }}
          onOpenInterestsModal={() => {
            setSaveError(null);
            setTempInterests(profile?.interests || []);
            setIsInterestsModalOpen(true);
          }}
        />
      )}

      {viewMode === 'UNDER_DEV' && (
        <ProfileUnderDevView featureName={underDevFeature} onBack={() => setViewMode('HUB')} />
      )}

      <ProfilePrivacyModals
        onboardingStep={onboardingStep}
        setOnboardingStep={setOnboardingStep}
        selectedVisibility={selectedVisibility}
        setSelectedVisibility={setSelectedVisibility}
        previewTab={previewTab}
        setPreviewTab={setPreviewTab}
        onFinishOnboarding={handleFinishOnboarding}
      />

      <ProfileEditModals
        isSaving={isSaving}
        activePrompt={activePrompt}
        setActivePrompt={setActivePrompt}
        promptInputValue={promptInputValue}
        setPromptInputValue={setPromptInputValue}
        onSavePrompt={handleSavePrompt}
        isIntroModalOpen={isIntroModalOpen}
        setIsIntroModalOpen={setIsIntroModalOpen}
        introValue={introValue}
        setIntroValue={setIntroValue}
        onSaveIntro={handleSaveIntro}
        isStampsModalOpen={isStampsModalOpen}
        setIsStampsModalOpen={setIsStampsModalOpen}
        tempStamps={tempStamps}
        setTempStamps={setTempStamps}
        onSaveStamps={handleSaveStamps}
        isInterestsModalOpen={isInterestsModalOpen}
        setIsInterestsModalOpen={setIsInterestsModalOpen}
        tempInterests={tempInterests}
        onToggleInterest={handleToggleInterest}
        onSaveInterests={handleSaveInterests}
      />

      <DeleteAccountModal
        visible={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onDeleted={onLogout}
      />
    </View>
  );
};
