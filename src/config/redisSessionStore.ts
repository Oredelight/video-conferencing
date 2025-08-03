import { createClient } from 'redis';
import { RedisStore } from 'connect-redis';
import { Container } from 'typedi';
import { LoggerService } from './winston.logger';
import { REDIS_URL } from './env';

const logger: LoggerService = Container.get<LoggerService>('logger');

const redisClient = createClient({ url: REDIS_URL || 'redis://localhost:6379' });
redisClient.connect().catch((err) => logger.error(`Redis connection error: ${err}`));

const redisStore = new RedisStore({
    client: redisClient,
    prefix: 'oakpark:',
});

export default redisStore;
