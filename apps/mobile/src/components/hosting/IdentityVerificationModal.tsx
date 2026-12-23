import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  ActivityIndicator,
  Image,
  Alert,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, sharedStyles } from '../../theme/tokens';

type IdStep =
  | 'choose_method'
  | 'aadhaar_form'
  | 'gov_id_intro'
  | 'gov_id_upload_method'
  | 'doc_type_select'
  | 'upload_photos';

export interface IdentityVerificationPayload {
  method: 'aadhaar' | 'id';
  firstName?: string;
  lastName?: string;
  preferredName?: string;
  dob?: string;
  docType?: 'Driving licence' | 'Passport' | 'PAN card';
  frontImageUri?: string;
  backImageUri?: string;
}

function isValidAdultDob(value: string): boolean {
  const trimmed = value.trim();
  const match = /^(\d{2})-(\d{2})-(\d{4})$/.exec(trimmed);
  if (!match) return false;
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  if (year < 1900 || month < 1 || month > 12 || day < 1 || day > 31) return false;
  const parsed = new Date(year, month - 1, day);
  if (
    parsed.getFullYear() !== year ||
    parsed.getMonth() !== month - 1 ||
    parsed.getDate() !== day
  ) {
    return false;
  }
  const today = new Date();
  let age = today.getFullYear() - year;
  const mDiff = today.getMonth() - (month - 1);
  if (mDiff < 0 || (mDiff === 0 && today.getDate() < day)) {
    age -= 1;
  }
  return age >= 18;
}

interface IdentityVerificationModalProps {
  visible: boolean;
  onClose: () => void;
  onSuccess: (payload: IdentityVerificationPayload) => Promise<void> | void;
}

/**
 * Multi-step Identity Verification Modal matching Web Portal screens.
 */
