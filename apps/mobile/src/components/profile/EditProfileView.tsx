import React from 'react';
import { Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MobileUserProfile } from '../../services/auth-api';
import { COLORS, sharedStyles } from '../../theme/tokens';
import { PROMPT_CONFIGS, PromptConfig } from './profile-constants';
import { EditProfileSections } from './EditProfileSections';

interface EditProfileViewProps {
  userInitial: string;
  profile: MobileUserProfile | null;
  saveError: string | null;
  onDismissError: () => void;
  onBack: () => void;
  onLearnMorePrivacy: () => void;
  onOpenPromptModal: (cfg: PromptConfig) => void;
  onOpenIntroModal: (initialValue: string) => void;
  onToggleTravelStamps: () => void;
  onOpenStampsModal: () => void;
  onOpenInterestsModal: () => void;
}

export const EditProfileView: React.FC<EditProfileViewProps> = ({
  userInitial,
  profile,
  saveError,
  onDismissError,
  onBack,
  onLearnMorePrivacy,
  onOpenPromptModal,
  onOpenIntroModal,
  onToggleTravelStamps,
  onOpenStampsModal,
  onOpenInterestsModal,
}) => {
  return (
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
          onPress={onBack}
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
            <TouchableOpacity onPress={onDismissError}>
              <Text style={{ fontSize: 12, fontWeight: '700', color: COLORS.errorText }}>Dismiss</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Avatar Circle with Add Pill */}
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

        {/* My profile heading */}
        <Text style={{ fontSize: 24, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 6 }}>
          My profile
        </Text>
        <Text style={{ fontSize: 13, lineHeight: 19, color: COLORS.textSecondary, marginBottom: 18 }}>
          Hosts and guests can see your profile, and it may appear across Experience Stays to help us build trust in our community.{' '}
          <Text
            onPress={onLearnMorePrivacy}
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
                onPress={() => onOpenPromptModal(cfg)}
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

        <EditProfileSections
          profile={profile}
          onOpenIntroModal={onOpenIntroModal}
          onToggleTravelStamps={onToggleTravelStamps}
          onOpenStampsModal={onOpenStampsModal}
          onOpenInterestsModal={onOpenInterestsModal}
        />
      </ScrollView>

      {/* Sticky Bottom Done Button */}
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
          onPress={onBack}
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
  );
};
