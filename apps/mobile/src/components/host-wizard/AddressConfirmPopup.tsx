import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface AddressConfirmPopupProps {
  visible: boolean;
  formattedAddress: string;
  onEditAddress: () => void;
  onConfirm: () => void;
}

export const AddressConfirmPopup: React.FC<AddressConfirmPopupProps> = ({
  visible,
  formattedAddress,
  onEditAddress,
  onConfirm,
}) => {
  if (!visible) return null;

  return (
    <View
      style={{
        position: 'absolute',
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        backgroundColor: 'rgba(0,0,0,0.45)',
        justifyContent: 'center',
        padding: 20,
        zIndex: 50,
      }}
    >
      <View
        style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 28,
          padding: 22,
          alignItems: 'center',
          shadowColor: '#000',
          shadowOpacity: 0.25,
          shadowRadius: 18,
          elevation: 8,
        }}
      >
        <TouchableOpacity
          onPress={onEditAddress}
          style={{
            alignSelf: 'flex-start',
            width: 32,
            height: 32,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Ionicons name="close" size={20} color="#404040" />
        </TouchableOpacity>

        <View
          style={{
            width: 56,
            height: 56,
            borderRadius: 28,
            backgroundColor: '#E11D48',
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: 2,
            marginBottom: 16,
          }}
        >
          <Ionicons name="home-outline" size={26} color="#FFFFFF" />
        </View>

        <Text style={{ fontSize: 20, fontWeight: '700', color: '#171717', textAlign: 'center' }}>
          Is your address correct?
        </Text>
        <Text
          style={{
            fontSize: 13,
            lineHeight: 19,
            color: '#525252',
            textAlign: 'center',
            marginTop: 8,
            marginBottom: 20,
            paddingHorizontal: 8,
          }}
        >
          {formattedAddress}
        </Text>

        <View
          style={{
            width: '100%',
            borderTopWidth: 1,
            borderTopColor: '#F3F4F6',
            paddingTop: 16,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <TouchableOpacity onPress={onEditAddress} style={{ paddingVertical: 8, paddingHorizontal: 4 }}>
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#171717' }}>Edit address</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={onConfirm}
            style={{
              backgroundColor: '#171717',
              paddingHorizontal: 20,
              paddingVertical: 12,
              borderRadius: 12,
            }}
          >
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#FFFFFF' }}>
              Yes, it&apos;s correct
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};
