// config/redisSessionStore.ts
import { RedisStore } from 'connect-redis';
import { Container } from 'typedi';
import { LoggerService } from '@config/winston.logger';
import { redisInstance } from '@config/redisConnection';

const logger: LoggerService = Container.get<LoggerService>('logger');

const redisStore = new RedisStore({
  client: redisInstance as any,
  prefix: 'oakpark:',
});

export default redisStore;