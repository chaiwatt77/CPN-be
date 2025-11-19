import { IsUUID } from 'class-validator';

export class CreateFavoritePropertyDto {
  @IsUUID()
  userId: string;

  @IsUUID()
  propertyId: string;
}
