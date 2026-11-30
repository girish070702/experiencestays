import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ExperienceStaysLoader } from '../components/ExperienceStaysLoader';
import { COLORS, sharedStyles } from '../theme/tokens';

interface PasswordLoginScreenProps {
  initialIdentifier?: string;
  onBack: () => void;
  onLogin: (identifier: string, password: string) => Promise<void>;
}

export const PasswordLoginScreen: React.FC<PasswordLoginScreenProps> = ({
  initialIdentifier = '',
  onBack,
  onLogin,
}) => {
  const [identifier, setIdentifier] = useState(initialIdentifier);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!identifier.trim() || !password) {
      setError('Please enter both your email/mobile and password.');
      return;
    }

    setError(null);
    setIsLoading(true);
    try {
      await onLogin(identifier.trim(), password);
    } catch (err: any) {
      setError(err?.message || 'Invalid credentials.');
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
        contentContainerStyle={sharedStyles.container}
        keyboardShouldPersistTaps="handled"
      >
        <View style={sharedStyles.headerRow}>
          <TouchableOpacity style={sharedStyles.backBtn} onPress={onBack}>
            <Text style={sharedStyles.backBtnText}>←</Text>
          </TouchableOpacity>
          <Text style={{ fontSize: 16, fontWeight: '700', color: COLORS.textPrimary }}>
            Password Login
          </Text>
        </View>

        <Text style={sharedStyles.title}>Welcome back</Text>
        <Text style={sharedStyles.subtitle}>
          Sign in to your Experience Stays guest account.
        </Text>

        {error && (
          <View style={sharedStyles.errorBox}>
            <Text style={sharedStyles.errorText}>{error}</Text>
          </View>
        )}

        <Text style={sharedStyles.label}>Email or 10-digit mobile number</Text>
        <TextInput
          style={sharedStyles.input}
          value={identifier}
          onChangeText={(v) => {
            setError(null);
            setIdentifier(v);
          }}
          placeholder="guest@example.com"
          placeholderTextColor={COLORS.textMuted}
          autoCapitalize="none"
          keyboardType="email-address"
          autoCorrect={false}
        />

        <Text style={sharedStyles.label}>Password</Text>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            borderWidth: 1,
            borderColor: COLORS.border,
            borderRadius: 12,
            backgroundColor: COLORS.bg,
            minHeight: 48,
            marginBottom: 14,
            paddingLeft: 14,
            paddingRight: 4,
          }}
        >
          <TextInput
            style={{
              flex: 1,
              fontSize: 15,
              color: COLORS.textPrimary,
              paddingVertical: 10,
            }}
            value={password}
            onChangeText={(v) => {
              setError(null);
              setPassword(v);
            }}
            placeholder="Enter your password"
            placeholderTextColor={COLORS.textMuted}
            secureTextEntry={!showPassword}
            autoCapitalize="none"
            autoCorrect={false}
          />
          <TouchableOpacity
            onPress={() => setShowPassword((prev) => !prev)}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            activeOpacity={0.7}
            accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
            style={{
              width: 44,
              height: 44,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Ionicons
              name={showPassword ? 'eye-off-outline' : 'eye-outline'}
              size={20}
              color={COLORS.textSecondary}
            />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[sharedStyles.primaryBtn, isLoading && sharedStyles.primaryBtnDisabled]}
          onPress={handleSubmit}
          disabled={isLoading}
          activeOpacity={0.85}
        >
          {isLoading ? (
            <ExperienceStaysLoader size="xs" light />
          ) : (
            <Text style={sharedStyles.primaryBtnText}>Log in</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
