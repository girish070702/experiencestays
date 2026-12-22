import { IsBoolean } from 'class-validator';

export class UpdateListingControlsDto {
  @IsBoolean({ message: 'instantBookEnabled must be a boolean.' })
  instantBookEnabled!: boolean;
}
