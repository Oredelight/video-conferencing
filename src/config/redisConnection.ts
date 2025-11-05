import Redis, { RedisOptions } from 'ioredis';
import { REDIS_URL } from "@config/env";
import { LoggerService } from '@config/winston.logger';
import { IS_RENDER } from '@config/env';

const logger = new LoggerService();

export function getNewRedisInstance(): Redis {
  const redisOptions : RedisOptions = {
    maxRetriesPerRequest: null,
    enableReadyCheck: false,
    lazyConnect: true,
  }
  if(IS_RENDER == "true") {
    redisOptions.tls = {
      rejectUnauthorized: false
    }
  }
  const redis = new Redis(REDIS_URL, redisOptions);

  redis.on('error', (err: Error) => {
    logger.error(`Redis connection error: ${err.message}`);
  });

  redis.on('connect', () => {
    logger.info('Redis connected successfully');
  });

  return redis;
}

export const redisInstance = getNewRedisInstance();