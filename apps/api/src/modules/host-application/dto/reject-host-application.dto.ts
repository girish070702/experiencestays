import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class RejectHostApplicationDto {
  @IsString()
  @IsNotEmpty({ message: 'Rejection reason is required.' })
  @MaxLength(1000)
  reason!: string;

  @IsString()
  @IsOptional()
  password?: string;
}
