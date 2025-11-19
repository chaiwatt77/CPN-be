import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Property } from '../entities/property.entity';
import { GetPropertiesDto } from '../dto/get-properties.dto';

@Injectable()
export class PropertiesService {
  constructor(
    @InjectRepository(Property)
    private readonly propertyRepo: Repository<Property>,
  ) {}

  async findAll(query: GetPropertiesDto) {
    const {
      page = 1,
      limit = 10,
      q,
      minPrice,
      maxPrice,
      orderBy = 'createdAt',
      order = 'DESC',
    } = query;

    const qb = this.propertyRepo.createQueryBuilder('property');

    if (q) {
      qb.andWhere(
        `(property.name ILIKE :q
          OR property.description ILIKE :q
          OR property.address ILIKE :q
          OR property.district ILIKE :q
          OR property.sub_district ILIKE :q)`,
        { q: `%${q}%` },
      );
    }

    if (minPrice !== undefined) {
      qb.andWhere('property.price >= :minPrice', { minPrice });
    }

    if (maxPrice !== undefined) {
      qb.andWhere('property.price <= :maxPrice', { maxPrice });
    }

    const orderColumn =
      orderBy === 'price' ? 'property.price' : 'property.created_at';

    qb.orderBy(orderColumn, order);

    const take = limit;
    const skip = (page - 1) * limit;

    qb.take(take).skip(skip);

    const [data, total] = await qb.getManyAndCount();

    const totalPages = Math.ceil(total / take);

    return {
      data,
      pagination: {
        total,
        page,
        limit,
        totalPages,
      },
    };
  }

  async findOne(id: string) {
    const property = await this.propertyRepo.findOne({
      where: { id },
    });

    if (!property) {
      throw new NotFoundException(`Property with ID ${id} not found`);
    }

    return property;
  }
}
