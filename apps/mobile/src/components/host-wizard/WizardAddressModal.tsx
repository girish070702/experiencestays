import React, { useEffect, useState } from 'react';
import { Modal, Platform, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AddressConfirmPopup } from './AddressConfirmPopup';
import { CountryOption, DEFAULT_COUNTRY } from '../../constants/countries';
import { CountryPickerModal } from '../common/CountryPickerModal';

const ADDRESS_SUGGESTIONS = [
  { name: 'Sanganer', subtitle: 'Jaipur, Rajasthan, India', district: 'Jaipur', city: 'Jaipur', state: 'Rajasthan', postalCode: '302029' },
  { name: 'Sanganeri Gate', subtitle: 'Pink City, Jaipur, Rajasthan, India', district: 'Pink City', city: 'Jaipur', state: 'Rajasthan', postalCode: '302002' },
  { name: 'Civil Lines', subtitle: 'Jaipur, Rajasthan, India', district: 'Civil Lines', city: 'Jaipur', state: 'Rajasthan', postalCode: '302006' },
  { name: 'Vaishali Nagar', subtitle: 'Jaipur, Rajasthan, India', district: 'Vaishali Nagar', city: 'Jaipur', state: 'Rajasthan', postalCode: '302021' },
  { name: 'Malviya Nagar', subtitle: 'Jaipur, Rajasthan, India', district: 'Malviya Nagar', city: 'Jaipur', state: 'Rajasthan', postalCode: '302017' },
  { name: 'Sodala', subtitle: 'Jaipur, Rajasthan, India', district: 'Sodala', city: 'Jaipur', state: 'Rajasthan', postalCode: '302019' },
];

interface WizardAddressModalProps {
  isOpen: boolean;
  onClose: () => void;
  flatHouse: string;
  setFlatHouse: (val: string) => void;
  streetAddress: string;
  setStreetAddress: (val: string) => void;
  city: string;
  setCity: (val: string) => void;
  stateName: string;
  setStateName: (val: string) => void;
  postalCode: string;
  setPostalCode: (val: string) => void;
  onConfirmAddress: () => void;
}

