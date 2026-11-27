import { IsString, IsNotEmpty, IsEmail, IsOptional, IsEnum, Length } from 'class-validator';
import { HelpCategory } from '@experiencestays/database';

export class CreateHelpQueryDto {
  @IsString()
  @IsNotEmpty({ message: 'Name is required' })
  name!: string;

  @IsEmail({}, { message: 'A valid email address is required' })
  email!: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsEnum(HelpCategory, { message: 'Category must be GUEST, HOME_HOST, EXPERIENCE_HOST, SERVICE_HOST, or TRAVEL_ADMIN' })
  category!: HelpCategory;

  @IsString()
  @Length(5, 255, { message: 'Subject must be between 5 and 255 characters' })
  subject!: string;

  @IsString()
  @Length(20, 2000, { message: 'Message must be between 20 and 2000 characters' })
  message!: string;
}
