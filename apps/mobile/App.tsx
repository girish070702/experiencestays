import React, { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { ExperienceStaysLoader } from './src/components/ExperienceStaysLoader';
import {
  ApiError,
  fetchMe,
  loginWithPassword,
  logoutGuest,
  MobileUser,
  registerGuest,
  RegisterGuestPayload,
  requestOtp,
  verifyOtp,
} from './src/services/auth-api';
import { IdentifierScreen } from './src/screens/IdentifierScreen';
import { OtpScreen } from './src/screens/OtpScreen';
import { PasswordLoginScreen } from './src/screens/PasswordLoginScreen';
import { SignupScreen } from './src/screens/SignupScreen';
import { GuestHomeScreen } from './src/screens/GuestHomeScreen';
import { ExploreScreen } from './src/screens/ExploreScreen';
import { WishlistsScreen } from './src/screens/WishlistsScreen';
import { COLORS, sharedStyles } from './src/theme/tokens';

type AppTab = 'EXPLORE' | 'WISHLISTS' | 'TRIPS' | 'MESSAGES' | 'PROFILE';
type AuthStep = 'NONE' | 'IDENTIFIER' | 'OTP' | 'PASSWORD' | 'SIGNUP';

export default function App() {
  const [isBooting, setIsBooting] = useState(true);
  const [activeTab, setActiveTab] = useState<AppTab>('PROFILE');
  const [authStep, setAuthStep] = useState<AuthStep>('IDENTIFIER');
  const [identifier, setIdentifier] = useState('');
  const [devOtp, setDevOtp] = useState<string | null>(null);
  const [user, setUser] = useState<MobileUser | null>(null);
  const [suspendedBanner, setSuspendedBanner] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const me = await fetchMe();
        if (me) {
          setUser(me);
          setAuthStep('NONE');
          setActiveTab('EXPLORE');
          return;
        }
      } catch {
        // Signed out
      } finally {
        setIsBooting(false);
      }
      setAuthStep('IDENTIFIER');
    })();
  }, []);

  const handleContinueWithOtp = async (cleanIdentifier: string) => {
    setSuspendedBanner(null);
    const result = await requestOtp(cleanIdentifier);
    setIdentifier(cleanIdentifier);
    setDevOtp(result.devOtp || null);
    if (result.devOtp) {
      console.log('[Dev] Mobile OTP code:', result.devOtp);
    }
    setAuthStep('OTP');
  };

  const handleVerifyOtp = async (code: string) => {
    try {
      const result = await verifyOtp(identifier, code);
      if (result.exists && result.user) {
        setUser(result.user);
        setDevOtp(null);
        setAuthStep('NONE');
        setActiveTab('PROFILE');
      } else {
        setDevOtp(null);
        setAuthStep('SIGNUP');
      }
    } catch (err) {
      if (err instanceof ApiError && err.errorCode === 'ACCOUNT_SUSPENDED') {
        setSuspendedBanner('This account is currently suspended. Please sign in on the web portal to appeal.');
        setAuthStep('IDENTIFIER');
        return;
      }
      throw err;
    }
  };

  const handlePasswordLogin = async (cleanIdentifier: string, password: string) => {
    try {
      const result = await loginWithPassword(cleanIdentifier, password);
      setUser(result.user);
      setAuthStep('NONE');
      setActiveTab('PROFILE');
    } catch (err) {
      if (err instanceof ApiError && err.errorCode === 'ACCOUNT_SUSPENDED') {
        setSuspendedBanner('This account is currently suspended. Please sign in on the web portal to appeal.');
        setAuthStep('IDENTIFIER');
        return;
      }
      throw err;
    }
  };

  const handleSignup = async (payload: RegisterGuestPayload) => {
    const result = await registerGuest(payload);
    setUser(result.user);
    setAuthStep('NONE');
    setActiveTab('PROFILE');
  };

  const handleRefreshProfile = async () => {
    const me = await fetchMe();
    if (me) {
      setUser(me);
    } else {
      setUser(null);
      setAuthStep('IDENTIFIER');
    }
  };

  const handleLogout = async () => {
    setUser(null);
    setIdentifier('');
    setDevOtp(null);
    setAuthStep('IDENTIFIER');
    setActiveTab('PROFILE');
    void logoutGuest();
  };

  if (isBooting) {
    return (
      <SafeAreaProvider>
        <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.bg, alignItems: 'center', justifyContent: 'center' }}>
          <StatusBar style="dark" />
          <ExperienceStaysLoader size="xl" />
        </SafeAreaView>
      </SafeAreaProvider>
    );
  }

  const isAuthOpen = !user && authStep !== 'NONE';

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.bg }}>
        <StatusBar style="dark" />
        {suspendedBanner && (
          <View
            style={{
              backgroundColor: COLORS.errorBg,
              borderBottomWidth: 1,
              borderBottomColor: COLORS.errorBorder,
              paddingHorizontal: 16,
              paddingVertical: 10,
            }}
          >
            <Text style={{ color: COLORS.errorText, fontSize: 12, fontWeight: '600' }}>
              {suspendedBanner}
            </Text>
          </View>
        )}

        {/* Main Body (Always rendered underneath; no web header or footer) */}
        <View style={{ flex: 1 }}>
          {activeTab === 'EXPLORE' ? (
            <ExploreScreen />
          ) : activeTab === 'WISHLISTS' ? (
            <WishlistsScreen
              user={user}
              onRequireAuth={() => setAuthStep('IDENTIFIER')}
              onGoExplore={() => setActiveTab('EXPLORE')}
            />
          ) : activeTab === 'PROFILE' && user ? (
            <GuestHomeScreen
              user={user}
              onGoExplore={() => setActiveTab('EXPLORE')}
              onLogout={handleLogout}
            />
          ) : (
            <View style={{ flex: 1, padding: 24, justifyContent: 'center' }}>
              <Text style={sharedStyles.brandPill}>Experience Stays • Mobile</Text>
              <Text style={sharedStyles.title}>
                {activeTab === 'TRIPS' && 'Your trips'}
                {activeTab === 'MESSAGES' && 'Messages'}
                {activeTab === 'PROFILE' && 'Log in to your profile'}
              </Text>
              <Text style={sharedStyles.subtitle}>
                {user
                  ? `Signed in as ${user.firstName} ${user.lastName}. Stays discovery and booking screens are coming in the next phase.`
                  : 'Log in or sign up to view your profile, saved stays, and upcoming trips.'}
              </Text>
              {!user && (
                <TouchableOpacity
                  style={[sharedStyles.primaryBtn, { backgroundColor: '#E51D53' }]}
                  onPress={() => setAuthStep('IDENTIFIER')}
                >
                  <Text style={sharedStyles.primaryBtnText}>Log in or sign up</Text>
                </TouchableOpacity>
              )}
            </View>
          )}
        </View>

        {/* Native Mobile Bottom Navigation Bar */}
        <View
          style={{
            flexDirection: 'row',
            borderTopWidth: 1,
            borderTopColor: '#EBEBEB',
            backgroundColor: '#FFFFFF',
            paddingVertical: 8,
            paddingHorizontal: 8,
          }}
        >
          {(
            [
              { key: 'EXPLORE', label: 'Explore', icon: 'search-outline', activeIcon: 'search' },
              { key: 'WISHLISTS', label: 'Wishlists', icon: 'heart-outline', activeIcon: 'heart' },
              { key: 'TRIPS', label: 'Trips', icon: 'airplane-outline', activeIcon: 'airplane' },
              { key: 'MESSAGES', label: 'Messages', icon: 'chatbubble-outline', activeIcon: 'chatbubble' },
              {
                key: 'PROFILE',
                label: user ? 'Profile' : 'Log in',
                icon: 'person-circle-outline',
                activeIcon: 'person-circle',
              },
            ] as const
          ).map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <TouchableOpacity
                key={tab.key}
                onPress={() => {
                  setActiveTab(tab.key);
                  if (tab.key === 'PROFILE' && !user) {
                    setAuthStep('IDENTIFIER');
                  }
                }}
                style={{
                  flex: 1,
                  minHeight: 44,
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 3,
                }}
              >
                <Ionicons
                  name={isActive ? tab.activeIcon : tab.icon}
                  size={22}
                  color={isActive ? '#E51D53' : COLORS.textMuted}
                />
                <Text
                  style={{
                    fontSize: 11,
                    fontWeight: isActive ? '700' : '500',
                    color: isActive ? '#E51D53' : COLORS.textMuted,
                  }}
                >
                  {tab.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Rounded Bottom-Sheet Auth Overlay (Matches Web Mobile Image 1 Exactly) */}
        {isAuthOpen && (
          <View
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.45)',
              justifyContent: 'flex-end',
              zIndex: 50,
            }}
          >
            <View
              style={{
                flex: 1,
                marginTop: 52,
                backgroundColor: '#FFFFFF',
                borderTopLeftRadius: 28,
                borderTopRightRadius: 28,
                overflow: 'hidden',
              }}
            >
              {authStep === 'IDENTIFIER' && (
                <IdentifierScreen
                  initialIdentifier={identifier}
                  onClose={() => {
                    setAuthStep('NONE');
                    setActiveTab('EXPLORE');
                  }}
                  onContinueWithOtp={handleContinueWithOtp}
                />
              )}
              {authStep === 'OTP' && (
                <OtpScreen
                  identifier={identifier}
                  devOtp={devOtp}
                  onBack={() => setAuthStep('IDENTIFIER')}
                  onClose={() => {
                    setAuthStep('NONE');
                    setActiveTab('EXPLORE');
                  }}
                  onVerify={handleVerifyOtp}
                  onResend={() => handleContinueWithOtp(identifier)}
                  onTryAnotherWay={() => setAuthStep('PASSWORD')}
                />
              )}
              {authStep === 'PASSWORD' && (
                <PasswordLoginScreen
                  initialIdentifier={identifier}
                  onBack={() => setAuthStep('OTP')}
                  onLogin={handlePasswordLogin}
                />
              )}
              {authStep === 'SIGNUP' && (
                <SignupScreen
                  verifiedIdentifier={identifier}
                  onBack={() => setAuthStep('IDENTIFIER')}
                  onSignup={handleSignup}
                />
              )}
            </View>
          </View>
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
