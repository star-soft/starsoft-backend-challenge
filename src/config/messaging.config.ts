import { ConfigService } from '@nestjs/config';

export interface MessagingConfig {
  host: string;
  port: number;
  username: string;
  password: string;
  queuePrefix: string;
}

export const messagingConfig = (
  configService: ConfigService,
): MessagingConfig => ({
  host: configService.get<string>('RABBITMQ_HOST', 'localhost'),
  port: configService.get<number>('RABBITMQ_PORT', 5672),
  username: configService.get<string>('RABBITMQ_USER', 'guest'),
  password: configService.get<string>('RABBITMQ_PASSWORD', 'guest'),
  queuePrefix: configService.get<string>('RABBITMQ_QUEUE_PREFIX', 'cinema'),
});