export function IdentityVerificationModal({
  visible,
  onClose,
  onSuccess,
}: IdentityVerificationModalProps) {
  const [step, setStep] = useState<IdStep>('choose_method');
  const [method, setMethod] = useState<'aadhaar' | 'id'>('aadhaar');
  const [uploadOption, setUploadOption] = useState<'upload' | 'camera'>('upload');
  const [docType, setDocType] = useState<'Driving licence' | 'Passport' | 'PAN card'>('Driving licence');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [preferredName, setPreferredName] = useState('');
  const [dob, setDob] = useState('');
  const [frontImageUri, setFrontImageUri] = useState<string | null>(null);
  const [backImageUri, setBackImageUri] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleClose = () => {
    setStep('choose_method');
    onClose();
  };

  const pickDocumentImage = async (side: 'front' | 'back') => {
    try {
      if (uploadOption === 'camera') {
        const perm = await ImagePicker.requestCameraPermissionsAsync();
        if (!perm.granted) {
          Alert.alert('Camera permission required', 'Please allow camera access to capture your ID.');
          return;
        }
        const res = await ImagePicker.launchCameraAsync({
          mediaTypes: ['images'],
          quality: 0.85,
          allowsEditing: true,
        });
        if (!res.canceled && res.assets?.[0]?.uri) {
          if (side === 'front') setFrontImageUri(res.assets[0].uri);
          else setBackImageUri(res.assets[0].uri);
        }
      } else {
        const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!perm.granted) {
          Alert.alert('Photo access required', 'Please allow photo library access to upload your ID.');
          return;
        }
        const res = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ['images'],
          quality: 0.85,
          allowsEditing: true,
        });
        if (!res.canceled && res.assets?.[0]?.uri) {
          if (side === 'front') setFrontImageUri(res.assets[0].uri);
          else setBackImageUri(res.assets[0].uri);
        }
      }
    } catch {
      Alert.alert('Selection failed', 'Could not select an image. Please try again.');
    }
  };

  const handleComplete = async () => {
    const payload: IdentityVerificationPayload =
      method === 'aadhaar'
        ? {
            method: 'aadhaar',
            firstName: firstName.trim(),
            lastName: lastName.trim(),
            preferredName: preferredName.trim() || undefined,
            dob: dob.trim(),
          }
        : {
            method: 'id',
            docType,
            frontImageUri: frontImageUri ?? undefined,
            backImageUri: backImageUri ?? undefined,
          };

    setIsSubmitting(true);
    try {
      await onSuccess(payload);
      setStep('choose_method');
      onClose();
    } finally {
      setIsSubmitting(false);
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
            maxHeight: '92%',
            paddingBottom: 24,
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingHorizontal: 20,
              paddingVertical: 14,
              borderBottomWidth: 1,
              borderBottomColor: '#F3F4F6',
            }}
          >
            <View style={{ width: 32 }} />
            <Text style={{ fontSize: 15, fontWeight: '700', color: COLORS.textPrimary }}>
              Verify your identity
            </Text>
            <TouchableOpacity
              onPress={handleClose}
              style={{ padding: 6 }}
              accessibilityRole="button"
              accessibilityLabel="Close"
            >
              <Ionicons name="close" size={20} color={COLORS.textPrimary} />
            </TouchableOpacity>
          </View>

          {step === 'choose_method' && (
            <ScrollView contentContainerStyle={{ padding: 22 }}>
              <Text style={{ fontSize: 22, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 16 }}>
                How do you want to verify your identity?
              </Text>

              <TouchableOpacity
                onPress={() => setMethod('aadhaar')}
                style={{
                  borderRadius: 16,
                  borderWidth: method === 'aadhaar' ? 2 : 1,
                  borderColor: method === 'aadhaar' ? '#171717' : '#E5E7EB',
                  padding: 16,
                  marginBottom: 12,
                }}
              >
                <Text style={{ fontSize: 15, fontWeight: '700', color: COLORS.textPrimary }}>
                  Confirm your Aadhaar details
                </Text>
                <Text style={{ fontSize: 12, color: COLORS.textSecondary, marginTop: 4 }}>
                  You&apos;ll confirm your legal information with DigiLocker
                </Text>
                <View
                  style={{
                    alignSelf: 'flex-start',
                    backgroundColor: '#F3F4F6',
                    paddingHorizontal: 8,
                    paddingVertical: 3,
                    borderRadius: 6,
                    marginTop: 8,
                  }}
                >
                  <Text style={{ fontSize: 11, fontWeight: '600', color: COLORS.textPrimary }}>
                    Recommended
                  </Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setMethod('id')}
                style={{
                  borderRadius: 16,
                  borderWidth: method === 'id' ? 2 : 1,
                  borderColor: method === 'id' ? '#171717' : '#E5E7EB',
                  padding: 16,
                  marginBottom: 18,
                }}
              >
                <Text style={{ fontSize: 15, fontWeight: '700', color: COLORS.textPrimary }}>
                  Use your ID
                </Text>
                <Text style={{ fontSize: 12, color: COLORS.textSecondary, marginTop: 4 }}>
                  You&apos;ll use an official document like a PAN card, passport, or driver&apos;s license.
                </Text>
              </TouchableOpacity>

              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: 12,
                  borderTopWidth: 1,
                  borderTopColor: '#F3F4F6',
                }}
              >
                <TouchableOpacity onPress={handleClose}>
                  <Text style={{ fontSize: 14, fontWeight: '600', color: COLORS.textPrimary, textDecorationLine: 'underline' }}>
                    Finish Later
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setStep(method === 'aadhaar' ? 'aadhaar_form' : 'gov_id_intro')}
                  style={{
                    backgroundColor: '#171717',
                    paddingHorizontal: 22,
                    paddingVertical: 12,
                    borderRadius: 10,
                  }}
                >
                  <Text style={{ color: '#FFFFFF', fontSize: 14, fontWeight: '600' }}>Continue</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          )}

          {step === 'aadhaar_form' && (
            <ScrollView contentContainerStyle={{ padding: 22 }}>
              <Text style={{ fontSize: 22, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 6 }}>
                Confirm your legal name and date of birth
              </Text>
              <Text style={{ fontSize: 13, color: COLORS.textSecondary, marginBottom: 18 }}>
                These will be matched to the name and date of birth in your e-Aadhaar.
              </Text>

              <Text style={{ fontSize: 13, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 6 }}>
                Legal name
              </Text>
              <View style={{ borderRadius: 14, borderWidth: 1, borderColor: '#D1D5DB', overflow: 'hidden', marginBottom: 14 }}>
                <TextInput
                  style={{ padding: 12, fontSize: 14, borderBottomWidth: 1, borderBottomColor: '#E5E7EB', color: COLORS.textPrimary }}
                  value={firstName}
                  onChangeText={setFirstName}
                  placeholder="First name"
                  placeholderTextColor={COLORS.textMuted}
                />
                <TextInput
                  style={{ padding: 12, fontSize: 14, color: COLORS.textPrimary }}
                  value={lastName}
                  onChangeText={setLastName}
                  placeholder="Last name"
                  placeholderTextColor={COLORS.textMuted}
                />
              </View>

              <Text style={{ fontSize: 13, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 6 }}>
                Preferred name
              </Text>
              <TextInput
                style={[sharedStyles.input, { borderRadius: 12 }]}
                value={preferredName}
                onChangeText={setPreferredName}
                placeholder="Preferred first name (optional)"
                placeholderTextColor={COLORS.textMuted}
              />

              <Text style={{ fontSize: 13, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 6 }}>
                Date of birth
              </Text>
              <TextInput
                style={[sharedStyles.input, { borderRadius: 12 }]}
                value={dob}
                onChangeText={setDob}
                placeholder="DD-MM-YYYY"
                placeholderTextColor={COLORS.textMuted}
                keyboardType="numbers-and-punctuation"
                maxLength={10}
              />
              {dob.trim().length > 0 && !isValidAdultDob(dob) && (
                <Text style={{ fontSize: 12, color: '#DC2626', marginTop: -4, marginBottom: 8 }}>
                  Enter a valid date (DD-MM-YYYY) — you must be at least 18 years old.
                </Text>
              )}

              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
                <TouchableOpacity onPress={() => setStep('choose_method')}>
                  <Text style={{ fontSize: 14, fontWeight: '600', color: COLORS.textPrimary, textDecorationLine: 'underline' }}>
                    Back
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  disabled={
                    isSubmitting ||
                    firstName.trim().length < 2 ||
                    lastName.trim().length < 2 ||
                    !isValidAdultDob(dob)
                  }
                  onPress={handleComplete}
                  style={{
                    backgroundColor: '#171717',
                    paddingHorizontal: 22,
                    paddingVertical: 12,
                    borderRadius: 10,
                    opacity:
                      firstName.trim().length < 2 ||
                      lastName.trim().length < 2 ||
                      !isValidAdultDob(dob)
                        ? 0.4
                        : 1,
                  }}
                >
                  {isSubmitting ? (
                    <ActivityIndicator color="#FFFFFF" />
                  ) : (
                    <Text style={{ color: '#FFFFFF', fontSize: 14, fontWeight: '600' }}>Continue</Text>
                  )}
                </TouchableOpacity>
              </View>
            </ScrollView>
          )}

          {step === 'gov_id_intro' && (
            <ScrollView contentContainerStyle={{ padding: 22 }}>
              <Text style={{ fontSize: 22, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 8 }}>
                Let&apos;s add your government ID
              </Text>
              <Text style={{ fontSize: 13, color: COLORS.textSecondary, lineHeight: 19, marginBottom: 16 }}>
                We&apos;ll need you to add an official government ID. This step helps make sure you&apos;re really you.
              </Text>
              <View style={{ borderRadius: 14, borderWidth: 1, borderColor: '#E5E7EB', padding: 14, marginBottom: 20 }}>
                <Text style={{ fontSize: 13, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 4 }}>
                  Your privacy
                </Text>
                <Text style={{ fontSize: 12, color: COLORS.textSecondary, lineHeight: 18 }}>
                  We aim to keep the data you share during this process private, safe, and secure.
                </Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <TouchableOpacity onPress={() => setStep('choose_method')}>
                  <Text style={{ fontSize: 14, fontWeight: '600', color: COLORS.textPrimary }}>← Back</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setStep('gov_id_upload_method')}
                  style={{ backgroundColor: '#171717', paddingHorizontal: 20, paddingVertical: 12, borderRadius: 10 }}
                >
                  <Text style={{ color: '#FFFFFF', fontSize: 14, fontWeight: '600' }}>Add an ID</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          )}

          {step === 'gov_id_upload_method' && (
            <ScrollView contentContainerStyle={{ padding: 22 }}>
              <Text style={{ fontSize: 22, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 16 }}>
                How would you like to add your government ID?
              </Text>
              {([
                { key: 'upload', title: 'Upload an existing photo', badge: 'Recommended' },
                { key: 'camera', title: 'Take photo with camera', badge: null },
              ] as const).map((opt) => (
                <TouchableOpacity
                  key={opt.key}
                  onPress={() => setUploadOption(opt.key)}
                  style={{
                    borderRadius: 14,
                    borderWidth: uploadOption === opt.key ? 2 : 1,
                    borderColor: uploadOption === opt.key ? '#171717' : '#E5E7EB',
                    padding: 16,
                    marginBottom: 12,
                  }}
                >
                  <Text style={{ fontSize: 15, fontWeight: '600', color: COLORS.textPrimary }}>{opt.title}</Text>
                  {opt.badge && (
                    <Text style={{ fontSize: 11, fontWeight: '600', color: COLORS.textMuted, marginTop: 4 }}>
                      {opt.badge}
                    </Text>
                  )}
                </TouchableOpacity>
              ))}
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 }}>
                <TouchableOpacity onPress={() => setStep('gov_id_intro')}>
                  <Text style={{ fontSize: 14, fontWeight: '600', color: COLORS.textPrimary }}>← Back</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setStep('doc_type_select')}
                  style={{ backgroundColor: '#171717', paddingHorizontal: 22, paddingVertical: 12, borderRadius: 10 }}
                >
                  <Text style={{ color: '#FFFFFF', fontSize: 14, fontWeight: '600' }}>Continue</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          )}

          {step === 'doc_type_select' && (
            <ScrollView contentContainerStyle={{ padding: 22 }}>
              <Text style={{ fontSize: 20, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 6 }}>
                Choose an ID type to add
              </Text>
              <Text style={{ fontSize: 13, color: COLORS.textSecondary, marginBottom: 16 }}>
                Issuing country/region: India
              </Text>
              {(['Driving licence', 'Passport', 'PAN card'] as const).map((type) => (
                <TouchableOpacity
                  key={type}
                  onPress={() => setDocType(type)}
                  style={{
                    borderRadius: 14,
                    borderWidth: docType === type ? 2 : 1,
                    borderColor: docType === type ? '#171717' : '#E5E7EB',
                    padding: 14,
                    marginBottom: 10,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <Text style={{ fontSize: 14, fontWeight: '600', color: COLORS.textPrimary }}>{type}</Text>
                  <Ionicons
                    name={docType === type ? 'radio-button-on' : 'radio-button-off'}
                    size={20}
                    color={docType === type ? '#171717' : COLORS.textMuted}
                  />
                </TouchableOpacity>
              ))}
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 }}>
                <TouchableOpacity onPress={() => setStep('gov_id_upload_method')}>
                  <Text style={{ fontSize: 14, fontWeight: '600', color: COLORS.textPrimary }}>← Back</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setStep('upload_photos')}
                  style={{
                    backgroundColor: '#171717',
                    paddingHorizontal: 22,
                    paddingVertical: 12,
                    borderRadius: 10,
                  }}
                >
                  <Text style={{ color: '#FFFFFF', fontSize: 14, fontWeight: '600' }}>Continue</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          )}

          {step === 'upload_photos' && (
            <ScrollView contentContainerStyle={{ padding: 22 }}>
              <Text style={{ fontSize: 22, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 6 }}>
                Upload images of your {docType.toLowerCase()}
              </Text>
              <Text style={{ fontSize: 13, color: COLORS.textSecondary, lineHeight: 19, marginBottom: 18 }}>
                Make sure your photos aren&apos;t blurry and the front of your {docType.toLowerCase()} clearly shows your face.
              </Text>

              <View style={{ flexDirection: 'row', gap: 12, marginBottom: 22 }}>
                <TouchableOpacity
                  onPress={() => pickDocumentImage('front')}
                  style={{
                    flex: 1,
                    borderRadius: 16,
                    borderWidth: 1.5,
                    borderStyle: 'dashed',
                    borderColor: frontImageUri ? '#16A34A' : '#D1D5DB',
                    backgroundColor: frontImageUri ? '#F0FDF4' : '#FAFAFA',
                    paddingVertical: frontImageUri ? 12 : 28,
                    paddingHorizontal: 12,
                    alignItems: 'center',
                  }}
                >
                  {frontImageUri ? (
                    <Image
                      source={{ uri: frontImageUri }}
                      style={{ width: '100%', height: 80, borderRadius: 10, marginBottom: 8 }}
                      resizeMode="cover"
                    />
                  ) : (
                    <Ionicons
                      name="card-outline"
                      size={26}
                      color={COLORS.textPrimary}
                      style={{ marginBottom: 8 }}
                    />
                  )}
                  <Text style={{ fontSize: 13, fontWeight: '700', color: COLORS.textPrimary }}>
                    {frontImageUri ? 'Front selected' : 'Upload front'}
                  </Text>
                  <Text style={{ fontSize: 11, color: COLORS.textMuted, marginTop: 2 }}>
                    {frontImageUri ? 'Tap to replace' : 'JPEG or PNG only'}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => pickDocumentImage('back')}
                  style={{
                    flex: 1,
                    borderRadius: 16,
                    borderWidth: 1.5,
                    borderStyle: 'dashed',
                    borderColor: backImageUri ? '#16A34A' : '#D1D5DB',
                    backgroundColor: backImageUri ? '#F0FDF4' : '#FAFAFA',
                    paddingVertical: backImageUri ? 12 : 28,
                    paddingHorizontal: 12,
                    alignItems: 'center',
                  }}
                >
                  {backImageUri ? (
                    <Image
                      source={{ uri: backImageUri }}
                      style={{ width: '100%', height: 80, borderRadius: 10, marginBottom: 8 }}
                      resizeMode="cover"
                    />
                  ) : (
                    <Ionicons
                      name="card-outline"
                      size={26}
                      color={COLORS.textPrimary}
                      style={{ marginBottom: 8 }}
                    />
                  )}
                  <Text style={{ fontSize: 13, fontWeight: '700', color: COLORS.textPrimary }}>
                    {backImageUri ? 'Back selected' : 'Upload back'}
                  </Text>
                  <Text style={{ fontSize: 11, color: COLORS.textMuted, marginTop: 2 }}>
                    {backImageUri ? 'Tap to replace' : 'JPEG or PNG only'}
                  </Text>
                </TouchableOpacity>
              </View>

              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 12, borderTopWidth: 1, borderTopColor: '#F3F4F6' }}>
                <TouchableOpacity onPress={() => setStep('doc_type_select')}>
                  <Text style={{ fontSize: 14, fontWeight: '600', color: COLORS.textPrimary }}>← Back</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  disabled={isSubmitting || !frontImageUri || !backImageUri}
                  onPress={handleComplete}
                  style={{
                    backgroundColor: '#171717',
                    paddingHorizontal: 22,
                    paddingVertical: 12,
                    borderRadius: 10,
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 6,
                    opacity: !frontImageUri || !backImageUri ? 0.4 : 1,
                  }}
                >
                  {isSubmitting ? (
                    <ActivityIndicator color="#FFFFFF" />
                  ) : (
                    <>
                      <Ionicons name="lock-closed-outline" size={15} color="#FFFFFF" />
                      <Text style={{ color: '#FFFFFF', fontSize: 14, fontWeight: '600' }}>Continue</Text>
                    </>
                  )}
                </TouchableOpacity>
              </View>
            </ScrollView>
          )}
        </View>
      </View>
    </Modal>
  );
}
