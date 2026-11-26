import { IsNotEmpty, IsString, Length } from 'class-validator';

export class VerifyOtpDto {
  @IsNotEmpty()
  @IsString()
  identifier!: string;

  @IsNotEmpty()
  @IsString()
  @Length(6, 6, { message: 'Confirmation code must be 6 digits' })
  code!: string;
}
