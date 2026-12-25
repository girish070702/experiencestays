import React, { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, sharedStyles } from '../../theme/tokens';
import { CountryOption, DEFAULT_COUNTRY } from '../../constants/countries';
import { CountryPickerModal } from '../common/CountryPickerModal';

interface WizardStep19RegulatoryProps {
  resParts: string[];
  setResParts: (parts: string[]) => void;
  isBusinessEntity: boolean;
  setIsBusinessEntity: (val: boolean) => void;
  applicantName: string;
  setApplicantName: (val: string) => void;
  applicantEmail: string;
  setApplicantEmail: (val: string) => void;
  applicantPhone: string;
  setApplicantPhone: (val: string) => void;
  alternatePhone: string;
  setAlternatePhone: (val: string) => void;
}

export const WizardStep19Regulatory: React.FC<WizardStep19RegulatoryProps> = ({
  resParts,
  setResParts,
  isBusinessEntity,
  setIsBusinessEntity,
  applicantName,
  setApplicantName,
  applicantEmail,
  setApplicantEmail,
  applicantPhone,
  setApplicantPhone,
  alternatePhone,
  setAlternatePhone,
}) => {
  const [selectedCountry, setSelectedCountry] = useState<CountryOption>(DEFAULT_COUNTRY);
  const [showCountryPicker, setShowCountryPicker] = useState(false);

  return (
    <View>
      <Text style={{ fontSize: 24, fontWeight: '700', color: COLORS.textPrimary }}>
        Provide a few final details
      </Text>
      <Text style={{ fontSize: 14, color: '#717171', marginTop: 6, marginBottom: 18 }}>
        This is required to comply with financial regulations and helps us prevent fraud.
      </Text>

      <Text style={{ fontSize: 16, fontWeight: '600', color: COLORS.textPrimary }}>
        What&apos;s your residential address?
      </Text>
      <Text style={{ fontSize: 12, color: '#717171', marginTop: 2, marginBottom: 12 }}>
        Guests won&apos;t see this information.
      </Text>

      <TouchableOpacity
        onPress={() => setShowCountryPicker(true)}
        activeOpacity={0.8}
        style={{
          borderRadius: 14,
          borderWidth: 1,
          borderColor: '#D4D4D4',
          padding: 12,
          marginBottom: 10,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <View>
          <Text style={{ fontSize: 11, color: '#717171' }}>Country/region</Text>
          <Text style={{ fontSize: 15, color: COLORS.textPrimary, marginTop: 2 }}>
            {selectedCountry.name} ({selectedCountry.dialCode})
          </Text>
        </View>
        <Ionicons name="chevron-down" size={18} color="#525252" />
      </TouchableOpacity>

      <View style={{ borderRadius: 14, borderWidth: 1, borderColor: '#D4D4D4', overflow: 'hidden', marginBottom: 20 }}>
        {[
          'Flat, house, etc. (if applicable)',
          'Street address',
          'Nearby landmark (if applicable)',
          'District/locality (if applicable)',
          'City/town',
          'State/union territory',
          'PIN code',
        ].map((placeholder, idx) => (
          <TextInput
            key={placeholder}
            style={{
              paddingHorizontal: 14,
              paddingVertical: 13,
              fontSize: 14,
              color: COLORS.textPrimary,
              borderTopWidth: idx > 0 ? 1 : 0,
              borderTopColor: '#D4D4D4',
            }}
            placeholder={placeholder}
            placeholderTextColor="#737373"
            keyboardType={idx === 6 ? 'number-pad' : 'default'}
            maxLength={idx === 6 ? 6 : undefined}
            value={resParts[idx] || ''}
            onChangeText={(val) => {
              const next = [...resParts];
              next[idx] = idx === 6 ? val.replace(/\D/g, '').slice(0, 6) : val;
              setResParts(next);
            }}
          />
        ))}
      </View>

      <Text style={{ fontSize: 16, fontWeight: '600', color: COLORS.textPrimary }}>
        Are you hosting as a business?
      </Text>
      <Text style={{ fontSize: 12, color: '#717171', marginTop: 2, marginBottom: 10 }}>
        This means your business is most likely registered with your government.
      </Text>
      <View style={{ flexDirection: 'row', gap: 10, marginBottom: 22 }}>
        {[
          { val: true, label: 'Yes' },
          { val: false, label: 'No' },
        ].map((opt) => (
          <TouchableOpacity
            key={opt.label}
            onPress={() => setIsBusinessEntity(opt.val)}
            style={{
              flex: 1,
              paddingVertical: 12,
              borderRadius: 14,
              borderWidth: isBusinessEntity === opt.val ? 2 : 1,
              borderColor: isBusinessEntity === opt.val ? '#171717' : '#D4D4D4',
              alignItems: 'center',
            }}
          >
            <Text style={{ fontSize: 14, fontWeight: '600', color: COLORS.textPrimary }}>{opt.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={{ fontSize: 16, fontWeight: '600', color: COLORS.textPrimary, marginBottom: 10 }}>
        Your contact details
      </Text>
      <TextInput
        style={[sharedStyles.input, { borderRadius: 12 }]}
        placeholder="Full Name"
        value={applicantName}
        onChangeText={setApplicantName}
        placeholderTextColor={COLORS.textMuted}
      />
      <TextInput
        style={[sharedStyles.input, { borderRadius: 12 }]}
        placeholder="Email Address"
        value={applicantEmail}
        onChangeText={setApplicantEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        placeholderTextColor={COLORS.textMuted}
      />
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          borderWidth: 1,
          borderColor: COLORS.border,
          borderRadius: 12,
          paddingHorizontal: 14,
          minHeight: 48,
        }}
      >
        <Text style={{ fontSize: 14, color: COLORS.textMuted, marginRight: 8 }}>
          {selectedCountry.dialCode}
        </Text>
        <TextInput
          style={{ flex: 1, fontSize: 14, color: COLORS.textPrimary }}
          placeholder="Primary phone (10 digits)"
          value={applicantPhone}
          onChangeText={(v) => setApplicantPhone(v.replace(/\D/g, '').slice(0, 10))}
          keyboardType="number-pad"
          maxLength={10}
          placeholderTextColor={COLORS.textMuted}
        />
      </View>

      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          borderWidth: 1,
          borderColor: COLORS.border,
          borderRadius: 12,
          paddingHorizontal: 14,
          minHeight: 48,
          marginTop: 10,
        }}
      >
        <Text style={{ fontSize: 14, color: COLORS.textMuted, marginRight: 8 }}>
          {selectedCountry.dialCode}
        </Text>
        <TextInput
          style={{ flex: 1, fontSize: 14, color: COLORS.textPrimary }}
          placeholder="Alternate phone (10 digits, different)"
          value={alternatePhone}
          onChangeText={(v) => setAlternatePhone(v.replace(/\D/g, '').slice(0, 10))}
          keyboardType="number-pad"
          maxLength={10}
          placeholderTextColor={COLORS.textMuted}
        />
      </View>
      {alternatePhone.length === 10 &&
        alternatePhone === applicantPhone.replace(/\D/g, '') && (
          <Text style={{ fontSize: 12, color: '#DC2626', marginTop: 4 }}>
            Alternate phone must be different from primary phone.
          </Text>
        )}

      <CountryPickerModal
        visible={showCountryPicker}
        selectedValue={selectedCountry.name}
        onSelect={setSelectedCountry}
        onClose={() => setShowCountryPicker(false)}
      />
    </View>
  );
};
