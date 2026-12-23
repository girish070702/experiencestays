import React, { useCallback, useEffect, useState } from 'react';
import {
  Image,
  RefreshControl,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { fetchPublicExploreListings, RemoteHostListing, resolveMobileMediaUrl } from '../services/host-api';
import { ExperienceStaysLoader } from '../components/ExperienceStaysLoader';
import { MobileListingDetailModal } from '../components/explore/MobileListingDetailModal';
import { COLORS } from '../theme/tokens';

const EXPLORE_CATEGORIES = ['All', 'House', 'Apartment', 'Villa', 'Cabin', 'Hotel', 'Tent', 'Farm'];

export const ExploreScreen: React.FC = () => {
  const [listings, setListings] = useState<RemoteHostListing[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [activeListing, setActiveListing] = useState<RemoteHostListing | null>(null);

  const loadListings = useCallback(async (showSpinner = true) => {
    if (showSpinner) setIsLoading(true);
    setErrorMsg(null);
    try {
      const data = await fetchPublicExploreListings(selectedCategory, searchQuery);
      setListings(data);
    } catch (err: any) {
      setErrorMsg(err?.message || 'Unable to load stays right now.');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, [selectedCategory, searchQuery]);

  useEffect(() => {
    const t = setTimeout(() => {
      loadListings(true);
    }, 180);
    return () => clearTimeout(t);
  }, [loadListings]);

  return (
    <View style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      {/* Search Bar */}
      <View style={{ paddingHorizontal: 18, paddingTop: 14, paddingBottom: 10 }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: '#FFFFFF',
            borderRadius: 28,
            borderWidth: 1,
            borderColor: '#E5E7EB',
            paddingHorizontal: 16,
            minHeight: 48,
            gap: 10,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.05,
            shadowRadius: 8,
            elevation: 2,
          }}
        >
          <Ionicons name="search" size={18} color={COLORS.textPrimary} />
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search destination, stay, or category"
            placeholderTextColor="#717171"
            style={{ flex: 1, fontSize: 14, color: COLORS.textPrimary }}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')} hitSlop={8}>
              <Ionicons name="close-circle" size={18} color="#A3A3A3" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Category Pills */}
      <View style={{ borderBottomWidth: 1, borderBottomColor: '#EBEBEB' }}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 18, paddingVertical: 10, gap: 8 }}
        >
          {EXPLORE_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <TouchableOpacity
                key={cat}
                onPress={() => setSelectedCategory(cat)}
                style={{
                  paddingHorizontal: 16,
                  paddingVertical: 8,
                  borderRadius: 20,
                  backgroundColor: active ? '#222222' : '#F5F5F5',
                }}
              >
                <Text style={{ fontSize: 13, fontWeight: '600', color: active ? '#FFFFFF' : '#525252' }}>
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {isLoading ? (
        <ExperienceStaysLoader size="xl" fullScreen text="Finding approved stays..." />
      ) : (
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 18, paddingBottom: 28, gap: 22 }}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={() => {
                setIsRefreshing(true);
                loadListings(false);
              }}
            />
          }
          showsVerticalScrollIndicator={false}
        >
          {errorMsg ? (
            <View style={{ alignItems: 'center', paddingVertical: 48 }}>
              <Ionicons name="cloud-offline-outline" size={40} color="#9CA3AF" />
              <Text style={{ fontSize: 15, fontWeight: '600', color: COLORS.textPrimary, marginTop: 10 }}>
                {errorMsg}
              </Text>
              <TouchableOpacity
                onPress={() => loadListings(true)}
                style={{ marginTop: 14, paddingHorizontal: 20, paddingVertical: 10, borderRadius: 12, backgroundColor: '#222222' }}
              >
                <Text style={{ color: '#FFFFFF', fontSize: 13, fontWeight: '600' }}>Retry</Text>
              </TouchableOpacity>
            </View>
          ) : listings.length === 0 ? (
            <View style={{ alignItems: 'center', paddingVertical: 56 }}>
              <Ionicons name="home-outline" size={42} color="#9CA3AF" />
              <Text style={{ fontSize: 17, fontWeight: '700', color: COLORS.textPrimary, marginTop: 12 }}>
                No approved stays yet
              </Text>
              <Text style={{ fontSize: 13, color: '#717171', textAlign: 'center', marginTop: 6, maxWidth: 260 }}>
                Once an admin approves a host listing, it will appear right here for guests to explore.
              </Text>
            </View>
          ) : (
            listings.map((item) => {
              const rawCover =
                item.photos?.find((p: any) => typeof p === 'object' && p?.isCover)?.url ||
                (typeof item.photos?.[0] === 'string' ? item.photos[0] : item.photos?.[0]?.url) ||
                Object.values(item.photoTour || {}).flat().find((u) => typeof u === 'string' && u.trim());
              const cover = resolveMobileMediaUrl(rawCover);
              const priceRupees = Math.round(item.basePriceRupees || (item.basePricePaise || 0) / 100);
              return (
                <TouchableOpacity
                  key={item.id}
                  activeOpacity={0.9}
                  onPress={() => setActiveListing(item)}
                  style={{ borderRadius: 20, backgroundColor: '#FFFFFF' }}
                >
                  <View style={{ height: 230, borderRadius: 18, overflow: 'hidden', backgroundColor: '#F3F4F6' }}>
                    {cover ? (
                      <Image source={{ uri: cover }} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
                    ) : (
                      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                        <Ionicons name="image-outline" size={36} color="#9CA3AF" />
                      </View>
                    )}
                    <View
                      style={{
                        position: 'absolute',
                        top: 12,
                        left: 12,
                        backgroundColor: 'rgba(255,255,255,0.94)',
                        paddingHorizontal: 10,
                        paddingVertical: 5,
                        borderRadius: 14,
                      }}
                    >
                      <Text style={{ fontSize: 11, fontWeight: '700', color: '#222222' }}>{item.category}</Text>
                    </View>
                  </View>

                  <View style={{ paddingTop: 10 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Text style={{ fontSize: 16, fontWeight: '700', color: COLORS.textPrimary, flex: 1 }} numberOfLines={1}>
                        {item.city}, {item.state}
                      </Text>
                      <Text style={{ fontSize: 12, color: '#717171', marginLeft: 8 }}>
                        {item.guestCapacity} guests
                      </Text>
                    </View>
                    <Text style={{ fontSize: 14, color: '#717171', marginTop: 2 }} numberOfLines={1}>
                      {item.propertyTitle}
                    </Text>
                    <Text style={{ fontSize: 15, fontWeight: '700', color: COLORS.textPrimary, marginTop: 4 }}>
                      ₹{priceRupees.toLocaleString('en-IN')}{' '}
                      <Text style={{ fontWeight: '400', color: '#717171', fontSize: 13 }}>night</Text>
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })
          )}
        </ScrollView>
      )}

      <MobileListingDetailModal listing={activeListing} onClose={() => setActiveListing(null)} />
    </View>
  );
};
