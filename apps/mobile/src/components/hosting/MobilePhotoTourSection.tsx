import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { COLORS } from '../../theme/tokens';
import { resolveMobileMediaUrl, uploadMobileMediaImages } from '../../services/host-api';
import { PhotoGalleryModal, SafePhoto, SpacePickerModal } from './MobilePhotoTourModals';

export const SPACE_OPTIONS = [
  { id: 'living-room', label: 'Living room' },
  { id: 'kitchen', label: 'Kitchen' },
  { id: 'dining-area', label: 'Dining area' },
  { id: 'bedroom', label: 'Bedroom' },
  { id: 'bathroom', label: 'Bathroom' },
  { id: 'balcony', label: 'Balcony' },
  { id: 'patio', label: 'Patio' },
  { id: 'garden', label: 'Garden / Backyard' },
  { id: 'pool', label: 'Pool' },
  { id: 'outdoor-space', label: 'Outdoor space' },
  { id: 'entrance', label: 'Entrance' },
  { id: 'exterior', label: 'Exterior' },
  { id: 'workspace', label: 'Dedicated workspace' },
] as const;

export function getDefaultMobileSpaces(bedrooms = 1, bathrooms = 1): string[] {
  const bedCount = Math.max(1, Math.min(20, Math.round(bedrooms || 1)));
  const bathCount = Math.max(1, Math.min(20, Math.round(bathrooms || 1)));
  const bedroomKeys = bedCount === 1 ? ['bedroom'] : Array.from({ length: bedCount }, (_, i) => `bedroom-${i + 1}`);
  const bathroomKeys = bathCount === 1 ? ['bathroom'] : Array.from({ length: bathCount }, (_, i) => `bathroom-${i + 1}`);
  return ['living-room', 'kitchen', ...bedroomKeys, ...bathroomKeys, 'balcony'];
}

