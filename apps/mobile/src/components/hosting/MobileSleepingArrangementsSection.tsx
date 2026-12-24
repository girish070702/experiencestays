import React, { useEffect, useState } from 'react';
import { Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/tokens';
import { resolveMobileMediaUrl } from '../../services/host-api';
import { SafePhoto } from './MobilePhotoTourModals';

export const BED_TYPES = [
  { key: 'single', label: 'Single', singular: 'single bed', plural: 'single beds' },
  { key: 'double', label: 'Double', singular: 'double bed', plural: 'double beds' },
  { key: 'queen', label: 'Queen', singular: 'queen bed', plural: 'queen beds' },
  { key: 'king', label: 'King', singular: 'king bed', plural: 'king beds' },
  { key: 'small_double', label: 'Small double', singular: 'small double bed', plural: 'small double beds' },
  { key: 'bunk_bed', label: 'Bunk bed', singular: 'bunk bed', plural: 'bunk beds' },
  { key: 'sofa_bed', label: 'Sofa bed', singular: 'sofa bed', plural: 'sofa beds' },
  { key: 'sofa', label: 'Sofa', singular: 'sofa', plural: 'sofas' },
  { key: 'floor_mattress', label: 'Floor mattress', singular: 'floor mattress', plural: 'floor mattresses' },
  { key: 'airbed', label: 'Airbed', singular: 'airbed', plural: 'airbeds' },
  { key: 'cot', label: 'Cot', singular: 'cot', plural: 'cots' },
  { key: 'toddler_bed', label: 'Toddler bed', singular: 'toddler bed', plural: 'toddler beds' },
  { key: 'hammock', label: 'Hammock', singular: 'hammock', plural: 'hammocks' },
  { key: 'water_bed', label: 'Water bed', singular: 'water bed', plural: 'water beds' },
] as const;

export interface MobileSleepingRoom {
  roomId: string;
  label: string;
  photoUrl?: string | null;
  beds: Record<string, number>;
}

function summarizeRoomBeds(beds: Record<string, number> = {}): string {
  const parts = BED_TYPES.filter((b) => (beds[b.key] || 0) > 0).map((b) => {
    const count = beds[b.key] || 0;
    return `${count} ${count === 1 ? b.singular : b.plural}`;
  });
  return parts.length > 0 ? parts.join(', ') : 'Add beds';
}

function getRoomPhotos(roomId: string, photoTour: Record<string, string[]> = {}): string[] {
  if (roomId === 'living-room') {
    return (photoTour['living-room'] || []).filter((u) => typeof u === 'string' && Boolean(u.trim()));
  }
  const specific = (photoTour[roomId] || []).filter((u) => typeof u === 'string' && Boolean(u.trim()));
  const pool: string[] = [];
  for (const [k, list] of Object.entries(photoTour)) {
    if ((k === 'bedroom' || k.startsWith('bedroom-') || k === 'sleeping-area') && Array.isArray(list)) {
      list.forEach((u) => {
        if (typeof u === 'string' && u.trim() && !pool.includes(u)) pool.push(u);
      });
    }
  }
  return specific.length > 0 ? Array.from(new Set([...specific, ...pool])) : pool;
}

export function buildMobileSleepingRooms(
  arrangements: Record<string, MobileSleepingRoom>,
  bedroomCount = 1,
  photoTour?: Record<string, string[]>,
): MobileSleepingRoom[] {
  const count = Math.max(1, Math.min(20, Math.round(bedroomCount || 1)));
  const livingSaved = arrangements['living-room'];
  const livingPhotos = getRoomPhotos('living-room', photoTour);
  const rooms: MobileSleepingRoom[] = [
    {
      roomId: 'living-room',
      label: 'Living room',
      photoUrl: livingSaved?.photoUrl ?? livingPhotos[0] ?? null,
      beds: livingSaved?.beds ? { ...livingSaved.beds } : {},
    },
  ];
  for (let i = 1; i <= count; i += 1) {
    const id = `bedroom-${i}`;
    const saved = arrangements[id] || (i === 1 ? arrangements['bedroom'] : undefined);
    const roomPhotos = getRoomPhotos(id, photoTour);
    rooms.push({
      roomId: id,
      label: count === 1 ? 'Bedroom' : `Bedroom ${i}`,
      photoUrl: saved?.photoUrl ?? roomPhotos[0] ?? null,
      beds: saved?.beds ? { ...saved.beds } : {},
    });
  }
  return rooms;
}

interface MobileSleepingArrangementsSectionProps {
  arrangements: Record<string, MobileSleepingRoom>;
  bedroomCount?: number;
  photoTour?: Record<string, string[]>;
  readOnly?: boolean;
  onChange: (next: Record<string, MobileSleepingRoom>) => void;
}

export const MobileSleepingArrangementsSection: React.FC<
  MobileSleepingArrangementsSectionProps
> = ({ arrangements, bedroomCount = 1, photoTour = {}, readOnly = false, onChange }) => {
  const [editingRoomId, setEditingRoomId] = useState<string | null>(null);
  const [draftBeds, setDraftBeds] = useState<Record<string, number>>({});
  const [draftPhotoUrl, setDraftPhotoUrl] = useState<string | null>(null);

  const rooms = buildMobileSleepingRooms(arrangements, bedroomCount, photoTour);
  const editingRoom = rooms.find((r) => r.roomId === editingRoomId) || null;

  useEffect(() => {
    if (!editingRoom) return;
    setDraftBeds({ ...(editingRoom.beds || {}) });
    setDraftPhotoUrl(editingRoom.photoUrl ?? null);
  }, [editingRoomId]);

  const stepDraftBed = (bedKey: string, delta: number) => {
    if (readOnly) return;
    setDraftBeds((prev) => {
      const nextVal = Math.max(0, Math.min(20, (prev[bedKey] || 0) + delta));
      const copy = { ...prev, [bedKey]: nextVal };
      if (nextVal === 0) delete copy[bedKey];
      return copy;
    });
  };

  const handleDone = () => {
    if (!editingRoom || readOnly) return;
    const cleanBeds: Record<string, number> = {};
    BED_TYPES.forEach((b) => {
      if ((draftBeds[b.key] || 0) > 0) cleanBeds[b.key] = draftBeds[b.key];
    });
    onChange({
      ...arrangements,
      [editingRoom.roomId]: {
        roomId: editingRoom.roomId,
        label: editingRoom.label,
        photoUrl: draftPhotoUrl,
        beds: cleanBeds,
      },
    });
    setEditingRoomId(null);
  };

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Add sleeping arrangements</Text>
      <Text style={styles.subtitle}>Make it clear to guests which type of bed is in each room.</Text>

      <View style={{ gap: 10, marginTop: 12 }}>
        {rooms.map((room) => (
          <TouchableOpacity
            key={room.roomId}
            onPress={() => setEditingRoomId(room.roomId)}
            style={styles.roomRow}
          >
            {room.photoUrl ? (
              <SafePhoto uri={resolveMobileMediaUrl(room.photoUrl)} style={styles.roomThumb} iconSize={18} />
            ) : (
              <View style={styles.roomIcon}>
                <Ionicons name="bed-outline" size={18} color={COLORS.textPrimary} />
              </View>
            )}
            <View style={{ flex: 1 }}>
              <Text style={styles.roomLabel}>{room.label}</Text>
              <Text style={styles.roomSummary}>{summarizeRoomBeds(room.beds)}</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={COLORS.textMuted} />
          </TouchableOpacity>
        ))}
      </View>

      <Modal visible={Boolean(editingRoom)} animationType="slide" onRequestClose={() => setEditingRoomId(null)}>
        <View style={styles.modalRoot}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setEditingRoomId(null)} style={styles.closeBtn}>
              <Ionicons name="close" size={18} color={COLORS.textPrimary} />
            </TouchableOpacity>
            <Text style={styles.modalTitle}>{editingRoom?.label || 'Room beds'}</Text>
            <View style={{ width: 34 }} />
          </View>

          <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 28 }}>
            {editingRoom && (
              <>
                <View style={styles.photoPreviewWrap}>
                  <View style={styles.photoBox}>
                    <SafePhoto uri={resolveMobileMediaUrl(draftPhotoUrl)} style={styles.photoImg} iconSize={26} />
                  </View>
                </View>

                <Text style={styles.chooseTitle}>Choose bed types</Text>
                {BED_TYPES.map((bed) => {
                  const count = draftBeds[bed.key] || 0;
                  return (
                    <View key={bed.key} style={styles.bedRow}>
                      <View style={styles.bedLeft}>
                        <Ionicons
                          name={bed.key === 'sofa' || bed.key === 'sofa_bed' ? 'easel-outline' : 'bed-outline'}
                          size={18}
                          color="#4B5563"
                        />
                        <Text style={styles.bedLabel}>{bed.label}</Text>
                      </View>
                      <View style={styles.counterRow}>
                        <TouchableOpacity
                          disabled={readOnly || count <= 0}
                          onPress={() => stepDraftBed(bed.key, -1)}
                          style={[styles.stepBtn, (readOnly || count <= 0) && styles.stepDisabled]}
                        >
                          <Ionicons name="remove" size={16} color={COLORS.textPrimary} />
                        </TouchableOpacity>
                        <Text style={styles.countText}>{count}</Text>
                        <TouchableOpacity
                          disabled={readOnly}
                          onPress={() => stepDraftBed(bed.key, 1)}
                          style={[styles.stepBtn, readOnly && styles.stepDisabled]}
                        >
                          <Ionicons name="add" size={16} color={COLORS.textPrimary} />
                        </TouchableOpacity>
                      </View>
                    </View>
                  );
                })}
              </>
            )}
          </ScrollView>

          <View style={styles.footer}>
            <TouchableOpacity onPress={() => setEditingRoomId(null)} style={styles.cancelBtn}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              disabled={readOnly}
              onPress={handleDone}
              style={[styles.doneBtn, readOnly && { opacity: 0.4 }]}
            >
              <Text style={styles.doneText}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  card: { backgroundColor: '#FFFFFF', borderRadius: 18, padding: 16, borderWidth: 1, borderColor: '#E5E7EB' },
  title: { fontSize: 15, fontWeight: '700', color: COLORS.textPrimary },
  subtitle: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  roomRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: 14, borderWidth: 1, borderColor: '#E5E7EB' },
  roomThumb: { width: 46, height: 46, borderRadius: 10, backgroundColor: '#F3F4F6' },
  roomIcon: { width: 46, height: 46, borderRadius: 10, backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center' },
  roomLabel: { fontSize: 14, fontWeight: '600', color: COLORS.textPrimary },
  roomSummary: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  modalRoot: { flex: 1, backgroundColor: '#FFFFFF' },
  modalHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' },
  closeBtn: { width: 34, height: 34, borderRadius: 17, borderWidth: 1, borderColor: '#E5E7EB', alignItems: 'center', justifyContent: 'center' },
  modalTitle: { fontSize: 16, fontWeight: '700', color: COLORS.textPrimary },
  photoPreviewWrap: { alignItems: 'center', marginBottom: 16 },
  photoBox: { width: 108, height: 108, borderRadius: 16, overflow: 'visible', position: 'relative' },
  photoImg: { width: 108, height: 108, borderRadius: 16, backgroundColor: '#F3F4F6' },
  editPhotoBtn: { position: 'absolute', bottom: -6, right: -6, width: 30, height: 30, borderRadius: 15, backgroundColor: '#111827', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#FFFFFF' },
  pickerRow: { gap: 10, paddingBottom: 14 },
  pickerTile: { width: 72, height: 72, borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: '#E5E7EB' },
  pickerTileActive: { borderWidth: 2, borderColor: '#111827' },
  pickerImg: { width: '100%', height: '100%' },
  chooseTitle: { fontSize: 15, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 6 },
  bedRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  bedLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  bedLabel: { fontSize: 14, fontWeight: '600', color: COLORS.textPrimary },
  counterRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  stepBtn: { width: 34, height: 34, borderRadius: 17, borderWidth: 1, borderColor: '#D1D5DB', alignItems: 'center', justifyContent: 'center' },
  stepDisabled: { opacity: 0.35 },
  countText: { fontSize: 14, fontWeight: '700', minWidth: 20, textAlign: 'center', color: COLORS.textPrimary },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 18, paddingVertical: 12, borderTopWidth: 1, borderTopColor: '#E5E7EB', backgroundColor: '#FFFFFF' },
  cancelBtn: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 10 },
  cancelText: { fontSize: 14, fontWeight: '600', color: '#374151' },
  doneBtn: { minHeight: 44, paddingHorizontal: 24, borderRadius: 10, backgroundColor: '#111827', alignItems: 'center', justifyContent: 'center' },
  doneText: { fontSize: 14, fontWeight: '600', color: '#FFFFFF' },
});
