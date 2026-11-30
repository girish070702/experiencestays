import React, { useRef, useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { ExperienceStaysLoader } from '../components/ExperienceStaysLoader';
import { RegisterGuestPayload } from '../services/auth-api';
import { COLORS, sharedStyles } from '../theme/tokens';

interface SignupScreenProps {
  verifiedIdentifier: string;
  onBack: () => void;
  onClose?: () => void;
  onSignup: (payload: RegisterGuestPayload) => Promise<void>;
}

function isAtLeast18Utc(dobStr: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dobStr)) return false;
  const [y, mStr, dStr] = dobStr.split('-');
  const birth = new Date(`${dobStr}T00:00:00.000Z`);
  if (
    Number.isNaN(birth.getTime()) ||
    birth.getUTCFullYear() !== Number(y) ||
    birth.getUTCMonth() + 1 !== Number(mStr) ||
    birth.getUTCDate() !== Number(dStr)
  ) {
    return false;
  }
  const today = new Date();
  let age = today.getUTCFullYear() - birth.getUTCFullYear();
  const m = today.getUTCMonth() - birth.getUTCMonth();
  if (m < 0 || (m === 0 && today.getUTCDate() < birth.getUTCDate())) {
    age--;
  }
  return age >= 18;
}

export const SignupScreen: React.FC<SignupScreenProps> = ({
  verifiedIdentifier,
  onBack,
  onClose,
  onSignup,
}) => {
  const startedWithEmail = verifiedIdentifier.includes('@');
  const [subStep, setSubStep] = useState<'DETAILS' | 'COMMITMENT'>('DETAILS');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState(startedWithEmail ? verifiedIdentifier : '');
  const [phone, setPhone] = useState(!startedWithEmail ? verifiedIdentifier : '');
  const [dob, setDob] = useState('');
  const [dobDay, setDobDay] = useState('');
  const [dobMonth, setDobMonth] = useState('');
  const [dobYear, setDobYear] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [iosPickerDate, setIosPickerDate] = useState<Date>(() => new Date(2000, 0, 1));
  const monthInputRef = useRef<any>(null);
  const yearInputRef = useRef<any>(null);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [marketingOptIn, setMarketingOptIn] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const syncDobFromParts = (d: string, m: string, y: string) => {
    if (d.length === 2 && m.length === 2 && y.length === 4) {
      setDob(`${y}-${m}-${d}`);
    } else {
      setDob('');
    }
  };

  const applySelectedDate = (date: Date) => {
    const d = String(date.getDate()).padStart(2, '0');
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const y = String(date.getFullYear());
    setDobDay(d);
    setDobMonth(m);
    setDobYear(y);
    setDob(`${y}-${m}-${d}`);
  };

  const getCurrentPickerDate = (): Date => {
    if (/^\d{4}-\d{2}-\d{2}$/.test(dob)) {
      const parsed = new Date(`${dob}T00:00:00`);
      if (!Number.isNaN(parsed.getTime())) return parsed;
    }
    return new Date(2000, 0, 1);
  };

  const handleOpenCalendar = () => {
    setIosPickerDate(getCurrentPickerDate());
    setShowDatePicker(true);
  };

  const handleDatePickerChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    if (Platform.OS === 'android') {
      setShowDatePicker(false);
      if (event.type === 'set' && selectedDate) {
        applySelectedDate(selectedDate);
      }
      return;
    }
    if (selectedDate) {
      setIosPickerDate(selectedDate);
    }
  };

  const hasMinLen = password.length >= 8;
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumOrSym = /[\d\W_]/.test(password);

  const handleNextToCommitment = () => {
    if (!firstName.trim() || !lastName.trim()) {
      setError('First name and last name are required.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    if (cleanPhone && cleanPhone.length !== 10) {
      setError('Mobile number must be exactly 10 digits.');
      return;
    }
    if (!isAtLeast18Utc(dob.trim())) {
      setError('Enter a valid birth date (YYYY-MM-DD). You must be at least 18 years old.');
      return;
    }
    if (!hasMinLen) {
      setError('Password must be at least 8 characters long.');
      return;
    }
    if (!hasUpper || !hasLower || !hasNumOrSym) {
      setError('Password must contain at least 1 uppercase letter, 1 lowercase letter, and 1 number or special character.');
      return;
    }
    setError(null);
    setSubStep('COMMITMENT');
  };

  const handleAgreeAndSignup = async () => {
    setError(null);
    setIsLoading(true);
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    try {
      await onSignup({
        email: email.trim(),
        phone: cleanPhone || undefined,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        dob: dob.trim(),
        password,
        agreedToCommunityCommitment: true,
      });
    } catch (err: any) {
      setError(err?.message || 'Registration failed. Please review your details.');
      setSubStep('DETAILS');
    } finally {
      setIsLoading(false);
    }
  };

  if (subStep === 'COMMITMENT') {
    return (
      <ScrollView style={sharedStyles.screen} contentContainerStyle={sharedStyles.container}>
        <View style={[sharedStyles.headerRow, { justifyContent: 'space-between', marginBottom: 20 }]}>
          <TouchableOpacity style={sharedStyles.backBtn} onPress={() => setSubStep('DETAILS')}>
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
              source={require('../../assets/half-logo.png')}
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
            <Text style={{ textDecorationLine: 'underline', color: COLORS.textPrimary, fontWeight: '500' }}>
              Community Commitment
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
          onPress={handleAgreeAndSignup}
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
          onPress={() => setSubStep('DETAILS')}
          disabled={isLoading}
          style={{ minHeight: 44, alignItems: 'center', justifyContent: 'center', marginTop: 8 }}
        >
          <Text style={{ fontSize: 15, fontWeight: '600', color: COLORS.textPrimary }}>Decline</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  return (
    <KeyboardAvoidingView
      style={sharedStyles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={sharedStyles.container} keyboardShouldPersistTaps="handled">
        <View
          style={[
            sharedStyles.headerRow,
            {
              justifyContent: 'space-between',
              paddingBottom: 12,
              marginBottom: 18,
              borderBottomWidth: 1,
              borderBottomColor: '#F3F4F6',
            },
          ]}
        >
          <TouchableOpacity style={sharedStyles.backBtn} onPress={onBack}>
            <Ionicons name="arrow-back" size={20} color={COLORS.textPrimary} />
          </TouchableOpacity>
          <Text style={{ fontSize: 16, fontWeight: '700', color: COLORS.textPrimary }}>
            Finish signing up
          </Text>
          {onClose ? (
            <TouchableOpacity style={sharedStyles.backBtn} onPress={onClose}>
              <Ionicons name="close" size={22} color={COLORS.textPrimary} />
            </TouchableOpacity>
          ) : (
            <View style={{ width: 38 }} />
          )}
        </View>

        <Text style={{ fontSize: 22, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 4 }}>
          Let&apos;s create your account
        </Text>
        <Text style={{ fontSize: 13, lineHeight: 19, color: COLORS.textSecondary, marginBottom: 18 }}>
          Enter your official details as they appear on your government-issued ID.
        </Text>

        {error && (
          <View style={sharedStyles.errorBox}>
            <Text style={sharedStyles.errorText}>{error}</Text>
          </View>
        )}

        {/* Side-by-side First Name & Last Name matching Image 3 */}
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <View style={{ flex: 1 }}>
            <Text style={sharedStyles.label}>First name</Text>
            <TextInput
              style={[sharedStyles.input, { borderRadius: 12 }]}
              value={firstName}
              onChangeText={setFirstName}
              placeholder="Girish"
              placeholderTextColor={COLORS.textMuted}
            />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={sharedStyles.label}>Last name</Text>
            <TextInput
              style={[sharedStyles.input, { borderRadius: 12 }]}
              value={lastName}
              onChangeText={setLastName}
              placeholder="Goswami"
              placeholderTextColor={COLORS.textMuted}
            />
          </View>
        </View>

        <Text style={sharedStyles.label}>Date of birth</Text>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            borderWidth: 1,
            borderColor: COLORS.border,
            borderRadius: 12,
            backgroundColor: COLORS.bg,
            minHeight: 48,
            marginBottom: 6,
            paddingLeft: 14,
            paddingRight: 4,
          }}
        >
          <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}>
            <TextInput
              style={{
                width: 30,
                fontSize: 15,
                color: COLORS.textPrimary,
                textAlign: 'center',
                paddingVertical: 10,
              }}
              value={dobDay}
              onChangeText={(val) => {
                const digits = val.replace(/[^0-9]/g, '').slice(0, 2);
                setDobDay(digits);
                syncDobFromParts(digits, dobMonth, dobYear);
                if (digits.length === 2) {
                  monthInputRef.current?.focus();
                }
              }}
              placeholder="dd"
              placeholderTextColor={COLORS.textMuted}
              keyboardType="number-pad"
              maxLength={2}
            />
            <Text style={{ fontSize: 15, color: COLORS.textMuted, marginHorizontal: 2 }}>-</Text>
            <TextInput
              ref={monthInputRef}
              style={{
                width: 34,
                fontSize: 15,
                color: COLORS.textPrimary,
                textAlign: 'center',
                paddingVertical: 10,
              }}
              value={dobMonth}
              onChangeText={(val) => {
                const digits = val.replace(/[^0-9]/g, '').slice(0, 2);
                setDobMonth(digits);
                syncDobFromParts(dobDay, digits, dobYear);
                if (digits.length === 2) {
                  yearInputRef.current?.focus();
                }
              }}
              placeholder="mm"
              placeholderTextColor={COLORS.textMuted}
              keyboardType="number-pad"
              maxLength={2}
            />
            <Text style={{ fontSize: 15, color: COLORS.textMuted, marginHorizontal: 2 }}>-</Text>
            <TextInput
              ref={yearInputRef}
              style={{
                width: 52,
                fontSize: 15,
                color: COLORS.textPrimary,
                textAlign: 'center',
                paddingVertical: 10,
              }}
              value={dobYear}
              onChangeText={(val) => {
                const digits = val.replace(/[^0-9]/g, '').slice(0, 4);
                setDobYear(digits);
                syncDobFromParts(dobDay, dobMonth, digits);
              }}
              placeholder="yyyy"
              placeholderTextColor={COLORS.textMuted}
              keyboardType="number-pad"
              maxLength={4}
            />
          </View>

          <TouchableOpacity
            onPress={handleOpenCalendar}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            activeOpacity={0.7}
            accessibilityLabel="Open date of birth calendar"
            style={{
              width: 44,
              height: 44,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons name="calendar-outline" size={20} color={COLORS.textSecondary} />
          </TouchableOpacity>
        </View>

        {showDatePicker && Platform.OS === 'android' && (
          <DateTimePicker
            value={getCurrentPickerDate()}
            mode="date"
            display="calendar"
            maximumDate={new Date()}
            minimumDate={new Date(1900, 0, 1)}
            onChange={handleDatePickerChange}
          />
        )}

        {Platform.OS === 'ios' && (
          <Modal visible={showDatePicker} transparent animationType="slide">
            <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.4)' }}>
              <View
                style={{
                  backgroundColor: '#FFFFFF',
                  borderTopLeftRadius: 20,
                  borderTopRightRadius: 20,
                  paddingBottom: 24,
                }}
              >
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingHorizontal: 18,
                    paddingVertical: 14,
                    borderBottomWidth: 1,
                    borderBottomColor: '#F3F4F6',
                  }}
                >
                  <TouchableOpacity onPress={() => setShowDatePicker(false)}>
                    <Text style={{ fontSize: 15, color: COLORS.textSecondary, fontWeight: '600' }}>
                      Cancel
                    </Text>
                  </TouchableOpacity>
                  <Text style={{ fontSize: 15, fontWeight: '700', color: COLORS.textPrimary }}>
                    Date of birth
                  </Text>
                  <TouchableOpacity
                    onPress={() => {
                      applySelectedDate(iosPickerDate);
                      setShowDatePicker(false);
                    }}
                  >
                    <Text style={{ fontSize: 15, color: '#E51D53', fontWeight: '700' }}>Done</Text>
                  </TouchableOpacity>
                </View>
                <DateTimePicker
                  value={iosPickerDate}
                  mode="date"
                  display="spinner"
                  maximumDate={new Date()}
                  minimumDate={new Date(1900, 0, 1)}
                  onChange={handleDatePickerChange}
                />
              </View>
            </View>
          </Modal>
        )}

        <Text style={{ fontSize: 11, lineHeight: 16, color: COLORS.textMuted, marginBottom: 14 }}>
          To sign up, you need to be at least 18. Your birthday won&apos;t be shared publicly.
        </Text>

        {startedWithEmail ? (
          <>
            <Text style={sharedStyles.label}>Phone number (Max 10 digits)</Text>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                borderWidth: 1,
                borderColor: COLORS.border,
                borderRadius: 12,
                paddingHorizontal: 14,
                minHeight: 48,
                marginBottom: 14,
                backgroundColor: COLORS.bg,
              }}
            >
              <Text style={{ fontSize: 15, color: COLORS.textSecondary, marginRight: 8 }}>+91</Text>
              <TextInput
                style={{ flex: 1, fontSize: 15, color: COLORS.textPrimary, paddingVertical: 10 }}
                value={phone}
                onChangeText={(val) => setPhone(val.replace(/[^0-9]/g, '').slice(0, 10))}
                placeholder="9876543210"
                placeholderTextColor={COLORS.textMuted}
                keyboardType="number-pad"
                maxLength={10}
              />
            </View>
          </>
        ) : (
          <>
            <Text style={sharedStyles.label}>Email</Text>
            <TextInput
              style={[sharedStyles.input, { borderRadius: 12 }]}
              value={email}
              onChangeText={setEmail}
              placeholder="guest@example.com"
              placeholderTextColor={COLORS.textMuted}
              autoCapitalize="none"
              keyboardType="email-address"
            />
          </>
        )}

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
            marginBottom: 8,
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
            onChangeText={setPassword}
            placeholder="Enter strong password"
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

        <View style={{ marginBottom: 14, gap: 4 }}>
          <Text style={{ fontSize: 12, color: hasMinLen ? COLORS.successText : COLORS.textMuted }}>
            {hasMinLen ? '✓' : '•'} At least 8 characters
          </Text>
          <Text style={{ fontSize: 12, color: hasUpper && hasLower ? COLORS.successText : COLORS.textMuted }}>
            {hasUpper && hasLower ? '✓' : '•'} 1 uppercase & 1 lowercase letter
          </Text>
          <Text style={{ fontSize: 12, color: hasNumOrSym ? COLORS.successText : COLORS.textMuted }}>
            {hasNumOrSym ? '✓' : '•'} 1 number or special character
          </Text>
        </View>

        <TouchableOpacity
          onPress={() => setMarketingOptIn((prev) => !prev)}
          activeOpacity={0.8}
          style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginBottom: 18 }}
        >
          <View
            style={{
              width: 18,
              height: 18,
              borderRadius: 4,
              borderWidth: 1.5,
              borderColor: marketingOptIn ? '#E51D53' : '#A3A3A3',
              backgroundColor: marketingOptIn ? '#E51D53' : '#FFFFFF',
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: 2,
            }}
          >
            {marketingOptIn && <Ionicons name="checkmark" size={12} color="#FFFFFF" />}
          </View>
          <Text style={{ flex: 1, fontSize: 12, lineHeight: 17, color: COLORS.textSecondary }}>
            I&apos;d like to receive travel inspirations, marketing promotions, and policy updates via email.
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[sharedStyles.primaryBtn, { backgroundColor: '#E51D53', minHeight: 50, borderRadius: 12 }]}
          onPress={handleNextToCommitment}
          activeOpacity={0.85}
        >
          <Text style={sharedStyles.primaryBtnText}>Agree and continue</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
