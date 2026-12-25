import React, { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../../theme/tokens';
import { MobileMaximumGuestsEditor } from './MobileMaximumGuestsEditor';
import { HouseRulePanelId, HouseRulesState, SmokingPolicyValue } from './mobile-house-rules.types';
import {
  MobileAdditionalRuleTextPanel,
  MobileLockUpPanel,
  MobileQuietHoursPanel,
  MobileRadioChoicePanel,
} from './MobileHouseRulesPanels';

interface MobileHouseRulesEditorProps {
  rules: HouseRulesState;
  guestCapacity: number;
  readOnly?: boolean;
  onRegisterBack?: (fn: (() => boolean) | null) => void;
  onSaveHouseRules: (patch: Partial<HouseRulesState>) => Promise<boolean>;
  onSaveGuestCapacity: (nextCapacity: number) => Promise<boolean>;
}

export const MobileHouseRulesEditor: React.FC<MobileHouseRulesEditorProps> = ({
  rules,
  guestCapacity,
  readOnly = false,
  onRegisterBack,
  onSaveHouseRules,
  onSaveGuestCapacity,
}) => {
  const [selectedPanel, setSelectedPanel] = useState<HouseRulePanelId | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    onRegisterBack?.(selectedPanel ? () => { setSelectedPanel(null); return true; } : null);
    return () => onRegisterBack?.(null);
  }, [selectedPanel, onRegisterBack]);

  const saveRule = async (patch: Partial<HouseRulesState>) => {
    if (isSaving || readOnly) return;
    setIsSaving(true);
    try {
      const ok = await onSaveHouseRules(patch);
      if (ok) setSelectedPanel(null);
    } finally {
      setIsSaving(false);
    }
  };

  const standardRows: Array<{
    id: HouseRulePanelId;
    title: string;
    subtitle?: string;
    icon: keyof typeof MaterialCommunityIcons.glyphMap;
  }> = [
    { id: 'guests', title: `Up to ${Math.max(1, guestCapacity)} overnight guests`, icon: 'account-group-outline' },
    {
      id: 'pets',
      title: rules.petsAllowed === true ? 'Pets allowed' : rules.petsAllowed === false ? 'No pets' : 'Pets (Add details)',
      icon: 'paw-outline',
    },
    {
      id: 'smoking',
      title:
        rules.smokingPolicy === 'ALLOWED'
          ? 'Smoking allowed'
          : rules.smokingPolicy === 'OUTDOORS_ONLY'
            ? 'Smoking allowed outdoors only'
            : rules.smokingPolicy === 'NOT_ALLOWED'
              ? 'No smoking'
              : 'Smoking (Add details)',
      subtitle: 'Includes vaping and e-cigarettes',
      icon: rules.smokingPolicy === 'NOT_ALLOWED' ? 'smoking-off' : 'smoking',
    },
    {
      id: 'quiet-hours',
      title: 'Quiet hours',
      subtitle: rules.quietHoursStart && rules.quietHoursEnd ? `${rules.quietHoursStart}–${rules.quietHoursEnd}` : 'Add quiet hours',
      icon: 'clock-outline',
    },
    {
      id: 'events',
      title: rules.eventsAllowed === true ? 'Events allowed' : rules.eventsAllowed === false ? 'No events' : 'Events (Add details)',
      icon: 'party-popper',
    },
    {
      id: 'commercial-photography',
      title:
        rules.commercialPhotographyAllowed === true
          ? 'Commercial photography allowed'
          : rules.commercialPhotographyAllowed === false
            ? 'No commercial photography'
            : 'Commercial photography (Add details)',
      subtitle: 'Includes commercial filming',
      icon: 'camera-outline',
    },
    {
      id: 'lock-up',
      title:
        rules.lockUpRequired === true
          ? 'Lock up at checkout'
          : rules.lockUpRequired === false
            ? 'Lock up not required'
            : 'Lock up at checkout (Add details)',
      subtitle: rules.lockUpInstructions.trim() || undefined,
      icon: 'key-outline',
    },
  ];

  if (selectedPanel) {
    return (
      <View style={styles.wrap}>
        <View style={styles.subHeader}>
          <TouchableOpacity onPress={() => setSelectedPanel(null)} accessibilityLabel="Back to house rules" style={styles.backBtn}>
            <Ionicons name="arrow-back" size={18} color={COLORS.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.subHeaderTitle}>House rules</Text>
        </View>

        {selectedPanel === 'guests' && (
          <MobileMaximumGuestsEditor
            savedGuestCapacity={guestCapacity}
            readOnly={readOnly}
            onSaveGuestCapacity={async (next) => {
              const ok = await onSaveGuestCapacity(next);
              if (ok) setSelectedPanel(null);
              return ok;
            }}
          />
        )}
        {selectedPanel === 'pets' && (
          <MobileRadioChoicePanel
            title="Pets"
            subtitle="You can refuse pets but generally must accommodate service animals."
            learnMoreText="Assistance/service animals are generally accommodated under platform accessibility standards."
            options={[{ value: 'false', label: 'Not allowed' }, { value: 'true', label: 'Allowed' }]}
            savedValue={rules.petsAllowed === null ? null : String(rules.petsAllowed)}
            isSaving={isSaving}
            readOnly={readOnly}
            onRemove={() => void saveRule({ petsAllowed: null })}
            onSave={(val) => void saveRule({ petsAllowed: val === 'true' })}
          />
        )}
        {selectedPanel === 'smoking' && (
          <MobileRadioChoicePanel
            title="Smoking"
            subtitle="This rule includes vaping and e-cigarettes."
            options={[
              { value: 'NOT_ALLOWED', label: 'Not allowed' },
              { value: 'ALLOWED', label: 'Allowed' },
              { value: 'OUTDOORS_ONLY', label: 'Allowed outdoors only' },
            ]}
            savedValue={rules.smokingPolicy}
            isSaving={isSaving}
            readOnly={readOnly}
            onRemove={() => void saveRule({ smokingPolicy: null })}
            onSave={(val) => void saveRule({ smokingPolicy: val as SmokingPolicyValue })}
          />
        )}
        {selectedPanel === 'quiet-hours' && (
          <MobileQuietHoursPanel
            start={rules.quietHoursStart}
            end={rules.quietHoursEnd}
            isSaving={isSaving}
            readOnly={readOnly}
            onRemove={() => void saveRule({ quietHoursStart: null, quietHoursEnd: null })}
            onSave={(s, e) => void saveRule({ quietHoursStart: s, quietHoursEnd: e })}
          />
        )}
        {selectedPanel === 'events' && (
          <MobileRadioChoicePanel
            title="Events"
            options={[{ value: 'false', label: 'Not allowed' }, { value: 'true', label: 'Allowed' }]}
            savedValue={rules.eventsAllowed === null ? null : String(rules.eventsAllowed)}
            isSaving={isSaving}
            readOnly={readOnly}
            onRemove={() => void saveRule({ eventsAllowed: null })}
            onSave={(val) => void saveRule({ eventsAllowed: val === 'true' })}
          />
        )}
        {selectedPanel === 'commercial-photography' && (
          <MobileRadioChoicePanel
            title="Commercial photography"
            subtitle="This rule includes commercial filming."
            options={[{ value: 'false', label: 'Not allowed' }, { value: 'true', label: 'Allowed' }]}
            savedValue={rules.commercialPhotographyAllowed === null ? null : String(rules.commercialPhotographyAllowed)}
            isSaving={isSaving}
            readOnly={readOnly}
            onRemove={() => void saveRule({ commercialPhotographyAllowed: null })}
            onSave={(val) => void saveRule({ commercialPhotographyAllowed: val === 'true' })}
          />
        )}
        {selectedPanel === 'lock-up' && (
          <MobileLockUpPanel
            rules={rules}
            isSaving={isSaving}
            readOnly={readOnly}
            onRemove={() => void saveRule({ lockUpRequired: null, lockUpInstructions: '' })}
            onSave={(req, instr) => void saveRule({ lockUpRequired: req, lockUpInstructions: instr })}
          />
        )}
        {selectedPanel === 'during-stay' && (
          <MobileAdditionalRuleTextPanel
            title="During the stay"
            placeholder="Share clear house rules guests should follow during their stay (e.g. quiet hours, society gate timings, ID rules)."
            tipsMessage="Use short bullet points for noise limits, unregistered visitors, gate timings, or local police/ID verification rules."
            savedValue={rules.duringStay}
            isSaving={isSaving}
            readOnly={readOnly}
            onCancel={() => setSelectedPanel(null)}
            onSave={(val) => void saveRule({ duringStay: val })}
          />
        )}
        {selectedPanel === 'before-checkout' && (
          <MobileAdditionalRuleTextPanel
            title="Before checkout"
            placeholder="Share checkout steps for guests (e.g. turn off AC & lights, lock main door, return keys to lockbox)."
            tipsMessage="Keep checkout instructions brief and easy to follow—such as turning off appliances, locking doors, and returning keys."
            savedValue={rules.beforeCheckout}
            isSaving={isSaving}
            readOnly={readOnly}
            onCancel={() => setSelectedPanel(null)}
            onSave={(val) => void saveRule({ beforeCheckout: val })}
          />
        )}
        {selectedPanel === 'fines' && (
          <MobileAdditionalRuleTextPanel
            title="Government & HOA fines"
            placeholder="Describe any fines that could be charged by your local government or homeowners' association (HOA)."
            tipsMessage="Clearly state any official society/HOA or municipal penalties (e.g. noise violations, improper parking, littering)."
            savedValue={rules.finesDetails}
            isSaving={isSaving}
            readOnly={readOnly}
            onCancel={() => setSelectedPanel(null)}
            onSave={(val) => void saveRule({ finesDetails: val })}
          />
        )}
      </View>
    );
  }

  return (
    <View style={styles.wrap}>
      <Text style={styles.pageTitle}>House rules</Text>

      <View style={styles.sectionBlock}>
        <Text style={styles.sectionHeading}>Standard house rules</Text>
        <Text style={styles.sectionSub}>
          Guests are expected to follow your rules, and Experience Stays is here to help if they don&apos;t.
        </Text>
        <View style={styles.cardsStack}>
          {standardRows.map((row) => (
            <TouchableOpacity key={row.id} onPress={() => setSelectedPanel(row.id)} style={styles.ruleCard}>
              <MaterialCommunityIcons name={row.icon} size={20} color={COLORS.textSecondary} />
              <View style={styles.cardTextWrap}>
                <Text style={styles.cardTitle}>{row.title}</Text>
                {!!row.subtitle && <Text style={styles.cardSub} numberOfLines={2}>{row.subtitle}</Text>}
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.sectionBlock}>
        <Text style={styles.sectionHeading}>Additional rules</Text>
        <Text style={styles.sectionSub}>
          If there&apos;s anything else you expect guests to do during their stay, add it here.{' '}
          <Text
            onPress={() => Alert.alert('Additional house rules', 'Additional rules are shown to guests before they book and in their trip guide. Keep rules clear, fair, and compliant with local laws.')}
            style={styles.underlineLink}
          >
            Learn more
          </Text>
        </Text>
        <View style={styles.cardsStack}>
          {[
            { id: 'during-stay' as HouseRulePanelId, title: 'During the stay', subtitle: rules.duringStay.trim() || 'Add details', icon: 'home-outline' as const },
            { id: 'before-checkout' as HouseRulePanelId, title: 'Before checkout', subtitle: rules.beforeCheckout.trim() || 'Add details', icon: 'door-closed' as const },
          ].map((row) => (
            <TouchableOpacity key={row.id} onPress={() => setSelectedPanel(row.id)} style={styles.ruleCard}>
              <MaterialCommunityIcons name={row.icon} size={20} color={COLORS.textSecondary} />
              <View style={styles.cardTextWrap}>
                <Text style={styles.cardTitle}>{row.title}</Text>
                <Text style={styles.cardSub} numberOfLines={2}>{row.subtitle}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity onPress={() => setSelectedPanel('fines')} style={styles.finesBox}>
          <Text style={styles.finesDesc}>
            Let guests know about any fines that could be charged by your local government or homeowners&apos; association (HOA).
          </Text>
          <Text style={styles.finesLink}>{rules.finesDetails.trim() ? 'Edit details' : 'Add details'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: { gap: 18, paddingVertical: 4 },
  pageTitle: { fontSize: 22, fontWeight: '700', color: COLORS.textPrimary },
  subHeader: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  backBtn: { width: 38, height: 38, borderRadius: 19, backgroundColor: COLORS.surface, alignItems: 'center', justifyContent: 'center' },
  subHeaderTitle: { fontSize: 20, fontWeight: '700', color: COLORS.textPrimary },
  sectionBlock: { gap: 6 },
  sectionHeading: { fontSize: 16, fontWeight: '600', color: COLORS.textPrimary },
  sectionSub: { fontSize: 12, color: COLORS.textMuted, lineHeight: 18 },
  underlineLink: { textDecorationLine: 'underline', fontWeight: '600', color: COLORS.textPrimary },
  cardsStack: { gap: 10, marginTop: 8 },
  ruleCard: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border, backgroundColor: COLORS.bg, paddingHorizontal: 16, paddingVertical: 14 },
  cardTextWrap: { flex: 1, gap: 2 },
  cardTitle: { fontSize: 14, fontWeight: '600', color: COLORS.textPrimary },
  cardSub: { fontSize: 12, color: COLORS.textMuted, lineHeight: 17 },
  finesBox: { marginTop: 10, borderRadius: 14, backgroundColor: COLORS.surface, paddingHorizontal: 16, paddingVertical: 14, gap: 6 },
  finesDesc: { fontSize: 12, color: COLORS.textSecondary, lineHeight: 18 },
  finesLink: { fontSize: 12, fontWeight: '600', color: COLORS.textPrimary, textDecorationLine: 'underline' },
});
