import Redis from 'ioredis';
import { REDIS_URL, REDIS_PASSWORD } from './env';


export const redisInstance = new Redis(REDIS_URL, {
  maxRetriesPerRequest: null, 
  enableReadyCheck: false, 
  password: REDIS_PASSWORD,
  tls: REDIS_URL.startsWith('rediss://') ? {} : undefined,
  connectTimeout: 30000,
  commandTimeout: 10000
});

redisInstance.on('connect', () => {
  console.log('Redis connected successfully');
});

redisInstance.on('error', (err) => {
  console.error('Redis error:', err);
});

export function getNewRedisInstance(): Redis {
  return new Redis(REDIS_URL, {
    maxRetriesPerRequest: null,
    enableReadyCheck: false,
    password: REDIS_PASSWORD,
    tls: REDIS_URL.startsWith('rediss://') ? {} : undefined
  });
}