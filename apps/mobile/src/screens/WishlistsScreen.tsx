import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MobileUser } from '../services/auth-api';
import { RemoteHostListing, resolveMobileMediaUrl } from '../services/host-api';
import { SafePhoto } from '../components/hosting/MobilePhotoTourModals';
import { fetchMobileWishlist, toggleMobileWishlistItem } from '../services/wishlist-api';
import { MobileListingDetailModal } from '../components/explore/MobileListingDetailModal';
import { COLORS } from '../theme/tokens';

interface WishlistsScreenProps {
  user: MobileUser | null;
  onRequireAuth: () => void;
  onGoExplore: () => void;
}

export const WishlistsScreen: React.FC<WishlistsScreenProps> = ({
  user,
  onRequireAuth,
  onGoExplore,
}) => {
  const [items, setItems] = useState<RemoteHostListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedListing, setSelectedListing] = useState<RemoteHostListing | null>(null);

  const loadWishlist = useCallback(async () => {
    if (!user) {
      setItems([]);
      setLoading(false);
      return;
    }
    try {
      const data = await fetchMobileWishlist();
      setItems(data);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [user]);

  useEffect(() => {
    setLoading(true);
    void loadWishlist();
  }, [loadWishlist]);

  const handleRemove = async (listingId: string) => {
    try {
      const res = await toggleMobileWishlistItem(listingId);
      if (!res.saved) {
        setItems((prev) => prev.filter((item) => item.id !== listingId));
      }
    } catch {
      // ignore
    }
  };

  if (!user) {
    return (
      <View style={styles.emptyWrap}>
        <Ionicons name="heart-outline" size={44} color={COLORS.textMuted} />
        <Text style={styles.title}>Log in to view your wishlists</Text>
        <Text style={styles.sub}>Save stays you love and find them here anytime.</Text>
        <TouchableOpacity onPress={onRequireAuth} style={styles.primaryBtn}>
          <Text style={styles.primaryBtnText}>Log in or sign up</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Wishlists</Text>
      </View>

      {loading ? (
        <View style={styles.centerBox}>
          <ActivityIndicator size="large" color={COLORS.brand} />
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => {
                setRefreshing(true);
                void loadWishlist();
              }}
            />
          }
        >
          {items.length === 0 ? (
            <View style={styles.emptyCard}>
              <Ionicons name="heart-outline" size={38} color={COLORS.textMuted} />
              <Text style={styles.emptyTitle}>No saved stays yet</Text>
              <Text style={styles.sub}>Tap the heart icon on any stay to save it here.</Text>
              <TouchableOpacity onPress={onGoExplore} style={styles.outlineBtn}>
                <Text style={styles.outlineBtnText}>Explore stays</Text>
              </TouchableOpacity>
            </View>
          ) : (
            items.map((item) => {
              const photos = Array.isArray(item.photos) ? item.photos : [];
              const firstEntry = photos[0];
              const coverRaw =
                photos.find((p) => typeof p === 'object' && p?.isCover)?.url ||
                (typeof firstEntry === 'string' ? firstEntry : firstEntry?.url) ||
                Object.values(item.photoTour || {}).flat().find((u) => typeof u === 'string' && u.trim());
              const coverUrl = resolveMobileMediaUrl(coverRaw);
              const price = Math.round(item.basePriceRupees || (item.basePricePaise || 0) / 100);
              return (
                <TouchableOpacity
                  key={item.id}
                  activeOpacity={0.88}
                  onPress={() => setSelectedListing(item)}
                  style={styles.card}
                >
                  <View style={styles.imgWrap}>
                    <SafePhoto uri={coverUrl} style={styles.img} iconSize={32} />
                    <TouchableOpacity
                      onPress={() => void handleRemove(item.id)}
                      style={styles.heartBtn}
                      accessibilityLabel="Remove from wishlist"
                    >
                      <Ionicons name="heart" size={20} color="#FF385C" />
                    </TouchableOpacity>
                  </View>
                  <View style={styles.cardBody}>
                    <Text style={styles.cardTitle} numberOfLines={1}>{item.propertyTitle}</Text>
                    <Text style={styles.cardSub} numberOfLines={1}>
                      {item.city}, {item.state}
                    </Text>
                    <Text style={styles.cardPrice}>₹{price.toLocaleString('en-IN')} night</Text>
                  </View>
                </TouchableOpacity>
              );
            })
          )}
        </ScrollView>
      )}

      <MobileListingDetailModal
        listing={selectedListing}
        onClose={() => {
          setSelectedListing(null);
          void loadWishlist();
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#EBEBEB' },
  headerTitle: { fontSize: 24, fontWeight: '700', color: COLORS.textPrimary },
  centerBox: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyWrap: { flex: 1, padding: 28, justifyContent: 'center', alignItems: 'center', gap: 10 },
  title: { fontSize: 20, fontWeight: '700', color: COLORS.textPrimary, textAlign: 'center' },
  sub: { fontSize: 14, color: COLORS.textMuted, textAlign: 'center' },
  primaryBtn: { marginTop: 8, backgroundColor: '#E51D53', paddingHorizontal: 24, paddingVertical: 13, borderRadius: 12 },
  primaryBtnText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  listContent: { padding: 18, gap: 16 },
  emptyCard: { marginTop: 40, padding: 28, borderRadius: 18, borderWidth: 1, borderStyle: 'dashed', borderColor: '#D1D5DB', alignItems: 'center', gap: 10 },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: COLORS.textPrimary },
  outlineBtn: { marginTop: 6, borderWidth: 1, borderColor: COLORS.textPrimary, paddingHorizontal: 20, paddingVertical: 10, borderRadius: 10 },
  outlineBtnText: { fontSize: 13, fontWeight: '600', color: COLORS.textPrimary },
  card: { borderRadius: 20, borderWidth: 1, borderColor: '#E5E7EB', overflow: 'hidden', backgroundColor: '#FFFFFF' },
  imgWrap: { height: 190, backgroundColor: '#F3F4F6', position: 'relative' },
  img: { width: '100%', height: '100%' },
  imgFallback: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  heartBtn: { position: 'absolute', top: 12, right: 12, width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.92)', alignItems: 'center', justifyContent: 'center' },
  cardBody: { padding: 14, gap: 3 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: COLORS.textPrimary },
  cardSub: { fontSize: 13, color: COLORS.textMuted },
  cardPrice: { fontSize: 14, fontWeight: '700', color: COLORS.textPrimary, marginTop: 4 },
});
