import { Body, Controller, Logger, Post } from '@nestjs/common';
import { LoginDto } from '../dto/login.dto';
import { AuthService } from '../services/auth.service';
import { User } from 'src/modules/users/entities/user.entity';

@Controller('auth')
export class AuthController {
  private readonly logger = new Logger(AuthController.name);

  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(@Body() dto: LoginDto): Promise<User> {
    this.logger.log(`POST /auth/login identifier=${dto.identifier}`);

    const user = await this.authService.loginByIdentifier(dto.identifier);

    return user;
  }
}
