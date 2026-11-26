import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
  Matches,
  IsBoolean,
  Length,
} from 'class-validator';

export class RegisterGuestDto {
  @IsNotEmpty({ message: 'Email address is required' })
  @IsEmail({}, { message: 'Please provide a valid email address' })
  email!: string;

  @IsNotEmpty({ message: 'Mobile number is required' })
  @IsString()
  @Length(10, 10, { message: 'Mobile number must be exactly 10 digits' })
  @Matches(/^[0-9]{10}$/, { message: 'Mobile number must contain digits only' })
  phone!: string;

  @IsNotEmpty({ message: 'First name is required' })
  @IsString()
  firstName!: string;

  @IsNotEmpty({ message: 'Last name is required' })
  @IsString()
  lastName!: string;

  @IsNotEmpty({ message: 'Date of birth is required' })
  @IsString()
  dob!: string;

  @IsNotEmpty({ message: 'Password is required' })
  @IsString()
  @MinLength(8, { message: 'Password must be at least 8 characters' })
  password!: string;

  @IsBoolean({ message: 'Community commitment agreement must be explicitly stated' })
  agreedToCommunityCommitment!: boolean;
}
