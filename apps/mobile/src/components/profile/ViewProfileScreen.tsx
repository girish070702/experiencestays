import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MobileUserProfile } from '../../services/auth-api';
import { COLORS } from '../../theme/tokens';
import { PromptConfig } from './profile-constants';

interface ViewProfileScreenProps {
  userInitial: string;
  displayName: string;
  profile: MobileUserProfile | null;
  filledPrompts: PromptConfig[];
  onBack: () => void;
  onEdit: () => void;
}

export const ViewProfileScreen: React.FC<ViewProfileScreenProps> = ({
  userInitial,
  displayName,
  profile,
  filledPrompts,
  onBack,
  onEdit,
}) => {
  return (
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
          onPress={onBack}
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
          onPress={onEdit}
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

      {/* Complete your profile CTA */}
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
          onPress={onEdit}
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
  );
};
