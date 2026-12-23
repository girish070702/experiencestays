import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/tokens';
import {
  AvailabilityPanelId,
  AvailabilitySettings,
  getAdvanceNoticeLabel,
} from './mobile-availability.types';
import {
  AdvanceNoticePanel,
  MaximumNightsPanel,
  MinimumNightsPanel,
  SameDayCutoffPanel,
} from './MobileAvailabilityPanels';

interface MobileAvailabilityEditorProps {
  settings: AvailabilitySettings;
  readOnly?: boolean;
  onSaveAvailability: (patch: Partial<AvailabilitySettings>) => Promise<boolean>;
}

export const MobileAvailabilityEditor: React.FC<MobileAvailabilityEditorProps> = ({
  settings,
  readOnly = false,
  onSaveAvailability,
}) => {
  const [selectedPanel, setSelectedPanel] = useState<AvailabilityPanelId | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async (patch: Partial<AvailabilitySettings>) => {
    if (readOnly || isSaving) return;
    setIsSaving(true);
    try {
      const ok = await onSaveAvailability(patch);
      if (ok) setSelectedPanel(null);
    } finally {
      setIsSaving(false);
    }
  };

  if (selectedPanel) {
    return (
      <View style={styles.container}>
        <TouchableOpacity onPress={() => setSelectedPanel(null)} style={styles.backPill}>
          <Ionicons name="arrow-back" size={16} color={COLORS.textPrimary} />
          <Text style={styles.backText}>All availability settings</Text>
        </TouchableOpacity>
        {selectedPanel === 'min-nights' && (
          <MinimumNightsPanel settings={settings} isSaving={isSaving} readOnly={readOnly} onCancel={() => setSelectedPanel(null)} onSave={handleSave} />
        )}
        {selectedPanel === 'max-nights' && (
          <MaximumNightsPanel settings={settings} isSaving={isSaving} readOnly={readOnly} onCancel={() => setSelectedPanel(null)} onSave={handleSave} />
        )}
        {selectedPanel === 'advance-notice' && (
          <AdvanceNoticePanel settings={settings} isSaving={isSaving} readOnly={readOnly} onCancel={() => setSelectedPanel(null)} onSave={handleSave} />
        )}
        {selectedPanel === 'same-day-cutoff' && (
          <SameDayCutoffPanel settings={settings} isSaving={isSaving} readOnly={readOnly} onCancel={() => setSelectedPanel(null)} onSave={handleSave} />
        )}
      </View>
    );
  }

  const cards: Array<{ id: AvailabilityPanelId; title: string; value: string }> = [
    { id: 'min-nights', title: 'Minimum nights', value: String(settings.minNights) },
    { id: 'max-nights', title: 'Maximum nights', value: String(settings.maxNights) },
    { id: 'advance-notice', title: 'Advance notice', value: getAdvanceNoticeLabel(settings.advanceNotice) },
    { id: 'same-day-cutoff', title: 'Same-day advance notice', value: settings.sameDayCutoffTime },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Availability</Text>
      <Text style={styles.subtext}>
        These settings apply to all nights, unless you customise them by date.
      </Text>
      <View style={{ gap: 10, marginTop: 6 }}>
        {cards.map((card) => (
          <TouchableOpacity
            key={card.id}
            onPress={() => setSelectedPanel(card.id)}
            activeOpacity={0.85}
            style={styles.card}
          >
            <Text style={styles.cardTitle}>{card.title}</Text>
            <Text style={styles.cardVal}>{card.value}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { gap: 10 },
  heading: { fontSize: 22, fontWeight: '700', color: COLORS.textPrimary },
  subtext: { fontSize: 13, color: '#6B7280', lineHeight: 18 },
  backPill: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', paddingVertical: 4 },
  backText: { fontSize: 13, fontWeight: '600', color: COLORS.textPrimary },
  card: { borderRadius: 18, borderWidth: 1, borderColor: '#E5E7EB', backgroundColor: '#FFFFFF', padding: 16, gap: 4 },
  cardTitle: { fontSize: 12, fontWeight: '500', color: '#6B7280' },
  cardVal: { fontSize: 18, fontWeight: '700', color: COLORS.textPrimary },
});
