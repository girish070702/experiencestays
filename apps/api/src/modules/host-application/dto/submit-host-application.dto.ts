import {
  IsString,
  IsNotEmpty,
  IsOptional,
  Matches,
  IsEmail,
  IsArray,
  ArrayMinSize,
  ArrayMaxSize,
  IsDefined,
  IsInt,
  IsNotEmptyObject,
  IsNumber,
  IsBoolean,
  Min,
  Max,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

export class PhotoItemDto {
  @IsString()
  @IsNotEmpty()
  url!: string;

  @IsBoolean()
  isCover!: boolean;

  @IsNumber()
  orderIndex!: number;
}

export class ResidentialAddressDto {
  @IsString()
  @IsNotEmpty()
  country!: string;

  @IsString()
  @IsOptional()
  flatHouse?: string;

  @IsString()
  @IsNotEmpty()
  streetAddress!: string;

  @IsString()
  @IsOptional()
  landmark?: string;

  @IsString()
  @IsOptional()
  districtLocality?: string;

  @IsString()
  @IsNotEmpty()
  city!: string;

  @IsString()
  @IsNotEmpty()
  state!: string;

  @IsString()
  @IsNotEmpty()
  pinCode!: string;
}

export class SubmitHostApplicationDto {
  // Phase 02.1 Fields
  @IsString()
  @IsNotEmpty()
  category!: string;

  @IsString()
  @IsNotEmpty()
  placeType!: string;

  @IsString()
  @IsNotEmpty()
  propertyTitle!: string;

  @IsString()
  @IsOptional()
  propertyDescription?: string;

  @IsArray()
  @IsOptional()
  highlights?: string[];

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @Matches(/\S/, { each: true, message: 'Each SEO keyword must be non-empty' })
  @ArrayMinSize(1)
  @ArrayMaxSize(10)
  seoKeywords?: string[];

  @IsString()
  @IsNotEmpty()
  formattedAddress!: string;

  @IsNumber()
  @IsOptional()
  latitude?: number;

  @IsNumber()
  @IsOptional()
  longitude?: number;

  @IsString()
  @IsNotEmpty()
  city!: string;

  @IsString()
  @IsNotEmpty()
  state!: string;

  @IsString()
  @IsOptional()
  country?: string;

  @IsString()
  @IsOptional()
  postalCode?: string;

  @IsBoolean()
  @IsOptional()
  isPreciseLocation?: boolean;

  @IsInt()
  @Min(1)
  @IsOptional()
  guestCapacity?: number;

  @IsInt()
  @Min(0)
  @IsOptional()
  bedrooms?: number;

  @IsInt()
  @Min(0)
  @IsOptional()
  beds?: number;

  @IsNumber()
  @Min(0)
  @IsOptional()
  bathrooms?: number;

  @IsBoolean()
  @IsOptional()
  hasBedroomLock?: boolean;

  @IsArray()
  @IsOptional()
  amenityIds?: string[];

  // Phase 02.2 Fields
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PhotoItemDto)
  photos!: PhotoItemDto[];

  @IsString()
  @IsOptional()
  bookingType?: string;

  @IsInt()
  @Min(0)
  basePricePaise!: number;

  @IsBoolean()
  @IsOptional()
  hasWeekendSurcharge?: boolean;

  @IsInt()
  @Min(0)
  @IsOptional()
  weekendSurchargeRate?: number;

  @IsOptional()
  discounts?: Record<string, any>;

  @IsOptional()
  safetyDisclosures?: Record<string, any>;

  // Phase 02.3 Fields
  @IsDefined({ message: 'Residential address is required' })
  @IsNotEmptyObject({}, { message: 'Residential address must be a valid object' })
  @ValidateNested()
  @Type(() => ResidentialAddressDto)
  residentialAddress!: ResidentialAddressDto;

  @IsBoolean()
  @IsOptional()
  isBusinessEntity?: boolean;

  // Applicant Contact
  @IsString()
  @IsNotEmpty()
  applicantName!: string;

  @IsEmail()
  @IsNotEmpty()
  applicantEmail!: string;

  @IsString()
  @IsOptional()
  applicantPhone?: string;

  @IsString()
  @IsOptional()
  @Matches(/^\d{10}$/, { message: 'Alternate phone must be 10 digits' })
  alternatePhone?: string;

  @IsString()
  @IsOptional()
  queryNotes?: string;
}
