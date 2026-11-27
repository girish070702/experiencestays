import { IsEnum, IsOptional, IsString } from 'class-validator';
import { QueryStatus } from '@experiencestays/database';

export class UpdateQueryStatusDto {
  @IsEnum(QueryStatus, { message: 'Status must be UNREAD, READ, RESOLVED, or ARCHIVED' })
  status!: QueryStatus;

  @IsOptional()
  @IsString()
  internalNotes?: string;
}
