import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from 'src/modules/users/entities/user.entity';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  async loginByIdentifier(identifier: string): Promise<User> {
    this.logger.log(`Login attempt with identifier: ${identifier}`);

    const user = await this.usersRepository.findOne({
      where: [{ email: identifier }, { username: identifier }],
      select: ['id', 'fullName', 'email', 'username'],
    });

    if (!user) {
      this.logger.warn(`User not found for identifier: ${identifier}`);
      throw new NotFoundException('User not found');
    }

    this.logger.log(`User login success: ${user.id}`);

    return user;
  }
}
