import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  Index,
} from 'typeorm';
import { FavoriteProperty } from './favorite-property.entity';

@Entity('properties')
@Index('idx_properties_price', ['price'])
@Index('idx_properties_created_at', ['createdAt'])
@Index('idx_properties_district', ['district'])
@Index('idx_properties_sub_district', ['subDistrict'])
@Index('idx_properties_district_price', ['district', 'price'])
export class Property {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string | null;

  @Column({ type: 'varchar', length: 500, nullable: true })
  thumbnail: string | null;

  @Column({
    name: 'image_list',
    type: 'text',
    array: true,
    default: () => `'{}'`,
  })
  imageList: string[];

  @Column({ type: 'varchar', length: 500, nullable: true })
  address: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  district: string | null;

  @Column({
    name: 'sub_district',
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  subDistrict: string | null;

  @Column({
    type: 'varchar',
    length: 255,
    default: 'Thailand',
  })
  country: string;

  @Column({
    name: 'postal_code',
    type: 'varchar',
    length: 20,
    nullable: true,
  })
  postalCode: string | null;

  @Column({ type: 'float' })
  price: number;

  @CreateDateColumn({
    name: 'created_at',
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt: Date;

  @UpdateDateColumn({
    name: 'updated_at',
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  updatedAt: Date;

  @OneToMany(() => FavoriteProperty, (fav) => fav.property)
  favoritedBy: FavoriteProperty[];
}
