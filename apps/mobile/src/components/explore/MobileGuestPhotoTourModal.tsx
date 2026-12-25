import React, { useMemo, useRef, useState } from 'react';
import {
  Modal,
  SafeAreaView,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { RemoteHostListing, resolveMobileMediaUrl } from '../../services/host-api';
import { COLORS } from '../../theme/tokens';
import { getSpaceLabel } from '../hosting/MobilePhotoTourSection';
import { SafePhoto } from '../hosting/MobilePhotoTourModals';
import { MobileLightboxItem, MobilePhotoLightbox } from './MobilePhotoLightbox';

interface SpaceSection {
  spaceId: string;
  label: string;
  subtitle: string;
  urls: string[];
}

interface MobileGuestPhotoTourModalProps {
  visible: boolean;
  listing: RemoteHostListing;
  onClose: () => void;
}

export function extractMobileListingPhotos(listing: RemoteHostListing): string[] {
  const rawList = Array.isArray(listing.photos) ? listing.photos : [];
  const fromPhotos = rawList
    .map((p) => {
      const raw = typeof p === 'string' ? p : p?.url;
      return resolveMobileMediaUrl(raw);
    })
    .filter((u): u is string => Boolean(u));

  if (fromPhotos.length > 0) return Array.from(new Set(fromPhotos));

  const fromTour = Object.values(listing.photoTour || {})
    .flat()
    .map((u) => resolveMobileMediaUrl(u))
    .filter((u): u is string => Boolean(u));
  return Array.from(new Set(fromTour));
}

export const MobileGuestPhotoTourModal: React.FC<MobileGuestPhotoTourModalProps> = ({
  visible,
  listing,
  onClose,
}) => {
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const sectionY = useRef<Record<string, number>>({});
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const sections: SpaceSection[] = useMemo(() => {
    const out: SpaceSection[] = [];
    const seen = new Set<string>();
    const sleepingMap = (listing.sleepingArrangements || {}) as Record<
      string,
      { beds?: Record<string, number> }
    >;

    for (const [spaceId, rawUrls] of Object.entries(listing.photoTour || {})) {
      if (!Array.isArray(rawUrls)) continue;
      const urls = Array.from(
        new Set(rawUrls.map((u) => resolveMobileMediaUrl(u)).filter((u): u is string => Boolean(u))),
      );
      if (urls.length === 0) continue;
      urls.forEach((u) => seen.add(u));

      const bedsObj = sleepingMap[spaceId]?.beds || {};
      const bedSummary = Object.entries(bedsObj)
        .filter(([, count]) => count > 0)
        .map(([k, count]) => `${count} ${k.replace(/_/g, ' ')}`)
        .join(' · ');

      out.push({
        spaceId,
        label: getSpaceLabel(spaceId),
        subtitle: bedSummary || `${urls.length} ${urls.length === 1 ? 'photo' : 'photos'}`,
        urls,
      });
    }

    const extraUrls = extractMobileListingPhotos(listing).filter((u) => !seen.has(u));
    if (extraUrls.length > 0) {
      out.push({
        spaceId: out.length > 0 ? 'additional' : 'all-photos',
        label: out.length > 0 ? 'Additional photos' : 'All photos',
        subtitle: `${extraUrls.length} ${extraUrls.length === 1 ? 'photo' : 'photos'}`,
        urls: extraUrls,
      });
    }
    return out;
  }, [listing]);

  const lightboxItems: MobileLightboxItem[] = useMemo(
    () => sections.flatMap((s) => s.urls.map((url) => ({ url, spaceLabel: s.label }))),
    [sections],
  );

  const openLightbox = (url: string) => {
    const idx = lightboxItems.findIndex((i) => i.url === url);
    setLightboxIdx(idx >= 0 ? idx : 0);
  };

  const scrollToSection = (spaceId: string) => {
    const y = sectionY.current[spaceId];
    if (typeof y === 'number') {
      scrollRef.current?.scrollTo({ y: Math.max(0, y - 12), animated: true });
    }
  };

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={styles.root}>
        <View style={styles.topBar}>
          <TouchableOpacity
            onPress={onClose}
            style={styles.iconBtn}
            accessibilityLabel="Back to listing"
          >
            <Ionicons name="chevron-back" size={22} color={COLORS.textPrimary} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() =>
              void Share.share({
                message: `${listing.propertyTitle} in ${listing.city}`,
              })
            }
            style={styles.iconBtn}
            accessibilityLabel="Share listing"
          >
            <Ionicons name="share-outline" size={20} color={COLORS.textPrimary} />
          </TouchableOpacity>
        </View>

        <ScrollView ref={scrollRef} showsVerticalScrollIndicator={false}>
          <Text style={styles.pageTitle}>Photo tour</Text>

          {sections.length > 1 && (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.thumbStrip}
            >
              {sections.map((sec) => (
                <TouchableOpacity
                  key={sec.spaceId}
                  activeOpacity={0.85}
                  onPress={() => scrollToSection(sec.spaceId)}
                  style={styles.thumbCard}
                >
                  <SafePhoto uri={sec.urls[0]} style={styles.thumbImg} iconSize={20} />
                  <Text style={styles.thumbLabel} numberOfLines={1}>
                    {sec.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}

          <View style={styles.divider} />

          <View style={styles.sectionsWrap}>
            {sections.map((sec) => (
              <View
                key={sec.spaceId}
                onLayout={(e) => {
                  sectionY.current[sec.spaceId] = e.nativeEvent.layout.y;
                }}
                style={styles.sectionBlock}
              >
                <Text style={styles.sectionTitle}>{sec.label}</Text>
                <Text style={styles.sectionSub}>{sec.subtitle}</Text>

                {sec.urls.length === 1 && (
                  <TouchableOpacity activeOpacity={0.9} onPress={() => openLightbox(sec.urls[0])}>
                    <SafePhoto uri={sec.urls[0]} style={styles.singleImg} />
                  </TouchableOpacity>
                )}

                {sec.urls.length === 2 && (
                  <View style={styles.twoColRow}>
                    {sec.urls.map((url, idx) => (
                      <TouchableOpacity
                        key={`${url}-${idx}`}
                        activeOpacity={0.9}
                        onPress={() => openLightbox(url)}
                        style={styles.halfTile}
                      >
                        <SafePhoto uri={url} style={styles.fillImg} />
                      </TouchableOpacity>
                    ))}
                  </View>
                )}

                {sec.urls.length >= 3 && (
                  <View style={styles.collageWrap}>
                    <View style={styles.collageTop}>
                      <View style={styles.collageLeftCol}>
                        <TouchableOpacity activeOpacity={0.9} onPress={() => openLightbox(sec.urls[0])}>
                          <SafePhoto uri={sec.urls[0]} style={styles.collageSmallImg} />
                        </TouchableOpacity>
                        <TouchableOpacity activeOpacity={0.9} onPress={() => openLightbox(sec.urls[1])}>
                          <SafePhoto uri={sec.urls[1]} style={styles.collageSmallImg} />
                        </TouchableOpacity>
                      </View>
                      <TouchableOpacity
                        activeOpacity={0.9}
                        onPress={() => openLightbox(sec.urls[2])}
                        style={styles.collageRightCol}
                      >
                        <SafePhoto uri={sec.urls[2]} style={styles.fillImg} />
                      </TouchableOpacity>
                    </View>
                    {sec.urls.slice(3).map((url, idx) => (
                      <TouchableOpacity
                        key={`${url}-${idx}`}
                        activeOpacity={0.9}
                        onPress={() => openLightbox(url)}
                      >
                        <SafePhoto uri={url} style={styles.wideBottomImg} />
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>
            ))}
          </View>
        </ScrollView>

        <MobilePhotoLightbox
          visible={lightboxIdx !== null}
          items={lightboxItems}
          initialIndex={lightboxIdx ?? 0}
          onClose={() => setLightboxIdx(null)}
        />
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#FFFFFF' },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F5F5F5',
  },
  pageTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: COLORS.textPrimary,
    paddingHorizontal: 18,
    marginTop: 4,
    marginBottom: 14,
  },
  thumbStrip: { paddingHorizontal: 18, gap: 12, paddingBottom: 16 },
  thumbCard: { width: 112 },
  thumbImg: { width: 112, height: 90, borderRadius: 12, backgroundColor: '#F3F4F6' },
  thumbLabel: { fontSize: 12, fontWeight: '500', color: COLORS.textPrimary, marginTop: 6 },
  divider: { height: 1, backgroundColor: '#EBEBEB', marginHorizontal: 18 },
  sectionsWrap: { paddingHorizontal: 18, paddingVertical: 20, gap: 28 },
  sectionBlock: { gap: 8 },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: COLORS.textPrimary },
  sectionSub: { fontSize: 13, color: COLORS.textMuted, marginBottom: 4 },
  singleImg: { width: '100%', height: 220, borderRadius: 12, backgroundColor: '#F3F4F6' },
  twoColRow: { flexDirection: 'row', gap: 6 },
  halfTile: { flex: 1, height: 170, borderRadius: 10, overflow: 'hidden', backgroundColor: '#F3F4F6' },
  fillImg: { width: '100%', height: '100%', backgroundColor: '#F3F4F6' },
  collageWrap: { gap: 6 },
  collageTop: { flexDirection: 'row', gap: 6, height: 220 },
  collageLeftCol: { flex: 1, gap: 6 },
  collageSmallImg: { width: '100%', height: 107, borderRadius: 8, backgroundColor: '#F3F4F6' },
  collageRightCol: { flex: 1, height: 220, borderRadius: 8, overflow: 'hidden', backgroundColor: '#F3F4F6' },
  wideBottomImg: { width: '100%', height: 160, borderRadius: 8, backgroundColor: '#F3F4F6' },
});
