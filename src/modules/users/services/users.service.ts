import {
  Injectable,
  Logger,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { CreateUserDto } from '../dto/create-user.dto';

@Injectable()
export class UsersService {
  private readonly logger = new Logger(UsersService.name);

  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  async create(dto: CreateUserDto): Promise<User> {
    this.logger.log(`Creating user with email: ${dto.email}`);

    // Check duplicate email
    const existingEmail = await this.usersRepository.findOne({
      where: { email: dto.email },
    });

    if (existingEmail) {
      this.logger.warn(`Email already exists: ${dto.email}`);
      throw new ConflictException('Email already exists');
    }

    // Check duplicate username
    const existingUsername = await this.usersRepository.findOne({
      where: { username: dto.username },
    });

    if (existingUsername) {
      this.logger.warn(`Username already exists: ${dto.username}`);
      throw new ConflictException('Username already exists');
    }

    const user = this.usersRepository.create({
      fullName: dto.fullName,
      email: dto.email,
      username: dto.username,
    });

    const savedUser = await this.usersRepository.save(user);

    this.logger.log(`User created successfully: ${savedUser.id}`);

    return savedUser;
  }

  async findOneById(id: string): Promise<Partial<User>> {
    this.logger.log(`Fetching user ID: ${id}`);

    const user = await this.usersRepository.findOne({
      where: { id },
      select: ['id', 'fullName', 'email', 'username'],
    });
    if (!user) {
      this.logger.warn(`User not found: ${id}`);
      throw new NotFoundException('User not found');
    }

    this.logger.log(`User found: ${id}`);

    return user;
  }
}
