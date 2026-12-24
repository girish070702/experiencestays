import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/tokens';
import { resolveMobileMediaUrl } from '../../services/host-api';

export const SafePhoto: React.FC<{
  uri?: string;
  style: any;
  iconSize?: number;
  resizeMode?: 'cover' | 'contain';
}> = ({
  uri,
  style,
  iconSize = 28,
  resizeMode = 'cover',
}) => {
  const [failed, setFailed] = useState(false);
  useEffect(() => { setFailed(false); }, [uri]);
  if (!uri || failed) {
    return (
      <View style={[style, styles.fallbackBox]}>
        <Ionicons name="image-outline" size={iconSize} color="#9CA3AF" />
      </View>
    );
  }
  return <Image source={{ uri }} style={style} resizeMode={resizeMode} onError={() => setFailed(true)} />;
};

export const PhotoGalleryModal: React.FC<{
  visible: boolean;
  title: string;
  photos: string[];
  coverPhotoUrl?: string;
  unassignedPhotos?: string[];
  spaceOptions?: { id: string; label: string }[];
  currentSpaceId?: string;
  readOnly: boolean;
  allowUpload: boolean;
  isUploading: boolean;
  uploadError: string | null;
  uploadLabel: string;
  backIcon?: 'arrow-back' | 'close';
  onClose: () => void;
  onUpload: () => void;
  onDelete: (url: string) => void;
  onSetCover?: (url: string) => void;
  onDeleteSection?: () => void;
  onMoveToSpace?: (url: string, toSpace: string) => void;
}> = ({
  visible,
  title,
  photos,
  coverPhotoUrl,
  unassignedPhotos = [],
  spaceOptions = [],
  currentSpaceId,
  readOnly,
  allowUpload,
  isUploading,
  uploadError,
  uploadLabel,
  backIcon = 'arrow-back',
  onClose,
  onUpload,
  onDelete,
  onSetCover,
  onDeleteSection,
  onMoveToSpace,
}) => {
  const [moveMenuUrl, setMoveMenuUrl] = useState<string | null>(null);

  return (
  <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
    <View style={styles.modalRoot}>
      <View style={styles.modalHeader}>
        <TouchableOpacity onPress={onClose} style={styles.roundBtn}>
          <Ionicons name={backIcon} size={18} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.modalTitle}>{title}</Text>
        <View style={styles.headerActionsRow}>
          {!readOnly && onDeleteSection && currentSpaceId && currentSpaceId !== 'additional' && (
            <TouchableOpacity onPress={onDeleteSection} style={styles.deleteSecBtn} accessibilityLabel="Delete section">
              <Ionicons name="trash-outline" size={16} color="#DC2626" />
            </TouchableOpacity>
          )}
          {!readOnly && allowUpload ? (
            <TouchableOpacity onPress={onUpload} disabled={isUploading} style={styles.uploadBtn}>
              {isUploading ? (
                <ActivityIndicator size="small" color="#FFFFFF" />
              ) : (
                <Text style={styles.uploadBtnText}>{uploadLabel}</Text>
              )}
            </TouchableOpacity>
          ) : null}
        </View>
      </View>
      <ScrollView contentContainerStyle={styles.modalBody}>
        {uploadError && (
          <View style={styles.uploadErrorBanner}>
            <Text style={styles.uploadErrorText}>{uploadError}</Text>
          </View>
        )}
        {photos.length === 0 ? (
          <Text style={styles.emptyModalText}>No photos in this space yet.</Text>
        ) : (
          <View style={styles.photoGrid}>
            {photos.map((url) => {
              const isCover = coverPhotoUrl === url;
              return (
              <View key={url} style={styles.photoTile}>
                <SafePhoto uri={resolveMobileMediaUrl(url)} style={styles.tileImg} />
                {isCover && (
                  <View style={styles.coverPill}>
                    <Text style={styles.coverPillText}>Cover</Text>
                  </View>
                )}
                {!readOnly && (
                  <TouchableOpacity onPress={() => onDelete(url)} style={styles.deleteBadge}>
                    <Ionicons name="trash-outline" size={14} color="#DC2626" />
                  </TouchableOpacity>
                )}
                <View style={styles.bottomActionsRow}>
                  {!readOnly && onSetCover && !isCover && (
                    <TouchableOpacity onPress={() => onSetCover(url)} style={styles.coverActionPill}>
                      <Text style={styles.moveBadgeText}>Set cover</Text>
                    </TouchableOpacity>
                  )}
                  {!readOnly && onMoveToSpace && spaceOptions.length > 0 && (
                    <TouchableOpacity onPress={() => setMoveMenuUrl(url)} style={styles.moveBadge}>
                      <Text style={styles.moveBadgeText}>Move</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
              );
            })}
          </View>
        )}

        {!readOnly && onMoveToSpace && currentSpaceId && unassignedPhotos.length > 0 && (
          <View style={styles.unassignedSection}>
            <Text style={styles.unassignedTitle}>Add from unassigned photos</Text>
            <View style={styles.photoGrid}>
              {unassignedPhotos.map((url) => (
                <TouchableOpacity
                  key={url}
                  onPress={() => onMoveToSpace(url, currentSpaceId)}
                  style={styles.photoTile}
                >
                  <SafePhoto uri={resolveMobileMediaUrl(url)} style={styles.tileImg} />
                  <View style={styles.addOverlayPill}>
                    <Text style={styles.addOverlayText}>+ Add</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}
      </ScrollView>

      <Modal visible={Boolean(moveMenuUrl)} transparent animationType="fade" onRequestClose={() => setMoveMenuUrl(null)}>
        <TouchableOpacity activeOpacity={1} onPress={() => setMoveMenuUrl(null)} style={styles.moveOverlay}>
          <View style={styles.moveSheet}>
            <Text style={styles.moveSheetTitle}>Move photo to space</Text>
            {[...spaceOptions, { id: 'additional', label: 'Additional photos (unassign)' }].map((opt) => (
              <TouchableOpacity
                key={opt.id}
                onPress={() => {
                  if (moveMenuUrl && onMoveToSpace) onMoveToSpace(moveMenuUrl, opt.id);
                  setMoveMenuUrl(null);
                }}
                style={styles.moveOption}
              >
                <Text style={styles.moveOptionText}>{opt.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  </Modal>
  );
};

export const SpacePickerModal: React.FC<{
  visible: boolean;
  options: readonly { id: string; label: string }[];
  activeSpaces: string[];
  onClose: () => void;
  onToggleSpace: (spaceId: string) => void;
}> = ({ visible, options, activeSpaces, onClose, onToggleSpace }) => (
  <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
    <View style={styles.modalRoot}>
      <View style={styles.modalHeader}>
        <TouchableOpacity onPress={onClose} style={styles.roundBtn}>
          <Ionicons name="close" size={18} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.modalTitle}>Configure spaces</Text>
        <View style={{ width: 36 }} />
      </View>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 10 }}>
        {options.map((opt) => {
          const active = activeSpaces.includes(opt.id);
          return (
            <TouchableOpacity
              key={opt.id}
              onPress={() => onToggleSpace(opt.id)}
              style={[styles.spaceToggleRow, active && styles.spaceToggleActive]}
            >
              <Text style={styles.spaceToggleText}>{opt.label}</Text>
              <Ionicons
                name={active ? 'checkmark-circle' : 'ellipse-outline'}
                size={22}
                color={active ? '#111827' : '#9CA3AF'}
              />
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  </Modal>
);

const styles = StyleSheet.create({
  fallbackBox: { backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center' },
  roundBtn: { width: 34, height: 34, borderRadius: 17, borderWidth: 1, borderColor: '#E5E7EB', alignItems: 'center', justifyContent: 'center' },
  modalRoot: { flex: 1, backgroundColor: '#FFFFFF' },
  modalHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' },
  modalTitle: { fontSize: 16, fontWeight: '700', color: COLORS.textPrimary },
  uploadBtn: { backgroundColor: '#111827', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10 },
  uploadBtnText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
  modalBody: { padding: 16 },
  emptyModalText: { textAlign: 'center', color: COLORS.textMuted, marginTop: 40 },
  photoGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  photoTile: { width: '48%', height: 140, borderRadius: 14, overflow: 'hidden', position: 'relative' },
  tileImg: { width: '100%', height: '100%' },
  deleteBadge: { position: 'absolute', top: 8, right: 8, width: 28, height: 28, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.92)', alignItems: 'center', justifyContent: 'center' },
  spaceToggleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 14, borderRadius: 14, borderWidth: 1, borderColor: '#E5E7EB' },
  spaceToggleActive: { borderColor: '#111827', backgroundColor: '#F9FAFB' },
  spaceToggleText: { fontSize: 14, fontWeight: '600', color: COLORS.textPrimary },
  uploadErrorBanner: { padding: 12, borderRadius: 12, backgroundColor: '#FEF2F2', borderWidth: 1, borderColor: '#FECACA', marginBottom: 12 },
  uploadErrorText: { fontSize: 12, color: '#991B1B', fontWeight: '500' },
  headerActionsRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  deleteSecBtn: { width: 34, height: 34, borderRadius: 17, borderWidth: 1, borderColor: '#FECACA', backgroundColor: '#FEF2F2', alignItems: 'center', justifyContent: 'center' },
  coverPill: { position: 'absolute', top: 8, left: 8, backgroundColor: '#111827', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 999 },
  coverPillText: { color: '#FFFFFF', fontSize: 10, fontWeight: '700' },
  bottomActionsRow: { position: 'absolute', bottom: 8, left: 8, right: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  coverActionPill: { backgroundColor: 'rgba(17,24,39,0.82)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 999 },
  moveBadge: { backgroundColor: 'rgba(17,24,39,0.82)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  moveBadgeText: { color: '#FFFFFF', fontSize: 11, fontWeight: '600' },
  unassignedSection: { marginTop: 22, paddingTop: 16, borderTopWidth: 1, borderTopColor: '#E5E7EB', gap: 10 },
  unassignedTitle: { fontSize: 13, fontWeight: '700', color: COLORS.textPrimary },
  addOverlayPill: { position: 'absolute', bottom: 8, right: 8, backgroundColor: '#FFFFFF', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  addOverlayText: { fontSize: 11, fontWeight: '700', color: '#111827' },
  moveOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'center', padding: 24 },
  moveSheet: { backgroundColor: '#FFFFFF', borderRadius: 18, padding: 16, gap: 4 },
  moveSheetTitle: { fontSize: 15, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 6 },
  moveOption: { paddingVertical: 11, paddingHorizontal: 8, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  moveOptionText: { fontSize: 14, color: COLORS.textPrimary, fontWeight: '500' },
});
