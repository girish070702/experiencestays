import React, { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Path } from 'react-native-svg';
import { ExperienceStaysLoader } from '../components/ExperienceStaysLoader';
import { COLORS, sharedStyles } from '../theme/tokens';

const SvgIcon = Svg as unknown as React.ComponentType<any>;
const SvgPath = Path as unknown as React.ComponentType<any>;

interface IdentifierScreenProps {
  initialIdentifier?: string;
  onClose?: () => void;
  onContinueWithOtp: (identifier: string) => Promise<void>;
}

export const IdentifierScreen: React.FC<IdentifierScreenProps> = ({
  initialIdentifier = '',
  onClose,
  onContinueWithOtp,
}) => {
  const [identifier, setIdentifier] = useState(initialIdentifier);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  const handleIdentifierChange = (val: string) => {
    setError(null);
    setSocialNotice(null);
    const hasLettersOrAt = /[a-zA-Z@]/.test(val);
    if (!hasLettersOrAt) {
      setIdentifier(val.replace(/[^0-9]/g, '').slice(0, 10));
    } else {
      setIdentifier(val);
    }
  };

  const handleContinue = async () => {
    const clean = identifier.trim();
    if (!clean) {
      setError('Please enter your phone number or email.');
      return;
    }

    const isEmail = clean.includes('@');
    if (!isEmail && !/^[0-9]{10}$/.test(clean)) {
      setError('Enter a valid 10-digit phone number or email address.');
      return;
    }

    setError(null);
    setSocialNotice(null);
    setIsLoading(true);
    try {
      await onContinueWithOtp(clean);
    } catch (err: any) {
      setError(err?.message || 'Unable to send confirmation code.');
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
        contentContainerStyle={{
          flexGrow: 1,
          paddingHorizontal: 24,
          paddingTop: 14,
          paddingBottom: 32,
          justifyContent: 'center',
        }}
        keyboardShouldPersistTaps="handled"
      >
        {onClose ? (
          <TouchableOpacity
            onPress={onClose}
            accessibilityLabel="Close sign in"
            style={{
              position: 'absolute',
              top: 12,
              right: 20,
              width: 44,
              height: 44,
              borderRadius: 22,
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 10,
            }}
          >
            <Ionicons name="close" size={24} color={COLORS.textPrimary} />
          </TouchableOpacity>
        ) : null}

        <View style={{ alignItems: 'center', marginBottom: 24 }}>
          <View
            style={{
              width: 64,
              height: 64,
              borderRadius: 32,
              borderWidth: 1,
              borderColor: '#E5E5E5',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#FFFFFF',
              marginBottom: 18,
            }}
          >
            <Image
              source={require('../../assets/half-logo.png')}
              style={{ width: 40, height: 40, resizeMode: 'contain' }}
            />
          </View>

          <Text
            style={{
              fontSize: 24,
              fontWeight: '700',
              color: COLORS.textPrimary,
              textAlign: 'center',
            }}
          >
            Log in or sign up
          </Text>
        </View>

        {error && (
          <View style={sharedStyles.errorBox}>
            <Text style={sharedStyles.errorText}>{error}</Text>
          </View>
        )}

        {socialNotice && (
          <View
            style={{
              backgroundColor: COLORS.surface,
              borderColor: COLORS.border,
              borderWidth: 1,
              borderRadius: 12,
              padding: 12,
              marginBottom: 14,
            }}
          >
            <Text style={{ color: COLORS.textSecondary, fontSize: 13 }}>{socialNotice}</Text>
          </View>
        )}

        <TextInput
          style={[sharedStyles.input, { borderRadius: 12, minHeight: 52, fontSize: 15 }]}
          value={identifier}
          onChangeText={handleIdentifierChange}
          placeholder="Phone number or email"
          placeholderTextColor={COLORS.textMuted}
          autoCapitalize="none"
          keyboardType="email-address"
          autoCorrect={false}
        />

        {identifier.length > 0 && (
          <Text
            style={{
              fontSize: 12,
              lineHeight: 17,
              color: COLORS.textSecondary,
              marginTop: -6,
              marginBottom: 14,
            }}
          >
            We&apos;ll send a confirmation code by text or email. Message and data rates apply.
          </Text>
        )}

        <TouchableOpacity
          style={[
            sharedStyles.primaryBtn,
            { backgroundColor: '#E51D53', minHeight: 50, borderRadius: 12 },
            isLoading && sharedStyles.primaryBtnDisabled,
          ]}
          onPress={handleContinue}
          disabled={isLoading}
          activeOpacity={0.85}
        >
          {isLoading ? (
            <ExperienceStaysLoader size="xs" light />
          ) : (
            <Text style={sharedStyles.primaryBtnText}>Continue</Text>
          )}
        </TouchableOpacity>

        {/* Divider matching Image 1 */}
        <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 22 }}>
          <View style={{ flex: 1, height: 1, backgroundColor: '#E5E5E5' }} />
          <Text style={{ marginHorizontal: 14, fontSize: 12, color: COLORS.textMuted, fontWeight: '500' }}>
            or
          </Text>
          <View style={{ flex: 1, height: 1, backgroundColor: '#E5E5E5' }} />
        </View>

        {/* Social Buttons matching Image 1 */}
        <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 14 }}>
          <TouchableOpacity
            onPress={() =>
              setSocialNotice('Google sign-in is coming soon — please continue with Phone or Email.')
            }
            activeOpacity={0.8}
            style={{
              width: 58,
              height: 52,
              borderRadius: 14,
              borderWidth: 1,
              borderColor: '#E5E5E5',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#FFFFFF',
            }}
          >
            <SvgIcon width={20} height={20} viewBox="0 0 24 24">
              <SvgPath
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <SvgPath
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <SvgPath
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <SvgPath
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </SvgIcon>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() =>
              setSocialNotice('Apple sign-in is coming soon — please continue with Phone or Email.')
            }
            activeOpacity={0.8}
            style={{
              width: 58,
              height: 52,
              borderRadius: 14,
              borderWidth: 1,
              borderColor: '#E5E5E5',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#FFFFFF',
            }}
          >
            <Ionicons name="logo-apple" size={24} color="#171717" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
