import React from 'react';
import { ScrollView, Switch, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MobileUserProfile } from '../../services/auth-api';
import { COLORS } from '../../theme/tokens';
import { ALL_INTERESTS } from './profile-constants';

interface EditProfileSectionsProps {
  profile: MobileUserProfile | null;
  onOpenIntroModal: (initialValue: string) => void;
  onToggleTravelStamps: () => void;
  onOpenStampsModal: () => void;
  onOpenInterestsModal: () => void;
}

export const EditProfileSections: React.FC<EditProfileSectionsProps> = ({
  profile,
  onOpenIntroModal,
  onToggleTravelStamps,
  onOpenStampsModal,
  onOpenInterestsModal,
}) => {
  return (
    <>
      {/* About me */}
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
                onPress={() => onOpenIntroModal(profile.aboutMe || '')}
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
                onPress={() => onOpenIntroModal('')}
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

      {/* Where I've been */}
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
            onValueChange={onToggleTravelStamps}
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
          onPress={onOpenStampsModal}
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
          onPress={onOpenInterestsModal}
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
    </>
  );
};
