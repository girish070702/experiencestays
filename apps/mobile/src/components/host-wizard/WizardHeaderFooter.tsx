import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { ExperienceStaysLoader } from '../ExperienceStaysLoader';

interface WizardFooterProps {
  step: number;
  isValid: boolean;
  isSubmitting: boolean;
  onBack: () => void;
  onNext: () => void;
  onPublish: () => void;
}

export const WizardFooter: React.FC<WizardFooterProps> = ({
  step,
  isValid,
  isSubmitting,
  onBack,
  onNext,
  onPublish,
}) => {
  // Exact 3-segment progress matching Web WizardFooter.tsx
  const seg1Progress =
    step < 2 ? 0 : step === 2 ? 0 : step <= 7 ? Math.min(100, Math.round(((step - 2) / 5) * 100)) : 100;
  const seg2Progress =
    step < 8 ? 0 : step === 8 ? 0 : step <= 13 ? Math.min(100, Math.round(((step - 8) / 5) * 100)) : 100;
  const seg3Progress =
    step < 14 ? 0 : step === 14 ? 0 : Math.min(100, Math.round(((step - 14) / 5) * 100));

  return (
    <View style={{ backgroundColor: '#FFFFFF', borderTopWidth: 1, borderTopColor: '#EBEBEB' }}>
      <View style={{ flexDirection: 'row', gap: 6, paddingHorizontal: 20, paddingTop: 8 }}>
        <View style={{ flex: 1, height: 4, backgroundColor: '#E5E5E5', borderRadius: 999, overflow: 'hidden' }}>
          <View style={{ height: 4, backgroundColor: '#171717', width: `${seg1Progress}%` }} />
        </View>
        <View style={{ flex: 1, height: 4, backgroundColor: '#E5E5E5', borderRadius: 999, overflow: 'hidden' }}>
          <View style={{ height: 4, backgroundColor: '#171717', width: `${seg2Progress}%` }} />
        </View>
        <View style={{ flex: 1, height: 4, backgroundColor: '#E5E5E5', borderRadius: 999, overflow: 'hidden' }}>
          <View style={{ height: 4, backgroundColor: '#171717', width: `${seg3Progress}%` }} />
        </View>
      </View>

      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: 20,
          paddingVertical: 12,
        }}
      >
        {step === 2 ? (
          <View />
        ) : (
          <TouchableOpacity
            onPress={onBack}
            disabled={isSubmitting}
            style={{ minHeight: 44, justifyContent: 'center', paddingHorizontal: 6 }}
          >
            <Text style={{ fontSize: 14, fontWeight: '600', textDecorationLine: 'underline', color: '#171717' }}>
              Back
            </Text>
          </TouchableOpacity>
        )}

        {step < 19 ? (
          <TouchableOpacity
            disabled={!isValid}
            onPress={onNext}
            style={{
              backgroundColor: isValid ? '#171717' : '#E5E5E5',
              minWidth: 112,
              paddingHorizontal: 24,
              minHeight: 46,
              borderRadius: 12,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ fontSize: 14, fontWeight: '700', color: isValid ? '#FFFFFF' : '#A3A3A3' }}>
              Next
            </Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            disabled={!isValid || isSubmitting}
            onPress={onPublish}
            style={{
              backgroundColor: isValid ? '#E11D48' : '#E5E5E5',
              minWidth: 136,
              paddingHorizontal: 24,
              minHeight: 46,
              borderRadius: 12,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {isSubmitting ? (
              <ExperienceStaysLoader size="xs" light />
            ) : (
              <Text style={{ fontSize: 14, fontWeight: '700', color: isValid ? '#FFFFFF' : '#A3A3A3' }}>
                Submit Listing
              </Text>
            )}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};
