import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MobileUser } from '../../services/auth-api';
import { MobileCreatedListing } from '../../services/host-api';
import { COLORS } from '../../theme/tokens';

interface ProfileHubViewProps {
  user: MobileUser;
  userInitial: string;
  displayName: string;
  savedListing: MobileCreatedListing | null;
  onOpenUnderDev: (featureName: string) => void;
  onOpenViewProfile: () => void;
  onOpenBecomeHost: () => void;
  onOpenHostListings: () => void;
  onOpenPrivacy: () => void;
  onLogout: () => Promise<void>;
  onOpenDeleteAccount: () => void;
}

export const ProfileHubView: React.FC<ProfileHubViewProps> = ({
  user,
  userInitial,
  displayName,
  savedListing,
  onOpenUnderDev,
  onOpenViewProfile,
  onOpenBecomeHost,
  onOpenHostListings,
  onOpenPrivacy,
  onLogout,
  onOpenDeleteAccount,
}) => {
  return (
    <>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 18, paddingBottom: 96 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header: Profile + Bell */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 18,
          }}
        >
          <Text style={{ fontSize: 30, fontWeight: '700', color: COLORS.textPrimary, letterSpacing: -0.5 }}>
            Profile
          </Text>
          <TouchableOpacity
            onPress={() => onOpenUnderDev('Notifications')}
            activeOpacity={0.8}
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: '#F5F5F5',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons name="notifications-outline" size={20} color={COLORS.textPrimary} />
          </TouchableOpacity>
        </View>

        {/* Big Profile Card */}
        <TouchableOpacity
          onPress={onOpenViewProfile}
          activeOpacity={0.88}
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 24,
            paddingVertical: 26,
            paddingHorizontal: 20,
            alignItems: 'center',
            marginBottom: 16,
            borderWidth: 1,
            borderColor: '#F0F0F0',
            shadowColor: '#000',
            shadowOpacity: 0.08,
            shadowRadius: 14,
            shadowOffset: { width: 0, height: 4 },
            elevation: 4,
          }}
        >
          <View
            style={{
              width: 92,
              height: 92,
              borderRadius: 46,
              backgroundColor: '#FCE7F3',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 12,
            }}
          >
            <Text style={{ fontSize: 38, fontWeight: '700', color: '#BE123C' }}>
              {userInitial}
            </Text>
          </View>
          <Text style={{ fontSize: 24, fontWeight: '700', color: COLORS.textPrimary }}>
            {displayName}
          </Text>
          <Text style={{ fontSize: 13, color: COLORS.textMuted, marginTop: 2 }}>Guest</Text>
        </TouchableOpacity>

        {/* 2 Side-by-Side Cards: Past trips & Connections */}
        <View style={{ flexDirection: 'row', gap: 12, marginBottom: 16 }}>
          <TouchableOpacity
            onPress={() => onOpenUnderDev('Past trips')}
            activeOpacity={0.85}
            style={{
              flex: 1,
              backgroundColor: '#FFFFFF',
              borderRadius: 20,
              paddingVertical: 18,
              paddingHorizontal: 14,
              alignItems: 'center',
              borderWidth: 1,
              borderColor: '#F0F0F0',
              shadowColor: '#000',
              shadowOpacity: 0.06,
              shadowRadius: 10,
              shadowOffset: { width: 0, height: 3 },
              elevation: 3,
              position: 'relative',
            }}
          >
            <View
              style={{
                position: 'absolute',
                top: 10,
                right: 10,
                backgroundColor: '#3B4C66',
                paddingHorizontal: 8,
                paddingVertical: 2,
                borderRadius: 999,
              }}
            >
              <Text style={{ fontSize: 9, fontWeight: '700', color: '#FFFFFF', letterSpacing: 0.4 }}>
                NEW
              </Text>
            </View>
            <View
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                backgroundColor: '#FDF3EB',
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: 10,
                marginBottom: 10,
              }}
            >
              <Ionicons name="briefcase-outline" size={28} color="#9A5B32" />
            </View>
            <Text style={{ fontSize: 15, fontWeight: '600', color: COLORS.textPrimary }}>
              Past trips
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => onOpenUnderDev('Connections')}
            activeOpacity={0.85}
            style={{
              flex: 1,
              backgroundColor: '#FFFFFF',
              borderRadius: 20,
              paddingVertical: 18,
              paddingHorizontal: 14,
              alignItems: 'center',
              borderWidth: 1,
              borderColor: '#F0F0F0',
              shadowColor: '#000',
              shadowOpacity: 0.06,
              shadowRadius: 10,
              shadowOffset: { width: 0, height: 3 },
              elevation: 3,
              position: 'relative',
            }}
          >
            <View
              style={{
                position: 'absolute',
                top: 10,
                right: 10,
                backgroundColor: '#3B4C66',
                paddingHorizontal: 8,
                paddingVertical: 2,
                borderRadius: 999,
              }}
            >
              <Text style={{ fontSize: 9, fontWeight: '700', color: '#FFFFFF', letterSpacing: 0.4 }}>
                NEW
              </Text>
            </View>
            <View
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                backgroundColor: '#EEF6FF',
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: 10,
                marginBottom: 10,
              }}
            >
              <Ionicons name="people-outline" size={28} color="#2563EB" />
            </View>
            <Text style={{ fontSize: 15, fontWeight: '600', color: COLORS.textPrimary }}>
              Connections
            </Text>
          </TouchableOpacity>
        </View>

        {/* Become a host Card */}
        <TouchableOpacity
          onPress={onOpenBecomeHost}
          activeOpacity={0.88}
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 20,
            padding: 18,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 16,
            marginBottom: 22,
            borderWidth: 1,
            borderColor: '#F0F0F0',
            shadowColor: '#000',
            shadowOpacity: 0.06,
            shadowRadius: 10,
            shadowOffset: { width: 0, height: 3 },
            elevation: 3,
          }}
        >
          <View
            style={{
              width: 54,
              height: 54,
              borderRadius: 16,
              backgroundColor: '#FFF1F2',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons name="home-outline" size={26} color="#E51D53" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 16, fontWeight: '700', color: COLORS.textPrimary }}>
              Become a host
            </Text>
            <Text style={{ fontSize: 13, lineHeight: 18, color: COLORS.textMuted, marginTop: 3 }}>
              It&apos;s easy to start hosting and earn extra income.
            </Text>
          </View>
        </TouchableOpacity>

        {/* Menu List Group 1 */}
        {(
          [
            { label: 'Account settings', icon: 'settings-outline', action: () => onOpenUnderDev('Account settings') },
            { label: 'Get help', icon: 'help-circle-outline', action: () => onOpenUnderDev('Get help') },
            { label: 'View profile', icon: 'person-outline', action: onOpenViewProfile },
            { label: 'Privacy', icon: 'hand-left-outline', action: onOpenPrivacy },
          ] as const
        ).map((item) => (
          <TouchableOpacity
            key={item.label}
            onPress={item.action}
            activeOpacity={0.7}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingVertical: 15,
              minHeight: 52,
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
              <Ionicons name={item.icon} size={22} color={COLORS.textPrimary} />
              <Text style={{ fontSize: 16, color: COLORS.textPrimary, fontWeight: '400' }}>
                {item.label}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={COLORS.textSecondary} />
          </TouchableOpacity>
        ))}

        <View style={{ height: 1, backgroundColor: '#EBEBEB', marginVertical: 10 }} />

        {/* Menu List Group 2 */}
        {(
          [
            { label: 'Refer a host', icon: 'people-circle-outline', action: () => onOpenUnderDev('Refer a host') },
            { label: 'Find a co-host', icon: 'person-add-outline', action: () => onOpenUnderDev('Find a co-host') },
            { label: 'Refer an experience', icon: 'compass-outline', action: () => onOpenUnderDev('Refer an experience') },
            { label: 'Legal', icon: 'book-outline', action: () => onOpenUnderDev('Legal') },
          ] as const
        ).map((item) => (
          <TouchableOpacity
            key={item.label}
            onPress={item.action}
            activeOpacity={0.7}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingVertical: 15,
              minHeight: 52,
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
              <Ionicons name={item.icon} size={22} color={COLORS.textPrimary} />
              <Text style={{ fontSize: 16, color: COLORS.textPrimary, fontWeight: '400' }}>
                {item.label}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={COLORS.textSecondary} />
          </TouchableOpacity>
        ))}

        {/* Log out row */}
        <TouchableOpacity
          onPress={onLogout}
          activeOpacity={0.7}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 14,
            paddingVertical: 15,
            minHeight: 52,
          }}
        >
          <Ionicons name="log-out-outline" size={22} color={COLORS.textPrimary} />
          <Text style={{ fontSize: 16, color: COLORS.textPrimary, fontWeight: '400' }}>
            Log out
          </Text>
        </TouchableOpacity>

        {/* Delete account row */}
        <TouchableOpacity onPress={onOpenDeleteAccount} activeOpacity={0.7} style={{ flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 15, minHeight: 52 }}>
          <Ionicons name="trash-outline" size={22} color="#C13515" />
          <Text style={{ fontSize: 16, color: '#C13515', fontWeight: '500' }}>Delete account</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Floating "Switch to hosting" Pill (Only shown after 1st listing) */}
      {(Boolean(savedListing) || user.roles?.includes('HOST')) && (
        <View
          pointerEvents="box-none"
          style={{
            position: 'absolute',
            bottom: 16,
            left: 0,
            right: 0,
            alignItems: 'center',
          }}
        >
          <TouchableOpacity
            onPress={() => {
              if (savedListing) {
                onOpenHostListings();
              } else {
                onOpenBecomeHost();
              }
            }}
            activeOpacity={0.9}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 8,
              backgroundColor: '#222222',
              paddingHorizontal: 20,
              paddingVertical: 12,
              borderRadius: 999,
              shadowColor: '#000',
              shadowOpacity: 0.22,
              shadowRadius: 8,
              shadowOffset: { width: 0, height: 4 },
              elevation: 6,
            }}
          >
            <Ionicons name="swap-horizontal" size={16} color="#FFFFFF" />
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#FFFFFF' }}>
              Switch to hosting
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </>
  );
};
