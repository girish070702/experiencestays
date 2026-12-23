import React, { useState } from 'react';
import { Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/tokens';

const BED_TYPES = [
  { key: 'single', label: 'Single bed' },
  { key: 'double', label: 'Double bed' },
  { key: 'queen', label: 'Queen bed' },
  { key: 'king', label: 'King bed' },
  { key: 'sofa_bed', label: 'Sofa bed' },
  { key: 'bunk_bed', label: 'Bunk bed' },
  { key: 'floor_mattress', label: 'Floor mattress' },
] as const;

export interface MobileSleepingRoom {
  roomId: string;
  label: string;
  beds: Record<string, number>;
}

function summarizeRoomBeds(beds: Record<string, number> = {}): string {
  const parts = BED_TYPES.filter((b) => (beds[b.key] || 0) > 0).map(
    (b) => `${beds[b.key]} ${b.label}`,
  );
  return parts.length > 0 ? parts.join(', ') : 'Add beds';
}

export function buildMobileSleepingRooms(
  arrangements: Record<string, MobileSleepingRoom>,
  bedroomCount = 1,
): MobileSleepingRoom[] {
  const count = Math.max(1, Math.min(20, Math.round(bedroomCount || 1)));
  const living = arrangements['living-room'] || { roomId: 'living-room', label: 'Living room', beds: {} };
  const rooms: MobileSleepingRoom[] = [living];
  for (let i = 1; i <= count; i += 1) {
    const id = `bedroom-${i}`;
    const saved = arrangements[id] || (i === 1 ? arrangements['bedroom'] : undefined);
    rooms.push({
      roomId: id,
      label: count === 1 ? 'Bedroom' : `Bedroom ${i}`,
      beds: saved?.beds ? { ...saved.beds } : {},
    });
  }
  return rooms;
}

interface MobileSleepingArrangementsSectionProps {
  arrangements: Record<string, MobileSleepingRoom>;
  bedroomCount?: number;
  readOnly?: boolean;
  onChange: (next: Record<string, MobileSleepingRoom>) => void;
}

export const MobileSleepingArrangementsSection: React.FC<
  MobileSleepingArrangementsSectionProps
> = ({ arrangements, bedroomCount = 1, readOnly = false, onChange }) => {
  const [editingRoomId, setEditingRoomId] = useState<string | null>(null);
  const rooms = buildMobileSleepingRooms(arrangements, bedroomCount);

  const editingRoom = rooms.find((r) => r.roomId === editingRoomId) || null;

  const updateBedCount = (roomId: string, label: string, bedKey: string, delta: number) => {
    if (readOnly) return;
    const current = arrangements[roomId] || { roomId, label, beds: {} };
    const nextVal = Math.max(0, Math.min(20, (current.beds?.[bedKey] || 0) + delta));
    const nextBeds = { ...(current.beds || {}), [bedKey]: nextVal };
    if (nextVal === 0) delete nextBeds[bedKey];
    onChange({
      ...arrangements,
      [roomId]: { roomId, label, beds: nextBeds },
    });
  };

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Sleeping arrangements</Text>
      <Text style={styles.subtitle}>Tap a room to configure beds</Text>

      <View style={{ gap: 10, marginTop: 12 }}>
        {rooms.map((room) => (
          <TouchableOpacity
            key={room.roomId}
            onPress={() => setEditingRoomId(room.roomId)}
            style={styles.roomRow}
          >
            <View style={styles.roomIcon}>
              <Ionicons name="bed-outline" size={18} color={COLORS.textPrimary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.roomLabel}>{room.label}</Text>
              <Text style={styles.roomSummary}>{summarizeRoomBeds(room.beds)}</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={COLORS.textMuted} />
          </TouchableOpacity>
        ))}
      </View>

      <Modal
        visible={Boolean(editingRoom)}
        animationType="slide"
        onRequestClose={() => setEditingRoomId(null)}
      >
        <View style={styles.modalRoot}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setEditingRoomId(null)} style={styles.closeBtn}>
              <Ionicons name="close" size={18} color={COLORS.textPrimary} />
            </TouchableOpacity>
            <Text style={styles.modalTitle}>{editingRoom?.label || 'Room beds'}</Text>
            <View style={{ width: 34 }} />
          </View>
          <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
            {editingRoom &&
              BED_TYPES.map((bed) => {
                const count = editingRoom.beds?.[bed.key] || 0;
                return (
                  <View key={bed.key} style={styles.bedRow}>
                    <Text style={styles.bedLabel}>{bed.label}</Text>
                    <View style={styles.counterRow}>
                      <TouchableOpacity
                        disabled={readOnly || count <= 0}
                        onPress={() =>
                          updateBedCount(editingRoom.roomId, editingRoom.label, bed.key, -1)
                        }
                        style={[styles.stepBtn, (readOnly || count <= 0) && styles.stepDisabled]}
                      >
                        <Ionicons name="remove" size={16} color={COLORS.textPrimary} />
                      </TouchableOpacity>
                      <Text style={styles.countText}>{count}</Text>
                      <TouchableOpacity
                        disabled={readOnly}
                        onPress={() =>
                          updateBedCount(editingRoom.roomId, editingRoom.label, bed.key, 1)
                        }
                        style={[styles.stepBtn, readOnly && styles.stepDisabled]}
                      >
                        <Ionicons name="add" size={16} color={COLORS.textPrimary} />
                      </TouchableOpacity>
                    </View>
                  </View>
                );
              })}
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  card: { backgroundColor: '#FFFFFF', borderRadius: 18, padding: 16, borderWidth: 1, borderColor: '#E5E7EB' },
  title: { fontSize: 15, fontWeight: '700', color: COLORS.textPrimary },
  subtitle: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  roomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  roomIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  roomLabel: { fontSize: 14, fontWeight: '600', color: COLORS.textPrimary },
  roomSummary: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  modalRoot: { flex: 1, backgroundColor: '#FFFFFF' },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalTitle: { fontSize: 16, fontWeight: '700', color: COLORS.textPrimary },
  bedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  bedLabel: { fontSize: 14, fontWeight: '600', color: COLORS.textPrimary },
  counterRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  stepBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepDisabled: { opacity: 0.35 },
  countText: { fontSize: 14, fontWeight: '700', minWidth: 20, textAlign: 'center', color: COLORS.textPrimary },
});
