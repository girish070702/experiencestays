import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/tokens';
import { CATEGORIES, PlaceType } from './wizard-constants';
import { WizardLocationPinSteps } from './WizardLocationPinSteps';
import { WizardStepVideo } from './WizardStepVideo';
import { BecomeAHostHeroShowcase } from './BecomeAHostHeroShowcase';

interface WizardStepsPhase1Props {
  step: number;
  formattedAddress: string;
  city: string;
  onOpenAddressModal: () => void;
  category: string;
  setCategory: (val: string) => void;
  placeType: PlaceType;
  setPlaceType: (val: PlaceType) => void;
  isPreciseLocation: boolean;
  setIsPreciseLocation: (val: boolean) => void;
  guests: number;
  setGuests: (val: number) => void;
  bedrooms: number;
  setBedrooms: (val: number) => void;
  beds: number;
  setBeds: (val: number) => void;
  bathrooms: number;
  setBathrooms: (val: number) => void;
  hasBedroomLock: boolean;
  setHasBedroomLock: (val: boolean) => void;
  onVideoReady?: () => void;
}

export const WizardStepsPhase1: React.FC<WizardStepsPhase1Props> = ({
  step,
  formattedAddress,
  city,
  onOpenAddressModal,
  category,
  setCategory,
  placeType,
  setPlaceType,
  isPreciseLocation,
  setIsPreciseLocation,
  guests,
  setGuests,
  bedrooms,
  setBedrooms,
  beds,
  setBeds,
  bathrooms,
  setBathrooms,
  hasBedroomLock,
  setHasBedroomLock,
  onVideoReady,
}) => {
  return (
    <>
      {/* STEP 1: ADDRESS (Exact Web become-a-host/address) */}
      {step === 1 && (
        <View style={{ paddingTop: 12 }}>
          <Text style={{ fontSize: 32, fontWeight: '700', color: '#222222', lineHeight: 38, letterSpacing: -0.5 }}>
            Set up your Experience Stays listing
          </Text>
          <Text style={{ fontSize: 16, color: '#717171', marginTop: 12, lineHeight: 23 }}>
            It&apos;s easy to create a great listing – let&apos;s start with your address.
          </Text>

          <TouchableOpacity
            onPress={onOpenAddressModal}
            activeOpacity={0.85}
            style={{
              marginTop: 28,
              paddingHorizontal: 18,
              paddingVertical: 15,
              borderRadius: 999,
              borderWidth: 1,
              borderColor: '#D4D4D4',
              backgroundColor: '#FFFFFF',
              flexDirection: 'row',
              alignItems: 'center',
              gap: 12,
              shadowColor: '#000',
              shadowOpacity: 0.05,
              shadowRadius: 6,
              elevation: 2,
            }}
          >
            <Ionicons name="search" size={18} color="#717171" />
            <Text
              numberOfLines={1}
              style={{
                flex: 1,
                fontSize: 15,
                color: formattedAddress ? COLORS.textPrimary : '#717171',
                fontWeight: formattedAddress ? '600' : '400',
              }}
            >
              {formattedAddress || 'Enter your address'}
            </Text>
          </TouchableOpacity>

          <Text style={{ fontSize: 13, color: '#717171', marginTop: 18 }}>
            Not listing a home? Host an{' '}
            <Text style={{ textDecorationLine: 'underline', fontWeight: '600', color: '#222222' }}>
              experience or service
            </Text>
            .
          </Text>

          <BecomeAHostHeroShowcase />
        </View>
      )}

      {/* STEP 2: OVERVIEW - TELL US ABOUT YOUR PLACE */}
      {step === 2 && (
        <View style={{ paddingTop: 12 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: '#171717' }}>Step 1</Text>
          <Text style={{ fontSize: 30, fontWeight: '700', color: '#171717', marginTop: 8, lineHeight: 36 }}>
            Tell us about your place
          </Text>
          <Text style={{ fontSize: 15, color: '#525252', marginTop: 12, lineHeight: 23 }}>
            In this step, we&apos;ll ask you which type of property you have and if guests will book the entire place or just a room. Then let us know the location and how many guests can stay.
          </Text>
          <WizardStepVideo phase={1} onReady={onVideoReady} />
        </View>
      )}

      {/* STEP 3: CATEGORY SELECTION (All 30 Web Categories) */}
      {step === 3 && (
        <View>
          <Text style={{ fontSize: 24, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 18 }}>
            Which of these best describes your place?
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
            {CATEGORIES.map((c) => {
              const selected = category === c.id;
              return (
                <TouchableOpacity
                  key={c.id}
                  onPress={() => setCategory(c.id)}
                  style={{
                    width: '48%',
                    minHeight: 96,
                    padding: 14,
                    borderRadius: 16,
                    borderWidth: selected ? 2 : 1,
                    borderColor: selected ? '#171717' : '#E5E5E5',
                    backgroundColor: selected ? '#FAFAFA' : '#FFFFFF',
                    justifyContent: 'space-between',
                  }}
                >
                  <Ionicons name={c.icon} size={26} color={COLORS.textPrimary} />
                  <Text style={{ fontSize: 14, fontWeight: '600', color: COLORS.textPrimary, marginTop: 8 }}>
                    {c.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      )}

      {/* STEP 4: PLACE TYPE */}
      {step === 4 && (
        <View>
          <Text style={{ fontSize: 24, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 20 }}>
            What type of place will guests have?
          </Text>
          {(
            [
              {
                id: 'ENTIRE_PLACE' as const,
                title: 'An entire place',
                desc: 'Guests have the whole place to themselves.',
                icon: 'home-outline' as const,
              },
              {
                id: 'ROOM' as const,
                title: 'A room',
                desc: 'Guests have their own room in a home, plus access to shared spaces.',
                icon: 'bed-outline' as const,
              },
              {
                id: 'SHARED_ROOM' as const,
                title: 'A shared room in a hostel',
                desc: 'Guests sleep in a shared room in a professionally managed hostel with staff on-site 24/7.',
                icon: 'people-outline' as const,
              },
            ] as const
          ).map((pt) => {
            const selected = placeType === pt.id;
            return (
              <TouchableOpacity
                key={pt.id}
                onPress={() => setPlaceType(pt.id)}
                style={{
                  padding: 18,
                  borderRadius: 16,
                  borderWidth: selected ? 2 : 1,
                  borderColor: selected ? '#171717' : '#E5E5E5',
                  backgroundColor: selected ? '#FAFAFA' : '#FFFFFF',
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 14,
                  marginBottom: 12,
                }}
              >
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 16, fontWeight: '600', color: COLORS.textPrimary }}>
                    {pt.title}
                  </Text>
                  <Text style={{ fontSize: 13, color: '#717171', marginTop: 4, lineHeight: 18 }}>
                    {pt.desc}
                  </Text>
                </View>
                <Ionicons name={pt.icon} size={28} color={COLORS.textPrimary} />
              </TouchableOpacity>
            );
          })}
        </View>
      )}

      <WizardLocationPinSteps
        step={step}
        formattedAddress={formattedAddress}
        city={city}
        onOpenAddressModal={onOpenAddressModal}
        isPreciseLocation={isPreciseLocation}
        setIsPreciseLocation={setIsPreciseLocation}
      />

      {/* STEP 7: CAPACITY BASICS */}
      {step === 7 && (
        <View>
          <Text style={{ fontSize: 24, fontWeight: '700', color: COLORS.textPrimary }}>
            {placeType === 'ROOM'
              ? "Let's start with the basics"
              : 'Share some basics about your place'}
          </Text>
          <Text style={{ fontSize: 14, color: '#717171', marginTop: 6, marginBottom: 18 }}>
            {placeType === 'ROOM'
              ? 'How many people can stay here?'
              : "You'll add more details later, such as bed types."}
          </Text>

          {[
            { label: 'Overnight guests', val: guests, set: setGuests, min: 1, max: 30, stepVal: 1, show: true },
            { label: 'Bedrooms', val: bedrooms, set: setBedrooms, min: placeType === 'ROOM' ? 1 : 0, max: 20, stepVal: 1, show: placeType !== 'SHARED_ROOM' },
            { label: 'Beds', val: beds, set: setBeds, min: 1, max: 30, stepVal: 1, show: true },
            { label: 'Bathrooms', val: bathrooms, set: setBathrooms, min: 0.5, max: 15, stepVal: 0.5, show: placeType !== 'ROOM' },
          ]
            .filter((r) => r.show)
            .map((row) => (
              <View
                key={row.label}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingVertical: 16,
                  borderBottomWidth: 1,
                  borderBottomColor: '#EBEBEB',
                }}
              >
                <Text style={{ fontSize: 16, color: COLORS.textPrimary }}>{row.label}</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
                  <TouchableOpacity
                    onPress={() => row.set(Math.max(row.min, row.val - row.stepVal))}
                    disabled={row.val <= row.min}
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 17,
                      borderWidth: 1,
                      borderColor: row.val <= row.min ? '#EBEBEB' : '#D4D4D4',
                      opacity: row.val <= row.min ? 0.35 : 1,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Ionicons name="remove" size={18} color={COLORS.textPrimary} />
                  </TouchableOpacity>
                  <Text style={{ fontSize: 16, fontWeight: '600', minWidth: 28, textAlign: 'center' }}>
                    {row.val}
                  </Text>
                  <TouchableOpacity
                    onPress={() => row.set(Math.min(row.max, row.val + row.stepVal))}
                    disabled={row.val >= row.max}
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 17,
                      borderWidth: 1,
                      borderColor: row.val >= row.max ? '#EBEBEB' : '#D4D4D4',
                      opacity: row.val >= row.max ? 0.35 : 1,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Ionicons name="add" size={18} color={COLORS.textPrimary} />
                  </TouchableOpacity>
                </View>
              </View>
            ))}

          {placeType === 'ROOM' && (
            <View style={{ marginTop: 24, paddingTop: 20, borderTopWidth: 1, borderTopColor: '#EBEBEB' }}>
              <Text style={{ fontSize: 17, fontWeight: '600', color: COLORS.textPrimary, marginBottom: 14 }}>
                Does every bedroom have a lock?
              </Text>
              {[
                { label: 'Yes', value: true },
                { label: 'No', value: false },
              ].map((opt) => {
                const selected = hasBedroomLock === opt.value;
                return (
                  <TouchableOpacity
                    key={opt.label}
                    onPress={() => setHasBedroomLock(opt.value)}
                    activeOpacity={0.8}
                    style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 8 }}
                  >
                    <View
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: 12,
                        borderWidth: 1.5,
                        borderColor: selected ? COLORS.textPrimary : '#9E9E9E',
                        backgroundColor: selected ? COLORS.textPrimary : '#FFFFFF',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {selected && (
                        <View style={{ width: 9, height: 9, borderRadius: 4.5, backgroundColor: '#FFFFFF' }} />
                      )}
                    </View>
                    <Text style={{ fontSize: 16, color: COLORS.textPrimary }}>{opt.label}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          )}
        </View>
      )}
    </>
  );
};
