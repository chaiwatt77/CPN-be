import {
  Controller,
  Post,
  Delete,
  Get,
  Body,
  Param,
  Query,
} from '@nestjs/common';

import { FavoritePropertiesService } from '../services/favorite-properties.service';
import { CreateFavoritePropertyDto } from '../dto/create-favorite-property.dto';
import { RemoveFavoritePropertyDto } from '../dto/remove-favorite-property.dto';

@Controller('favorite-properties')
export class FavoritePropertiesController {
  constructor(
    private readonly favoritePropertiesService: FavoritePropertiesService,
  ) {}

  @Post()
  async addFavorite(@Body() dto: CreateFavoritePropertyDto) {
    return this.favoritePropertiesService.addFavorite(dto);
  }

  @Delete()
  async removeFavorite(@Body() dto: RemoveFavoritePropertyDto) {
    const { userId, propertyId } = dto;
    return this.favoritePropertiesService.removeFavorite(userId, propertyId);
  }

  @Get(':userId')
  async getUserFavorites(@Param('userId') userId: string) {
    return this.favoritePropertiesService.getUserFavorites(userId);
  }
}
