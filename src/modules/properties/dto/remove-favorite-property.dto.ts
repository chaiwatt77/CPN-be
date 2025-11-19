import { IsUUID } from 'class-validator';

export class RemoveFavoritePropertyDto {
  @IsUUID()
  userId: string;

  @IsUUID()
  propertyId: string;
}
