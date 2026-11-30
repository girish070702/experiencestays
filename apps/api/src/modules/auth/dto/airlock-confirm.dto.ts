import { IsEmail, IsOptional, IsString, Length } from 'class-validator';

export class AirlockConfirmDto {
  @IsOptional()
  @IsEmail({}, { message: 'Please provide a valid email address' })
  email?: string;

  @IsOptional()
  @IsString()
  @Length(6, 6, { message: 'Email confirmation code must be 6 digits' })
  emailOtp?: string;

  @IsOptional()
  @IsString()
  @Length(6, 6, { message: 'Phone confirmation code must be 6 digits' })
  phoneOtp?: string;
}
