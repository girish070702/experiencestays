import React, { useCallback, useEffect, useState } from 'react';
import {
  Image,
  Modal,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MobileUser } from '../services/auth-api';
import {
  fetchMyMobileListings,
  getHostVerification,
  MobileCreatedListing,
  MobileHostVerification,
  RemoteHostListing,
  saveHostVerification,
} from '../services/host-api';
import { ExperienceStaysLoader } from '../components/ExperienceStaysLoader';
import { COLORS, sharedStyles } from '../theme/tokens';

interface HostListingsScreenProps {
  user: MobileUser;
  listing: MobileCreatedListing;
  onSwitchToTravelling: () => void;
  onCreateAnother: () => void;
}

export const HostListingsScreen: React.FC<HostListingsScreenProps> = ({
  user,
  listing,
  onSwitchToTravelling,
  onCreateAnother,
}) => {
  const userKey = user.id || user.email || user.phone || 'guest';
  const [verification, setVerification] = useState<MobileHostVerification>({
    phoneConfirmed: Boolean(user.isPhoneVerified),
    identityVerified: false,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [remoteListings, setRemoteListings] = useState<RemoteHostListing[]>([]);
  const [showPhoneModal, setShowPhoneModal] = useState(false);
  const [phoneInput, setPhoneInput] = useState(user.phone || '');
  const [showIdentityModal, setShowIdentityModal] = useState(false);
  const [idNumber, setIdNumber] = useState('');

  const loadData = useCallback(async () => {
    const [state, apiListings] = await Promise.all([
      getHostVerification(userKey, Boolean(user.isPhoneVerified)),
      fetchMyMobileListings().catch(() => []),
    ]);
    setVerification(state);
    setRemoteListings(apiListings);
    setIsLoading(false);
  }, [userKey, user.isPhoneVerified]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleConfirmPhone = async () => {
    const clean = phoneInput.replace(/[^0-9]/g, '').slice(0, 10);
    if (clean.length !== 10) return;
    const next: MobileHostVerification = {
      ...verification,
      phoneConfirmed: true,
      phoneNumber: clean,
    };
    setVerification(next);
    await saveHostVerification(userKey, next);
    setShowPhoneModal(false);
  };

  const handleVerifyIdentity = async () => {
    if (idNumber.trim().length < 4) return;
    const next: MobileHostVerification = {
      ...verification,
      identityVerified: true,
    };
    setVerification(next);
    await saveHostVerification(userKey, next);
    setShowIdentityModal(false);
  };

  const isFullyVerified = verification.phoneConfirmed && verification.identityVerified;

  if (isLoading) {
    return <ExperienceStaysLoader size="xl" fullScreen text="Loading your listing..." />;
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      {/* Top Bar */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: 20,
          paddingVertical: 14,
          borderBottomWidth: 1,
          borderBottomColor: '#EBEBEB',
        }}
      >
        <Text style={{ fontSize: 18, fontWeight: '700', color: COLORS.textPrimary }}>Listings</Text>
        <TouchableOpacity
          onPress={onSwitchToTravelling}
          style={{
            paddingHorizontal: 14,
            paddingVertical: 8,
            borderRadius: 999,
            backgroundColor: '#F5F5F5',
          }}
        >
          <Text style={{ fontSize: 13, fontWeight: '600', color: COLORS.textPrimary }}>
            Switch to travelling
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 20, paddingBottom: 36 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Verification Banner (Per-User!) */}
        {!isFullyVerified && (
          <TouchableOpacity
            onPress={() =>
              !verification.phoneConfirmed
                ? setShowPhoneModal(true)
                : setShowIdentityModal(true)
            }
            activeOpacity={0.85}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 14,
              padding: 14,
              borderRadius: 18,
              borderWidth: 1,
              borderColor: '#E5E7EB',
              backgroundColor: '#FFFFFF',
              marginBottom: 24,
              shadowColor: '#000',
              shadowOpacity: 0.05,
              shadowRadius: 8,
              elevation: 2,
            }}
          >
            {!verification.phoneConfirmed ? (
              <>
                <View
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 14,
                    backgroundColor: '#ECE7DC',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Ionicons name="call-outline" size={20} color="#484848" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 14, fontWeight: '700', color: COLORS.textPrimary }}>
                    Confirm your phone number
                  </Text>
                  <Text style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 2 }}>
                    Required to publish
                  </Text>
                </View>
              </>
            ) : (
              <>
                <View
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 14,
                    backgroundColor: '#FFF1F2',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Ionicons name="shield-checkmark-outline" size={20} color="#E31C5F" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 14, fontWeight: '700', color: COLORS.textPrimary }}>
                    Verify your identity
                  </Text>
                  <Text style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 2 }}>
                    Required to publish
                  </Text>
                </View>
              </>
            )}
            <Ionicons name="chevron-forward" size={18} color={COLORS.textMuted} />
          </TouchableOpacity>
        )}

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 18,
          }}
        >
          <Text style={{ fontSize: 26, fontWeight: '700', color: COLORS.textPrimary }}>
            Your listings
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <TouchableOpacity
              onPress={() => {
                setIsLoading(true);
                loadData();
              }}
              style={{ width: 38, height: 38, borderRadius: 19, borderWidth: 1, borderColor: '#D4D4D4', alignItems: 'center', justifyContent: 'center' }}
              accessibilityLabel="Refresh listings"
            >
              <Ionicons name="refresh" size={18} color={COLORS.textPrimary} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={onCreateAnother}
              style={{ width: 38, height: 38, borderRadius: 19, borderWidth: 1, borderColor: '#D4D4D4', alignItems: 'center', justifyContent: 'center' }}
            >
              <Ionicons name="add" size={20} color={COLORS.textPrimary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Listing Cards (Live DB status with local fallback) */}
        {(remoteListings.length > 0
          ? remoteListings.map((item) => ({
              id: item.id,
              title: item.propertyTitle,
              category: item.category,
              city: item.city,
              basePrice: Math.round(item.basePriceRupees || (item.basePricePaise || 0) / 100),
              status: item.status,
              rejectionReason: item.rejectionReason,
              coverUrl: item.photos?.find((p) => p.isCover)?.url || item.photos?.[0]?.url,
            }))
          : [
              {
                id: listing.id,
                title: listing.title,
                category: listing.category,
                city: listing.city,
                basePrice: listing.basePrice,
                status: listing.status || 'PENDING_REVIEW',
                rejectionReason: null as string | null,
                coverUrl: undefined as string | undefined,
              },
            ]
        ).map((card) => {
          const isApproved = card.status === 'APPROVED';
          const isRejected = card.status === 'REJECTED';
          const badgeDot = isApproved ? '#10B981' : isRejected ? '#E11D48' : '#F59E0B';
          const badgeLabel = isApproved ? 'Approved • Live' : isRejected ? 'Rejected' : 'Pending review';
          return (
            <View
              key={card.id}
              style={{
                borderRadius: 24,
                borderWidth: 1,
                borderColor: '#E5E7EB',
                overflow: 'hidden',
                backgroundColor: '#FFFFFF',
                marginBottom: 18,
              }}
            >
              <View style={{ height: 190, backgroundColor: '#FAFAFA', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                {card.coverUrl ? (
                  <Image source={{ uri: card.coverUrl }} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
                ) : (
                  <Ionicons name="home-outline" size={56} color="#B84B12" />
                )}
                <View
                  style={{
                    position: 'absolute',
                    top: 14,
                    left: 14,
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 6,
                    backgroundColor: '#FFFFFF',
                    paddingHorizontal: 12,
                    paddingVertical: 6,
                    borderRadius: 999,
                    shadowColor: '#000',
                    shadowOpacity: 0.08,
                    shadowRadius: 4,
                    elevation: 2,
                  }}
                >
                  <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: badgeDot }} />
                  <Text style={{ fontSize: 12, fontWeight: '600', color: COLORS.textPrimary }}>{badgeLabel}</Text>
                </View>
              </View>

              <View style={{ padding: 16 }}>
                <Text style={{ fontSize: 16, fontWeight: '700', color: COLORS.textPrimary }}>{card.title}</Text>
                <Text style={{ fontSize: 13, color: COLORS.textMuted, marginTop: 3 }}>
                  {card.category} in {card.city}, India • ₹{card.basePrice}/night
                </Text>
                {isRejected && card.rejectionReason && (
                  <View style={{ marginTop: 10, padding: 10, borderRadius: 10, backgroundColor: '#FEF2F2', borderWidth: 1, borderColor: '#FECACA' }}>
                    <Text style={{ fontSize: 12, color: '#991B1B' }}>Reason: {card.rejectionReason}</Text>
                  </View>
                )}
              </View>
            </View>
          );
        })}
      </ScrollView>

      {/* Phone Confirmation Modal */}
      <Modal visible={showPhoneModal} transparent animationType="slide">
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'flex-end' }}>
          <View style={{ backgroundColor: '#FFFFFF', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 22 }}>
            <TouchableOpacity onPress={() => setShowPhoneModal(false)} style={{ marginBottom: 10 }}>
              <Ionicons name="close" size={22} color={COLORS.textPrimary} />
            </TouchableOpacity>
            <Text style={{ fontSize: 22, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 6 }}>
              Confirm your phone number
            </Text>
            <Text style={{ fontSize: 13, color: COLORS.textSecondary, marginBottom: 16 }}>
              Enter your 10-digit mobile number so guests and Experience Stays can reach you.
            </Text>
            <TextInput
              style={[sharedStyles.input, { borderRadius: 12 }]}
              value={phoneInput}
              onChangeText={(v) => setPhoneInput(v.replace(/[^0-9]/g, '').slice(0, 10))}
              keyboardType="number-pad"
              maxLength={10}
              placeholder="9876543210"
              placeholderTextColor={COLORS.textMuted}
            />
            <TouchableOpacity
              onPress={handleConfirmPhone}
              style={[sharedStyles.primaryBtn, { backgroundColor: '#171717', borderRadius: 12 }]}
            >
              <Text style={sharedStyles.primaryBtnText}>Confirm phone</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Identity Verification Modal */}
      <Modal visible={showIdentityModal} transparent animationType="slide">
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'flex-end' }}>
          <View style={{ backgroundColor: '#FFFFFF', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 22 }}>
            <TouchableOpacity onPress={() => setShowIdentityModal(false)} style={{ marginBottom: 10 }}>
              <Ionicons name="close" size={22} color={COLORS.textPrimary} />
            </TouchableOpacity>
            <Text style={{ fontSize: 22, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 6 }}>
              Verify your identity
            </Text>
            <Text style={{ fontSize: 13, color: COLORS.textSecondary, marginBottom: 16 }}>
              Enter the last 4 digits of your Government ID (Aadhaar / PAN / Passport) to complete host verification.
            </Text>
            <TextInput
              style={[sharedStyles.input, { borderRadius: 12 }]}
              value={idNumber}
              onChangeText={setIdNumber}
              placeholder="Last 4+ characters of ID"
              placeholderTextColor={COLORS.textMuted}
            />
            <TouchableOpacity
              onPress={handleVerifyIdentity}
              style={[sharedStyles.primaryBtn, { backgroundColor: '#E51D53', borderRadius: 12 }]}
            >
              <Text style={sharedStyles.primaryBtnText}>Complete verification</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};
