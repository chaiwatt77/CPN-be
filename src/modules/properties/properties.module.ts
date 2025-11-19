import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Property } from './entities/property.entity';
import { PropertiesController } from './controllers/properties.controller';
import { PropertiesService } from './services/properties.service';
import { FavoritePropertiesService } from './services/favorite-properties.service';
import { FavoriteProperty } from './entities/favorite-property.entity';
import { FavoritePropertiesController } from './controllers/favorite-properties.controller';
import { User } from '../users/entities/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Property, FavoriteProperty, User])],
  controllers: [PropertiesController, FavoritePropertiesController],
  providers: [PropertiesService, FavoritePropertiesService],
  exports: [PropertiesService, TypeOrmModule],
})
export class PropertiesModule {}
