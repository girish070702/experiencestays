import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, sharedStyles } from '../../theme/tokens';
import { requestHostPhoneOtp, verifyHostPhoneOtp } from '../../services/host-api';

const COUNTRIES = [
  { name: 'India', dialCode: '+91' },
  { name: 'United States', dialCode: '+1' },
  { name: 'United Kingdom', dialCode: '+44' },
  { name: 'United Arab Emirates', dialCode: '+971' },
  { name: 'Singapore', dialCode: '+65' },
];

type ModalStep = 'steps' | 'phone_input' | 'phone_otp';

interface StepsToPublishModalProps {
  visible: boolean;
  onClose: () => void;
  listingTitle: string;
  isPhoneConfirmed: boolean;
  isIdentityVerified: boolean;
  onConfirmPhoneSuccess: (fullPhone: string) => Promise<void> | void;
  onStartIdentityVerification: () => void;
}

/**
 * Multi-step Steps to Publish + Phone Confirmation workflow matching Web parity.
 */
export function StepsToPublishModal({
  visible,
  onClose,
  listingTitle,
  isPhoneConfirmed,
  isIdentityVerified,
  onConfirmPhoneSuccess,
  onStartIdentityVerification,
}: StepsToPublishModalProps) {
  const [step, setStep] = useState<ModalStep>('steps');
  const [countryIdx, setCountryIdx] = useState(0);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [otpError, setOtpError] = useState('');
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);

  const selectedCountry = COUNTRIES[countryIdx] || COUNTRIES[0];

  const handleClose = () => {
    setStep('steps');
    setOtp('');
    setOtpError('');
    onClose();
  };

  const handleContinuePhone = async () => {
    const cleanNum = phoneNumber.trim();
    if (cleanNum.length < 10) return;
    setIsSendingOtp(true);
    setOtpError('');
    try {
      await requestHostPhoneOtp(`${selectedCountry.dialCode}${cleanNum}`);
      setStep('phone_otp');
    } catch (err: any) {
      setOtpError(err?.message || 'Could not send verification code. Please try again.');
    } finally {
      setIsSendingOtp(false);
    }
  };

  const handleVerifyOtp = async () => {
    const trimmedOtp = otp.trim();
    if (!/^\d{6}$/.test(trimmedOtp)) {
      setOtpError('Please enter the 6-digit verification code.');
      return;
    }
    const fullPhone = `${selectedCountry.dialCode}${phoneNumber.trim()}`;
    setIsVerifying(true);
    setOtpError('');
    try {
      await verifyHostPhoneOtp(fullPhone, trimmedOtp);
      await onConfirmPhoneSuccess(`${selectedCountry.dialCode} ${phoneNumber.trim()}`);
      setStep('steps');
      setOtp('');
      onClose();
    } catch (err: any) {
      setOtpError(err?.message || 'Invalid or expired verification code.');
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={handleClose}>
      <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' }}>
        <View
          style={{
            backgroundColor: '#FFFFFF',
            borderTopLeftRadius: 28,
            borderTopRightRadius: 28,
            maxHeight: '90%',
            paddingBottom: 24,
          }}
        >
          {step === 'steps' && (
            <>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingHorizontal: 20,
                  paddingVertical: 16,
                  borderBottomWidth: 1,
                  borderBottomColor: '#F3F4F6',
                }}
              >
                <View style={{ width: 32 }} />
                <View style={{ flex: 1, alignItems: 'center' }}>
                  <Text style={{ fontSize: 16, fontWeight: '700', color: COLORS.textPrimary }}>
                    Steps to publish
                  </Text>
                  <Text
                    numberOfLines={1}
                    style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 2 }}
                  >
                    {listingTitle || 'Your listing'}
                  </Text>
                </View>
                <TouchableOpacity onPress={handleClose} style={{ padding: 6 }}>
                  <Ionicons name="close" size={20} color={COLORS.textPrimary} />
                </TouchableOpacity>
              </View>

              <ScrollView contentContainerStyle={{ padding: 20, gap: 14 }}>
                {/* Phone number confirmation card */}
                <View
                  style={{
                    borderRadius: 20,
                    borderWidth: 1,
                    borderColor: '#E5E7EB',
                    padding: 16,
                    backgroundColor: '#FFFFFF',
                  }}
                >
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: isPhoneConfirmed ? 0 : 12,
                    }}
                  >
                    <View>
                      <Text style={{ fontSize: 14, fontWeight: '600', color: COLORS.textPrimary }}>
                        Phone number confirmation
                      </Text>
                      {isPhoneConfirmed && (
                        <Text style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 2 }}>
                          Completed
                        </Text>
                      )}
                    </View>
                    {isPhoneConfirmed ? (
                      <Ionicons name="checkmark-circle" size={22} color="#16A34A" />
                    ) : (
                      <Text style={{ fontSize: 12, color: COLORS.textMuted }}>Not started</Text>
                    )}
                  </View>

                  {!isPhoneConfirmed && (
                    <View
                      style={{
                        borderRadius: 16,
                        backgroundColor: '#F7F7F7',
                        padding: 20,
                        alignItems: 'center',
                      }}
                    >
                      <View
                        style={{
                          width: 56,
                          height: 56,
                          borderRadius: 28,
                          backgroundColor: '#EDE3D5',
                          alignItems: 'center',
                          justifyContent: 'center',
                          marginBottom: 12,
                        }}
                      >
                        <Ionicons name="call" size={26} color="#8C7A68" />
                      </View>
                      <Text
                        style={{
                          fontSize: 17,
                          fontWeight: '700',
                          color: COLORS.textPrimary,
                          textAlign: 'center',
                          marginBottom: 6,
                        }}
                      >
                        Confirm your phone number
                      </Text>
                      <Text
                        style={{
                          fontSize: 12,
                          color: COLORS.textSecondary,
                          textAlign: 'center',
                          lineHeight: 18,
                          marginBottom: 16,
                        }}
                      >
                        Provide the number where we can send important notifications.
                      </Text>
                      <TouchableOpacity
                        onPress={() => setStep('phone_input')}
                        style={{
                          backgroundColor: '#171717',
                          paddingHorizontal: 22,
                          paddingVertical: 12,
                          borderRadius: 999,
                        }}
                      >
                        <Text style={{ color: '#FFFFFF', fontSize: 13, fontWeight: '600' }}>
                          Confirm phone number
                        </Text>
                      </TouchableOpacity>
                    </View>
                  )}
                </View>

                {/* Date of birth confirmation card (always completed at signup) */}
                <View
                  style={{
                    borderRadius: 20,
                    borderWidth: 1,
                    borderColor: '#E5E7EB',
                    padding: 16,
                    backgroundColor: '#FFFFFF',
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <View>
                    <Text style={{ fontSize: 14, fontWeight: '600', color: COLORS.textPrimary }}>
                      Date of birth confirmation
                    </Text>
                    <Text style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 2 }}>
                      Completed
                    </Text>
                  </View>
                  <Ionicons name="checkmark-circle" size={22} color="#16A34A" />
                </View>
              </ScrollView>
            </>
          )}

          {step === 'phone_input' && (
            <ScrollView contentContainerStyle={{ padding: 22 }}>
              <TouchableOpacity
                onPress={handleClose}
                style={{ alignSelf: 'flex-end', padding: 6, marginBottom: 8 }}
              >
                <Ionicons name="close" size={22} color={COLORS.textPrimary} />
              </TouchableOpacity>

              <Text style={{ fontSize: 22, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 8 }}>
                Which number can guests use to contact you?
              </Text>
              <Text style={{ fontSize: 13, color: COLORS.textSecondary, lineHeight: 19, marginBottom: 20 }}>
                We&apos;ll send you booking requests, reminders, and other notifications. This number should be able to receive texts or calls.
              </Text>

              <View
                style={{
                  borderRadius: 16,
                  borderWidth: 1,
                  borderColor: '#D1D5DB',
                  overflow: 'hidden',
                  marginBottom: 10,
                }}
              >
                <TouchableOpacity
                  onPress={() => setCountryIdx((prev) => (prev + 1) % COUNTRIES.length)}
                  style={{
                    padding: 12,
                    borderBottomWidth: 1,
                    borderBottomColor: '#E5E7EB',
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <View>
                    <Text style={{ fontSize: 10, fontWeight: '700', color: COLORS.textMuted, textTransform: 'uppercase' }}>
                      Country/Region
                    </Text>
                    <Text style={{ fontSize: 14, fontWeight: '500', color: COLORS.textPrimary, marginTop: 2 }}>
                      {selectedCountry.name} ({selectedCountry.dialCode})
                    </Text>
                  </View>
                  <Ionicons name="chevron-down" size={18} color={COLORS.textMuted} />
                </TouchableOpacity>

                <View style={{ padding: 12 }}>
                  <Text style={{ fontSize: 10, fontWeight: '700', color: COLORS.textMuted, textTransform: 'uppercase' }}>
                    Phone number
                  </Text>
                  <TextInput
                    style={{ fontSize: 15, fontWeight: '500', color: COLORS.textPrimary, paddingVertical: 4 }}
                    value={phoneNumber}
                    maxLength={10}
                    onChangeText={(v) => setPhoneNumber(v.replace(/[^0-9]/g, '').slice(0, 10))}
                    keyboardType="number-pad"
                    placeholder="Phone number"
                    placeholderTextColor={COLORS.textMuted}
                  />
                </View>
              </View>

              <Text style={{ fontSize: 12, color: COLORS.textMuted, lineHeight: 17, marginBottom: 20 }}>
                We&apos;ll call or text you to confirm your number. Standard message and data rates apply.
              </Text>

              <TouchableOpacity
                disabled={isSendingOtp || phoneNumber.trim().length < 10}
                onPress={handleContinuePhone}
                style={[
                  sharedStyles.primaryBtn,
                  {
                    backgroundColor: '#171717',
                    borderRadius: 12,
                    opacity: isSendingOtp || phoneNumber.trim().length < 10 ? 0.35 : 1,
                    marginBottom: 14,
                  },
                ]}
              >
                {isSendingOtp ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={sharedStyles.primaryBtnText}>Continue</Text>
                )}
              </TouchableOpacity>

              <TouchableOpacity onPress={() => setStep('steps')} style={{ alignSelf: 'flex-start', paddingVertical: 4 }}>
                <Text style={{ fontSize: 14, fontWeight: '600', color: COLORS.textPrimary }}>&lt; Back</Text>
              </TouchableOpacity>
            </ScrollView>
          )}

          {step === 'phone_otp' && (
            <ScrollView contentContainerStyle={{ padding: 22 }}>
              <TouchableOpacity
                onPress={handleClose}
                style={{ alignSelf: 'flex-end', padding: 6, marginBottom: 8 }}
              >
                <Ionicons name="close" size={22} color={COLORS.textPrimary} />
              </TouchableOpacity>

              <Text style={{ fontSize: 22, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 8 }}>
                Confirm your number
              </Text>
              <Text style={{ fontSize: 13, color: COLORS.textSecondary, lineHeight: 19, marginBottom: 16 }}>
                Enter the 6-digit verification code we just sent via SMS to{' '}
                <Text style={{ fontWeight: '700', color: COLORS.textPrimary }}>
                  {selectedCountry.dialCode} {phoneNumber}
                </Text>
                .
              </Text>

              <TextInput
                style={[sharedStyles.input, { borderRadius: 12, letterSpacing: 6, textAlign: 'center', fontSize: 18 }]}
                value={otp}
                onChangeText={(v) => {
                  setOtp(v.replace(/[^0-9]/g, '').slice(0, 6));
                  setOtpError('');
                }}
                keyboardType="number-pad"
                maxLength={6}
                placeholder="------"
                placeholderTextColor={COLORS.textMuted}
              />

              {otpError ? (
                <Text style={{ fontSize: 12, color: '#DC2626', marginBottom: 12 }}>{otpError}</Text>
              ) : null}

              <TouchableOpacity
                disabled={isVerifying}
                onPress={handleVerifyOtp}
                style={[sharedStyles.primaryBtn, { backgroundColor: '#171717', borderRadius: 12, marginBottom: 14 }]}
              >
                {isVerifying ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={sharedStyles.primaryBtnText}>Verify &amp; Confirm</Text>
                )}
              </TouchableOpacity>

              <TouchableOpacity onPress={() => setStep('phone_input')} style={{ alignSelf: 'flex-start', paddingVertical: 4 }}>
                <Text style={{ fontSize: 14, fontWeight: '600', color: COLORS.textPrimary }}>&lt; Back</Text>
              </TouchableOpacity>
            </ScrollView>
          )}
        </View>
      </View>
    </Modal>
  );
}
