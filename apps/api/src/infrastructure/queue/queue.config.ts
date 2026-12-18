import type { BullRootModuleOptions } from '@nestjs/bullmq';
import type { ConfigService } from '@nestjs/config';
import { redisConfig } from '../redis/redis.config';

export function queueConfig(config: ConfigService): BullRootModuleOptions {
  return {
    connection: {
      ...redisConfig(config),
      db: Number(config.get<number>('QUEUE_DB', 0)),
    },

    prefix: config.getOrThrow<string>('QUEUE_PREFIX'),

    defaultJobOptions: {
      attempts: 3,
      backoff: {
        type: 'exponential',
        delay: 1000,
      },
      removeOnComplete: {
        age: 86400,
        count: 1000,
      },
      removeOnFail: {
        age: 604800,
        count: 5000,
      },
    },
  };
}
