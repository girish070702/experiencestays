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

export function getSpaceLabel(spaceId: string): string {
  if (spaceId === 'additional') return 'Additional photos';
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

  const assignedSet = new Set(Object.values(photoTour).flat());
  const additionalPhotos = allPhotos.filter((u) => !assignedSet.has(u));
  const getSpacePhotos = (spaceId: string) =>
    spaceId === 'additional' ? additionalPhotos : photoTour[spaceId] || [];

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
          return (
            <TouchableOpacity
              key={spaceId}
              style={styles.spaceCard}
              onPress={() => setSelectedSpace(spaceId)}
              activeOpacity={0.85}
            >
              {items.length > 0 ? (
                <SafePhoto uri={resolveMobileMediaUrl(items[0])} style={styles.spaceImage} />
              ) : (
                <View style={styles.emptySpace}>
                  <Ionicons name="cloud-upload-outline" size={22} color="#9CA3AF" />
                  <Text style={styles.emptyText}>No photos</Text>
                </View>
              )}
              <Text style={styles.spaceLabel} numberOfLines={1}>{getSpaceLabel(spaceId)}</Text>
              <Text style={styles.spaceCount}>
                {items.length} {items.length === 1 ? 'photo' : 'photos'}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <PhotoGalleryModal
        visible={Boolean(selectedSpace)}
        title={selectedSpace ? getSpaceLabel(selectedSpace) : 'Space'}
        photos={selectedSpace ? getSpacePhotos(selectedSpace) : []}
        readOnly={readOnly}
        allowUpload={allowUpload}
        isUploading={isUploading}
        uploadError={uploadError}
        uploadLabel="+ Add"
        onClose={() => setSelectedSpace(null)}
        onUpload={() => void handlePickAndUpload(selectedSpace)}
        onDelete={handleDeletePhoto}
      />

      <PhotoGalleryModal
        visible={showAllPhotos}
        title={`All photos (${allPhotos.length})`}
        photos={allPhotos}
        readOnly={readOnly}
        allowUpload={allowUpload}
        isUploading={isUploading}
        uploadError={uploadError}
        uploadLabel="Upload"
        backIcon="close"
        onClose={() => setShowAllPhotos(false)}
        onUpload={() => void handlePickAndUpload('additional')}
        onDelete={handleDeletePhoto}
      />

      <SpacePickerModal
        visible={showSpacePicker}
        options={SPACE_OPTIONS}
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
  spaceCard: { width: '48%' },
  spaceImage: { width: '100%', height: 112, borderRadius: 14, backgroundColor: '#F3F4F6' },
  emptySpace: { width: '100%', height: 112, borderRadius: 14, backgroundColor: '#F9FAFB', borderWidth: 1, borderColor: '#E5E7EB', alignItems: 'center', justifyContent: 'center', gap: 4 },
  emptyText: { fontSize: 11, color: '#6B7280', fontWeight: '500' },
  spaceLabel: { fontSize: 13, fontWeight: '600', color: COLORS.textPrimary, marginTop: 6 },
  spaceCount: { fontSize: 11, color: COLORS.textMuted },
});
