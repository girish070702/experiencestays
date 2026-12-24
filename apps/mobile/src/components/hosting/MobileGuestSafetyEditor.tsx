import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/tokens';
import {
  getCategorySummary,
  GuestSafetyCategoryId,
  GuestSafetyState,
  PROPERTY_INFO_ITEMS,
  SAFETY_CONSIDERATIONS_ITEMS,
  SAFETY_DEVICES_ITEMS,
} from './mobile-guest-safety.types';
import { MobileGuestSafetyCategoryPanel } from './MobileGuestSafetyPanels';

interface MobileGuestSafetyEditorProps {
  safety: GuestSafetyState;
  readOnly?: boolean;
  onRegisterBack?: (fn: (() => boolean) | null) => void;
  onSaveSafety: (patch: Partial<GuestSafetyState>) => Promise<boolean>;
}

export const MobileGuestSafetyEditor: React.FC<MobileGuestSafetyEditorProps> = ({
  safety,
  readOnly,
  onRegisterBack,
  onSaveSafety,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<GuestSafetyCategoryId | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!onRegisterBack) return;
    if (selectedCategory) {
      onRegisterBack(() => {
        setSelectedCategory(null);
        return true;
      });
    } else {
      onRegisterBack(null);
    }
    return () => onRegisterBack(null);
  }, [selectedCategory, onRegisterBack]);

  const categories: Array<{ id: GuestSafetyCategoryId; title: string; subtitle: string }> = [
    {
      id: 'considerations',
      title: 'Safety considerations',
      subtitle: getCategorySummary(SAFETY_CONSIDERATIONS_ITEMS, safety),
    },
    {
      id: 'devices',
      title: 'Safety devices',
      subtitle: getCategorySummary(SAFETY_DEVICES_ITEMS, safety),
    },
    {
      id: 'property-info',
      title: 'Property info',
      subtitle: getCategorySummary(PROPERTY_INFO_ITEMS, safety),
    },
  ];

  const handleSave = async (patch: Partial<GuestSafetyState>) => {
    if (isSaving) return;
    setIsSaving(true);
    try {
      const ok = await onSaveSafety(patch);
      if (ok) setSelectedCategory(null);
    } finally {
      setIsSaving(false);
    }
  };

  if (selectedCategory) {
    const activeTitle =
      categories.find((c) => c.id === selectedCategory)?.title ?? 'Guest safety';
    return (
      <MobileGuestSafetyCategoryPanel
        title={activeTitle}
        category={selectedCategory}
        savedState={safety}
        isSaving={isSaving}
        readOnly={readOnly}
        onCancel={() => setSelectedCategory(null)}
        onSave={handleSave}
      />
    );
  }

  return (
    <View style={styles.root}>
      <Text style={styles.title}>Guest safety</Text>
      <Text style={styles.subtitle}>
        The safety details you share will appear on your listing, along with information like your
        House Rules.
      </Text>

      <View style={styles.list}>
        {categories.map((cat, idx) => (
          <TouchableOpacity
            key={cat.id}
            activeOpacity={0.75}
            onPress={() => setSelectedCategory(cat.id)}
            style={[styles.row, idx < categories.length - 1 && styles.rowBorder]}
          >
            <View style={{ flex: 1, paddingRight: 12 }}>
              <Text style={styles.rowTitle}>{cat.title}</Text>
              <Text style={styles.rowSub} numberOfLines={2}>
                {cat.subtitle}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#6B7280" />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { paddingHorizontal: 18, paddingTop: 8, paddingBottom: 24 },
  title: { fontSize: 24, fontWeight: '700', color: COLORS.textPrimary },
  subtitle: { fontSize: 13, color: COLORS.textMuted, marginTop: 6, marginBottom: 18, lineHeight: 19 },
  list: { borderRadius: 16, borderWidth: 1, borderColor: '#E5E7EB', backgroundColor: '#FFFFFF' },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16 },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  rowTitle: { fontSize: 15, fontWeight: '600', color: COLORS.textPrimary },
  rowSub: { fontSize: 12, color: COLORS.textMuted, marginTop: 4, lineHeight: 17 },
  sumCard: { backgroundColor: '#FFFFFF', borderRadius: 16, borderWidth: 1, borderColor: '#E5E7EB', padding: 16, gap: 8 },
  sumTitle: { fontSize: 15, fontWeight: '700', color: COLORS.textPrimary },
  sumRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  sumSub: { fontSize: 13, color: COLORS.textMuted, flex: 1 },
});

export const GuestSafetySummaryCard: React.FC<{ safety: GuestSafetyState; onPress: () => void }> = ({
  safety,
  onPress,
}) => {
  const coLabel =
    safety.hasCarbonMonoxideAlarm === true ? 'Carbon monoxide alarm'
      : safety.hasCarbonMonoxideAlarm === false ? 'No carbon monoxide alarm'
        : 'Carbon monoxide alarm not reported';
  const smokeLabel =
    safety.hasSmokeAlarm === true ? 'Smoke alarm'
      : safety.hasSmokeAlarm === false ? 'No smoke alarm'
        : 'Smoke alarm not reported';
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={styles.sumCard}>
      <Text style={styles.sumTitle}>Guest safety</Text>
      <View style={styles.sumRow}>
        <Ionicons name={safety.hasCarbonMonoxideAlarm === true ? 'notifications-outline' : 'notifications-off-outline'} size={15} color="#4B5563" />
        <Text style={styles.sumSub} numberOfLines={1}>{coLabel}</Text>
      </View>
      <View style={styles.sumRow}>
        <Ionicons name={safety.hasSmokeAlarm === true ? 'notifications-outline' : 'notifications-off-outline'} size={15} color="#4B5563" />
        <Text style={styles.sumSub} numberOfLines={1}>{smokeLabel}</Text>
      </View>
      {safety.hasExteriorCameras === true && (
        <View style={styles.sumRow}>
          <Ionicons name="videocam-outline" size={15} color="#4B5563" />
          <Text style={styles.sumSub} numberOfLines={1}>Exterior security camera present</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};
