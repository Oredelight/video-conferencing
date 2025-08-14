import Redis from 'ioredis';
import { REDIS_PORT, REDIS_PASSWORD, REDIS_HOST } from 'config/env';

const options: Object = {
    password: REDIS_PASSWORD,
    host: REDIS_HOST,
    port: REDIS_PORT,
    maxRetriesPerRequest: null,
};
export function getNewRedisInstance(): Redis {
    return new Redis(options);
}

export const redisInstance: Redis = new Redis(options);
