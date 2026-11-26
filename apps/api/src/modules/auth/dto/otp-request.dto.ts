import { IsNotEmpty, IsString } from 'class-validator';

export class OtpRequestDto {
  @IsNotEmpty()
  @IsString()
  identifier!: string;
}
