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
  resolveMobileMediaUrl,
  saveHostVerification,
  verifyHostPhoneOnBackend,
  submitHostIdentityVerification,
} from '../services/host-api';
import { ExperienceStaysLoader } from '../components/ExperienceStaysLoader';
import { HostListingEditorModal } from '../components/hosting/HostListingEditorModal';
import { StepsToPublishModal } from '../components/hosting/StepsToPublishModal';
import {
  IdentityVerificationModal,
  IdentityVerificationPayload,
} from '../components/hosting/IdentityVerificationModal';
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
  const [selectedListing, setSelectedListing] = useState<RemoteHostListing | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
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

  const handleConfirmPhone = async (fullPhone: string, otp: string) => {
    const clean = fullPhone.replace(/[^0-9+ ]/g, '').trim();
    if (clean.length < 6) return;
    await verifyHostPhoneOnBackend(clean, otp);
    const next: MobileHostVerification = {
      ...verification,
      phoneConfirmed: true,
      phoneNumber: clean,
    };
    setVerification(next);
    await saveHostVerification(userKey, next);
    setShowPhoneModal(false);
  };

  const handleVerifyIdentity = async (payload: IdentityVerificationPayload) => {
    await submitHostIdentityVerification({
      docType: payload.method === 'aadhaar' ? 'Aadhaar Card' : payload.docType || 'Government ID',
      legalFirstName: payload.firstName,
      legalLastName: payload.lastName,
      preferredName: payload.preferredName,
      dateOfBirth: payload.dob,
      frontImage: payload.frontImageUri,
      backImage: payload.backImageUri,
    });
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
              coverUrl: resolveMobileMediaUrl(
                item.photos?.find((p: any) => typeof p === 'object' && p?.isCover)?.url ||
                  (typeof item.photos?.[0] === 'string' ? item.photos[0] : item.photos?.[0]?.url),
              ),
              rawItem: item as RemoteHostListing | null,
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
                rawItem: null as RemoteHostListing | null,
              },
            ]
        ).map((card) => {
          const isApproved = card.status === 'APPROVED';
          const isRejected = card.status === 'REJECTED';
          const badgeDot = isApproved ? '#10B981' : isRejected ? '#E11D48' : '#F59E0B';
          const badgeLabel = isApproved ? 'Approved • Live' : isRejected ? 'Rejected' : 'Pending review';
          return (
            <TouchableOpacity
              key={card.id}
              activeOpacity={0.88}
              disabled={!card.rawItem}
              onPress={() => {
                if (card.rawItem) {
                  setSelectedListing(card.rawItem);
                }
              }}
              accessibilityRole="button"
              accessibilityLabel={`Open ${card.title}`}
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
                {card.coverUrl && !failedImages[`${card.id}:${card.coverUrl}`] ? (
                  <Image
                    source={{ uri: card.coverUrl }}
                    style={{ width: '100%', height: '100%' }}
                    resizeMode="cover"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [`${card.id}:${card.coverUrl}`]: true }))
                    }
                  />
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
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Steps to Publish & Phone Confirmation Modal (Web Parity) */}
      <StepsToPublishModal
        visible={showPhoneModal}
        onClose={() => setShowPhoneModal(false)}
        listingTitle="Your listing"
        isPhoneConfirmed={verification.phoneConfirmed}
        isIdentityVerified={verification.identityVerified}
        onConfirmPhoneSuccess={handleConfirmPhone}
        onStartIdentityVerification={() => setShowIdentityModal(true)}
      />

      {/* Identity Verification Modal (Web Parity) */}
      <IdentityVerificationModal
        visible={showIdentityModal}
        onClose={() => setShowIdentityModal(false)}
        onSuccess={handleVerifyIdentity}
      />

      {/* Listing Editor Modal */}
      <HostListingEditorModal
        visible={Boolean(selectedListing)}
        listing={selectedListing}
        onClose={() => setSelectedListing(null)}
        onSaved={(updated) => {
          setSelectedListing(updated);
          void loadData();
        }}
      />
    </View>
  );
};
