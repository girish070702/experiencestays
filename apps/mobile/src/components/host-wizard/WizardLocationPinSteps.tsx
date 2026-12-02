import React from 'react';
import { Platform, Switch, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/tokens';

interface WizardLocationPinStepsProps {
  step: number;
  formattedAddress: string;
  city: string;
  onOpenAddressModal: () => void;
  isPreciseLocation: boolean;
  setIsPreciseLocation: (val: boolean) => void;
}

const MapBackdrop: React.FC<{ addressQuery: string }> = ({ addressQuery }) => {
  if (Platform.OS === 'web') {
    const query = encodeURIComponent(addressQuery || 'Jaipur, Rajasthan, India');
    return (
      <iframe
        title="Location Map"
        src={`https://maps.google.com/maps?q=${query}&t=m&z=14&ie=UTF8&iwloc=&output=embed`}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          border: 0,
          pointerEvents: 'none',
        }}
      />
    );
  }

  return (
    <View style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: '#E5EAE4' }}>
      <View style={{ position: 'absolute', top: '28%', left: 0, right: 0, height: 8, backgroundColor: '#FFFFFF', opacity: 0.75 }} />
      <View style={{ position: 'absolute', top: '62%', left: 0, right: 0, height: 10, backgroundColor: '#FDE68A', opacity: 0.7 }} />
      <View style={{ position: 'absolute', top: 0, bottom: 0, left: '34%', width: 8, backgroundColor: '#FFFFFF', opacity: 0.75 }} />
      <View style={{ position: 'absolute', top: 0, bottom: 0, left: '70%', width: 6, backgroundColor: '#FFFFFF', opacity: 0.65 }} />
    </View>
  );
};

export const WizardLocationPinSteps: React.FC<WizardLocationPinStepsProps> = ({
  step,
  formattedAddress,
  city,
  onOpenAddressModal,
  isPreciseLocation,
  setIsPreciseLocation,
}) => {
  return (
    <>
      {/* STEP 5: LOCATION PIN */}
      {step === 5 && (
        <View>
          <Text style={{ fontSize: 24, fontWeight: '700', color: COLORS.textPrimary }}>
            Is the pin in the right spot?
          </Text>
          <Text style={{ fontSize: 14, color: '#717171', marginTop: 6, marginBottom: 18 }}>
            Your address is only shared with guests after they&apos;ve made a reservation.
          </Text>

          <View
            style={{
              borderRadius: 24,
              borderWidth: 1,
              borderColor: '#E5E5E5',
              backgroundColor: '#EBECE7',
              height: 320,
              padding: 14,
              justifyContent: 'space-between',
              alignItems: 'center',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            <MapBackdrop addressQuery={formattedAddress || city} />

            <View
              style={{
                width: '100%',
                backgroundColor: '#FFFFFF',
                borderRadius: 999,
                paddingHorizontal: 14,
                paddingVertical: 11,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 10,
                shadowColor: '#000',
                shadowOpacity: 0.12,
                shadowRadius: 8,
                elevation: 3,
                zIndex: 2,
              }}
            >
              <Ionicons name="location" size={16} color={COLORS.textPrimary} />
              <Text numberOfLines={1} style={{ flex: 1, fontSize: 12, fontWeight: '600', color: COLORS.textPrimary }}>
                {formattedAddress}
              </Text>
              <TouchableOpacity onPress={onOpenAddressModal}>
                <Text style={{ fontSize: 12, fontWeight: '700', textDecorationLine: 'underline' }}>
                  Change
                </Text>
              </TouchableOpacity>
            </View>

            <View style={{ alignItems: 'center', marginBottom: 38, zIndex: 2 }}>
              <View
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 24,
                  backgroundColor: '#171717',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderWidth: 2,
                  borderColor: '#FFFFFF',
                  shadowColor: '#000',
                  shadowOpacity: 0.25,
                  shadowRadius: 6,
                  elevation: 4,
                }}
              >
                <Ionicons name="home" size={22} color="#FFFFFF" />
              </View>
              <View
                style={{
                  marginTop: 10,
                  backgroundColor: '#171717',
                  paddingHorizontal: 14,
                  paddingVertical: 7,
                  borderRadius: 999,
                }}
              >
                <Text style={{ color: '#FFFFFF', fontSize: 11, fontWeight: '600' }}>
                  {city || 'Location'} pin confirmed
                </Text>
              </View>
            </View>
          </View>
        </View>
      )}

      {/* STEP 6: LOCATION VISIBILITY */}
      {step === 6 && (
        <View>
          <Text style={{ fontSize: 24, fontWeight: '700', color: COLORS.textPrimary }}>
            Choose how guests see your location on a map
          </Text>
          <Text style={{ fontSize: 14, color: '#717171', marginTop: 6, marginBottom: 18 }}>
            We only share your address after guests book. Until then, they&apos;ll see an approximate location.
          </Text>

          <View
            style={{
              borderRadius: 24,
              borderWidth: 1,
              borderColor: '#E5E5E5',
              backgroundColor: '#EBECE7',
              height: 240,
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 16,
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            <MapBackdrop addressQuery={formattedAddress || city} />

            {isPreciseLocation ? (
              <View
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 24,
                  backgroundColor: '#171717',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderWidth: 2,
                  borderColor: '#FFFFFF',
                  zIndex: 2,
                }}
              >
                <Ionicons name="home" size={22} color="#FFFFFF" />
              </View>
            ) : (
              <View
                style={{
                  width: 150,
                  height: 150,
                  borderRadius: 75,
                  backgroundColor: 'rgba(225, 29, 72, 0.16)',
                  borderWidth: 2,
                  borderStyle: 'dashed',
                  borderColor: '#E11D48',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 2,
                }}
              >
                <Ionicons name="home" size={22} color="#E11D48" />
              </View>
            )}
          </View>

          <View
            style={{
              borderRadius: 16,
              borderWidth: 1,
              borderColor: '#E5E5E5',
              padding: 16,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 16, fontWeight: '600', color: COLORS.textPrimary }}>
                Show precise location
              </Text>
              <Text style={{ fontSize: 12, color: '#717171', marginTop: 3 }}>
                Let guests see your home&apos;s exact location on the map before they book.
              </Text>
            </View>
            <Switch
              value={isPreciseLocation}
              onValueChange={setIsPreciseLocation}
              trackColor={{ false: '#D4D4D4', true: '#171717' }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>
      )}
    </>
  );
};
