import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/tokens';
import {
  AMENITIES_CATALOG,
  AMENITY_CATEGORIES,
  AmenityCategory,
  getAmenityById,
  getAmenityLabel,
} from './mobile-amenities-catalog';
import { MobileAmenityIcon } from './MobileAmenityIcon';

interface MobileAmenitiesEditorProps {
  savedAmenityIds: string[];
  readOnly?: boolean;
  onRegisterBack?: (fn: (() => boolean) | null) => void;
  onSaveAmenityIds: (nextIds: string[]) => Promise<boolean>;
}

export const MobileAmenitiesEditor: React.FC<MobileAmenitiesEditorProps> = ({
  savedAmenityIds,
  readOnly = false,
  onRegisterBack,
  onSaveAmenityIds,
}) => {
  const [draftIds, setDraftIds] = useState<string[]>(savedAmenityIds);
  const [isAddingMode, setIsAddingMode] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<AmenityCategory>('All');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isAtBottom, setIsAtBottom] = useState(false);
  const [layoutHeight, setLayoutHeight] = useState(0);
  const [contentHeight, setContentHeight] = useState(0);

  useEffect(() => {
    setDraftIds(savedAmenityIds);
  }, [savedAmenityIds]);

  useEffect(() => {
    onRegisterBack?.(isAddingMode ? () => { setDraftIds(savedAmenityIds); setIsAddingMode(false); return true; } : null);
    return () => onRegisterBack?.(null);
  }, [isAddingMode, savedAmenityIds, onRegisterBack]);

  useEffect(() => {
    if (contentHeight > 0 && layoutHeight > 0 && contentHeight <= layoutHeight + 24) {
      setIsAtBottom(true);
    }
  }, [contentHeight, layoutHeight]);

  const draftSet = useMemo(() => new Set(draftIds), [draftIds]);

  const filteredCatalog = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return AMENITIES_CATALOG.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (q && !item.label.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [selectedCategory, searchQuery]);

  const sortedAddedItems = useMemo(
    () =>
      draftIds
        .map((id) => ({
          id,
          label: getAmenityLabel(id),
          description: getAmenityById(id)?.description,
        }))
        .sort((a, b) => a.label.localeCompare(b.label)),
    [draftIds],
  );

  const toggleAmenity = (id: string) => {
    setDraftIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleRemoveInEdit = async (id: string) => {
    if (isSaving || readOnly) return;
    const next = draftIds.filter((item) => item !== id);
    setDraftIds(next);
    setIsSaving(true);
    try {
      const ok = await onSaveAmenityIds(next);
      if (!ok) setDraftIds(savedAmenityIds);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDone = async () => {
    if (isSaving) return;
    const changed =
      draftIds.length !== savedAmenityIds.length ||
      draftIds.some((id, idx) => id !== savedAmenityIds[idx]);
    if (!changed) {
      setIsAddingMode(false);
      return;
    }
    setIsSaving(true);
    try {
      const ok = await onSaveAmenityIds(draftIds);
      if (ok) setIsAddingMode(false);
    } finally {
      setIsSaving(false);
    }
  };

  if (!isAddingMode) {
    return (
      <ScrollView contentContainerStyle={styles.overviewScroll} showsVerticalScrollIndicator={false}>
        <View style={styles.headerRow}>
          <View style={styles.headerTextWrap}>
            <Text style={styles.title}>Amenities</Text>
            <Text style={styles.subtitle}>You&apos;ve added these to your listing so far.</Text>
          </View>
          {!readOnly && (
            <View style={styles.headerActions}>
              <TouchableOpacity
                onPress={() => setIsEditMode((p) => !p)}
                style={[styles.pillBtn, isEditMode && styles.pillBtnActive]}
              >
                <Text style={[styles.pillBtnText, isEditMode && styles.pillBtnTextActive]}>
                  {isEditMode ? 'Done' : 'Edit'}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  setIsEditMode(false);
                  setIsAtBottom(false);
                  setIsAddingMode(true);
                }}
                accessibilityLabel="Add amenities"
                style={styles.circleBtn}
              >
                <Ionicons name="add" size={18} color={COLORS.textPrimary} />
              </TouchableOpacity>
            </View>
          )}
        </View>

        {sortedAddedItems.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>No amenities added yet.</Text>
            {!readOnly && (
              <TouchableOpacity onPress={() => { setIsAtBottom(false); setIsAddingMode(true); }} style={styles.emptyBtn}>
                <Text style={styles.emptyBtnText}>Add amenities</Text>
              </TouchableOpacity>
            )}
          </View>
        ) : (
          <View style={styles.listWrap}>
            {sortedAddedItems.map((item, idx) => (
              <View key={item.id} style={[styles.itemRow, idx > 0 && styles.rowBorder]}>
                <View style={styles.itemLeft}>
                  <MobileAmenityIcon amenityId={item.id} size={24} color={COLORS.textPrimary} />
                  <View style={styles.itemTextWrap}>
                    <Text style={styles.itemTitle}>{item.label}</Text>
                    {!!item.description && <Text style={styles.itemDesc}>{item.description}</Text>}
                  </View>
                </View>
                {isEditMode && !readOnly && (
                  <TouchableOpacity
                    disabled={isSaving}
                    onPress={() => void handleRemoveInEdit(item.id)}
                    accessibilityLabel={`Remove ${item.label}`}
                    style={styles.trashBtn}
                  >
                    <Ionicons name="trash-outline" size={18} color={COLORS.errorText} />
                  </TouchableOpacity>
                )}
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    );
  }

  return (
    <View style={styles.addingRoot}>
      <ScrollView
        contentContainerStyle={styles.addingScroll}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={32}
        onLayout={(e) => setLayoutHeight(e.nativeEvent.layout.height)}
        onContentSizeChange={(_, h) => setContentHeight(h)}
        onScroll={(e) => {
          const { contentOffset, layoutMeasurement, contentSize } = e.nativeEvent;
          const reached = contentOffset.y + layoutMeasurement.height >= contentSize.height - 24;
          if (reached !== isAtBottom) setIsAtBottom(reached);
        }}
      >
        <View style={styles.addHeader}>
          <View style={styles.addHeaderLeft}>
            <TouchableOpacity
              onPress={() => {
                setDraftIds(savedAmenityIds);
                setIsAddingMode(false);
              }}
              accessibilityLabel="Back to amenities overview"
              style={styles.circleBtn}
            >
              <Ionicons name="arrow-back" size={18} color={COLORS.textPrimary} />
            </TouchableOpacity>
            <Text style={styles.addTitle}>Add amenities</Text>
          </View>
          <TouchableOpacity
            onPress={() => {
              setIsSearchOpen((p) => !p);
              if (isSearchOpen) setSearchQuery('');
            }}
            accessibilityLabel="Search amenities"
            style={styles.circleBtn}
          >
            <Ionicons name={isSearchOpen ? 'close' : 'search'} size={18} color={COLORS.textPrimary} />
          </TouchableOpacity>
        </View>

        {isSearchOpen && (
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search 140+ amenities (e.g. Wifi, Pool, EV charger)..."
            placeholderTextColor={COLORS.textMuted}
            style={styles.searchInput}
          />
        )}

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.catsRow}>
          {AMENITY_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <TouchableOpacity
                key={cat}
                onPress={() => { setSelectedCategory(cat); setIsAtBottom(false); }}
                style={[styles.catChip, active && styles.catChipActive]}
              >
                <Text style={[styles.catChipText, active && styles.catChipTextActive]}>{cat}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={styles.listWrap}>
          {filteredCatalog.length === 0 ? (
            <Text style={styles.noMatchText}>No amenities match &ldquo;{searchQuery}&rdquo;.</Text>
          ) : (
            filteredCatalog.map((item, idx) => {
              const isAdded = draftSet.has(item.id);
              return (
                <View key={item.id} style={[styles.itemRow, idx > 0 && styles.rowBorder]}>
                  <View style={styles.itemLeft}>
                    <MobileAmenityIcon amenityId={item.id} size={24} color={COLORS.textPrimary} />
                    <Text style={[styles.itemTitle, { flex: 1 }]}>{item.label}</Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => toggleAmenity(item.id)}
                    accessibilityLabel={isAdded ? `Remove ${item.label}` : `Add ${item.label}`}
                    style={[styles.toggleCircle, isAdded && styles.toggleCircleActive]}
                  >
                    <Ionicons
                      name={isAdded ? 'checkmark' : 'add'}
                      size={16}
                      color={isAdded ? COLORS.bg : COLORS.textPrimary}
                    />
                  </TouchableOpacity>
                </View>
              );
            })
          )}
        </View>

        {isAtBottom && (
          <View style={styles.doneBar}>
            <TouchableOpacity
              disabled={isSaving}
              onPress={() => void handleDone()}
              style={[styles.doneBtn, isSaving && styles.doneBtnDisabled]}
            >
              <Text style={styles.doneBtnText}>{isSaving ? 'Saving...' : 'Done'}</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>

      {!isAtBottom && (
        <TouchableOpacity
          disabled={isSaving}
          onPress={() => void handleDone()}
          style={[styles.floatingDoneBtn, isSaving && styles.doneBtnDisabled]}
        >
          <Text style={styles.doneBtnText}>{isSaving ? 'Saving...' : 'Done'}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  overviewScroll: { gap: 14, paddingBottom: 32 },
  addingRoot: { flex: 1, position: 'relative' },
  addingScroll: { gap: 14, paddingBottom: 76 },
  headerRow: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 },
  headerTextWrap: { flex: 1, gap: 4 },
  title: { fontSize: 22, fontWeight: '700', color: COLORS.textPrimary },
  subtitle: { fontSize: 13, color: COLORS.textMuted },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  pillBtn: { paddingHorizontal: 16, paddingVertical: 9, borderRadius: 20, backgroundColor: COLORS.surface },
  pillBtnActive: { backgroundColor: COLORS.textPrimary },
  pillBtnText: { fontSize: 13, fontWeight: '600', color: COLORS.textPrimary },
  pillBtnTextActive: { color: COLORS.bg },
  circleBtn: { width: 38, height: 38, borderRadius: 19, backgroundColor: COLORS.surface, alignItems: 'center', justifyContent: 'center' },
  emptyCard: { borderWidth: 1, borderStyle: 'dashed', borderColor: COLORS.border, borderRadius: 14, padding: 24, alignItems: 'center', gap: 12 },
  emptyText: { fontSize: 14, fontWeight: '500', color: COLORS.textMuted },
  emptyBtn: { paddingHorizontal: 18, paddingVertical: 10, borderRadius: 10, backgroundColor: COLORS.textPrimary },
  emptyBtnText: { fontSize: 13, fontWeight: '600', color: COLORS.bg },
  listWrap: { borderRadius: 12 },
  itemRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 13, gap: 12 },
  rowBorder: { borderTopWidth: 1, borderTopColor: COLORS.border },
  itemLeft: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12 },
  itemTextWrap: { flex: 1, gap: 2 },
  itemTitle: { fontSize: 14, fontWeight: '500', color: COLORS.textPrimary },
  itemDesc: { fontSize: 12, color: COLORS.textMuted, lineHeight: 17 },
  trashBtn: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.errorBg },
  addHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  addHeaderLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  addTitle: { fontSize: 20, fontWeight: '700', color: COLORS.textPrimary },
  searchInput: { borderWidth: 1, borderColor: COLORS.border, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 10, fontSize: 14, color: COLORS.textPrimary, backgroundColor: COLORS.bg },
  catsRow: { gap: 8, paddingVertical: 2 },
  catChip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 18, borderWidth: 1, borderColor: COLORS.border, backgroundColor: COLORS.bg },
  catChipActive: { borderColor: COLORS.textPrimary, backgroundColor: COLORS.textPrimary },
  catChipText: { fontSize: 12, fontWeight: '600', color: COLORS.textSecondary },
  catChipTextActive: { color: COLORS.bg },
  noMatchText: { fontSize: 14, color: COLORS.textMuted, textAlign: 'center', paddingVertical: 28 },
  toggleCircle: { width: 32, height: 32, borderRadius: 16, borderWidth: 1, borderColor: COLORS.border, alignItems: 'center', justifyContent: 'center' },
  toggleCircleActive: { backgroundColor: COLORS.textPrimary, borderColor: COLORS.textPrimary },
  doneBar: { paddingTop: 12, borderTopWidth: 1, borderTopColor: COLORS.border, alignItems: 'flex-end' },
  doneBtn: { paddingHorizontal: 22, paddingVertical: 11, borderRadius: 10, backgroundColor: COLORS.textPrimary },
  floatingDoneBtn: { position: 'absolute', right: 4, bottom: 12, paddingHorizontal: 22, paddingVertical: 12, borderRadius: 12, backgroundColor: COLORS.textPrimary, elevation: 6, shadowColor: '#000', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.2, shadowRadius: 6 },
  doneBtnDisabled: { opacity: 0.5 },
  doneBtnText: { fontSize: 14, fontWeight: '600', color: COLORS.bg },
});
