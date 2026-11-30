import React, { useEffect, useState } from 'react';
import {
  Alert,
  Modal,
  ScrollView,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ExperienceStaysLoader } from '../components/ExperienceStaysLoader';
import {
  fetchMyProfile,
  MobileUser,
  MobileUserProfile,
  ProfileVisibility,
  updateMyProfile,
} from '../services/auth-api';
import { getSavedMobileListing, MobileCreatedListing } from '../services/host-api';
import { BecomeHostWizardScreen } from './BecomeHostWizardScreen';
import { HostListingsScreen } from './HostListingsScreen';
import { COLORS, sharedStyles } from '../theme/tokens';

interface GuestHomeScreenProps {
  user: MobileUser;
  onGoExplore: () => void;
  onLogout: () => Promise<void>;
}

type ProfileViewMode =
  | 'HUB'
  | 'VIEW_PROFILE'
  | 'EDIT_PROFILE'
  | 'UNDER_DEV'
  | 'BECOME_HOST'
  | 'HOST_LISTINGS';

interface PromptConfig {
  key: keyof MobileUserProfile;
  label: string;
  modalTitle: string;
  modalSubtitle: string;
  placeholder: string;
  maxLength: number;
  iconName: keyof typeof Ionicons.glyphMap;
}

const PROMPT_CONFIGS: PromptConfig[] = [
  {
    key: 'work',
    label: 'My work',
    modalTitle: 'What do you do for work?',
    modalSubtitle:
      "Tell us what your profession is. If you don't have a traditional job, tell us your life's calling. Example: Nurse, parent to four kids, or retired surfer.",
    placeholder: 'Nurse, Engineer, Teacher...',
    maxLength: 20,
    iconName: 'briefcase-outline',
  },
  {
    key: 'dreamDestination',
    label: "Where I've always wanted to go",
    modalTitle: 'Where have you always wanted to go?',
    modalSubtitle: "Tell us about a place you've been daydreaming of visiting.",
    placeholder: 'Kyoto, Switzerland, Amalfi Coast...',
    maxLength: 50,
    iconName: 'globe-outline',
  },
  {
    key: 'uselessSkill',
    label: 'My most useless skill',
    modalTitle: 'What is your most useless skill?',
    modalSubtitle: 'Everyone has a secret talent that solves zero world problems.',
    placeholder: 'Wiggling ears, juggling pens...',
    maxLength: 50,
    iconName: 'sparkles-outline',
  },
  {
    key: 'pets',
    label: 'Pets',
    modalTitle: 'Do you have any pets?',
    modalSubtitle: 'Tell hosts and fellow travelers about your companions.',
    placeholder: 'Golden retriever named Milo, 2 rescue cats...',
    maxLength: 50,
    iconName: 'paw-outline',
  },
  {
    key: 'birthDecade',
    label: 'Decade I was born',
    modalTitle: 'Which decade were you born?',
    modalSubtitle: 'Share your era to connect with people from your generation.',
    placeholder: '90s, 80s, 2000s...',
    maxLength: 30,
    iconName: 'hourglass-outline',
  },
  {
    key: 'school',
    label: 'Where I went to school',
    modalTitle: 'Where did you go to school?',
    modalSubtitle: 'Whether university, high school, or trade school, share your alma mater.',
    placeholder: 'University of Rajasthan, IIT Delhi...',
    maxLength: 50,
    iconName: 'school-outline',
  },
  {
    key: 'timeSpentOn',
    label: 'I spend too much time',
    modalTitle: 'What do you spend too much time doing?',
    modalSubtitle: 'Share a hobby, guilty pleasure, or passion project.',
    placeholder: 'Reading fantasy novels, brewing specialty coffee...',
    maxLength: 50,
    iconName: 'time-outline',
  },
  {
    key: 'favSong',
    label: 'My favourite song in secondary school',
    modalTitle: 'What was your favourite song in secondary school?',
    modalSubtitle: 'Bring back the soundtrack of your youth.',
    placeholder: 'Wonderwall, Kun Faya Kun, Yellow...',
    maxLength: 50,
    iconName: 'musical-notes-outline',
  },
  {
    key: 'funFact',
    label: 'My fun fact',
    modalTitle: 'What is your fun fact?',
    modalSubtitle: 'Share an unexpected or quirky truth about yourself.',
    placeholder: 'I have visited 14 countries solo...',
    maxLength: 50,
    iconName: 'bulb-outline',
  },
  {
    key: 'biographyTitle',
    label: 'My biography title would be',
    modalTitle: 'What would your biography title be?',
    modalSubtitle: 'If your life were a bestseller, what would be on the front cover?',
    placeholder: 'Coffee First, Logic Later...',
    maxLength: 50,
    iconName: 'book-outline',
  },
  {
    key: 'languages',
    label: 'Languages I speak',
    modalTitle: 'Which languages do you speak?',
    modalSubtitle: 'Listing your languages helps hosts communicate comfortably.',
    placeholder: 'English, Hindi, French...',
    maxLength: 50,
    iconName: 'language-outline',
  },
  {
    key: 'obsessedWith',
    label: "I'm obsessed with",
    modalTitle: 'What are you obsessed with?',
    modalSubtitle: 'Share whatever has been completely captivating your mind lately.',
    placeholder: 'Sourdough baking, minimalist interior design...',
    maxLength: 50,
    iconName: 'heart-outline',
  },
  {
    key: 'location',
    label: 'Where I live',
    modalTitle: 'Where do you live?',
    modalSubtitle: 'Tell others your hometown, base city, or country.',
    placeholder: 'Jaipur, Rajasthan, India',
    maxLength: 50,
    iconName: 'location-outline',
  },
];

interface LifestyleInterest {
  id: string;
  label: string;
  iconName: keyof typeof Ionicons.glyphMap;
}

const ALL_INTERESTS: LifestyleInterest[] = [
  { id: 'Food scenes', label: 'Food scenes', iconName: 'restaurant-outline' },
  { id: 'Outdoors', label: 'Outdoors', iconName: 'leaf-outline' },
  { id: 'Live music', label: 'Live music', iconName: 'musical-notes-outline' },
  { id: 'Photography', label: 'Photography', iconName: 'camera-outline' },
  { id: 'Films', label: 'Films', iconName: 'film-outline' },
  { id: 'Coffee', label: 'Coffee', iconName: 'cafe-outline' },
  { id: 'Cooking', label: 'Cooking', iconName: 'flame-outline' },
  { id: 'Nightlife', label: 'Nightlife', iconName: 'sparkles-outline' },
  { id: 'Shopping', label: 'Shopping', iconName: 'bag-outline' },
  { id: 'Fitness', label: 'Fitness', iconName: 'barbell-outline' },
  { id: 'Animals', label: 'Animals', iconName: 'paw-outline' },
  { id: 'Local culture', label: 'Local culture', iconName: 'business-outline' },
  { id: 'Swimming', label: 'Swimming', iconName: 'water-outline' },
  { id: 'Reading', label: 'Reading', iconName: 'book-outline' },
  { id: 'Cars', label: 'Cars', iconName: 'car-outline' },
  { id: 'Live sports', label: 'Live sports', iconName: 'trophy-outline' },
];

