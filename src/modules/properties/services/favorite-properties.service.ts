import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { FavoriteProperty } from '../entities/favorite-property.entity';
import { Property } from '../entities/property.entity';
import { CreateFavoritePropertyDto } from '../dto/create-favorite-property.dto';
import { User } from 'src/modules/users/entities/user.entity';

@Injectable()
export class FavoritePropertiesService {
  private readonly logger = new Logger(FavoritePropertiesService.name);

  constructor(
    @InjectRepository(FavoriteProperty)
    private readonly favoriteRepo: Repository<FavoriteProperty>,
    @InjectRepository(Property)
    private readonly propertyRepo: Repository<Property>,
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  async addFavorite(dto: CreateFavoritePropertyDto) {
    const { userId, propertyId } = dto;

    this.logger.log(`User ${userId} wants to favorite property ${propertyId}`);

    const [user, property, existingFavorite] = await Promise.all([
      this.userRepo.findOne({ where: { id: userId } }),
      this.propertyRepo.findOne({ where: { id: propertyId } }),
      this.favoriteRepo.findOne({ where: { userId, propertyId } }),
    ]);

    if (!user) {
      this.logger.warn(`User not found: ${userId}`);
      throw new NotFoundException('User not found');
    }

    if (!property) {
      this.logger.warn(`Property not found: ${propertyId}`);
      throw new NotFoundException('Property not found');
    }

    if (existingFavorite) {
      this.logger.log(
        `Favorite already exists (user: ${userId}, property: ${propertyId})`,
      );
      return existingFavorite;
    }

    const fav = this.favoriteRepo.create({
      userId,
      propertyId,
    });

    this.logger.log(
      `Adding new favorite: user ${userId}, property ${propertyId}`,
    );

    return this.favoriteRepo.save(fav);
  }

  async removeFavorite(userId: string, propertyId: string) {
    this.logger.log(
      `User ${userId} requests favorite removal for property ${propertyId}`,
    );

    const favorite = await this.favoriteRepo.findOne({
      where: { userId, propertyId },
    });

    if (!favorite) {
      this.logger.warn(
        `Favorite not found (user: ${userId}, property: ${propertyId})`,
      );
      throw new NotFoundException('Favorite not found');
    }

    this.logger.log(
      `Removing favorite record (user: ${userId}, property: ${propertyId})`,
    );

    await this.favoriteRepo.delete({ userId, propertyId });

    return { success: true };
  }

  async getUserFavorites(userId: string) {
    this.logger.log(`Fetching favorite properties for user: ${userId}`);

    const favorites = await this.favoriteRepo.find({
      where: { userId },
      relations: ['property'],
    });

    const properties = favorites.map((fav) => fav.property);

    this.logger.log(
      `User ${userId} has ${properties.length} favorite properties`,
    );

    return {
      userId,
      items: properties,
    };
  }
}
