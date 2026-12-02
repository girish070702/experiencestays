import { Ionicons } from '@expo/vector-icons';
import { MobileUserProfile } from '../../services/auth-api';

export type ProfileViewMode =
  | 'HUB'
  | 'VIEW_PROFILE'
  | 'EDIT_PROFILE'
  | 'UNDER_DEV'
  | 'BECOME_HOST'
  | 'HOST_LISTINGS';

export interface PromptConfig {
  key: keyof MobileUserProfile;
  label: string;
  modalTitle: string;
  modalSubtitle: string;
  placeholder: string;
  maxLength: number;
  iconName: keyof typeof Ionicons.glyphMap;
}

export const PROMPT_CONFIGS: PromptConfig[] = [
  {
    key: 'work',
    label: 'My work',
    modalTitle: 'What do you do for work?',
    modalSubtitle:
      "Tell us what your profession is. If you don't have a traditional job, tell us your life's calling. Example: Nurse, parent to four kids, or retired surfer.",
    placeholder: 'Nurse, Engineer, Teacher...',
    maxLength: 20,
    iconName: 'briefcase-outline',
  },
  {
    key: 'dreamDestination',
    label: "Where I've always wanted to go",
    modalTitle: 'Where have you always wanted to go?',
    modalSubtitle: "Tell us about a place you've been daydreaming of visiting.",
    placeholder: 'Kyoto, Switzerland, Amalfi Coast...',
    maxLength: 50,
    iconName: 'globe-outline',
  },
  {
    key: 'uselessSkill',
    label: 'My most useless skill',
    modalTitle: 'What is your most useless skill?',
    modalSubtitle: 'Everyone has a secret talent that solves zero world problems.',
    placeholder: 'Wiggling ears, juggling pens...',
    maxLength: 50,
    iconName: 'sparkles-outline',
  },
  {
    key: 'pets',
    label: 'Pets',
    modalTitle: 'Do you have any pets?',
    modalSubtitle: 'Tell hosts and fellow travelers about your companions.',
    placeholder: 'Golden retriever named Milo, 2 rescue cats...',
    maxLength: 50,
    iconName: 'paw-outline',
  },
  {
    key: 'birthDecade',
    label: 'Decade I was born',
    modalTitle: 'Which decade were you born?',
    modalSubtitle: 'Share your era to connect with people from your generation.',
    placeholder: '90s, 80s, 2000s...',
    maxLength: 30,
    iconName: 'hourglass-outline',
  },
  {
    key: 'school',
    label: 'Where I went to school',
    modalTitle: 'Where did you go to school?',
    modalSubtitle: 'Whether university, high school, or trade school, share your alma mater.',
    placeholder: 'University of Rajasthan, IIT Delhi...',
    maxLength: 50,
    iconName: 'school-outline',
  },
  {
    key: 'timeSpentOn',
    label: 'I spend too much time',
    modalTitle: 'What do you spend too much time doing?',
    modalSubtitle: 'Share a hobby, guilty pleasure, or passion project.',
    placeholder: 'Reading fantasy novels, brewing specialty coffee...',
    maxLength: 50,
    iconName: 'time-outline',
  },
  {
    key: 'favSong',
    label: 'My favourite song in secondary school',
    modalTitle: 'What was your favourite song in secondary school?',
    modalSubtitle: 'Bring back the soundtrack of your youth.',
    placeholder: 'Wonderwall, Kun Faya Kun, Yellow...',
    maxLength: 50,
    iconName: 'musical-notes-outline',
  },
  {
    key: 'funFact',
    label: 'My fun fact',
    modalTitle: 'What is your fun fact?',
    modalSubtitle: 'Share an unexpected or quirky truth about yourself.',
    placeholder: 'I have visited 14 countries solo...',
    maxLength: 50,
    iconName: 'bulb-outline',
  },
  {
    key: 'biographyTitle',
    label: 'My biography title would be',
    modalTitle: 'What would your biography title be?',
    modalSubtitle: 'If your life were a bestseller, what would be on the front cover?',
    placeholder: 'Coffee First, Logic Later...',
    maxLength: 50,
    iconName: 'book-outline',
  },
  {
    key: 'languages',
    label: 'Languages I speak',
    modalTitle: 'Which languages do you speak?',
    modalSubtitle: 'Listing your languages helps hosts communicate comfortably.',
    placeholder: 'English, Hindi, French...',
    maxLength: 50,
    iconName: 'language-outline',
  },
  {
    key: 'obsessedWith',
    label: "I'm obsessed with",
    modalTitle: 'What are you obsessed with?',
    modalSubtitle: 'Share whatever has been completely captivating your mind lately.',
    placeholder: 'Sourdough baking, minimalist interior design...',
    maxLength: 50,
    iconName: 'heart-outline',
  },
  {
    key: 'location',
    label: 'Where I live',
    modalTitle: 'Where do you live?',
    modalSubtitle: 'Tell others your hometown, base city, or country.',
    placeholder: 'Jaipur, Rajasthan, India',
    maxLength: 50,
    iconName: 'location-outline',
  },
];

export interface LifestyleInterest {
  id: string;
  label: string;
  iconName: keyof typeof Ionicons.glyphMap;
}

export const ALL_INTERESTS: LifestyleInterest[] = [
  { id: 'Food scenes', label: 'Food scenes', iconName: 'restaurant-outline' },
  { id: 'Outdoors', label: 'Outdoors', iconName: 'leaf-outline' },
  { id: 'Live music', label: 'Live music', iconName: 'musical-notes-outline' },
  { id: 'Photography', label: 'Photography', iconName: 'camera-outline' },
  { id: 'Films', label: 'Films', iconName: 'film-outline' },
  { id: 'Coffee', label: 'Coffee', iconName: 'cafe-outline' },
  { id: 'Cooking', label: 'Cooking', iconName: 'flame-outline' },
  { id: 'Nightlife', label: 'Nightlife', iconName: 'sparkles-outline' },
  { id: 'Shopping', label: 'Shopping', iconName: 'bag-outline' },
  { id: 'Fitness', label: 'Fitness', iconName: 'barbell-outline' },
  { id: 'Animals', label: 'Animals', iconName: 'paw-outline' },
  { id: 'Local culture', label: 'Local culture', iconName: 'business-outline' },
  { id: 'Swimming', label: 'Swimming', iconName: 'water-outline' },
  { id: 'Reading', label: 'Reading', iconName: 'book-outline' },
  { id: 'Cars', label: 'Cars', iconName: 'car-outline' },
  { id: 'Live sports', label: 'Live sports', iconName: 'trophy-outline' },
];

export const STAMP_DESTINATIONS = [
  'Jaipur, India',
  'Goa, India',
  'Manali, India',
  'Udaipur, India',
  'Rishikesh, India',
  'Kerala, India',
  'Mumbai, India',
  'Bengaluru, India',
];
