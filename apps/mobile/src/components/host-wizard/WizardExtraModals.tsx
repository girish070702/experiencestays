import React from 'react';
import { Modal, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/tokens';

interface SimilarListingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  basePrice: number;
  formattedAddress?: string;
  category?: string;
}

const BENCHMARK_PINS = [
  { id: 1, price: 2866, top: '16%', left: '54%' },
  { id: 2, price: 3421, top: '24%', left: '58%' },
  { id: 3, price: 2126, top: '30%', left: '42%' },
  { id: 4, price: 2034, top: '36%', left: '62%' },
  { id: 5, price: 2592, top: '44%', left: '48%' },
  { id: 6, price: 2497, top: '52%', left: '64%' },
  { id: 7, price: 2312, top: '66%', left: '46%' },
  { id: 8, price: 1804, top: '74%', left: '26%' },
] as const;

export const SimilarListingsModal: React.FC<SimilarListingsModalProps> = ({
  isOpen,
  onClose,
  basePrice,
  formattedAddress,
  category = 'home/flat',
}) => {
  const currentYear = new Date().getFullYear();
  const nextYear = currentYear + 1;

  return (
    <Modal visible={isOpen} transparent animationType="slide">
      <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' }}>
        <View style={{ backgroundColor: '#FFFFFF', borderTopLeftRadius: 28, borderTopRightRadius: 28, height: '88%', overflow: 'hidden' }}>
          {/* Top Bar */}
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 18, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' }}>
            <TouchableOpacity
              onPress={onClose}
              style={{ width: 38, height: 38, borderRadius: 19, backgroundColor: '#F5F5F5', alignItems: 'center', justifyContent: 'center' }}
            >
              <Ionicons name="close" size={20} color="#171717" />
            </TouchableOpacity>
            <Text style={{ fontSize: 16, fontWeight: '700', color: '#171717' }}>
              Compare similar listings
            </Text>
            <View style={{ width: 38 }} />
          </View>

          <ScrollView contentContainerStyle={{ paddingBottom: 28 }} showsVerticalScrollIndicator={false}>
            {/* Interactive Map Pin Preview */}
            <View style={{ height: 320, backgroundColor: '#EBECE7', position: 'relative', overflow: 'hidden', borderBottomWidth: 1, borderBottomColor: '#E5E5E5' }}>
              <View style={{ position: 'absolute', top: 14, left: 14, right: 14, backgroundColor: '#FFFFFF', borderRadius: 999, paddingHorizontal: 14, paddingVertical: 8, flexDirection: 'row', alignItems: 'center', gap: 6, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 6, elevation: 2 }}>
                <Ionicons name="location" size={14} color="#E11D48" />
                <Text numberOfLines={1} style={{ flex: 1, fontSize: 12, fontWeight: '600', color: '#171717' }}>
                  {formattedAddress || 'Jaipur, Rajasthan, India'}
                </Text>
              </View>

              {/* Host Listing Selected Marker */}
              <View
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '22%',
                  backgroundColor: '#E51D54',
                  paddingHorizontal: 12,
                  paddingVertical: 6,
                  borderRadius: 999,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 5,
                  borderWidth: 2,
                  borderColor: '#FFFFFF',
                  shadowColor: '#000',
                  shadowOpacity: 0.25,
                  shadowRadius: 6,
                  elevation: 5,
                }}
              >
                <Ionicons name="home" size={13} color="#FFFFFF" />
                <Text style={{ color: '#FFFFFF', fontSize: 13, fontWeight: '700' }}>
                  ₹{(basePrice || 2034).toLocaleString('en-IN')}
                </Text>
              </View>

              {BENCHMARK_PINS.map((pin) => (
                <View
                  key={pin.id}
                  style={{
                    position: 'absolute',
                    top: pin.top,
                    left: pin.left,
                    backgroundColor: '#FFFFFF',
                    paddingHorizontal: 10,
                    paddingVertical: 5,
                    borderRadius: 999,
                    borderWidth: 1,
                    borderColor: '#D4D4D4',
                    shadowColor: '#000',
                    shadowOpacity: 0.12,
                    shadowRadius: 4,
                    elevation: 2,
                  }}
                >
                  <Text style={{ color: '#171717', fontSize: 12, fontWeight: '700' }}>
                    ₹{pin.price.toLocaleString('en-IN')}
                  </Text>
                </View>
              ))}
            </View>

            {/* Comparison Summary Card */}
            <View style={{ padding: 22 }}>
              <Text style={{ fontSize: 20, fontWeight: '700', color: '#171717' }}>
                Compare similar listings
              </Text>
              <Text style={{ fontSize: 13, color: '#525252', marginTop: 4 }}>
                Entire {category.toLowerCase()} · 1–2 bedrooms
              </Text>
              <Text style={{ fontSize: 13, color: '#737373', marginTop: 2 }}>
                25 Nov {currentYear} – 25 Nov {nextYear}
              </Text>

              <View style={{ marginTop: 18, paddingTop: 18, borderTopWidth: 1, borderTopColor: '#EBEBEB' }}>
                <Text style={{ fontSize: 16, fontWeight: '700', color: '#171717' }}>Booked listings</Text>
                <Text style={{ fontSize: 14, color: '#525252', marginTop: 6, lineHeight: 20 }}>
                  Most listings with reservations during these dates were an average of ₹1,017 – ₹3,502 per night.
                </Text>
                <Text style={{ fontSize: 12, color: '#737373', marginTop: 10 }}>
                  Experience Stays benchmark pricing is computed from verified local booked stays.
                </Text>
              </View>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

