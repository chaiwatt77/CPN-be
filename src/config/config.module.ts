import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { databaseConfig } from './database.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: [`./env/.env.local`],
      isGlobal: true,
      load: [databaseConfig],
    }),
  ],
})
export class AppConfigModule {}
