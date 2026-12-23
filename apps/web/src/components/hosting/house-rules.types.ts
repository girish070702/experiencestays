export type SmokingPolicyValue = 'NOT_ALLOWED' | 'ALLOWED' | 'OUTDOORS_ONLY';

export type HouseRulePanelId =
  | 'guests'
  | 'pets'
  | 'smoking'
  | 'quiet-hours'
  | 'events'
  | 'commercial-photography'
  | 'lock-up'
  | 'during-stay'
  | 'before-checkout'
  | 'fines';

export interface HouseRulesState {
  petsAllowed: boolean | null;
  smokingPolicy: SmokingPolicyValue | null;
  quietHoursStart: string | null;
  quietHoursEnd: string | null;
  eventsAllowed: boolean | null;
  commercialPhotographyAllowed: boolean | null;
  lockUpRequired: boolean | null;
  lockUpInstructions: string;
  duringStay: string;
  beforeCheckout: string;
  finesDetails: string;
}

export const QUIET_HOURS_SLOTS: readonly string[] = [
  '12:00 am',
  '1:00 am',
  '2:00 am',
  '3:00 am',
  '4:00 am',
  '5:00 am',
  '6:00 am',
  '7:00 am',
  '8:00 am',
  '9:00 am',
  '10:00 am',
  '11:00 am',
  '12:00 pm',
  '1:00 pm',
  '2:00 pm',
  '3:00 pm',
  '4:00 pm',
  '5:00 pm',
  '6:00 pm',
  '7:00 pm',
  '8:00 pm',
  '9:00 pm',
  '10:00 pm',
  '11:00 pm',
];

export function normalizeHouseRules(raw?: Record<string, unknown> | null): HouseRulesState {
  const r = raw && typeof raw === 'object' ? raw : {};
  return {
    petsAllowed: typeof r.petsAllowed === 'boolean' ? r.petsAllowed : null,
    smokingPolicy:
      r.smokingPolicy === 'NOT_ALLOWED' ||
      r.smokingPolicy === 'ALLOWED' ||
      r.smokingPolicy === 'OUTDOORS_ONLY'
        ? r.smokingPolicy
        : null,
    quietHoursStart: typeof r.quietHoursStart === 'string' ? r.quietHoursStart : null,
    quietHoursEnd: typeof r.quietHoursEnd === 'string' ? r.quietHoursEnd : null,
    eventsAllowed: typeof r.eventsAllowed === 'boolean' ? r.eventsAllowed : null,
    commercialPhotographyAllowed:
      typeof r.commercialPhotographyAllowed === 'boolean' ? r.commercialPhotographyAllowed : null,
    lockUpRequired: typeof r.lockUpRequired === 'boolean' ? r.lockUpRequired : null,
    lockUpInstructions: typeof r.lockUpInstructions === 'string' ? r.lockUpInstructions : '',
    duringStay: typeof r.duringStay === 'string' ? r.duringStay : '',
    beforeCheckout: typeof r.beforeCheckout === 'string' ? r.beforeCheckout : '',
    finesDetails: typeof r.finesDetails === 'string' ? r.finesDetails : '',
  };
}

export function getHouseRuleSummaryItems(
  rules: HouseRulesState,
  guestCapacity: number,
): Array<{ id: HouseRulePanelId; label: string }> {
  const items: Array<{ id: HouseRulePanelId; label: string }> = [
    { id: 'guests', label: `Up to ${Math.max(1, guestCapacity)} overnight guests` },
  ];
  if (rules.petsAllowed !== null) {
    items.push({ id: 'pets', label: rules.petsAllowed ? 'Pets allowed' : 'No pets' });
  }
  if (rules.smokingPolicy !== null) {
    items.push({
      id: 'smoking',
      label:
        rules.smokingPolicy === 'ALLOWED'
          ? 'Smoking allowed'
          : rules.smokingPolicy === 'OUTDOORS_ONLY'
            ? 'Smoking allowed outdoors only'
            : 'No smoking',
    });
  }
  if (rules.quietHoursStart && rules.quietHoursEnd) {
    items.push({
      id: 'quiet-hours',
      label: `Quiet hours (${rules.quietHoursStart}–${rules.quietHoursEnd})`,
    });
  }
  if (rules.eventsAllowed !== null) {
    items.push({ id: 'events', label: rules.eventsAllowed ? 'Events allowed' : 'No events' });
  }
  if (rules.commercialPhotographyAllowed !== null) {
    items.push({
      id: 'commercial-photography',
      label: rules.commercialPhotographyAllowed
        ? 'Commercial photography allowed'
        : 'No commercial photography',
    });
  }
  if (rules.lockUpRequired) {
    items.push({ id: 'lock-up', label: 'Lock up at checkout' });
  }
  if (rules.duringStay.trim()) items.push({ id: 'during-stay', label: 'During the stay' });
  if (rules.beforeCheckout.trim()) items.push({ id: 'before-checkout', label: 'Before checkout' });
  return items;
}
