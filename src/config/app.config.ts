import { ConfigService } from '@nestjs/config';

export interface AppConfig {
  port: number;
  nodeEnv: string;
  name: string;
  corsOrigins: string;
}

export const appConfig = (configService: ConfigService): AppConfig => ({
  port: configService.get<number>('APP_PORT', 3000),
  nodeEnv: configService.get<string>('NODE_ENV', 'development'),
  name: configService.get<string>('APP_NAME', 'starsoft-backend-challenge'),
  corsOrigins: configService.get<string>('CORS_ORIGINS', '*'),
});
