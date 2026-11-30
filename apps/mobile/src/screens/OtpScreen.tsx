import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ExperienceStaysLoader } from '../components/ExperienceStaysLoader';
import { COLORS, sharedStyles } from '../theme/tokens';

interface OtpScreenProps {
  identifier: string;
  devOtp?: string | null;
  onBack: () => void;
  onClose?: () => void;
  onVerify: (code: string) => Promise<void>;
  onResend: () => Promise<void>;
  onTryAnotherWay: () => void;
}

export const OtpScreen: React.FC<OtpScreenProps> = ({
  identifier,
  devOtp,
  onBack,
  onClose,
  onVerify,
  onResend,
  onTryAnotherWay,
}) => {
  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const inputRef = useRef<React.ComponentRef<typeof TextInput>>(null);
  const caretOpacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(caretOpacity, { toValue: 0, duration: 500, useNativeDriver: true }),
        Animated.timing(caretOpacity, { toValue: 1, duration: 500, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [caretOpacity]);

  const submitCode = async (digits: string) => {
    setError(null);
    setIsLoading(true);
    try {
      await onVerify(digits);
    } catch (err: any) {
      setError(err?.message || 'Invalid or expired confirmation code.');
      setCode('');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCodeChange = (val: string) => {
    const digits = val.replace(/[^0-9]/g, '').slice(0, 6);
    setError(null);
    setCode(digits);
    if (digits.length === 6) {
      submitCode(digits);
    }
  };

  const handleResend = async () => {
    setError(null);
    setInfo(null);
    setIsLoading(true);
    try {
      await onResend();
      setInfo('A new 6-digit code has been sent.');
    } catch (err: any) {
      setError(err?.message || 'Could not resend code.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={sharedStyles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 24, paddingTop: 14, paddingBottom: 32 }}
        keyboardShouldPersistTaps="handled"
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
          <TouchableOpacity
            onPress={onBack}
            style={{ width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' }}
          >
            <Ionicons name="arrow-back" size={22} color={COLORS.textPrimary} />
          </TouchableOpacity>
          {onClose ? (
            <TouchableOpacity
              onPress={onClose}
              style={{ width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' }}
            >
              <Ionicons name="close" size={24} color={COLORS.textPrimary} />
            </TouchableOpacity>
          ) : (
            <View style={{ width: 44 }} />
          )}
        </View>

        <Text style={{ fontSize: 24, fontWeight: '700', color: COLORS.textPrimary, textAlign: 'center', marginBottom: 8 }}>
          Confirm it&apos;s you
        </Text>
        <Text style={{ fontSize: 14, color: COLORS.textSecondary, textAlign: 'center', marginBottom: 28 }}>
          We sent a code to <Text style={{ color: COLORS.textPrimary, fontWeight: '600' }}>{identifier}</Text>.
        </Text>

        {devOtp ? (
          <View
            style={{
              backgroundColor: '#EFF6FF',
              borderColor: '#BFDBFE',
              borderWidth: 1,
              borderRadius: 12,
              padding: 12,
              marginBottom: 16,
            }}
          >
            <Text style={{ fontSize: 13, color: '#1D4ED8', fontWeight: '600', textAlign: 'center' }}>
              [Dev Mode] OTP Code: {devOtp}
            </Text>
          </View>
        ) : null}

        {error && (
          <View style={sharedStyles.errorBox}>
            <Text style={sharedStyles.errorText}>{error}</Text>
          </View>
        )}

        {info && (
          <Text style={{ color: COLORS.successText, fontSize: 13, fontWeight: '600', textAlign: 'center', marginBottom: 12 }}>
            {info}
          </Text>
        )}

        {/* Clean 6-digit dash box matching Web AuthModal */}
        <Pressable
          onPress={() => inputRef.current?.focus()}
          style={{
            width: '100%',
            maxWidth: 280,
            alignSelf: 'center',
            borderWidth: 1.5,
            borderColor: COLORS.textPrimary,
            borderRadius: 14,
            paddingVertical: 14,
            paddingHorizontal: 16,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 14,
            backgroundColor: '#FFFFFF',
          }}
        >
          <TextInput
            ref={inputRef}
            value={code}
            onChangeText={handleCodeChange}
            keyboardType="number-pad"
            maxLength={6}
            autoFocus
            caretHidden
            style={[StyleSheet.absoluteFill, { opacity: 0, zIndex: 10, color: 'transparent' }]}
          />
          {[0, 1, 2, 3, 4, 5].map((idx) => {
            const char = code[idx];
            const isCursor = idx === code.length && code.length < 6;
            return (
              <View key={idx} style={{ width: 18, height: 28, alignItems: 'center', justifyContent: 'center' }}>
                {char ? (
                  <Text style={{ fontSize: 22, fontWeight: '600', color: COLORS.textPrimary }}>{char}</Text>
                ) : isCursor ? (
                  <Animated.View
                    style={{
                      width: 2,
                      height: 22,
                      borderRadius: 1,
                      backgroundColor: COLORS.textPrimary,
                      opacity: caretOpacity,
                    }}
                  />
                ) : (
                  <Text style={{ fontSize: 22, color: '#A3A3A3' }}>-</Text>
                )}
              </View>
            );
          })}
        </Pressable>

        {isLoading && (
          <View style={{ marginTop: 18, alignItems: 'center' }}>
            <ExperienceStaysLoader size="sm" />
          </View>
        )}

        <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 18 }}>
          <Text style={{ fontSize: 13, color: COLORS.textPrimary }}>Didn&apos;t get it? </Text>
          <TouchableOpacity onPress={handleResend} disabled={isLoading}>
            <Text style={{ fontSize: 13, fontWeight: '600', color: COLORS.textPrimary, textDecorationLine: 'underline' }}>
              Send a new code
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[sharedStyles.secondaryBtn, { marginTop: 22, backgroundColor: COLORS.surface, borderWidth: 0 }]}
          onPress={onTryAnotherWay}
          disabled={isLoading}
        >
          <Text style={sharedStyles.secondaryBtnText}>Try another way</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
