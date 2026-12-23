import React, { useEffect, useRef, useState } from 'react';
import {
  Modal,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafePhoto } from '../hosting/MobilePhotoTourModals';

export interface MobileLightboxItem {
  url: string;
  spaceLabel?: string;
}

interface MobilePhotoLightboxProps {
  visible: boolean;
  items: MobileLightboxItem[];
  initialIndex: number;
  onClose: () => void;
}

export const MobilePhotoLightbox: React.FC<MobilePhotoLightboxProps> = ({
  visible,
  items,
  initialIndex,
  onClose,
}) => {
  const { width, height } = useWindowDimensions();
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const [activeIndex, setActiveIndex] = useState(initialIndex);

  useEffect(() => {
    if (!visible) return;
    const clamped = Math.max(0, Math.min(initialIndex, Math.max(0, items.length - 1)));
    setActiveIndex(clamped);
    const timer = setTimeout(() => {
      scrollRef.current?.scrollTo({ x: clamped * width, animated: false });
    }, 20);
    return () => clearTimeout(timer);
  }, [visible, initialIndex, items.length, width]);

  if (!visible || items.length === 0) return null;

  const current = items[activeIndex] || items[0];

  return (
    <Modal visible={visible} animationType="fade" onRequestClose={onClose}>
      <SafeAreaView style={styles.root}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={onClose}
            style={styles.closeBtn}
            accessibilityLabel="Close photo viewer"
          >
            <Ionicons name="close" size={22} color="#FFFFFF" />
          </TouchableOpacity>
          <View style={styles.counterWrap}>
            <Text style={styles.counterText}>
              {activeIndex + 1} / {items.length}
            </Text>
            {!!current?.spaceLabel && (
              <Text style={styles.spaceText} numberOfLines={1}>
                {current.spaceLabel}
              </Text>
            )}
          </View>
          <View style={{ width: 44 }} />
        </View>

        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={(e) => {
            const idx = Math.round(e.nativeEvent.contentOffset.x / Math.max(1, width));
            setActiveIndex(Math.max(0, Math.min(idx, items.length - 1)));
          }}
        >
          {items.map((item, idx) => (
            <View
              key={`${item.url}-${idx}`}
              style={[styles.slide, { width, height: Math.max(300, height - 120) }]}
            >
              <SafePhoto
                uri={item.url}
                style={{ width, height: Math.max(280, height - 140), backgroundColor: '#000000' }}
                iconSize={40}
                resizeMode="contain"
              />
            </View>
          ))}
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#000000' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  closeBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterWrap: { alignItems: 'center', flex: 1, paddingHorizontal: 12 },
  counterText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
  spaceText: { color: '#D1D5DB', fontSize: 12, marginTop: 2 },
  slide: { alignItems: 'center', justifyContent: 'center' },
});
