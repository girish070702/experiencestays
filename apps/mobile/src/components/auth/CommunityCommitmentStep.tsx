import React from 'react';
import { Image, Linking, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ExperienceStaysLoader } from '../ExperienceStaysLoader';
import { WEB_BASE_URL } from '../../config/api';
import { COLORS, sharedStyles } from '../../theme/tokens';

interface CommunityCommitmentStepProps {
  error: string | null;
  isLoading: boolean;
  onBackToDetails: () => void;
  onClose?: () => void;
  onAgreeAndSignup: () => void;
}

export const CommunityCommitmentStep: React.FC<CommunityCommitmentStepProps> = ({
  error,
  isLoading,
  onBackToDetails,
  onClose,
  onAgreeAndSignup,
}) => {
  return (
    <ScrollView style={sharedStyles.screen} contentContainerStyle={sharedStyles.container}>
      <View style={[sharedStyles.headerRow, { justifyContent: 'space-between', marginBottom: 20 }]}>
        <TouchableOpacity style={sharedStyles.backBtn} onPress={onBackToDetails}>
          <Ionicons name="arrow-back" size={20} color={COLORS.textPrimary} />
        </TouchableOpacity>
        {onClose ? (
          <TouchableOpacity style={sharedStyles.backBtn} onPress={onClose}>
            <Ionicons name="close" size={22} color={COLORS.textPrimary} />
          </TouchableOpacity>
        ) : (
          <View style={{ width: 38 }} />
        )}
      </View>

      <View style={{ alignItems: 'center', marginBottom: 16 }}>
        <View
          style={{
            width: 56,
            height: 56,
            borderRadius: 28,
            borderWidth: 1,
            borderColor: '#F3F4F6',
            backgroundColor: '#FFFFFF',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 14,
          }}
        >
          <Image
            source={require('../../../assets/half-logo.png')}
            style={{ width: 36, height: 36 }}
            resizeMode="contain"
          />
        </View>
        <Text
          style={{
            fontSize: 24,
            fontWeight: '700',
            color: COLORS.textPrimary,
            textAlign: 'center',
            marginBottom: 10,
          }}
        >
          Everyone belongs here
        </Text>
        <Text
          style={{
            fontSize: 13,
            lineHeight: 19,
            color: COLORS.textSecondary,
            textAlign: 'center',
            marginBottom: 14,
          }}
        >
          When you join Experience Stays, we ask you to agree to our{' '}
          <Text
            onPress={() => {
              void Linking.openURL(`${WEB_BASE_URL}/privacy-policy`);
            }}
            style={{ textDecorationLine: 'underline', color: COLORS.textPrimary, fontWeight: '600' }}
          >
            Privacy Policy
          </Text>
          :
        </Text>
        <Text
          style={{
            fontSize: 13,
            lineHeight: 20,
            color: COLORS.textSecondary,
            textAlign: 'center',
            marginBottom: 26,
          }}
        >
          I will treat everyone in the community – regardless of their race, religion, national origin, ethnicity, skin colour, disability, sex, gender identity, sexual orientation or age – with respect and without judgement or bias.
        </Text>
      </View>

      {error && (
        <View style={sharedStyles.errorBox}>
          <Text style={sharedStyles.errorText}>{error}</Text>
        </View>
      )}

      <TouchableOpacity
        style={[
          sharedStyles.primaryBtn,
          { backgroundColor: '#E51D53', minHeight: 50, borderRadius: 12 },
          isLoading && sharedStyles.primaryBtnDisabled,
        ]}
        onPress={onAgreeAndSignup}
        disabled={isLoading}
        activeOpacity={0.85}
      >
        {isLoading ? (
          <ExperienceStaysLoader size="xs" light />
        ) : (
          <Text style={sharedStyles.primaryBtnText}>Agree and continue</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        onPress={onBackToDetails}
        disabled={isLoading}
        style={{ minHeight: 44, alignItems: 'center', justifyContent: 'center', marginTop: 8 }}
      >
        <Text style={{ fontSize: 15, fontWeight: '600', color: COLORS.textPrimary }}>Decline</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};
