import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
  Matches,
  IsBoolean,
  IsDateString,
  Equals,
  Length,
} from 'class-validator';
import { Transform } from 'class-transformer';

export class RegisterGuestDto {
  @IsNotEmpty({ message: 'Email address is required' })
  @IsEmail({}, { message: 'Please provide a valid email address' })
  email!: string;

  @IsOptional()
  @Transform(({ value }) => (typeof value === 'string' && value.trim() === '' ? undefined : value))
  @IsString()
  @Length(10, 10, { message: 'Mobile number must be exactly 10 digits' })
  @Matches(/^[0-9]{10}$/, { message: 'Mobile number must contain digits only' })
  phone?: string;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsNotEmpty({ message: 'First name is required' })
  @IsString()
  firstName!: string;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsNotEmpty({ message: 'Last name is required' })
  @IsString()
  lastName!: string;

  @IsNotEmpty({ message: 'Date of birth is required' })
  @IsString()
  @IsDateString({}, { message: 'Please provide a valid date of birth (YYYY-MM-DD)' })
  dob!: string;

  @IsNotEmpty({ message: 'Password is required' })
  @IsString()
  @MinLength(8, { message: 'Password must be at least 8 characters' })
  @Matches(/((?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/, {
    message: 'Password must contain at least 1 uppercase letter, 1 lowercase letter, and 1 number or special character',
  })
  password!: string;

  @Transform(({ value }) => {
    if (value === 'true') return true;
    if (value === 'false') return false;
    return value;
  })
  @IsBoolean({ message: 'Community commitment agreement must be explicitly stated' })
  @Equals(true, { message: 'You must agree to the Community Commitment to create an account' })
  agreedToCommunityCommitment!: boolean;
}
