import Redis from 'ioredis';
import { REDIS_URL } from "./env";
import { LoggerService } from './winston.logger';

const logger = new LoggerService();

export function getNewRedisInstance(): Redis {
  const redis = new Redis(REDIS_URL, {
    maxRetriesPerRequest: null,
    enableReadyCheck: false, 
    lazyConnect: true,
    tls: { 
      rejectUnauthorized: false
    }
  });

  redis.on('error', (err: Error) => {
    logger.error(`Redis connection error: ${err.message}`);
  });
  
  redis.on('connect', () => {
    logger.info('Redis connected successfully');
  });

  return redis;
}

export const redisInstance = getNewRedisInstance();