import Redis from 'ioredis';
import { REDIS_PORT, REDIS_PASSWORD, REDIS_HOST, REDIS_USER, REDIS_TLS, REDIS_URL
} from "config/env";

import { LoggerService } from './winston.logger';

const logger : LoggerService = new LoggerService()

const options : any = {
    password: REDIS_PASSWORD,
    host: REDIS_HOST,
    port: REDIS_PORT,
    maxRetriesPerRequest: null
}

if (REDIS_USER) {
    options.redisUser = REDIS_USER;
}

if (REDIS_TLS) {
  options.tls = REDIS_TLS;
}

export function getNewRedisInstance() : Redis{
  const redis : Redis =  new Redis(REDIS_URL, options);

  redis.on('error', (err: Error) => {
    logger.error(`Redis connection error: ${err.message}`)
  });
  
  redis.on('connect', () => {
    logger.info('Redis connected successfully');
  });
  
  redis.on('ready', () => {
    logger.info('Redis is ready to receive commands');
  });
  
  redis.on('close', () => {
    logger.warn('Redis connection closed');
  });
  
  redis.on('reconnecting', (ms: number) => {
    logger.info(`Redis reconnecting in ${ms}ms`);
  });
  
  redis.on('end', () => {
    logger.warn('Redis connection ended');
  });

  return redis;
}


export const redisInstance : Redis = getNewRedisInstance()
