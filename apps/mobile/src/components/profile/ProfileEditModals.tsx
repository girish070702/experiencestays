import React from 'react';
import { Modal, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ExperienceStaysLoader } from '../ExperienceStaysLoader';
import { COLORS } from '../../theme/tokens';
import { ALL_INTERESTS, PromptConfig, STAMP_DESTINATIONS } from './profile-constants';

interface ProfileEditModalsProps {
  isSaving: boolean;
  activePrompt: PromptConfig | null;
  setActivePrompt: (cfg: PromptConfig | null) => void;
  promptInputValue: string;
  setPromptInputValue: (val: string) => void;
  onSavePrompt: () => void;
  isIntroModalOpen: boolean;
  setIsIntroModalOpen: (open: boolean) => void;
  introValue: string;
  setIntroValue: (val: string) => void;
  onSaveIntro: () => void;
  isStampsModalOpen: boolean;
  setIsStampsModalOpen: (open: boolean) => void;
  tempStamps: string[];
  setTempStamps: React.Dispatch<React.SetStateAction<string[]>>;
  onSaveStamps: () => void;
  isInterestsModalOpen: boolean;
  setIsInterestsModalOpen: (open: boolean) => void;
  tempInterests: string[];
  onToggleInterest: (id: string) => void;
  onSaveInterests: () => void;
}

export const ProfileEditModals: React.FC<ProfileEditModalsProps> = ({
  isSaving,
  activePrompt,
  setActivePrompt,
  promptInputValue,
  setPromptInputValue,
  onSavePrompt,
  isIntroModalOpen,
  setIsIntroModalOpen,
  introValue,
  setIntroValue,
  onSaveIntro,
  isStampsModalOpen,
  setIsStampsModalOpen,
  tempStamps,
  setTempStamps,
  onSaveStamps,
  isInterestsModalOpen,
  setIsInterestsModalOpen,
  tempInterests,
  onToggleInterest,
  onSaveInterests,
}) => {
  return (
    <>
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
                  onPress={onSavePrompt}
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
              onPress={onSaveIntro}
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
              onPress={onSaveStamps}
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
                      onPress={() => onToggleInterest(it.id)}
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
                onPress={onSaveInterests}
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
    </>
  );
};
