import React, { useState } from 'react';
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

export const SafePhoto: React.FC<{ uri?: string; style: any; iconSize?: number }> = ({
  uri,
  style,
  iconSize = 28,
}) => {
  const [failed, setFailed] = useState(false);
  if (!uri || failed) {
    return (
      <View style={[style, styles.fallbackBox]}>
        <Ionicons name="image-outline" size={iconSize} color="#9CA3AF" />
      </View>
    );
  }
  return <Image source={{ uri }} style={style} resizeMode="cover" onError={() => setFailed(true)} />;
};

export const PhotoGalleryModal: React.FC<{
  visible: boolean;
  title: string;
  photos: string[];
  readOnly: boolean;
  allowUpload: boolean;
  isUploading: boolean;
  uploadError: string | null;
  uploadLabel: string;
  backIcon?: 'arrow-back' | 'close';
  onClose: () => void;
  onUpload: () => void;
  onDelete: (url: string) => void;
}> = ({
  visible,
  title,
  photos,
  readOnly,
  allowUpload,
  isUploading,
  uploadError,
  uploadLabel,
  backIcon = 'arrow-back',
  onClose,
  onUpload,
  onDelete,
}) => (
  <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
    <View style={styles.modalRoot}>
      <View style={styles.modalHeader}>
        <TouchableOpacity onPress={onClose} style={styles.roundBtn}>
          <Ionicons name={backIcon} size={18} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.modalTitle}>{title}</Text>
        {!readOnly && allowUpload ? (
          <TouchableOpacity onPress={onUpload} disabled={isUploading} style={styles.uploadBtn}>
            {isUploading ? (
              <ActivityIndicator size="small" color="#FFFFFF" />
            ) : (
              <Text style={styles.uploadBtnText}>{uploadLabel}</Text>
            )}
          </TouchableOpacity>
        ) : (
          <View style={{ width: 34 }} />
        )}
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
            {photos.map((url) => (
              <View key={url} style={styles.photoTile}>
                <SafePhoto uri={resolveMobileMediaUrl(url)} style={styles.tileImg} />
                {!readOnly && (
                  <TouchableOpacity onPress={() => onDelete(url)} style={styles.deleteBadge}>
                    <Ionicons name="trash-outline" size={14} color="#DC2626" />
                  </TouchableOpacity>
                )}
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  </Modal>
);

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
});
