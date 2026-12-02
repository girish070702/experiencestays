import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Modal,
  SafeAreaView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COUNTRIES, CountryOption, findCountry } from '../../constants/countries';
import { COLORS } from '../../theme/tokens';

interface CountryPickerModalProps {
  visible: boolean;
  selectedValue: string;
  onSelect: (country: CountryOption) => void;
  onClose: () => void;
  title?: string;
}

/**
 * Searchable full-country picker modal displaying country name, ISO code, and dial code.
 */
export const CountryPickerModal: React.FC<CountryPickerModalProps> = ({
  visible,
  selectedValue,
  onSelect,
  onClose,
  title = 'Select country/region',
}) => {
  const [query, setQuery] = useState('');
  const selected = useMemo(() => findCountry(selectedValue), [selectedValue]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COUNTRIES;
    return COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.dialCode.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingHorizontal: 18,
            paddingVertical: 14,
            borderBottomWidth: 1,
            borderBottomColor: '#EBEBEB',
          }}
        >
          <TouchableOpacity
            onPress={onClose}
            style={{ width: 40, height: 40, alignItems: 'center', justifyContent: 'center' }}
            accessibilityLabel="Close country picker"
          >
            <Ionicons name="close" size={24} color={COLORS.textPrimary} />
          </TouchableOpacity>
          <Text style={{ fontSize: 16, fontWeight: '700', color: COLORS.textPrimary }}>{title}</Text>
          <View style={{ width: 40 }} />
        </View>

        <View style={{ paddingHorizontal: 18, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: '#F5F5F5',
              borderRadius: 12,
              paddingHorizontal: 12,
              minHeight: 44,
              gap: 8,
            }}
          >
            <Ionicons name="search" size={18} color="#737373" />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search country or code (+91, US...)"
              placeholderTextColor="#737373"
              style={{ flex: 1, fontSize: 14, color: COLORS.textPrimary }}
              autoCorrect={false}
            />
            {query.length > 0 && (
              <TouchableOpacity onPress={() => setQuery('')} hitSlop={8}>
                <Ionicons name="close-circle" size={18} color="#A3A3A3" />
              </TouchableOpacity>
            )}
          </View>
        </View>

        <FlatList
          data={filtered}
          keyExtractor={(item) => item.code}
          keyboardShouldPersistTaps="handled"
          ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: '#F3F4F6' }} />}
          ListEmptyComponent={
            <Text style={{ textAlign: 'center', padding: 28, fontSize: 14, color: '#717171' }}>
              No matching countries found.
            </Text>
          }
          renderItem={({ item }) => {
            const isSelected = item.code === selected.code;
            return (
              <TouchableOpacity
                onPress={() => {
                  onSelect(item);
                  setQuery('');
                  onClose();
                }}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingHorizontal: 20,
                  minHeight: 52,
                  backgroundColor: isSelected ? '#FAFAFA' : '#FFFFFF',
                }}
              >
                <Text style={{ fontSize: 15, fontWeight: isSelected ? '700' : '400', color: COLORS.textPrimary, flex: 1, paddingRight: 12 }}>
                  {item.name}{' '}
                  <Text style={{ color: '#717171', fontWeight: '400' }}>({item.code})</Text>
                </Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                  <Text style={{ fontSize: 14, fontWeight: '600', color: '#525252' }}>{item.dialCode}</Text>
                  {isSelected && <Ionicons name="checkmark" size={20} color={COLORS.textPrimary} />}
                </View>
              </TouchableOpacity>
            );
          }}
        />
      </SafeAreaView>
    </Modal>
  );
};
