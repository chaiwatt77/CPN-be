import { Controller, Get, Param, Query } from '@nestjs/common';
import { GetPropertiesDto } from '../dto/get-properties.dto';
import { PropertiesService } from '../services/properties.service';
import { UuidParamDto } from '../../users/dto/uuid-param.dto';

@Controller('properties')
export class PropertiesController {
  constructor(private readonly propertiesService: PropertiesService) {}

  @Get()
  async getProperties(@Query() query: GetPropertiesDto) {
    return this.propertiesService.findAll(query);
  }

  @Get(':id')
  async getPropertyById(@Param() params: UuidParamDto) {
    const property = await this.propertiesService.findOne(params.id);
    return property;
  }
}
