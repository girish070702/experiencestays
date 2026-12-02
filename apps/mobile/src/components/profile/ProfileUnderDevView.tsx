import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/tokens';

interface ProfileUnderDevViewProps {
  featureName: string;
  onBack: () => void;
}

export const ProfileUnderDevView: React.FC<ProfileUnderDevViewProps> = ({
  featureName,
  onBack,
}) => {
  return (
    <View style={{ flex: 1, paddingHorizontal: 24, paddingTop: 18 }}>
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
          {featureName}
        </Text>
        <Text style={{ fontSize: 22, fontWeight: '700', color: COLORS.textPrimary, textAlign: 'center', marginBottom: 8 }}>
          Under Development by Girish
        </Text>
        <Text style={{ fontSize: 14, lineHeight: 20, color: COLORS.textSecondary, textAlign: 'center', marginBottom: 24 }}>
          This section is currently under development and will be available in an upcoming update.
        </Text>
        <TouchableOpacity
          onPress={onBack}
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
  );
};