interface CelebrationModalProps {
  isOpen: boolean;
  applicantName: string;
  applicationNumber: string;
  propertyTitle: string;
  applicantEmail: string;
  onContinue: () => void;
}

export const CelebrationModal: React.FC<CelebrationModalProps> = ({
  isOpen,
  applicantName,
  applicationNumber,
  applicantEmail,
  onContinue,
}) => {
  const firstName = (applicantName || 'Host').trim().split(' ')[0] || 'Host';

  return (
    <Modal visible={isOpen} transparent animationType="fade">
      <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'center', padding: 20 }}>
        <View style={{ backgroundColor: '#FFFFFF', borderRadius: 24, padding: 24, alignItems: 'center' }}>
          <View
            style={{
              width: 60,
              height: 60,
              borderRadius: 30,
              backgroundColor: '#ECFDF5',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 16,
            }}
          >
            <Ionicons name="checkmark-circle" size={34} color="#059669" />
          </View>

          <Text style={{ fontSize: 22, fontWeight: '700', color: '#171717', textAlign: 'center' }}>
            Listing submitted
          </Text>
          <Text style={{ fontSize: 14, color: '#525252', textAlign: 'center', marginTop: 6, lineHeight: 20 }}>
            Thank you, {firstName}. We&apos;ll send your review update to{' '}
            <Text style={{ fontWeight: '600', color: '#171717' }}>{applicantEmail}</Text>.
          </Text>

          <View
            style={{
              width: '100%',
              marginTop: 20,
              borderRadius: 16,
              backgroundColor: '#FAFAFA',
              borderWidth: 1,
              borderColor: '#E5E5E5',
              padding: 16,
              gap: 12,
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, paddingBottom: 10, borderBottomWidth: 1, borderBottomColor: '#EBEBEB' }}>
              <Text style={{ fontSize: 13, color: '#737373' }}>Application ID</Text>
              <Text
                numberOfLines={1}
                ellipsizeMode="middle"
                style={{ flex: 1, textAlign: 'right', fontSize: 13, fontWeight: '700', color: '#171717' }}
              >
                {applicationNumber || 'EXP-HOST-PENDING'}
              </Text>
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, paddingBottom: 10, borderBottomWidth: 1, borderBottomColor: '#EBEBEB' }}>
              <Text style={{ fontSize: 13, color: '#737373' }}>Review time</Text>
              <View style={{ backgroundColor: '#FFFBEB', borderColor: '#FDE68A', borderWidth: 1, paddingHorizontal: 10, paddingVertical: 3, borderRadius: 999 }}>
                <Text style={{ fontSize: 12, fontWeight: '600', color: '#92400E' }}>24–48 hours</Text>
              </View>
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
              <Text style={{ fontSize: 13, color: '#737373' }}>Updates to</Text>
              <Text
                numberOfLines={1}
                style={{ flex: 1, textAlign: 'right', fontSize: 13, fontWeight: '600', color: '#171717' }}
              >
                {applicantEmail}
              </Text>
            </View>
          </View>

          <TouchableOpacity
            onPress={onContinue}
            activeOpacity={0.85}
            style={{
              width: '100%',
              marginTop: 20,
              backgroundColor: '#171717',
              borderRadius: 12,
              minHeight: 48,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            <Text style={{ color: COLORS.bg, fontSize: 15, fontWeight: '600' }}>
              View my listings
            </Text>
            <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};
