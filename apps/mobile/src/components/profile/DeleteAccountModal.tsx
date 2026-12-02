import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Modal,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  confirmDeleteAccount,
  requestDeleteAccountOtp,
} from '../../services/auth-api';
import { COLORS, sharedStyles } from '../../theme/tokens';

interface DeleteAccountModalProps {
  visible: boolean;
  onClose: () => void;
  onDeleted: () => Promise<void> | void;
}

export const DeleteAccountModal: React.FC<DeleteAccountModalProps> = ({
  visible,
  onClose,
  onDeleted,
}) => {
  const [step, setStep] = useState<'CONFIRM' | 'OTP'>('CONFIRM');
  const [destination, setDestination] = useState('');
  const [devOtp, setDevOtp] = useState<string | undefined>(undefined);
  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (visible) {
      setStep('CONFIRM');
      setDestination('');
      setDevOtp(undefined);
      setCode('');
      setErrorMsg(null);
      setIsLoading(false);
    }
  }, [visible]);

  const handleSendOtp = async () => {
    setErrorMsg(null);
    setIsLoading(true);
    try {
      const res = await requestDeleteAccountOtp();
      setDestination(res.destination);
      setDevOtp(res.devOtp);
      setStep('OTP');
    } catch (err: any) {
      setErrorMsg(err?.message || 'Unable to send verification code.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleConfirmDelete = async () => {
    const clean = code.replace(/\D/g, '').slice(0, 6);
    if (clean.length !== 6) {
      setErrorMsg('Please enter the 6-digit verification code.');
      return;
    }
    setErrorMsg(null);
    setIsLoading(true);
    try {
      await confirmDeleteAccount(clean);
      onClose();
      await onDeleted();
    } catch (err: any) {
      setErrorMsg(err?.message || 'Invalid or expired verification code.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'flex-end' }}>
        <View style={{ backgroundColor: '#FFFFFF', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 22 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
            <Text style={{ fontSize: 18, fontWeight: '700', color: COLORS.textPrimary }}>
              {step === 'CONFIRM' ? 'Delete account' : 'Verify OTP'}
            </Text>
            <TouchableOpacity onPress={onClose} disabled={isLoading} hitSlop={8}>
              <Ionicons name="close" size={22} color={COLORS.textPrimary} />
            </TouchableOpacity>
          </View>

          {step === 'CONFIRM' ? (
            <View>
              <Text style={{ fontSize: 14, color: '#525252', lineHeight: 20, marginBottom: 16 }}>
                Deleting your account will deactivate your profile and sign you out of all active sessions. We&apos;ll send a 6-digit OTP to confirm this request.
              </Text>
              {errorMsg && (
                <Text style={{ fontSize: 13, color: '#C13515', marginBottom: 12 }}>{errorMsg}</Text>
              )}
              <TouchableOpacity
                onPress={handleSendOtp}
                disabled={isLoading}
                style={[sharedStyles.primaryBtn, { backgroundColor: '#C13515', marginBottom: 10 }]}
              >
                {isLoading ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={sharedStyles.primaryBtnText}>Send verification OTP</Text>
                )}
              </TouchableOpacity>
              <TouchableOpacity onPress={onClose} disabled={isLoading} style={{ alignItems: 'center', paddingVertical: 10 }}>
                <Text style={{ fontSize: 14, fontWeight: '600', color: COLORS.textPrimary }}>Cancel</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View>
              <Text style={{ fontSize: 14, color: '#525252', marginBottom: 12 }}>
                Enter the 6-digit code sent to <Text style={{ fontWeight: '700', color: COLORS.textPrimary }}>{destination}</Text>.
              </Text>

              {devOtp && (
                <View style={{ padding: 10, borderRadius: 10, backgroundColor: '#FEF2F2', borderWidth: 1, borderColor: '#FECACA', marginBottom: 12 }}>
                  <Text style={{ fontSize: 12, color: '#991B1B', fontWeight: '600' }}>
                    Dev OTP: {devOtp}
                  </Text>
                </View>
              )}

              <TextInput
                value={code}
                onChangeText={(v) => setCode(v.replace(/\D/g, '').slice(0, 6))}
                placeholder="Enter 6-digit OTP"
                placeholderTextColor="#9CA3AF"
                keyboardType="number-pad"
                maxLength={6}
                style={[sharedStyles.input, { borderRadius: 12, textAlign: 'center', fontSize: 18, letterSpacing: 6, fontWeight: '700' }]}
              />

              {errorMsg && (
                <Text style={{ fontSize: 13, color: '#C13515', marginBottom: 12 }}>{errorMsg}</Text>
              )}

              <TouchableOpacity
                onPress={handleConfirmDelete}
                disabled={isLoading}
                style={[sharedStyles.primaryBtn, { backgroundColor: '#C13515', marginBottom: 10 }]}
              >
                {isLoading ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={sharedStyles.primaryBtnText}>Verify &amp; Delete Account</Text>
                )}
              </TouchableOpacity>

              <TouchableOpacity onPress={handleSendOtp} disabled={isLoading} style={{ alignItems: 'center', paddingVertical: 8 }}>
                <Text style={{ fontSize: 13, fontWeight: '600', color: COLORS.textPrimary, textDecorationLine: 'underline' }}>
                  Resend OTP
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
};
