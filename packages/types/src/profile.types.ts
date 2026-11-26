export type ProfileVisibility = 'ANYONE' | 'TRAVEL_COMPANIONS' | 'ONLY_HOSTS_CONNECTIONS';

export interface UserProfileData {
  id: string;
  userId: string;
  visibility: ProfileVisibility;
  hasSeenOnboarding: boolean;
  avatarUrl?: string | null;
  aboutMe?: string | null;
  work?: string | null;
  dreamDestination?: string | null;
  uselessSkill?: string | null;
  pets?: string | null;
  birthDecade?: string | null;
  school?: string | null;
  timeSpentOn?: string | null;
  favSong?: string | null;
  funFact?: string | null;
  biographyTitle?: string | null;
  languages: string[];
  obsessedWith?: string | null;
  location?: string | null;
  showTravelStamps: boolean;
  travelStamps?: any | null;
  interests: string[];
  createdAt: string;
  updatedAt: string;
}

export interface UpdateUserProfileDto {
  visibility?: ProfileVisibility;
  hasSeenOnboarding?: boolean;
  avatarUrl?: string;
  aboutMe?: string;
  work?: string;
  dreamDestination?: string;
  uselessSkill?: string;
  pets?: string;
  birthDecade?: string;
  school?: string;
  timeSpentOn?: string;
  favSong?: string;
  funFact?: string;
  biographyTitle?: string;
  languages?: string[];
  obsessedWith?: string;
  location?: string;
  showTravelStamps?: boolean;
  travelStamps?: any;
  interests?: string[];
}
