export type AccessibilityFeatureId =
  | 'disabled_parking_spot'
  | 'lit_path_to_entrance'
  | 'step_free_access'
  | 'wide_entrance_32in'
  | 'pool_or_hot_tub_hoist'
  | 'ceiling_or_mobile_hoist';

export interface AccessibilityFeatureSpec {
  id: AccessibilityFeatureId;
  title: string;
  criteria: string;
  photoGuideline: string;
}

export const ACCESSIBILITY_FEATURES: readonly AccessibilityFeatureSpec[] = [
  {
    id: 'disabled_parking_spot',
    title: 'Disabled parking spot',
    criteria: 'There is a disabled parking spot or a parking space at least 2.4m wide.',
    photoGuideline:
      'Take a clear daytime photo showing the designated parking bay or wide level parking area and its path toward the entrance.',
  },
  {
    id: 'lit_path_to_entrance',
    title: 'Lit path to the guest entrance',
    criteria: 'The pavement or path that leads to the guest entrance is well lit at night.',
    photoGuideline:
      'Take a photo at dusk or night showing pathway lights clearly illuminating the walkway up to the guest entrance.',
  },
  {
    id: 'step_free_access',
    title: 'Step-free access',
    criteria:
      "There are no steps, stairs or curbs on the entire path from a guest's arrival to the listing entrance. For some listings like apartments, this includes all exterior pathways, hallways, elevators or anything else a guest will encounter on the way to the home. Any door thresholds or pathway obstacles must be less than 2 inches (5 cm) high.",
    photoGuideline:
      'Show the continuous step-free route from the arrival/parking area or street through to the front door, including any ramps or lifts.',
  },
  {
    id: 'wide_entrance_32in',
    title: 'Guest entrance wider than 32 inches (81 centimetres)',
    criteria: 'The doorway to the guest entrance is at least 32 inches (81 cm) wide.',
    photoGuideline:
      'Show the entrance doorway open with a tape measure or clear framing demonstrating unobstructed width of at least 81 cm.',
  },
  {
    id: 'pool_or_hot_tub_hoist',
    title: 'Swimming pool or hot tub hoist',
    criteria:
      'There is a permanently installed or portable hoist that helps guests get into and out of the swimming pool or hot tub.',
    photoGuideline:
      'Include a clear photo showing the pool or hot tub hoist positioned beside the water.',
  },
  {
    id: 'ceiling_or_mobile_hoist',
    title: 'Ceiling or mobile hoist',
    criteria:
      'There is a ceiling-mounted or mobile hoist available to assist guests with transfers inside the home.',
    photoGuideline:
      'Include a photo showing the ceiling track or mobile hoist unit ready for guest use.',
  },
];

const FEATURE_BY_ID = new Map<string, AccessibilityFeatureSpec>(
  ACCESSIBILITY_FEATURES.map((f) => [f.id, f]),
);

export function getAccessibilityFeatureLabel(id: string): string {
  return FEATURE_BY_ID.get(id)?.title ?? id.replace(/_/g, ' ');
}

export function normalizeAccessibilityFeatures(raw: unknown): AccessibilityFeatureId[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<AccessibilityFeatureId>();
  const out: AccessibilityFeatureId[] = [];
  for (const item of raw) {
    if (typeof item !== 'string') continue;
    const clean = item.trim() as AccessibilityFeatureId;
    if (!FEATURE_BY_ID.has(clean) || seen.has(clean)) continue;
    seen.add(clean);
    out.push(clean);
  }
  return out;
}
