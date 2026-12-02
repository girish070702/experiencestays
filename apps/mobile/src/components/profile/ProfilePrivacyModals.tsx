import React from 'react';
import { Modal, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ProfileVisibility } from '../../services/auth-api';
import { COLORS } from '../../theme/tokens';

interface ProfilePrivacyModalsProps {
  onboardingStep: number | null;
  setOnboardingStep: (step: number | null) => void;
  selectedVisibility: ProfileVisibility;
  setSelectedVisibility: (visibility: ProfileVisibility) => void;
  previewTab: 'FULL' | 'LIMITED';
  setPreviewTab: (tab: 'FULL' | 'LIMITED') => void;
  onFinishOnboarding: () => void;
}

export const ProfilePrivacyModals: React.FC<ProfilePrivacyModalsProps> = ({
  onboardingStep,
  setOnboardingStep,
  selectedVisibility,
  setSelectedVisibility,
  previewTab,
  setPreviewTab,
  onFinishOnboarding,
}) => {
  return (
    <>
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
                onPress={onFinishOnboarding}
                style={{ width: '100%', backgroundColor: '#171717', borderRadius: 12, minHeight: 48, alignItems: 'center', justifyContent: 'center', marginTop: 6 }}
              >
                <Text style={{ color: '#FFFFFF', fontSize: 15, fontWeight: '600' }}>Done</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </>
  );
};
