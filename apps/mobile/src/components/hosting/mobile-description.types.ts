export type DescriptionSectionKey =
  | 'propertyDescription'
  | 'propertyDetailsText'
  | 'guestAccessText'
  | 'guestInteractionText'
  | 'otherDetailsText';

export interface DescriptionFields {
  propertyDescription: string;
  propertyDetailsText: string;
  guestAccessText: string;
  guestInteractionText: string;
  otherDetailsText: string;
}

export const DESCRIPTION_SECTIONS: ReadonlyArray<{
  key: DescriptionSectionKey;
  title: string;
  placeholder: string;
  maxLength: number;
  showCounter?: boolean;
}> = [
  {
    key: 'propertyDescription',
    title: 'Listing description',
    placeholder: 'Share what makes your place special and welcoming for guests.',
    maxLength: 500,
    showCounter: true,
  },
  {
    key: 'propertyDetailsText',
    title: 'Your property',
    placeholder: 'Describe the rooms, layout, and atmosphere of your space.',
    maxLength: 2000,
  },
  {
    key: 'guestAccessText',
    title: 'Guest access',
    placeholder: 'Let guests know which parts of the space they can use.',
    maxLength: 2000,
  },
  {
    key: 'guestInteractionText',
    title: 'Interaction with guests',
    placeholder: "Tell guests how available you'll be during their stay.",
    maxLength: 2000,
  },
  {
    key: 'otherDetailsText',
    title: 'Other details to note',
    placeholder: "Include any other info you'd like guests to know before booking your place.",
    maxLength: 2000,
  },
];

export function normalizeDescriptionFields(
  raw?: Partial<Record<DescriptionSectionKey, string | null>> | null,
): DescriptionFields {
  return {
    propertyDescription: typeof raw?.propertyDescription === 'string' ? raw.propertyDescription : '',
    propertyDetailsText: typeof raw?.propertyDetailsText === 'string' ? raw.propertyDetailsText : '',
    guestAccessText: typeof raw?.guestAccessText === 'string' ? raw.guestAccessText : '',
    guestInteractionText:
      typeof raw?.guestInteractionText === 'string' ? raw.guestInteractionText : '',
    otherDetailsText: typeof raw?.otherDetailsText === 'string' ? raw.otherDetailsText : '',
  };
}
