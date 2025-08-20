import Redis from 'ioredis';
import { REDIS_PORT, REDIS_PASSWORD, REDIS_HOST, REDIS_USER, REDIS_TLS
} from "config/env";


const options : any = {
    password: REDIS_PASSWORD,
    host: REDIS_HOST,
    port: REDIS_PORT,
    maxRetriesPerRequest: null
}

if (REDIS_USER) {
    options.redisUser = REDIS_USER;
}

if (REDIS_USER) {
  options.username = REDIS_USER;
}

export function getNewRedisInstance() : Redis{
    return new Redis(options);
}

export const redisInstance : Redis = getNewRedisInstance()
  