export function getSpaceLabel(spaceId: string): string {
  if (spaceId === 'additional') return 'Additional photos';
  if (/^bedroom-\d+$/.test(spaceId)) return `Bedroom ${spaceId.slice('bedroom-'.length)}`;
  if (/^bathroom-\d+$/.test(spaceId)) return `Bathroom ${spaceId.slice('bathroom-'.length)}`;
  const found = SPACE_OPTIONS.find((s) => s.id === spaceId);
  return found ? found.label : spaceId.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

interface MobilePhotoTourSectionProps {
  allPhotos: string[];
  photoTour: Record<string, string[]>;
  activeSpaces: string[];
  readOnly?: boolean;
  allowUpload?: boolean;
  onUpdate: (nextPhotos: string[], nextTour: Record<string, string[]>, nextSpaces: string[]) => void;
}

export const MobilePhotoTourSection: React.FC<MobilePhotoTourSectionProps> = ({
  allPhotos,
  photoTour,
  activeSpaces,
  readOnly = false,
  allowUpload = true,
  onUpdate,
}) => {
  const [selectedSpace, setSelectedSpace] = useState<string | null>(null);
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [showSpacePicker, setShowSpacePicker] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [pendingMoveUrl, setPendingMoveUrl] = useState<string | null>(null);

  const assignedSet = new Set(Object.values(photoTour).flat());
  const additionalPhotos = allPhotos.filter((u) => !assignedSet.has(u));
  const getSpacePhotos = (spaceId: string) =>
    spaceId === 'additional' ? additionalPhotos : photoTour[spaceId] || [];

  const movePhotoToSpace = (url: string, fromSpace: string | null, toSpace: string) => {
    if (readOnly) return;
    const nextTour: Record<string, string[]> = { ...photoTour };
    if (fromSpace && fromSpace !== 'additional') {
      nextTour[fromSpace] = (nextTour[fromSpace] || []).filter((u) => u !== url);
    } else {
      for (const k of Object.keys(nextTour)) {
        nextTour[k] = (nextTour[k] || []).filter((u) => u !== url);
      }
    }
    if (toSpace !== 'additional') {
      nextTour[toSpace] = Array.from(new Set([...(nextTour[toSpace] || []), url]));
    }
    onUpdate(allPhotos, nextTour, activeSpaces);
  };

  const handlePickAndUpload = async (targetSpace: string | null) => {
    if (readOnly || !allowUpload) return;
    try {
      const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!perm.granted) {
        Alert.alert('Permission required', 'Please allow photo library access to upload images.');
        return;
      }
      const res = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsMultipleSelection: true,
        quality: 0.85,
      });
      if (res.canceled || !res.assets?.length) return;
      setUploadError(null);
      setIsUploading(true);
      const uploadedUrls = await uploadMobileMediaImages(res.assets);
      if (uploadedUrls.length > 0) {
        const nextPhotos = Array.from(new Set([...allPhotos, ...uploadedUrls]));
        const nextTour = { ...photoTour };
        if (targetSpace && targetSpace !== 'additional') {
          nextTour[targetSpace] = Array.from(
            new Set([...(nextTour[targetSpace] || []), ...uploadedUrls]),
          );
        }
        onUpdate(nextPhotos, nextTour, activeSpaces);
      }
    } catch (err: any) {
      const msg = err?.message || 'Unable to upload selected photos.';
      setUploadError(msg);
      Alert.alert('Upload failed', msg);
    } finally {
      setIsUploading(false);
    }
  };

  const handleDeletePhoto = (url: string) => {
    if (readOnly) return;
    const nextPhotos = allPhotos.filter((u) => u !== url);
    const nextTour: Record<string, string[]> = {};
    for (const [k, list] of Object.entries(photoTour)) {
      nextTour[k] = list.filter((u) => u !== url);
    }
    onUpdate(nextPhotos, nextTour, activeSpaces);
  };

  const handleSetCover = (url: string) => {
    if (readOnly) return;
    const nextPhotos = [url, ...allPhotos.filter((u) => u !== url)];
    onUpdate(nextPhotos, photoTour, activeSpaces);
  };

  const toggleSpace = (spaceId: string) => {
    if (readOnly) return;
    if (activeSpaces.includes(spaceId)) {
      const nextTour = { ...photoTour };
      delete nextTour[spaceId];
      onUpdate(allPhotos, nextTour, activeSpaces.filter((s) => s !== spaceId));
    } else {
      onUpdate(allPhotos, photoTour, [...activeSpaces, spaceId]);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Photo tour</Text>
          <Text style={styles.subtitle}>Manage spaces &amp; listing photos</Text>
        </View>
        <TouchableOpacity onPress={() => setShowAllPhotos(true)} style={styles.pillBtn}>
          <Ionicons name="images-outline" size={14} color={COLORS.textPrimary} />
          <Text style={styles.pillText}>All ({allPhotos.length})</Text>
        </TouchableOpacity>
        {!readOnly && (
          <TouchableOpacity onPress={() => setShowSpacePicker(true)} style={styles.roundBtn}>
            <Ionicons name="add" size={18} color={COLORS.textPrimary} />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.grid}>
        {[...activeSpaces, 'additional'].map((spaceId) => {
          const items = getSpacePhotos(spaceId);
          const canDropHere = Boolean(pendingMoveUrl) && spaceId !== 'additional';
          return (
            <TouchableOpacity
              key={spaceId}
              style={[styles.spaceCard, canDropHere && styles.spaceCardTarget]}
              onPress={() => {
                if (pendingMoveUrl && spaceId !== 'additional') {
                  movePhotoToSpace(pendingMoveUrl, 'additional', spaceId);
                  setPendingMoveUrl(null);
                } else {
                  setSelectedSpace(spaceId);
                }
              }}
              activeOpacity={0.85}
            >
              {items.length > 0 ? (
                <SafePhoto uri={resolveMobileMediaUrl(items[0])} style={styles.spaceImage} />
              ) : (
                <View style={styles.emptySpace}>
                  <Ionicons name="cloud-upload-outline" size={22} color="#9CA3AF" />
                  <Text style={styles.emptyText}>{canDropHere ? 'Tap to place here' : 'No photos'}</Text>
                </View>
              )}
              {!readOnly && spaceId !== 'additional' && (
                <TouchableOpacity
                  onPress={() => toggleSpace(spaceId)}
                  style={styles.spaceDeleteBadge}
                  accessibilityLabel={`Delete ${getSpaceLabel(spaceId)}`}
                >
                  <Ionicons name="trash-outline" size={14} color="#DC2626" />
                </TouchableOpacity>
              )}
              <Text style={styles.spaceLabel} numberOfLines={1}>{getSpaceLabel(spaceId)}</Text>
              <Text style={styles.spaceCount}>
                {items.length} {items.length === 1 ? 'photo' : 'photos'}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {!readOnly && additionalPhotos.length > 0 && (
        <View style={styles.trayWrap}>
          <Text style={styles.trayHeading}>
            {pendingMoveUrl
              ? 'NOW TAP ANY SPACE ABOVE TO PLACE THIS PHOTO'
              : `TAP A PHOTO TO ASSIGN TO ANY SPACE (${additionalPhotos.length} UNASSIGNED)`}
          </Text>
          <View style={styles.trayRow}>
            {additionalPhotos.map((url) => {
              const isSelected = pendingMoveUrl === url;
              return (
                <TouchableOpacity
                  key={url}
                  onPress={() => setPendingMoveUrl((prev) => (prev === url ? null : url))}
                  style={[styles.trayThumb, isSelected && styles.trayThumbActive]}
                >
                  <SafePhoto uri={resolveMobileMediaUrl(url)} style={{ width: '100%', height: '100%' }} iconSize={18} />
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      )}

      <PhotoGalleryModal
        visible={Boolean(selectedSpace)}
        title={selectedSpace ? getSpaceLabel(selectedSpace) : 'Space'}
        photos={selectedSpace ? getSpacePhotos(selectedSpace) : []}
        coverPhotoUrl={allPhotos[0]}
        unassignedPhotos={selectedSpace && selectedSpace !== 'additional' ? additionalPhotos : []}
        spaceOptions={activeSpaces.map((id) => ({ id, label: getSpaceLabel(id) }))}
        currentSpaceId={selectedSpace || undefined}
        readOnly={readOnly}
        allowUpload={allowUpload}
        isUploading={isUploading}
        uploadError={uploadError}
        uploadLabel="+ Add"
        onClose={() => setSelectedSpace(null)}
        onUpload={() => void handlePickAndUpload(selectedSpace)}
        onSetCover={handleSetCover}
        onDeleteSection={
          selectedSpace && selectedSpace !== 'additional'
            ? () => {
                const toRemove = selectedSpace;
                setSelectedSpace(null);
                toggleSpace(toRemove);
              }
            : undefined
        }
        onDelete={(url) =>
          selectedSpace && selectedSpace !== 'additional'
            ? movePhotoToSpace(url, selectedSpace, 'additional')
            : handleDeletePhoto(url)
        }
        onMoveToSpace={(url, toSpace) => movePhotoToSpace(url, selectedSpace, toSpace)}
      />

      <PhotoGalleryModal
        visible={showAllPhotos}
        title={`All photos (${allPhotos.length})`}
        photos={allPhotos}
        coverPhotoUrl={allPhotos[0]}
        readOnly={readOnly || !allowUpload}
        allowUpload={allowUpload}
        isUploading={isUploading}
        uploadError={uploadError}
        uploadLabel="Upload"
        backIcon="close"
        onClose={() => setShowAllPhotos(false)}
        onUpload={() => void handlePickAndUpload('additional')}
        onSetCover={handleSetCover}
        onDelete={handleDeletePhoto}
      />

      <SpacePickerModal
        visible={showSpacePicker}
        options={SPACE_OPTIONS.filter((opt) => {
          if (opt.id === 'bedroom' && activeSpaces.some((s) => /^bedroom-\d+$/.test(s))) return false;
          if (opt.id === 'bathroom' && activeSpaces.some((s) => /^bathroom-\d+$/.test(s))) return false;
          return true;
        })}
        activeSpaces={activeSpaces}
        onClose={() => setShowSpacePicker(false)}
        onToggleSpace={toggleSpace}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { backgroundColor: '#FFFFFF', borderRadius: 18, padding: 16, borderWidth: 1, borderColor: '#E5E7EB' },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 14 },
  title: { fontSize: 16, fontWeight: '700', color: COLORS.textPrimary },
  subtitle: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  pillBtn: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 10, paddingVertical: 7, borderRadius: 999, borderWidth: 1, borderColor: '#E5E7EB' },
  pillText: { fontSize: 12, fontWeight: '600', color: COLORS.textPrimary },
  roundBtn: { width: 34, height: 34, borderRadius: 17, borderWidth: 1, borderColor: '#E5E7EB', alignItems: 'center', justifyContent: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  spaceCard: { width: '48%', position: 'relative' },
  spaceDeleteBadge: { position: 'absolute', top: 8, right: 8, zIndex: 5, width: 28, height: 28, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.92)', alignItems: 'center', justifyContent: 'center' },
  spaceImage: { width: '100%', height: 112, borderRadius: 14, backgroundColor: '#F3F4F6' },
  emptySpace: { width: '100%', height: 112, borderRadius: 14, backgroundColor: '#F9FAFB', borderWidth: 1, borderColor: '#E5E7EB', alignItems: 'center', justifyContent: 'center', gap: 4 },
  emptyText: { fontSize: 11, color: '#6B7280', fontWeight: '500' },
  spaceLabel: { fontSize: 13, fontWeight: '600', color: COLORS.textPrimary, marginTop: 6 },
  spaceCount: { fontSize: 11, color: COLORS.textMuted },
  spaceCardTarget: { borderRadius: 14, borderWidth: 2, borderColor: '#111827', padding: 3 },
  trayWrap: { marginTop: 16, paddingTop: 14, borderTopWidth: 1, borderTopColor: '#E5E7EB', gap: 10 },
  trayHeading: { fontSize: 11, fontWeight: '700', color: '#6B7280', letterSpacing: 0.4 },
  trayRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  trayThumb: { width: 64, height: 64, borderRadius: 12, overflow: 'hidden', borderWidth: 2, borderColor: 'transparent' },
  trayThumbActive: { borderColor: '#111827', transform: [{ scale: 1.06 }] },
});
