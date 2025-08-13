// src/config/redisSessionStore.ts
import { createClient } from 'redis';
import { RedisStore } from 'connect-redis';
import { Container } from 'typedi';
import { LoggerService } from './winston.logger';
import { REDIS_URL, REDIS_PASSWORD } from './env';

const logger: LoggerService = Container.get<LoggerService>('logger');

// Minimal redis client configuration without socket options
const redisClient = createClient({
  url: REDIS_URL,
  password: REDIS_PASSWORD
});

// Basic error handling
redisClient.on('error', (err) => {
  logger.error(`Redis error: ${err.message}`);
});

redisClient.on('connect', () => {
  logger.info('Connected to Redis successfully');
});

// Connect to Redis
redisClient.connect().catch((err) => {
  logger.error(`Redis connection error: ${err.message}`);
});

const redisStore = new RedisStore({
  client: redisClient,
  prefix: 'oakpark:',
});

export default redisStore;