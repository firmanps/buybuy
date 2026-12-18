import type { ConfigService } from '@nestjs/config';
import { ConnectionOptions } from 'bullmq';

export function redisConfig(config: ConfigService): ConnectionOptions {
  return {
    host: config.getOrThrow<string>('REDIS_HOST'),
    port: Number(config.getOrThrow<string>('REDIS_PORT')),
    username: config.get<string>('REDIS_USERNAME') || undefined,
    password: config.get<string>('REDIS_PASSWORD') || undefined,
    db: Number(config.get<number>('REDIS_DB', 0)),
    connectTimeout: 5000,
  };
}
