import { IsNotEmpty, IsString, Matches } from 'class-validator';

export class ConfirmDeleteAccountDto {
  @IsString()
  @IsNotEmpty({ message: 'Verification code is required.' })
  @Matches(/^\d{6}$/, { message: 'Verification code must be a 6-digit number.' })
  code!: string;
}