const STAMP_DESTINATIONS = [
  'Jaipur, India',
  'Goa, India',
  'Manali, India',
  'Udaipur, India',
  'Rishikesh, India',
  'Kerala, India',
  'Mumbai, India',
  'Bengaluru, India',
];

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

  // Privacy Onboarding Modals (1 -> 2 -> 4, null = done)
  const [onboardingStep, setOnboardingStep] = useState<number | null>(null);
  const [selectedVisibility, setSelectedVisibility] = useState<ProfileVisibility>('ANYONE');
  const [previewTab, setPreviewTab] = useState<'FULL' | 'LIMITED'>('FULL');

  // Prompt Modal
  const [activePrompt, setActivePrompt] = useState<PromptConfig | null>(null);
  const [promptInputValue, setPromptInputValue] = useState('');

  // About Me Modal
  const [isIntroModalOpen, setIsIntroModalOpen] = useState(false);
  const [introValue, setIntroValue] = useState('');

  // Interests Modal
  const [isInterestsModalOpen, setIsInterestsModalOpen] = useState(false);
  const [tempInterests, setTempInterests] = useState<string[]>([]);

  // Travel Stamps Modal
  const [isStampsModalOpen, setIsStampsModalOpen] = useState(false);
  const [tempStamps, setTempStamps] = useState<string[]>([]);

  const userInitial = user.firstName?.charAt(0)?.toUpperCase() || 'G';
  const displayName = user.firstName || 'Guest';

  useEffect(() => {
    let active = true;
    const userKey = user.id || user.email || user.phone || 'guest';
    (async () => {
      setIsLoading(true);
      setSaveError(null);
      try {
        const [data, existingListing] = await Promise.all([
          fetchMyProfile(),
          getSavedMobileListing(userKey),
        ]);
        if (!active) return;
        setProfile(data);
        setSelectedVisibility(data.visibility || 'ANYONE');
        setSavedListing(existingListing);
      } catch (err: any) {
        if (!active) return;
        setSaveError(err?.message || 'Could not load profile.');
      } finally {
        if (active) setIsLoading(false);
      }
    })();
    return () => {
      active = false;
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
    if (ok) {
      setActivePrompt(null);
    }
  };

  const handleSaveIntro = async () => {
    const ok = await handleUpdateProfile({ aboutMe: introValue.trim() || null });
    if (ok) {
      setIsIntroModalOpen(false);
    }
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
    if (ok) {
      setIsInterestsModalOpen(false);
    }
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
    return <ExperienceStaysLoader size="lg" fullScreen text="Loading profile..." />;
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      {/* =================================================================== */}
      {/* VIEW 1: PROFILE HUB (Images 1 & 5)                                  */}
      {/* =================================================================== */}
      {viewMode === 'HUB' && (
        <>
          <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 18, paddingBottom: 96 }}
            showsVerticalScrollIndicator={false}
          >
            {/* Header: Profile + Bell */}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 18,
              }}
            >
              <Text style={{ fontSize: 30, fontWeight: '700', color: COLORS.textPrimary, letterSpacing: -0.5 }}>
                Profile
              </Text>
              <TouchableOpacity
                onPress={() => openUnderDev('Notifications')}
                activeOpacity={0.8}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  backgroundColor: '#F5F5F5',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Ionicons name="notifications-outline" size={20} color={COLORS.textPrimary} />
              </TouchableOpacity>
            </View>

            {/* Big Profile Card (Click -> Image 2 Complete/View Profile) */}
            <TouchableOpacity
              onPress={() => setViewMode('VIEW_PROFILE')}
              activeOpacity={0.88}
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 24,
                paddingVertical: 26,
                paddingHorizontal: 20,
                alignItems: 'center',
                marginBottom: 16,
                borderWidth: 1,
                borderColor: '#F0F0F0',
                shadowColor: '#000',
                shadowOpacity: 0.08,
                shadowRadius: 14,
                shadowOffset: { width: 0, height: 4 },
                elevation: 4,
              }}
            >
              <View
                style={{
                  width: 92,
                  height: 92,
                  borderRadius: 46,
                  backgroundColor: '#FCE7F3',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 12,
                }}
              >
                <Text style={{ fontSize: 38, fontWeight: '700', color: '#BE123C' }}>
                  {userInitial}
                </Text>
              </View>
              <Text style={{ fontSize: 24, fontWeight: '700', color: COLORS.textPrimary }}>
                {displayName}
              </Text>
              <Text style={{ fontSize: 13, color: COLORS.textMuted, marginTop: 2 }}>Guest</Text>
            </TouchableOpacity>

            {/* 2 Side-by-Side Cards: Past trips & Connections (Image 1) */}
            <View style={{ flexDirection: 'row', gap: 12, marginBottom: 16 }}>
              <TouchableOpacity
                onPress={() => openUnderDev('Past trips')}
                activeOpacity={0.85}
                style={{
                  flex: 1,
                  backgroundColor: '#FFFFFF',
                  borderRadius: 20,
                  paddingVertical: 18,
                  paddingHorizontal: 14,
                  alignItems: 'center',
                  borderWidth: 1,
                  borderColor: '#F0F0F0',
                  shadowColor: '#000',
                  shadowOpacity: 0.06,
                  shadowRadius: 10,
                  shadowOffset: { width: 0, height: 3 },
                  elevation: 3,
                  position: 'relative',
                }}
              >
                <View
                  style={{
                    position: 'absolute',
                    top: 10,
                    right: 10,
                    backgroundColor: '#3B4C66',
                    paddingHorizontal: 8,
                    paddingVertical: 2,
                    borderRadius: 999,
                  }}
                >
                  <Text style={{ fontSize: 9, fontWeight: '700', color: '#FFFFFF', letterSpacing: 0.4 }}>
                    NEW
                  </Text>
                </View>
                <View
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 16,
                    backgroundColor: '#FDF3EB',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginTop: 10,
                    marginBottom: 10,
                  }}
                >
                  <Ionicons name="briefcase-outline" size={28} color="#9A5B32" />
                </View>
                <Text style={{ fontSize: 15, fontWeight: '600', color: COLORS.textPrimary }}>
                  Past trips
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => openUnderDev('Connections')}
                activeOpacity={0.85}
                style={{
                  flex: 1,
                  backgroundColor: '#FFFFFF',
                  borderRadius: 20,
                  paddingVertical: 18,
                  paddingHorizontal: 14,
                  alignItems: 'center',
                  borderWidth: 1,
                  borderColor: '#F0F0F0',
                  shadowColor: '#000',
                  shadowOpacity: 0.06,
                  shadowRadius: 10,
                  shadowOffset: { width: 0, height: 3 },
                  elevation: 3,
                  position: 'relative',
                }}
              >
                <View
                  style={{
                    position: 'absolute',
                    top: 10,
                    right: 10,
                    backgroundColor: '#3B4C66',
                    paddingHorizontal: 8,
                    paddingVertical: 2,
                    borderRadius: 999,
                  }}
                >
                  <Text style={{ fontSize: 9, fontWeight: '700', color: '#FFFFFF', letterSpacing: 0.4 }}>
                    NEW
                  </Text>
                </View>
                <View
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 16,
                    backgroundColor: '#EEF6FF',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginTop: 10,
                    marginBottom: 10,
                  }}
                >
                  <Ionicons name="people-outline" size={28} color="#2563EB" />
                </View>
                <Text style={{ fontSize: 15, fontWeight: '600', color: COLORS.textPrimary }}>
                  Connections
                </Text>
              </TouchableOpacity>
            </View>

            {/* Become a host Card (Image 1 & 5) -> Opens full Become a Host Wizard */}
            <TouchableOpacity
              onPress={() => setViewMode('BECOME_HOST')}
              activeOpacity={0.88}
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 20,
                padding: 18,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 16,
                marginBottom: 22,
                borderWidth: 1,
                borderColor: '#F0F0F0',
                shadowColor: '#000',
                shadowOpacity: 0.06,
                shadowRadius: 10,
                shadowOffset: { width: 0, height: 3 },
                elevation: 3,
              }}
            >
              <View
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: 16,
                  backgroundColor: '#FFF1F2',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Ionicons name="home-outline" size={26} color="#E51D53" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 16, fontWeight: '700', color: COLORS.textPrimary }}>
                  Become a host
                </Text>
                <Text style={{ fontSize: 13, lineHeight: 18, color: COLORS.textMuted, marginTop: 3 }}>
                  It&apos;s easy to start hosting and earn extra income.
                </Text>
              </View>
            </TouchableOpacity>

            {/* Menu List Group 1 (Image 5) */}
            {(
              [
                { label: 'Account settings', icon: 'settings-outline', action: () => openUnderDev('Account settings') },
                { label: 'Get help', icon: 'help-circle-outline', action: () => openUnderDev('Get help') },
                { label: 'View profile', icon: 'person-outline', action: () => setViewMode('VIEW_PROFILE') },
                { label: 'Privacy', icon: 'hand-left-outline', action: () => setOnboardingStep(2) },
              ] as const
            ).map((item) => (
              <TouchableOpacity
                key={item.label}
                onPress={item.action}
                activeOpacity={0.7}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingVertical: 15,
                  minHeight: 52,
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
                  <Ionicons name={item.icon} size={22} color={COLORS.textPrimary} />
                  <Text style={{ fontSize: 16, color: COLORS.textPrimary, fontWeight: '400' }}>
                    {item.label}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={COLORS.textSecondary} />
              </TouchableOpacity>
            ))}

            <View style={{ height: 1, backgroundColor: '#EBEBEB', marginVertical: 10 }} />

            {/* Menu List Group 2 (Image 5) */}
            {(
              [
                { label: 'Refer a host', icon: 'people-circle-outline', action: () => openUnderDev('Refer a host') },
                { label: 'Find a co-host', icon: 'person-add-outline', action: () => openUnderDev('Find a co-host') },
                { label: 'Refer an experience', icon: 'compass-outline', action: () => openUnderDev('Refer an experience') },
                { label: 'Legal', icon: 'book-outline', action: () => openUnderDev('Legal') },
              ] as const
            ).map((item) => (
              <TouchableOpacity
                key={item.label}
                onPress={item.action}
                activeOpacity={0.7}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingVertical: 15,
                  minHeight: 52,
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
                  <Ionicons name={item.icon} size={22} color={COLORS.textPrimary} />
                  <Text style={{ fontSize: 16, color: COLORS.textPrimary, fontWeight: '400' }}>
                    {item.label}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={COLORS.textSecondary} />
              </TouchableOpacity>
            ))}

            {/* Log out row (Image 5) */}
            <TouchableOpacity
              onPress={onLogout}
              activeOpacity={0.7}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 14,
                paddingVertical: 15,
                minHeight: 52,
              }}
            >
              <Ionicons name="log-out-outline" size={22} color={COLORS.textPrimary} />
              <Text style={{ fontSize: 16, color: COLORS.textPrimary, fontWeight: '400' }}>
                Log out
              </Text>
            </TouchableOpacity>
          </ScrollView>

          {/* Floating "Switch to hosting" Pill (Only shown after 1st listing) */}
          {(Boolean(savedListing) || user.roles?.includes('HOST')) && (
            <View
              pointerEvents="box-none"
              style={{
                position: 'absolute',
                bottom: 16,
                left: 0,
                right: 0,
                alignItems: 'center',
              }}
            >
              <TouchableOpacity
                onPress={() => {
                  if (savedListing) {
                    setViewMode('HOST_LISTINGS');
                  } else {
                    setViewMode('BECOME_HOST');
                  }
                }}
                activeOpacity={0.9}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 8,
                  backgroundColor: '#222222',
                  paddingHorizontal: 20,
                  paddingVertical: 12,
                  borderRadius: 999,
                  shadowColor: '#000',
                  shadowOpacity: 0.22,
                  shadowRadius: 8,
                  shadowOffset: { width: 0, height: 4 },
                  elevation: 6,
                }}
              >
                <Ionicons name="swap-horizontal" size={16} color="#FFFFFF" />
                <Text style={{ fontSize: 14, fontWeight: '600', color: '#FFFFFF' }}>
                  Switch to hosting
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </>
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

      {/* =================================================================== */}
      {/* VIEW 2: VIEW / COMPLETE YOUR PROFILE (Image 2)                      */}
      {/* =================================================================== */}
      {viewMode === 'VIEW_PROFILE' && (
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 36 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Top Bar: Back + Edit Pill */}
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 20,
            }}
          >
            <TouchableOpacity
              onPress={() => setViewMode('HUB')}
              style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                backgroundColor: '#F5F5F5',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Ionicons name="arrow-back" size={20} color={COLORS.textPrimary} />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setViewMode('EDIT_PROFILE')}
              style={{
                paddingHorizontal: 18,
                paddingVertical: 9,
                borderRadius: 999,
                backgroundColor: '#F5F5F5',
                minHeight: 38,
                justifyContent: 'center',
              }}
            >
              <Text style={{ fontSize: 13, fontWeight: '600', color: COLORS.textPrimary }}>Edit</Text>
            </TouchableOpacity>
          </View>

          {/* Big Profile Card */}
          <View
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 24,
              paddingVertical: 28,
              paddingHorizontal: 20,
              alignItems: 'center',
              marginBottom: 28,
              borderWidth: 1,
              borderColor: '#F0F0F0',
              shadowColor: '#000',
              shadowOpacity: 0.08,
              shadowRadius: 14,
              shadowOffset: { width: 0, height: 4 },
              elevation: 4,
            }}
          >
            <View
              style={{
                width: 96,
                height: 96,
                borderRadius: 48,
                backgroundColor: '#FCE7F3',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 12,
              }}
            >
              <Text style={{ fontSize: 40, fontWeight: '700', color: '#BE123C' }}>
                {userInitial}
              </Text>
            </View>
            <Text style={{ fontSize: 24, fontWeight: '700', color: COLORS.textPrimary }}>
              {displayName}
            </Text>
            <Text style={{ fontSize: 13, color: COLORS.textMuted, marginTop: 2 }}>Guest</Text>
          </View>

          {/* Complete your profile CTA (Image 2) */}
          <View style={{ alignItems: 'center', paddingHorizontal: 14, marginBottom: 28 }}>
            <Text style={{ fontSize: 22, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 8 }}>
              Complete your profile
            </Text>
            <Text
              style={{
                fontSize: 14,
                lineHeight: 20,
                color: COLORS.textSecondary,
                textAlign: 'center',
                marginBottom: 20,
              }}
            >
              Your Experience Stays profile is an important part of every reservation. Create yours to help other hosts and guests get to know you.
            </Text>
            <TouchableOpacity
              onPress={() => setViewMode('EDIT_PROFILE')}
              activeOpacity={0.85}
              style={{
                backgroundColor: '#E51D53',
                borderRadius: 12,
                paddingHorizontal: 32,
                minHeight: 48,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={{ fontSize: 15, fontWeight: '600', color: '#FFFFFF' }}>Get started</Text>
            </TouchableOpacity>
          </View>

          {/* Show saved profile highlights if any */}
          {(profile?.aboutMe || filledPrompts.length > 0 || (profile?.interests?.length ?? 0) > 0) && (
            <View style={{ borderTopWidth: 1, borderTopColor: '#EBEBEB', paddingTop: 20, gap: 14 }}>
              {profile?.aboutMe && (
                <View>
                  <Text style={{ fontSize: 16, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 4 }}>
                    About {displayName}
                  </Text>
                  <Text style={{ fontSize: 14, lineHeight: 20, color: COLORS.textSecondary }}>
                    {profile.aboutMe}
                  </Text>
                </View>
              )}
              {filledPrompts.map((cfg) => {
                const val = profile?.[cfg.key];
                const text = Array.isArray(val) ? val.join(', ') : String(val);
                return (
                  <View key={String(cfg.key)} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                    <Ionicons name={cfg.iconName} size={18} color={COLORS.textSecondary} />
                    <Text style={{ fontSize: 14, color: COLORS.textPrimary }}>
                      {cfg.label}: <Text style={{ fontWeight: '600' }}>{text}</Text>
                    </Text>
                  </View>
                );
              })}
            </View>
          )}
        </ScrollView>
      )}

      {/* =================================================================== */}
      {/* VIEW 3: EDIT PROFILE STUDIO (Images 3 & 4)                          */}
      {/* =================================================================== */}
      {viewMode === 'EDIT_PROFILE' && (
        <View style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
          {/* Header: Edit profile + Close X */}
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingHorizontal: 20,
              paddingVertical: 14,
              borderBottomWidth: 1,
              borderBottomColor: '#F3F4F6',
            }}
          >
            <View style={{ width: 36 }} />
            <Text style={{ fontSize: 16, fontWeight: '700', color: COLORS.textPrimary }}>
              Edit profile
            </Text>
            <TouchableOpacity
              onPress={() => setViewMode('VIEW_PROFILE')}
              style={{ width: 36, height: 36, alignItems: 'center', justifyContent: 'center' }}
            >
              <Ionicons name="close" size={22} color={COLORS.textPrimary} />
            </TouchableOpacity>
          </View>

          <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 20, paddingBottom: 32 }}
            showsVerticalScrollIndicator={false}
          >
            {saveError && (
              <View
                style={[
                  sharedStyles.errorBox,
                  { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
                ]}
              >
                <Text style={[sharedStyles.errorText, { flex: 1 }]}>{saveError}</Text>
                <TouchableOpacity onPress={() => setSaveError(null)}>
                  <Text style={{ fontSize: 12, fontWeight: '700', color: COLORS.errorText }}>Dismiss</Text>
                </TouchableOpacity>
              </View>
            )}

            {/* Avatar Circle with Add Pill (Image 3) */}
            <View style={{ alignItems: 'center', marginBottom: 24 }}>
              <View style={{ position: 'relative', alignItems: 'center' }}>
                <View
                  style={{
                    width: 144,
                    height: 144,
                    borderRadius: 72,
                    backgroundColor: '#FCE7F3',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Text style={{ fontSize: 60, fontWeight: '700', color: '#BE123C' }}>
                    {userInitial}
                  </Text>
                </View>
                <TouchableOpacity
                  onPress={() =>
                    Alert.alert('Photo upload', 'Photo upload requires Cloudflare R2 bucket credentials.')
                  }
                  activeOpacity={0.85}
                  style={{
                    position: 'absolute',
                    bottom: -6,
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 5,
                    backgroundColor: '#FFFFFF',
                    borderWidth: 1,
                    borderColor: '#E5E7EB',
                    borderRadius: 999,
                    paddingHorizontal: 14,
                    paddingVertical: 6,
                    shadowColor: '#000',
                    shadowOpacity: 0.08,
                    shadowRadius: 4,
                    elevation: 2,
                  }}
                >
                  <Ionicons name="camera-outline" size={14} color={COLORS.textPrimary} />
                  <Text style={{ fontSize: 12, fontWeight: '600', color: COLORS.textPrimary }}>Add</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* My profile heading (Image 3) */}
            <Text style={{ fontSize: 24, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 6 }}>
              My profile
            </Text>
            <Text style={{ fontSize: 13, lineHeight: 19, color: COLORS.textSecondary, marginBottom: 18 }}>
              Hosts and guests can see your profile, and it may appear across Experience Stays to help us build trust in our community.{' '}
              <Text
                onPress={() => setOnboardingStep(2)}
                style={{ fontWeight: '700', textDecorationLine: 'underline', color: COLORS.textPrimary }}
              >
                Learn more
              </Text>
            </Text>

            {/* 13 Interactive Prompt Rows */}
            <View style={{ marginBottom: 26 }}>
              {PROMPT_CONFIGS.map((cfg) => {
                const val = profile?.[cfg.key];
                const displayVal = Array.isArray(val) ? val.join(', ') : typeof val === 'string' ? val : '';

                return (
                  <TouchableOpacity
                    key={String(cfg.key)}
                    onPress={() => handleOpenPromptModal(cfg)}
                    activeOpacity={0.7}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 14,
                      paddingVertical: 15,
                      borderBottomWidth: 1,
                      borderBottomColor: '#EBEBEB',
                      minHeight: 54,
                    }}
                  >
                    <Ionicons name={cfg.iconName} size={21} color={COLORS.textSecondary} />
                    <View style={{ flex: 1 }}>
                      {displayVal ? (
                        <>
                          <Text
                            style={{
                              fontSize: 10,
                              fontWeight: '600',
                              color: COLORS.textMuted,
                              textTransform: 'uppercase',
                            }}
                          >
                            {cfg.label}
                          </Text>
                          <Text
                            numberOfLines={1}
                            style={{ fontSize: 14, fontWeight: '600', color: COLORS.textPrimary, marginTop: 2 }}
                          >
                            {displayVal}
                          </Text>
                        </>
                      ) : (
                        <Text style={{ fontSize: 15, color: COLORS.textSecondary }}>{cfg.label}</Text>
                      )}
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* About me (Image 4) */}
            <View style={{ marginBottom: 28 }}>
              <Text style={{ fontSize: 20, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 10 }}>
                About me
              </Text>
              <View
                style={{
                  padding: 18,
                  borderRadius: 16,
                  borderWidth: 1.5,
                  borderStyle: 'dashed',
                  borderColor: '#D4D4D4',
                  backgroundColor: '#FFFFFF',
                }}
              >
                {profile?.aboutMe ? (
                  <>
                    <Text style={{ fontSize: 14, lineHeight: 20, color: COLORS.textPrimary, marginBottom: 12 }}>
                      {profile.aboutMe}
                    </Text>
                    <TouchableOpacity
                      onPress={() => {
                        setIntroValue(profile.aboutMe || '');
                        setIsIntroModalOpen(true);
                      }}
                      style={{
                        backgroundColor: '#F3F4F6',
                        borderRadius: 12,
                        paddingVertical: 12,
                        alignItems: 'center',
                      }}
                    >
                      <Text style={{ fontSize: 14, fontWeight: '600', color: COLORS.textPrimary }}>
                        Edit intro
                      </Text>
                    </TouchableOpacity>
                  </>
                ) : (
                  <>
                    <Text style={{ fontSize: 14, color: COLORS.textMuted, marginBottom: 12 }}>
                      Write something fun and punchy.
                    </Text>
                    <TouchableOpacity
                      onPress={() => {
                        setIntroValue('');
                        setIsIntroModalOpen(true);
                      }}
                      style={{
                        backgroundColor: '#F3F4F6',
                        borderRadius: 12,
                        paddingVertical: 12,
                        alignItems: 'center',
                      }}
                    >
                      <Text style={{ fontSize: 14, fontWeight: '600', color: COLORS.textPrimary }}>
                        Add intro
                      </Text>
                    </TouchableOpacity>
                  </>
                )}
              </View>
            </View>

            {/* Where I've been (Image 4) */}
            <View style={{ marginBottom: 28 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                <View style={{ flex: 1, paddingRight: 12 }}>
                  <Text style={{ fontSize: 20, fontWeight: '700', color: COLORS.textPrimary }}>
                    Where I&apos;ve been
                  </Text>
                  <Text style={{ fontSize: 13, color: COLORS.textMuted, marginTop: 2 }}>
                    Pick the stamps you want other people to see on your profile.
                  </Text>
                </View>
                <Switch
                  value={Boolean(profile?.showTravelStamps)}
                  onValueChange={handleToggleTravelStamps}
                  trackColor={{ false: '#D4D4D4', true: '#171717' }}
                  thumbColor="#FFFFFF"
                />
              </View>

              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12, marginBottom: 12 }}>
                {(
                  [
                    { icon: 'globe-outline', title: profile?.travelStamps?.[0] || 'Next destination' },
                    { icon: 'sunny-outline', title: profile?.travelStamps?.[1] || 'Next destination' },
                    { icon: 'airplane-outline', title: profile?.travelStamps?.[2] || 'Next destination' },
                    { icon: 'briefcase-outline', title: profile?.travelStamps?.[3] || 'Next destination' },
                  ] as const
                ).map((stamp, idx) => (
                  <View key={idx} style={{ width: 150, alignItems: 'center' }}>
                    <View
                      style={{
                        width: 150,
                        height: 112,
                        borderRadius: 18,
                        borderWidth: 1.5,
                        borderColor: profile?.showTravelStamps ? '#3B82F6' : '#A3A3A3',
                        backgroundColor: profile?.showTravelStamps ? '#EFF6FF' : '#FFFFFF',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: 6,
                      }}
                    >
                      <Ionicons
                        name={stamp.icon}
                        size={36}
                        color={profile?.showTravelStamps ? '#2563EB' : '#A3A3A3'}
                      />
                    </View>
                    <Text style={{ fontSize: 12, color: COLORS.textMuted }}>{stamp.title}</Text>
                  </View>
                ))}
              </ScrollView>

              <TouchableOpacity
                disabled={!profile?.showTravelStamps}
                onPress={() => {
                  setSaveError(null);
                  setTempStamps(Array.isArray(profile?.travelStamps) ? profile.travelStamps : []);
                  setIsStampsModalOpen(true);
                }}
                style={{
                  alignSelf: 'flex-start',
                  paddingHorizontal: 14,
                  paddingVertical: 10,
                  borderRadius: 12,
                  backgroundColor: '#F3F4F6',
                  opacity: profile?.showTravelStamps ? 1 : 0.45,
                }}
              >
                <Text style={{ fontSize: 12, fontWeight: '600', color: COLORS.textPrimary }}>
                  Edit travel stamps
                </Text>
              </TouchableOpacity>
            </View>

            {/* My interests */}
            <View style={{ marginBottom: 16 }}>
              <Text style={{ fontSize: 20, fontWeight: '700', color: COLORS.textPrimary }}>
                My interests
              </Text>
              <Text style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 2, marginBottom: 12 }}>
                Find common ground with other guests and hosts by adding interests to your profile.
              </Text>

              {profile?.interests && profile.interests.length > 0 ? (
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
                  {profile.interests.map((itId) => {
                    const match = ALL_INTERESTS.find((i) => i.id === itId);
                    return (
                      <View
                        key={itId}
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          gap: 6,
                          paddingHorizontal: 14,
                          paddingVertical: 8,
                          borderRadius: 999,
                          borderWidth: 1,
                          borderColor: '#D4D4D4',
                          backgroundColor: '#FFFFFF',
                        }}
                      >
                        <Ionicons
                          name={match?.iconName || 'sparkles-outline'}
                          size={15}
                          color={COLORS.textPrimary}
                        />
                        <Text style={{ fontSize: 13, fontWeight: '500', color: COLORS.textPrimary }}>
                          {match?.label || itId}
                        </Text>
                      </View>
                    );
                  })}
                </View>
              ) : (
                <View style={{ flexDirection: 'row', gap: 10, marginBottom: 12 }}>
                  {[1, 2, 3].map((n) => (
                    <View
                      key={n}
                      style={{
                        width: 62,
                        height: 38,
                        borderRadius: 999,
                        borderWidth: 1.5,
                        borderStyle: 'dashed',
                        borderColor: '#D4D4D4',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Text style={{ fontSize: 18, color: '#A3A3A3' }}>+</Text>
                    </View>
                  ))}
                </View>
              )}

              <TouchableOpacity
                onPress={() => {
                  setSaveError(null);
                  setTempInterests(profile?.interests || []);
                  setIsInterestsModalOpen(true);
                }}
                style={{
                  alignSelf: 'flex-start',
                  paddingHorizontal: 16,
                  paddingVertical: 10,
                  borderRadius: 12,
                  backgroundColor: '#F3F4F6',
                }}
              >
                <Text style={{ fontSize: 12, fontWeight: '600', color: COLORS.textPrimary }}>
                  {profile?.interests && profile.interests.length > 0 ? 'Edit interests' : 'Add interests'}
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>

          {/* Sticky Bottom Done Button (Images 3 & 4) */}
          <View
            style={{
              paddingHorizontal: 20,
              paddingVertical: 12,
              borderTopWidth: 1,
              borderTopColor: '#EBEBEB',
              backgroundColor: '#FFFFFF',
            }}
          >
            <TouchableOpacity
              onPress={() => setViewMode('VIEW_PROFILE')}
              activeOpacity={0.85}
              style={{
                backgroundColor: '#222222',
                borderRadius: 12,
                minHeight: 48,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={{ fontSize: 15, fontWeight: '600', color: '#FFFFFF' }}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* =================================================================== */}
      {/* VIEW 4: UNDER DEVELOPMENT BY GIRISH                                 */}
      {/* =================================================================== */}
      {viewMode === 'UNDER_DEV' && (
        <View style={{ flex: 1, paddingHorizontal: 24, paddingTop: 18 }}>
          <TouchableOpacity
            onPress={() => setViewMode('HUB')}
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: '#F5F5F5',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons name="arrow-back" size={20} color={COLORS.textPrimary} />
          </TouchableOpacity>

          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingBottom: 60 }}>
            <View
              style={{
                width: 72,
                height: 72,
                borderRadius: 36,
                backgroundColor: '#FFF1F2',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 18,
              }}
            >
              <Ionicons name="construct-outline" size={34} color="#E51D53" />
            </View>
            <Text style={{ fontSize: 12, fontWeight: '700', color: '#E51D53', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 6 }}>
              {underDevFeature}
            </Text>
            <Text style={{ fontSize: 22, fontWeight: '700', color: COLORS.textPrimary, textAlign: 'center', marginBottom: 8 }}>
              Under Development by Girish
            </Text>
            <Text style={{ fontSize: 14, lineHeight: 20, color: COLORS.textSecondary, textAlign: 'center', marginBottom: 24 }}>
              This section is currently under development and will be available in an upcoming update.
            </Text>
            <TouchableOpacity
              onPress={() => setViewMode('HUB')}
              style={{
                backgroundColor: '#222222',
                paddingHorizontal: 26,
                minHeight: 46,
                borderRadius: 12,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={{ color: '#FFFFFF', fontSize: 14, fontWeight: '600' }}>Go back</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* ONBOARDING STEP 1 */}
      <Modal visible={onboardingStep === 1} transparent animationType="fade">
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'center', padding: 20 }}>
          <View style={{ backgroundColor: '#FFFFFF', borderRadius: 24, padding: 24, alignItems: 'center' }}>
            <TouchableOpacity
              onPress={() => setOnboardingStep(null)}
              style={{ position: 'absolute', right: 16, top: 16, width: 36, height: 36, alignItems: 'center', justifyContent: 'center' }}
            >
              <Ionicons name="close" size={22} color={COLORS.textSecondary} />
            </TouchableOpacity>

            <Text style={{ fontSize: 22, fontWeight: '700', color: COLORS.textPrimary, textAlign: 'center', marginTop: 12, marginBottom: 8 }}>
              Choose who can see your profile
            </Text>
            <Text style={{ fontSize: 13, lineHeight: 19, color: COLORS.textSecondary, textAlign: 'center', marginBottom: 22 }}>
              We&apos;ve added new ways for you to manage your profile&apos;s privacy.
            </Text>

            <TouchableOpacity
              onPress={() => setOnboardingStep(2)}
              style={{ width: '100%', backgroundColor: '#171717', borderRadius: 12, minHeight: 48, alignItems: 'center', justifyContent: 'center' }}
            >
              <Text style={{ color: '#FFFFFF', fontSize: 15, fontWeight: '600' }}>Continue</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* ONBOARDING STEP 2: Profile visibility & preview */}
      <Modal visible={onboardingStep === 2} transparent animationType="slide">
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'flex-end' }}>
          <View style={{ backgroundColor: '#FFFFFF', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 22, maxHeight: '90%' }}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <Text style={{ fontSize: 22, fontWeight: '700', color: COLORS.textPrimary }}>
                  Profile visibility
                </Text>
                <TouchableOpacity onPress={() => setOnboardingStep(null)}>
                  <Ionicons name="close" size={22} color={COLORS.textSecondary} />
                </TouchableOpacity>
              </View>
              <Text style={{ fontSize: 13, lineHeight: 19, color: COLORS.textSecondary, marginBottom: 16 }}>
                Select which group can see your full guest profile. Everyone else will see a limited profile.
              </Text>

              {(
                [
                  {
                    id: 'ANYONE' as ProfileVisibility,
                    title: 'Anyone on Experience Stays',
                    desc: 'Hosts, connections and people you travel and plan with can view your profile at any time.',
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
                ] as const
              ).map((opt) => {
                const selected = selectedVisibility === opt.id;
                return (
                  <TouchableOpacity
                    key={opt.id}
                    onPress={() => setSelectedVisibility(opt.id)}
                    style={{
                      flexDirection: 'row',
                      gap: 12,
                      padding: 14,
                      borderRadius: 14,
                      borderWidth: 1,
                      borderColor: selected ? '#171717' : '#E5E7EB',
                      marginBottom: 10,
                    }}
                  >
                    <View
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: 10,
                        borderWidth: 2,
                        borderColor: selected ? '#171717' : '#D4D4D4',
                        backgroundColor: selected ? '#171717' : '#FFFFFF',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginTop: 2,
                      }}
                    >
                      {selected && <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: '#FFFFFF' }} />}
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={{ fontSize: 14, fontWeight: '700', color: COLORS.textPrimary }}>{opt.title}</Text>
                      <Text style={{ fontSize: 12, lineHeight: 17, color: COLORS.textMuted, marginTop: 2 }}>{opt.desc}</Text>
                    </View>
                  </TouchableOpacity>
                );
              })}

              <View style={{ padding: 14, borderRadius: 14, backgroundColor: '#FAFAFA', marginVertical: 10 }}>
                <Text style={{ fontSize: 11, fontWeight: '700', color: COLORS.textSecondary, textAlign: 'center', marginBottom: 10, textTransform: 'uppercase' }}>
                  Preview your profile
                </Text>
                <View style={{ flexDirection: 'row', gap: 10 }}>
                  <TouchableOpacity
                    onPress={() => setPreviewTab('FULL')}
                    style={{
                      flex: 1,
                      padding: 12,
                      borderRadius: 12,
                      borderWidth: 2,
                      borderColor: previewTab === 'FULL' ? '#171717' : '#E5E7EB',
                      backgroundColor: '#FFFFFF',
                      alignItems: 'center',
                    }}
                  >
                    <Text style={{ fontSize: 12, fontWeight: '600', color: COLORS.textPrimary }}>Full view</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => setPreviewTab('LIMITED')}
                    style={{
                      flex: 1,
                      padding: 12,
                      borderRadius: 12,
                      borderWidth: 2,
                      borderColor: previewTab === 'LIMITED' ? '#171717' : '#E5E7EB',
                      backgroundColor: '#FFFFFF',
                      alignItems: 'center',
                    }}
                  >
                    <Text style={{ fontSize: 12, fontWeight: '600', color: COLORS.textPrimary }}>Limited view</Text>
                  </TouchableOpacity>
                </View>
              </View>

              <TouchableOpacity
                onPress={handleFinishOnboarding}
                style={{ width: '100%', backgroundColor: '#171717', borderRadius: 12, minHeight: 48, alignItems: 'center', justifyContent: 'center', marginTop: 6 }}
              >
                <Text style={{ color: '#FFFFFF', fontSize: 15, fontWeight: '600' }}>Done</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* PROMPT EDIT MODAL */}
      <Modal visible={Boolean(activePrompt)} transparent animationType="slide">
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'flex-end' }}>
          <View style={{ backgroundColor: '#FFFFFF', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 22 }}>
            <TouchableOpacity
              onPress={() => setActivePrompt(null)}
              style={{ width: 36, height: 36, justifyContent: 'center', marginBottom: 8 }}
            >
              <Ionicons name="close" size={22} color={COLORS.textPrimary} />
            </TouchableOpacity>

            {activePrompt && (
              <>
                <Text style={{ fontSize: 22, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 6 }}>
                  {activePrompt.modalTitle}
                </Text>
                <Text style={{ fontSize: 13, lineHeight: 19, color: COLORS.textSecondary, marginBottom: 16 }}>
                  {activePrompt.modalSubtitle}
                </Text>

                <View style={{ borderWidth: 1, borderColor: '#D4D4D4', borderRadius: 14, padding: 12, marginBottom: 6 }}>
                  <Text style={{ fontSize: 11, fontWeight: '600', color: COLORS.textMuted, marginBottom: 4 }}>
                    {activePrompt.label}:
                  </Text>
                  <TextInput
                    style={{ fontSize: 15, color: COLORS.textPrimary, paddingVertical: 4 }}
                    value={promptInputValue}
                    onChangeText={setPromptInputValue}
                    placeholder={activePrompt.placeholder}
                    placeholderTextColor={COLORS.textMuted}
                    maxLength={activePrompt.maxLength}
                    autoFocus
                  />
                </View>
                <Text style={{ fontSize: 11, color: COLORS.textMuted, textAlign: 'right', marginBottom: 16 }}>
                  {activePrompt.maxLength - promptInputValue.length} characters available
                </Text>

                <TouchableOpacity
                  onPress={handleSavePrompt}
                  disabled={isSaving}
                  style={{ backgroundColor: '#171717', borderRadius: 12, minHeight: 48, alignItems: 'center', justifyContent: 'center' }}
                >
                  {isSaving ? (
                    <ExperienceStaysLoader size="xs" light />
                  ) : (
                    <Text style={{ color: '#FFFFFF', fontSize: 15, fontWeight: '600' }}>Save</Text>
                  )}
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>

      {/* ABOUT ME MODAL */}
      <Modal visible={isIntroModalOpen} transparent animationType="slide">
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'flex-end' }}>
          <View style={{ backgroundColor: '#FFFFFF', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 22 }}>
            <TouchableOpacity
              onPress={() => setIsIntroModalOpen(false)}
              style={{ width: 36, height: 36, justifyContent: 'center', marginBottom: 8 }}
            >
              <Ionicons name="close" size={22} color={COLORS.textPrimary} />
            </TouchableOpacity>

            <Text style={{ fontSize: 22, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 6 }}>
              About you
            </Text>
            <Text style={{ fontSize: 13, lineHeight: 19, color: COLORS.textSecondary, marginBottom: 16 }}>
              Tell hosts and other guests about yourself and why you love traveling.
            </Text>

            <TextInput
              style={{
                borderWidth: 1,
                borderColor: '#D4D4D4',
                borderRadius: 14,
                padding: 14,
                minHeight: 120,
                textAlignVertical: 'top',
                fontSize: 14,
                color: COLORS.textPrimary,
                marginBottom: 6,
              }}
              multiline
              maxLength={500}
              value={introValue}
              onChangeText={setIntroValue}
              placeholder="Write something fun, welcoming, and punchy..."
              placeholderTextColor={COLORS.textMuted}
              autoFocus
            />
            <Text style={{ fontSize: 11, color: COLORS.textMuted, textAlign: 'right', marginBottom: 16 }}>
              {500 - introValue.length} characters available
            </Text>

            <TouchableOpacity
              onPress={handleSaveIntro}
              disabled={isSaving}
              style={{ backgroundColor: '#171717', borderRadius: 12, minHeight: 48, alignItems: 'center', justifyContent: 'center' }}
            >
              {isSaving ? (
                <ExperienceStaysLoader size="xs" light />
              ) : (
                <Text style={{ color: '#FFFFFF', fontSize: 15, fontWeight: '600' }}>Save</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* TRAVEL STAMPS MODAL */}
      <Modal visible={isStampsModalOpen} transparent animationType="slide">
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'flex-end' }}>
          <View style={{ backgroundColor: '#FFFFFF', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 22 }}>
            <TouchableOpacity
              onPress={() => setIsStampsModalOpen(false)}
              style={{ width: 36, height: 36, justifyContent: 'center', marginBottom: 8 }}
            >
              <Ionicons name="close" size={22} color={COLORS.textPrimary} />
            </TouchableOpacity>

            <Text style={{ fontSize: 22, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 6 }}>
              Edit travel stamps
            </Text>
            <Text style={{ fontSize: 13, color: COLORS.textSecondary, marginBottom: 16 }}>
              Choose the destinations you&apos;ve visited to display on your profile.
            </Text>

            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 18 }}>
              {STAMP_DESTINATIONS.map((place) => {
                const selected = tempStamps.includes(place);
                return (
                  <TouchableOpacity
                    key={place}
                    onPress={() =>
                      setTempStamps((prev) =>
                        prev.includes(place) ? prev.filter((p) => p !== place) : [...prev, place],
                      )
                    }
                    style={{
                      width: '48%',
                      paddingHorizontal: 12,
                      paddingVertical: 11,
                      borderRadius: 12,
                      borderWidth: 1,
                      borderColor: selected ? '#171717' : '#E5E7EB',
                      backgroundColor: selected ? '#171717' : '#FFFFFF',
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <Text style={{ fontSize: 12, fontWeight: '600', color: selected ? '#FFFFFF' : COLORS.textPrimary }}>
                      {place}
                    </Text>
                    {selected && <Ionicons name="checkmark" size={14} color="#FFFFFF" />}
                  </TouchableOpacity>
                );
              })}
            </View>

            <TouchableOpacity
              disabled={isSaving}
              onPress={async () => {
                const ok = await handleUpdateProfile({ travelStamps: tempStamps });
                if (ok) setIsStampsModalOpen(false);
              }}
              style={{ backgroundColor: '#171717', borderRadius: 12, minHeight: 48, alignItems: 'center', justifyContent: 'center' }}
            >
              <Text style={{ color: '#FFFFFF', fontSize: 15, fontWeight: '600' }}>
                {isSaving ? 'Saving...' : 'Save stamps'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* INTERESTS MODAL */}
      <Modal visible={isInterestsModalOpen} transparent animationType="slide">
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'flex-end' }}>
          <View style={{ backgroundColor: '#FFFFFF', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 22, maxHeight: '85%' }}>
            <TouchableOpacity
              onPress={() => setIsInterestsModalOpen(false)}
              style={{ width: 36, height: 36, justifyContent: 'center', marginBottom: 8 }}
            >
              <Ionicons name="close" size={22} color={COLORS.textPrimary} />
            </TouchableOpacity>

            <Text style={{ fontSize: 22, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 4 }}>
              What are you into?
            </Text>
            <Text style={{ fontSize: 13, color: COLORS.textSecondary, marginBottom: 14 }}>
              Pick some interests that you enjoy and that you want to show on your profile.
            </Text>

            <ScrollView style={{ marginBottom: 14 }} showsVerticalScrollIndicator={false}>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
                {ALL_INTERESTS.map((it) => {
                  const selected = tempInterests.includes(it.id);
                  return (
                    <TouchableOpacity
                      key={it.id}
                      onPress={() => handleToggleInterest(it.id)}
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 6,
                        paddingHorizontal: 14,
                        paddingVertical: 10,
                        borderRadius: 999,
                        borderWidth: selected ? 2 : 1,
                        borderColor: selected ? '#171717' : '#E5E7EB',
                        backgroundColor: '#FFFFFF',
                      }}
                    >
                      <Ionicons name={it.iconName} size={15} color={COLORS.textPrimary} />
                      <Text style={{ fontSize: 13, fontWeight: '500', color: COLORS.textPrimary }}>
                        {it.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </ScrollView>

            <View
              style={{
                borderTopWidth: 1,
                borderTopColor: '#E5E7EB',
                paddingTop: 14,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <Text style={{ fontSize: 13, fontWeight: '600', color: COLORS.textPrimary }}>
                {tempInterests.length}/16 selected
              </Text>
              <TouchableOpacity
                onPress={handleSaveInterests}
                disabled={isSaving}
                style={{
                  backgroundColor: '#171717',
                  borderRadius: 12,
                  paddingHorizontal: 24,
                  minHeight: 44,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {isSaving ? (
                  <ExperienceStaysLoader size="xs" light />
                ) : (
                  <Text style={{ color: '#FFFFFF', fontSize: 14, fontWeight: '600' }}>Save</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};
