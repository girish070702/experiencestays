import React, { useEffect, useState } from 'react';
import { Alert, StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/tokens';
import {
  composeFormattedAddress,
  LOCATION_FEATURES_LIST,
  LocationEditorState,
  PublicAddressParts,
  SCENIC_VIEWS_LIST,
} from './mobile-location.types';

const PanelFooter: React.FC<{
  canSave: boolean;
  isSaving: boolean;
  readOnly?: boolean;
  onCancel: () => void;
  onSave: () => void;
}> = ({ canSave, isSaving, readOnly, onCancel, onSave }) => {
  if (readOnly) return null;
  return (
    <View style={styles.footerBar}>
      <TouchableOpacity onPress={onCancel} disabled={isSaving} style={styles.cancelBtn}>
        <Text style={styles.cancelText}>Cancel</Text>
      </TouchableOpacity>
      <TouchableOpacity
        disabled={!canSave || isSaving}
        onPress={onSave}
        style={[styles.saveBtn, (!canSave || isSaving) && styles.saveBtnDisabled]}
      >
        <Text style={[styles.saveText, (!canSave || isSaving) && styles.saveTextDisabled]}>
          {isSaving ? 'Saving...' : 'Save'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export const MobileLocationAddressPanel: React.FC<{
  location: LocationEditorState;
  isSaving: boolean;
  readOnly?: boolean;
  onCancel: () => void;
  onSave: (patch: Record<string, unknown>) => Promise<void>;
}> = ({ location, isSaving, readOnly, onCancel, onSave }) => {
  const [parts, setParts] = useState<PublicAddressParts>(location.publicAddressParts);
  useEffect(() => setParts(location.publicAddressParts), [location.publicAddressParts]);

  const isDirty = JSON.stringify(parts) !== JSON.stringify(location.publicAddressParts);
  const fields: Array<{ key: keyof PublicAddressParts; label: string }> = [
    { key: 'flatHouse', label: 'Flat, house, etc. (if applicable)' },
    { key: 'streetAddress', label: 'Street address' },
    { key: 'landmark', label: 'Nearby landmark (if applicable)' },
    { key: 'locality', label: 'District/locality (if applicable)' },
    { key: 'city', label: 'City/town' },
    { key: 'state', label: 'State/union territory' },
    { key: 'postalCode', label: 'PIN code' },
  ];

  return (
    <View style={styles.panelWrap}>
      <Text style={styles.panelTitle}>Address</Text>
      <View style={styles.addressCard}>
        {fields.map((f, idx) => (
          <View key={f.key} style={[styles.addressRow, idx > 0 && styles.rowBorder]}>
            <Text style={styles.addressLabel}>{f.label}</Text>
            <TextInput
              maxLength={200}
              value={parts[f.key]}
              editable={!readOnly && !isSaving}
              onChangeText={(text) => setParts((prev) => ({ ...prev, [f.key]: text }))}
              style={styles.addressInput}
            />
          </View>
        ))}
      </View>
      <PanelFooter
        canSave={isDirty}
        isSaving={isSaving}
        readOnly={readOnly}
        onCancel={onCancel}
        onSave={() => {
          const composed = composeFormattedAddress(parts);
          void onSave({
            publicAddressParts: parts,
            ...(composed ? { formattedAddress: composed } : {}),
            ...(parts.city.trim() ? { city: parts.city.trim() } : {}),
            ...(parts.state.trim() ? { state: parts.state.trim() } : {}),
            postalCode: parts.postalCode.trim(),
          });
        }}
      />
    </View>
  );
};

export const MobileLocationSharingPanel: React.FC<{
  isPrecise: boolean;
  isSaving: boolean;
  readOnly?: boolean;
  onCancel: () => void;
  onSave: (patch: Record<string, unknown>) => Promise<void>;
}> = ({ isPrecise, isSaving, readOnly, onCancel, onSave }) => {
  const [draft, setDraft] = useState(isPrecise);
  useEffect(() => setDraft(isPrecise), [isPrecise]);

  return (
    <View style={styles.panelWrap}>
      <Text style={styles.panelTitle}>Location sharing</Text>
      <View style={styles.switchRow}>
        <View style={styles.switchTextWrap}>
          <Text style={styles.switchTitle}>Show your home&apos;s specific location</Text>
          <Text style={styles.switchDesc}>
            Help guests understand where they&apos;ll stay by showing your home&apos;s precise location on the map. Turning this on won&apos;t make your address public. Guests only receive your address after a reservation is confirmed.{' '}
            <Text
              onPress={() =>
                Alert.alert(
                  'Location privacy',
                  'Before a booking is confirmed, guests only see the general area or approximate map circle. Your exact street address and house number are shared only after payment confirmation.',
                )
              }
              style={styles.learnMore}
            >
              Learn more
            </Text>
          </Text>
        </View>
        <Switch value={draft} disabled={readOnly || isSaving} onValueChange={setDraft} />
      </View>

      <View style={styles.mapPreviewBox}>
        {draft ? (
          <View style={styles.precisePin}>
            <Ionicons name="home" size={18} color={COLORS.bg} />
          </View>
        ) : (
          <View style={styles.approxCircle}>
            <View style={styles.approxInner}>
              <Ionicons name="home-outline" size={18} color={COLORS.bg} />
            </View>
          </View>
        )}
      </View>

      <PanelFooter
        canSave={draft !== isPrecise}
        isSaving={isSaving}
        readOnly={readOnly}
        onCancel={onCancel}
        onSave={() => void onSave({ isPreciseLocation: draft })}
      />
    </View>
  );
};

export const MobileLocationFeaturesPanel: React.FC<{
  amenityIds: string[];
  isSaving: boolean;
  readOnly?: boolean;
  onCancel: () => void;
  onSave: (patch: Record<string, unknown>) => Promise<void>;
}> = ({ amenityIds, isSaving, readOnly, onCancel, onSave }) => {
  const featureIdSet = new Set(LOCATION_FEATURES_LIST.map((f) => f.id));
  const [selected, setSelected] = useState<string[]>(() => amenityIds.filter((id) => featureIdSet.has(id)));
  useEffect(() => setSelected(amenityIds.filter((id) => featureIdSet.has(id))), [amenityIds]);

  const savedSelected = amenityIds.filter((id) => featureIdSet.has(id));
  const isDirty = selected.length !== savedSelected.length || selected.some((id) => !savedSelected.includes(id));

  return (
    <View style={styles.panelWrap}>
      <Text style={styles.panelTitle}>Location features</Text>
      <View>
        {LOCATION_FEATURES_LIST.map((feat, idx) => {
          const on = selected.includes(feat.id);
          return (
            <View key={feat.id} style={[styles.featureRow, idx > 0 && styles.rowBorder]}>
              <View style={styles.switchTextWrap}>
                <Text style={styles.featureTitle}>{feat.title}</Text>
                {!!feat.description && <Text style={styles.featureDesc}>{feat.description}</Text>}
              </View>
              <Switch
                value={on}
                disabled={readOnly || isSaving}
                onValueChange={(val) =>
                  setSelected((prev) => (val ? [...prev, feat.id] : prev.filter((id) => id !== feat.id)))
                }
              />
            </View>
          );
        })}
      </View>
      <PanelFooter
        canSave={isDirty}
        isSaving={isSaving}
        readOnly={readOnly}
        onCancel={onCancel}
        onSave={() => {
          const otherAmenities = amenityIds.filter((id) => !featureIdSet.has(id));
          void onSave({ amenityIds: [...otherAmenities, ...selected] });
        }}
      />
    </View>
  );
};

export const MobileLocationTextPanel: React.FC<{
  title: string;
  placeholder: string;
  fieldKey: 'neighbourhoodDescription' | 'gettingAroundText';
  savedValue: string;
  isSaving: boolean;
  readOnly?: boolean;
  onCancel: () => void;
  onSave: (patch: Record<string, unknown>) => Promise<void>;
}> = ({ title, placeholder, fieldKey, savedValue, isSaving, readOnly, onCancel, onSave }) => {
  const [draft, setDraft] = useState(savedValue);
  useEffect(() => setDraft(savedValue), [savedValue]);

  return (
    <View style={styles.panelWrap}>
      <Text style={styles.panelTitle}>{title}</Text>
      <TextInput
        multiline
        textAlignVertical="top"
        maxLength={2000}
        value={draft}
        editable={!readOnly && !isSaving}
        onChangeText={(t) => setDraft(t.slice(0, 2000))}
        placeholder={placeholder}
        placeholderTextColor={COLORS.textMuted}
        style={styles.textarea}
      />
      <PanelFooter
        canSave={draft.trim() !== savedValue.trim()}
        isSaving={isSaving}
        readOnly={readOnly}
        onCancel={onCancel}
        onSave={() => void onSave({ [fieldKey]: draft })}
      />
    </View>
  );
};

export const MobileScenicViewsPanel: React.FC<{
  savedViews: string[];
  isSaving: boolean;
  readOnly?: boolean;
  onCancel: () => void;
  onSave: (patch: Record<string, unknown>) => Promise<void>;
}> = ({ savedViews, isSaving, readOnly, onCancel, onSave }) => {
  const [draft, setDraft] = useState<string[]>(savedViews);
  useEffect(() => setDraft(savedViews), [savedViews]);
  const isDirty = draft.length !== savedViews.length || draft.some((v) => !savedViews.includes(v));

  return (
    <View style={styles.panelWrap}>
      <Text style={styles.panelTitle}>Scenic views</Text>
      <View>
        {SCENIC_VIEWS_LIST.map((view, idx) => {
          const checked = draft.includes(view.id);
          return (
            <TouchableOpacity
              key={view.id}
              disabled={readOnly}
              onPress={() =>
                setDraft((prev) =>
                  prev.includes(view.id) ? prev.filter((id) => id !== view.id) : [...prev, view.id],
                )
              }
              style={[styles.checkRow, idx > 0 && styles.rowBorder]}
            >
              <Text style={styles.featureTitle}>{view.label}</Text>
              <View style={[styles.checkbox, checked && styles.checkboxActive]}>
                {checked && <Ionicons name="checkmark" size={14} color={COLORS.bg} />}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
      <PanelFooter
        canSave={isDirty}
        isSaving={isSaving}
        readOnly={readOnly}
        onCancel={onCancel}
        onSave={() => void onSave({ scenicViews: draft })}
      />
    </View>
  );
};

export const MobileAdjustPinPanel: React.FC<{
  latitude: number | null;
  longitude: number | null;
  isSaving: boolean;
  readOnly?: boolean;
  onCancel: () => void;
  onSave: (patch: Record<string, unknown>) => Promise<void>;
}> = ({ latitude, longitude, isSaving, readOnly, onCancel, onSave }) => {
  const [lat, setLat] = useState(latitude !== null ? String(latitude) : '');
  const [lng, setLng] = useState(longitude !== null ? String(longitude) : '');
  const parsedLat = Number(lat);
  const parsedLng = Number(lng);
  const valid =
    lat.trim() !== '' &&
    lng.trim() !== '' &&
    !Number.isNaN(parsedLat) &&
    !Number.isNaN(parsedLng) &&
    parsedLat >= -90 &&
    parsedLat <= 90 &&
    parsedLng >= -180 &&
    parsedLng <= 180;
  const isDirty = parsedLat !== latitude || parsedLng !== longitude;

  return (
    <View style={styles.panelWrap}>
      <Text style={styles.panelTitle}>Adjust map pin</Text>
      <Text style={styles.pinHint}>Fine-tune the latitude and longitude coordinates for your property pin.</Text>
      <View style={styles.coordRow}>
        <View style={styles.coordBox}>
          <Text style={styles.addressLabel}>Latitude</Text>
          <TextInput keyboardType="numeric" value={lat} editable={!readOnly} onChangeText={setLat} style={styles.addressInput} />
        </View>
        <View style={styles.coordBox}>
          <Text style={styles.addressLabel}>Longitude</Text>
          <TextInput keyboardType="numeric" value={lng} editable={!readOnly} onChangeText={setLng} style={styles.addressInput} />
        </View>
      </View>
      <Text style={styles.pinNote}>Coordinates must be within valid GPS bounds (-90..90, -180..180).</Text>
      <PanelFooter
        canSave={valid && isDirty}
        isSaving={isSaving}
        readOnly={readOnly}
        onCancel={onCancel}
        onSave={() => void onSave({ latitude: parsedLat, longitude: parsedLng })}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  panelWrap: { gap: 14 },
  panelTitle: { fontSize: 20, fontWeight: '700', color: COLORS.textPrimary },
  addressCard: { borderWidth: 1, borderColor: COLORS.border, borderRadius: 14, backgroundColor: COLORS.bg, overflow: 'hidden' },
  addressRow: { paddingHorizontal: 14, paddingVertical: 10 },
  rowBorder: { borderTopWidth: 1, borderTopColor: COLORS.border },
  addressLabel: { fontSize: 11, fontWeight: '500', color: COLORS.textMuted },
  addressInput: { fontSize: 14, color: COLORS.textPrimary, paddingVertical: 4 },
  switchRow: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 },
  switchTextWrap: { flex: 1, gap: 4 },
  switchTitle: { fontSize: 14, fontWeight: '600', color: COLORS.textPrimary },
  switchDesc: { fontSize: 12, color: COLORS.textMuted, lineHeight: 18 },
  learnMore: { textDecorationLine: 'underline', fontWeight: '600', color: COLORS.textPrimary },
  mapPreviewBox: { height: 170, borderRadius: 16, backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border, alignItems: 'center', justifyContent: 'center' },
  approxCircle: { width: 96, height: 96, borderRadius: 48, backgroundColor: 'rgba(17,24,39,0.14)', alignItems: 'center', justifyContent: 'center' },
  approxInner: { width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.textPrimary, alignItems: 'center', justifyContent: 'center' },
  precisePin: { width: 44, height: 44, borderRadius: 22, backgroundColor: COLORS.brand, alignItems: 'center', justifyContent: 'center' },
  featureRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 13, gap: 12 },
  featureTitle: { fontSize: 14, fontWeight: '500', color: COLORS.textPrimary },
  featureDesc: { fontSize: 12, color: COLORS.textMuted },
  textarea: { minHeight: 170, borderWidth: 1, borderColor: COLORS.border, borderRadius: 12, padding: 12, fontSize: 14, color: COLORS.textPrimary, backgroundColor: COLORS.bg },
  checkRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 13 },
  checkbox: { width: 22, height: 22, borderRadius: 5, borderWidth: 1.5, borderColor: COLORS.textMuted, alignItems: 'center', justifyContent: 'center' },
  checkboxActive: { backgroundColor: COLORS.textPrimary, borderColor: COLORS.textPrimary },
  pinHint: { fontSize: 13, color: COLORS.textMuted },
  coordRow: { flexDirection: 'row', gap: 10 },
  coordBox: { flex: 1, borderWidth: 1, borderColor: COLORS.border, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8 },
  pinNote: { fontSize: 12, color: COLORS.textMuted },
  footerBar: { marginTop: 8, paddingTop: 14, borderTopWidth: 1, borderTopColor: COLORS.border, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  cancelBtn: { paddingVertical: 10, paddingHorizontal: 12 },
  cancelText: { fontSize: 14, fontWeight: '600', color: COLORS.textPrimary },
  saveBtn: { paddingHorizontal: 22, paddingVertical: 11, borderRadius: 10, backgroundColor: COLORS.textPrimary },
  saveBtnDisabled: { backgroundColor: COLORS.border },
  saveText: { fontSize: 14, fontWeight: '600', color: COLORS.bg },
  saveTextDisabled: { color: COLORS.textMuted },
});