export const WizardAddressModal: React.FC<WizardAddressModalProps> = ({
  isOpen,
  onClose,
  flatHouse,
  setFlatHouse,
  streetAddress,
  setStreetAddress,
  city,
  setCity,
  stateName,
  setStateName,
  postalCode,
  setPostalCode,
  onConfirmAddress,
}) => {
  const [view, setView] = useState<'SEARCH' | 'CONFIRM'>('SEARCH');
  const [searchQuery, setSearchQuery] = useState('');
  const [landmark, setLandmark] = useState('');
  const [districtLocality, setDistrictLocality] = useState('');
  const [isLocating, setIsLocating] = useState(false);
  const [showLocationError, setShowLocationError] = useState(false);
  const [showConfirmPopup, setShowConfirmPopup] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<CountryOption>(DEFAULT_COUNTRY);
  const [showCountryPicker, setShowCountryPicker] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setView('SEARCH');
      setSearchQuery('');
      setIsLocating(false);
      setShowLocationError(false);
      setShowConfirmPopup(false);
    }
  }, [isOpen]);

  const q = searchQuery.trim().toLowerCase();
  const filtered = q
    ? ADDRESS_SUGGESTIONS.filter(
        (s) => s.name.toLowerCase().includes(q) || s.subtitle.toLowerCase().includes(q),
      )
    : [];

  const handleSelectSuggestion = (item: (typeof ADDRESS_SUGGESTIONS)[number]) => {
    setFlatHouse('');
    setStreetAddress(item.name);
    setLandmark('');
    setDistrictLocality(item.district);
    setCity(item.city);
    setStateName(item.state);
    setPostalCode(item.postalCode);
    setShowLocationError(false);
    setView('CONFIRM');
  };

  const handleUseCurrentLocation = () => {
    setIsLocating(true);
    setShowLocationError(false);

    const applyFallback = () => {
      setFlatHouse('');
      setStreetAddress('');
      setLandmark('');
      setDistrictLocality('Jaipur');
      setCity('Jaipur');
      setStateName('Rajasthan');
      setPostalCode('302001');
      setShowLocationError(true);
      setIsLocating(false);
      setView('CONFIRM');
    };

    if (Platform.OS === 'web' && typeof navigator !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          try {
            const res = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${pos.coords.latitude}&lon=${pos.coords.longitude}&addressdetails=1`,
              { headers: { 'Accept-Language': 'en' } },
            );
            if (res.ok) {
              const data = await res.json();
              const addr = data.address || {};
              const fetchedRoad = addr.road || addr.street || addr.pedestrian || '';
              const fetchedCity = addr.city || addr.town || addr.village || addr.municipality || '';
              setFlatHouse(addr.house_number || addr.building || '');
              setStreetAddress(fetchedRoad || addr.suburb || '');
              setLandmark('');
              setDistrictLocality(addr.suburb || addr.neighbourhood || addr.city_district || '');
              setCity(fetchedCity || 'Jaipur');
              setStateName(addr.state || 'Rajasthan');
              setPostalCode((addr.postcode || '302001').replace(/\D/g, '').slice(0, 6));
              setShowLocationError(!fetchedRoad && !fetchedCity);
              setIsLocating(false);
              setView('CONFIRM');
              return;
            }
          } catch {
            // Fallback below
          }
          applyFallback();
        },
        () => applyFallback(),
        { timeout: 7000, enableHighAccuracy: true },
      );
      return;
    }
    applyFallback();
  };

  const renderGroupedField = (
    label: string,
    value: string,
    onChangeText: (v: string) => void,
    placeholder: string,
    options?: { isFirst?: boolean; keyboardType?: 'default' | 'number-pad'; maxLength?: number },
  ) => (
    <View
      style={{
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderTopWidth: options?.isFirst ? 0 : 1,
        borderTopColor: '#E5E5E5',
      }}
    >
      {value.length > 0 && (
        <Text style={{ fontSize: 11, color: '#737373', marginBottom: 2 }}>{label}</Text>
      )}
      <TextInput
        style={[{ fontSize: 15, color: '#171717', paddingVertical: 2 }, Platform.OS === 'web' ? ({ outlineWidth: 0, outlineStyle: 'none' } as any) : null]}
        placeholder={placeholder}
        placeholderTextColor="#737373"
        value={value}
        onChangeText={onChangeText}
        keyboardType={options?.keyboardType || 'default'}
        maxLength={options?.maxLength}
      />
    </View>
  );

  return (
    <Modal visible={isOpen} transparent animationType="slide">
      <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'flex-end' }}>
        <View
          style={{
            backgroundColor: '#FFFFFF',
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            paddingHorizontal: 20,
            paddingTop: 18,
            paddingBottom: 24,
            height: '88%',
          }}
        >
          {view === 'SEARCH' ? (
            <>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                <View style={{ width: 36 }} />
                <Text style={{ fontSize: 17, fontWeight: '700', color: '#171717' }}>
                  Enter your address
                </Text>
                <TouchableOpacity onPress={onClose} style={{ width: 36, height: 36, alignItems: 'center', justifyContent: 'center' }}>
                  <Ionicons name="close" size={22} color="#171717" />
                </TouchableOpacity>
              </View>

              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  borderWidth: 1.5,
                  borderColor: '#222222',
                  borderRadius: 999,
                  paddingHorizontal: 16,
                  minHeight: 50,
                  gap: 10,
                  marginBottom: 14,
                }}
              >
                <Ionicons name="search" size={18} color="#525252" />
                <TextInput
                  style={[
                    { flex: 1, minWidth: 0, fontSize: 15, color: '#171717' },
                    Platform.OS === 'web' ? ({ outlineWidth: 0, outlineStyle: 'none' } as any) : null,
                  ]}
                  placeholder="Enter your address"
                  placeholderTextColor="#737373"
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  autoFocus
                />
                {searchQuery.length > 0 && (
                  <TouchableOpacity onPress={() => setSearchQuery('')}>
                    <Ionicons name="close-circle" size={18} color="#A3A3A3" />
                  </TouchableOpacity>
                )}
              </View>

              <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
                <TouchableOpacity
                  onPress={handleUseCurrentLocation}
                  disabled={isLocating}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 12,
                    backgroundColor: '#F5F5F5',
                    borderRadius: 14,
                    padding: 12,
                    marginBottom: 10,
                  }}
                >
                  <View style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' }}>
                    <Ionicons name="navigate-outline" size={18} color="#171717" />
                  </View>
                  <Text style={{ fontSize: 14, fontWeight: '600', color: '#171717' }}>
                    {isLocating ? 'Locating...' : 'Use my current location'}
                  </Text>
                </TouchableOpacity>

                {filtered.map((item) => (
                  <TouchableOpacity
                    key={item.name}
                    onPress={() => handleSelectSuggestion(item)}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 12,
                      paddingVertical: 12,
                      borderBottomWidth: 1,
                      borderBottomColor: '#F3F4F6',
                    }}
                  >
                    <View style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: '#F5F5F5', alignItems: 'center', justifyContent: 'center' }}>
                      <Ionicons name="location-outline" size={18} color="#404040" />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={{ fontSize: 14, fontWeight: '600', color: '#171717' }}>{item.name}</Text>
                      <Text numberOfLines={1} style={{ fontSize: 12, color: '#737373', marginTop: 2 }}>
                        {item.subtitle}
                      </Text>
                    </View>
                  </TouchableOpacity>
                ))}

                {q.length > 0 && (
                  <TouchableOpacity
                    onPress={() => {
                      setStreetAddress(searchQuery.trim());
                      setShowLocationError(false);
                      setView('CONFIRM');
                    }}
                    style={{ paddingVertical: 14, alignItems: 'center' }}
                  >
                    <Text style={{ fontSize: 13, fontWeight: '600', color: '#171717', textDecorationLine: 'underline' }}>
                      Enter address manually
                    </Text>
                  </TouchableOpacity>
                )}
              </ScrollView>
            </>
          ) : (
            <View style={{ flex: 1 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                <TouchableOpacity onPress={() => setView('SEARCH')} style={{ width: 36, height: 36, alignItems: 'center', justifyContent: 'center' }}>
                  <Ionicons name="arrow-back" size={20} color="#171717" />
                </TouchableOpacity>
                <Text style={{ fontSize: 16, fontWeight: '700', color: '#171717' }}>Confirm your address</Text>
                <TouchableOpacity onPress={onClose} style={{ width: 36, height: 36, alignItems: 'center', justifyContent: 'center' }}>
                  <Ionicons name="close" size={22} color="#171717" />
                </TouchableOpacity>
              </View>

              <ScrollView style={{ flex: 1 }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
                <View style={{ borderRadius: 16, borderWidth: 1, borderColor: '#D4D4D4', overflow: 'hidden', backgroundColor: '#FFFFFF', marginBottom: 14 }}>
                  <TouchableOpacity onPress={() => setShowCountryPicker(true)} activeOpacity={0.8} style={{ paddingHorizontal: 14, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                    <View>
                      <Text style={{ fontSize: 11, color: '#737373', marginBottom: 2 }}>Country/region</Text>
                      <Text style={{ fontSize: 15, color: '#171717' }}>{selectedCountry.name} - {selectedCountry.code} ({selectedCountry.dialCode})</Text>
                    </View>
                    <Ionicons name="chevron-down" size={18} color="#525252" />
                  </TouchableOpacity>

                  {renderGroupedField('Flat, house, etc. (if applicable)', flatHouse, setFlatHouse, 'Flat, house, etc. (if applicable)')}
                  {renderGroupedField('Street address', streetAddress, setStreetAddress, 'Street address')}
                  {renderGroupedField('Nearby landmark (if applicable)', landmark, setLandmark, 'Nearby landmark (if applicable)')}
                  {renderGroupedField('District/locality (if applicable)', districtLocality, setDistrictLocality, 'District/locality (if applicable)')}
                  {renderGroupedField('City/town', city, setCity, 'City/town')}
                  {renderGroupedField('State/union territory', stateName, setStateName, 'State/union territory')}
                  {renderGroupedField(
                    'PIN code',
                    postalCode,
                    (v) => setPostalCode(v.replace(/\D/g, '').slice(0, 6)),
                    'PIN code',
                    { keyboardType: 'number-pad', maxLength: 6 },
                  )}
                </View>

                {showLocationError && (
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 12,
                      borderRadius: 14,
                      borderWidth: 1,
                      borderColor: '#E5E7EB',
                      backgroundColor: '#FAFAFA',
                      padding: 12,
                      marginBottom: 14,
                    }}
                  >
                    <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: '#E11D48', alignItems: 'center', justifyContent: 'center' }}>
                      <Text style={{ color: '#FFFFFF', fontWeight: '800', fontSize: 15 }}>!</Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={{ fontSize: 13, fontWeight: '700', color: '#171717' }}>
                        We couldn&apos;t find your exact location
                      </Text>
                      <Text style={{ fontSize: 12, color: '#737373', marginTop: 1 }}>
                        Please enter your address instead.
                      </Text>
                    </View>
                  </View>
                )}
              </ScrollView>

              <TouchableOpacity
                onPress={() => setShowConfirmPopup(true)}
                disabled={!city.trim() || !stateName.trim()}
                style={{
                  backgroundColor: city.trim() && stateName.trim() ? '#222222' : '#E5E5E5',
                  borderRadius: 12,
                  minHeight: 50,
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginTop: 10,
                }}
              >
                <Text style={{ fontSize: 15, fontWeight: '700', color: city.trim() && stateName.trim() ? '#FFFFFF' : '#A3A3A3' }}>
                  Next
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>

      <AddressConfirmPopup
        visible={showConfirmPopup}
        formattedAddress={[flatHouse.trim(), streetAddress.trim(), districtLocality.trim(), city.trim(), stateName.trim(), postalCode.trim(), selectedCountry.name].filter(Boolean).join(', ')}
        onEditAddress={() => setShowConfirmPopup(false)}
        onConfirm={() => {
          setShowConfirmPopup(false);
          onConfirmAddress();
        }}
      />
      <CountryPickerModal visible={showCountryPicker} selectedValue={selectedCountry.name} onSelect={setSelectedCountry} onClose={() => setShowCountryPicker(false)} />
    </Modal>
  );
};
