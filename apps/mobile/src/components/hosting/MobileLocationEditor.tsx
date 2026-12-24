import React, { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/tokens';
import {
  getScenicViewLabel,
  LOCATION_FEATURES_LIST,
  LocationEditorState,
  LocationPanelId,
} from './mobile-location.types';
import {
  MobileAdjustPinPanel,
  MobileLocationAddressPanel,
  MobileLocationFeaturesPanel,
  MobileLocationSharingPanel,
  MobileLocationTextPanel,
  MobileScenicViewsPanel,
} from './MobileLocationPanels';

interface MobileLocationEditorProps {
  location: LocationEditorState;
  amenityIds: string[];
  readOnly?: boolean;
  onRegisterBack?: (fn: (() => boolean) | null) => void;
  onSaveLocation: (patch: Record<string, unknown>) => Promise<boolean>;
}

export const MobileLocationEditor: React.FC<MobileLocationEditorProps> = ({
  location,
  amenityIds,
  readOnly = false,
  onRegisterBack,
  onSaveLocation,
}) => {
  const [selectedPanel, setSelectedPanel] = useState<LocationPanelId | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    onRegisterBack?.(selectedPanel ? () => { setSelectedPanel(null); return true; } : null);
    return () => onRegisterBack?.(null);
  }, [selectedPanel, onRegisterBack]);

  const handleSave = async (patch: Record<string, unknown>) => {
    if (isSaving || readOnly) return;
    setIsSaving(true);
    try {
      const ok = await onSaveLocation(patch);
      if (ok) setSelectedPanel(null);
    } finally {
      setIsSaving(false);
    }
  };

  const activeFeaturesCount = LOCATION_FEATURES_LIST.filter((f) => amenityIds.includes(f.id)).length;

  const rows: Array<{ id: LocationPanelId; title: string; subtitle: string }> = [
    {
      id: 'address',
      title: 'Address',
      subtitle: location.formattedAddress || [location.city, location.state].filter(Boolean).join(', ') || 'Add details',
    },
    {
      id: 'sharing',
      title: 'Location sharing',
      subtitle: location.isPreciseLocation ? "Show listing's specific location" : 'Show approximate location',
    },
    {
      id: 'features',
      title: 'Location features',
      subtitle: activeFeaturesCount > 0 ? `${activeFeaturesCount} ${activeFeaturesCount === 1 ? 'feature' : 'features'} enabled` : 'Add details',
    },
    {
      id: 'neighbourhood',
      title: 'Neighbourhood description',
      subtitle: location.neighbourhoodDescription.trim() || 'Add details',
    },
    {
      id: 'getting-around',
      title: 'Getting around',
      subtitle: location.gettingAroundText.trim() || 'Add details',
    },
    {
      id: 'scenic-views',
      title: 'Scenic views',
      subtitle: location.scenicViews.length > 0 ? location.scenicViews.map(getScenicViewLabel).join(', ') : 'Add details',
    },
  ];

  if (selectedPanel) {
    return (
      <View style={styles.wrap}>
        <View style={styles.subHeader}>
          <TouchableOpacity
            onPress={() => setSelectedPanel(null)}
            accessibilityLabel="Back to location overview"
            style={styles.backBtn}
          >
            <Ionicons name="arrow-back" size={18} color={COLORS.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.subHeaderTitle}>Location</Text>
        </View>

        {selectedPanel === 'address' && (
          <MobileLocationAddressPanel location={location} isSaving={isSaving} readOnly={readOnly} onCancel={() => setSelectedPanel(null)} onSave={handleSave} />
        )}
        {selectedPanel === 'sharing' && (
          <MobileLocationSharingPanel isPrecise={location.isPreciseLocation} isSaving={isSaving} readOnly={readOnly} onCancel={() => setSelectedPanel(null)} onSave={handleSave} />
        )}
        {selectedPanel === 'features' && (
          <MobileLocationFeaturesPanel amenityIds={amenityIds} isSaving={isSaving} readOnly={readOnly} onCancel={() => setSelectedPanel(null)} onSave={handleSave} />
        )}
        {selectedPanel === 'neighbourhood' && (
          <MobileLocationTextPanel
            title="Neighbourhood description"
            placeholder="Share some highlights about the neighbourhood."
            fieldKey="neighbourhoodDescription"
            savedValue={location.neighbourhoodDescription}
            isSaving={isSaving}
            readOnly={readOnly}
            onCancel={() => setSelectedPanel(null)}
            onSave={handleSave}
          />
        )}
        {selectedPanel === 'getting-around' && (
          <MobileLocationTextPanel
            title="Getting around"
            placeholder="Let guests know how they can get around the neighbourhood and what parking is like."
            fieldKey="gettingAroundText"
            savedValue={location.gettingAroundText}
            isSaving={isSaving}
            readOnly={readOnly}
            onCancel={() => setSelectedPanel(null)}
            onSave={handleSave}
          />
        )}
        {selectedPanel === 'scenic-views' && (
          <MobileScenicViewsPanel savedViews={location.scenicViews} isSaving={isSaving} readOnly={readOnly} onCancel={() => setSelectedPanel(null)} onSave={handleSave} />
        )}
        {selectedPanel === 'adjust-pin' && (
          <MobileAdjustPinPanel latitude={location.latitude} longitude={location.longitude} isSaving={isSaving} readOnly={readOnly} onCancel={() => setSelectedPanel(null)} onSave={handleSave} />
        )}
      </View>
    );
  }

  return (
    <View style={styles.wrap}>
      <Text style={styles.pageTitle}>Location</Text>

      <View style={styles.mapCard}>
        <View style={styles.approxCircle}>
          <View style={styles.approxInner}>
            <Ionicons name="home-outline" size={18} color={COLORS.bg} />
          </View>
        </View>
        <TouchableOpacity onPress={() => setSelectedPanel('adjust-pin')} style={styles.adjustBtn}>
          <Text style={styles.adjustBtnText}>Adjust</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        onPress={() =>
          Alert.alert(
            "Verify your listing's location",
            'Location verification photos/videos are submitted during onboarding or admin review and are never shown to guests.',
          )
        }
        style={styles.verifyCard}
      >
        <View style={styles.rowTextWrap}>
          <Text style={styles.rowTitle}>Verify your listing&apos;s location</Text>
          <Text style={styles.rowSub}>Take a few photos or short videos that guests won&apos;t see.</Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color={COLORS.textMuted} />
      </TouchableOpacity>

      <View>
        {rows.map((row, idx) => (
          <TouchableOpacity
            key={row.id}
            onPress={() => setSelectedPanel(row.id)}
            style={[styles.rowBtn, idx > 0 && styles.rowBorder]}
          >
            <View style={styles.rowTextWrap}>
              <Text style={styles.rowTitle}>{row.title}</Text>
              <Text style={styles.rowSub} numberOfLines={2}>
                {row.subtitle}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={COLORS.textMuted} />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: { gap: 14, paddingVertical: 4 },
  pageTitle: { fontSize: 22, fontWeight: '700', color: COLORS.textPrimary },
  subHeader: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  backBtn: { width: 38, height: 38, borderRadius: 19, backgroundColor: COLORS.surface, alignItems: 'center', justifyContent: 'center' },
  subHeaderTitle: { fontSize: 20, fontWeight: '700', color: COLORS.textPrimary },
  mapCard: { height: 160, borderRadius: 16, backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border, alignItems: 'center', justifyContent: 'center', position: 'relative' },
  approxCircle: { width: 88, height: 88, borderRadius: 44, backgroundColor: 'rgba(17,24,39,0.14)', alignItems: 'center', justifyContent: 'center' },
  approxInner: { width: 38, height: 38, borderRadius: 19, backgroundColor: COLORS.textPrimary, alignItems: 'center', justifyContent: 'center' },
  adjustBtn: { position: 'absolute', top: 12, right: 12, paddingHorizontal: 14, paddingVertical: 6, borderRadius: 10, backgroundColor: COLORS.bg, borderWidth: 1, borderColor: COLORS.border },
  adjustBtnText: { fontSize: 12, fontWeight: '600', color: COLORS.textPrimary },
  verifyCard: { borderRadius: 14, borderWidth: 1, borderColor: COLORS.border, backgroundColor: COLORS.bg, paddingHorizontal: 16, paddingVertical: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  rowBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 14, gap: 12 },
  rowBorder: { borderTopWidth: 1, borderTopColor: COLORS.border },
  rowTextWrap: { flex: 1, gap: 3 },
  rowTitle: { fontSize: 14, fontWeight: '600', color: COLORS.textPrimary },
  rowSub: { fontSize: 12, color: COLORS.textMuted, lineHeight: 17 },
});
