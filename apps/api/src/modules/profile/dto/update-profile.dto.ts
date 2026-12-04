import {
  IsString,
  IsOptional,
  IsBoolean,
  IsArray,
  IsEnum,
  MaxLength,
  ArrayMaxSize,
} from 'class-validator';
import { ProfileVisibility } from '@experiencestays/types';

export class UpdateProfileDto {
  @IsOptional()
  @IsEnum(['ANYONE', 'TRAVEL_COMPANIONS', 'ONLY_HOSTS_CONNECTIONS'])
  visibility?: ProfileVisibility;

  @IsOptional()
  @IsBoolean()
  hasSeenOnboarding?: boolean;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  avatarUrl?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  aboutMe?: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  work?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  dreamDestination?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  uselessSkill?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  pets?: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  birthDecade?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  school?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  timeSpentOn?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  favSong?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  funFact?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  biographyTitle?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  languages?: string[];

  @IsOptional()
  @IsString()
  @MaxLength(100)
  obsessedWith?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  location?: string;

  @IsOptional()
  @IsBoolean()
  showTravelStamps?: boolean;

  @IsOptional()
  @IsArray()
  travelStamps?: any;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @ArrayMaxSize(16)
  interests?: string[];
}
